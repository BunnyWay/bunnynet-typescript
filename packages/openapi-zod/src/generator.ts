import {
  buildComponentNameMap,
  componentOrder,
  componentRefName,
  inferResponseKind,
  isSuccessStatus,
  loadOpenApi,
  mergeAllOf,
  mergePatch,
  type NormalizedSpec,
  normalizeOpenApi,
  type OpenApiSchema,
  type OpenApiSpec,
  partitionResponses,
  quoteKey,
  type ResponseKind,
  responseMapKey,
  securityKind,
  toCamelIdentifier,
  toPascalIdentifier,
  ZONELESS_DATE_TIME,
} from "@bunny.net/openapi-effect/openapi";
import {
  IndentationText,
  NewLineKind,
  Project,
  QuoteKind,
  VariableDeclarationKind,
} from "ts-morph";

export type GenerateResult = {
  schemas: string;
  client: string;
  warnings: string[];
};

/**
 * The client is a plain object with one `async` method per operation,
 * created by `create<Name>(options)`. Requests go through `fetch` (the
 * global one, or the one in `ClientOptions`) via the runtime package's
 * `executeOperation`; the generated code holds no transport logic.
 */
export type ClientOptions = {
  /** Interface and factory name, e.g. `BunnyCore` → `createBunnyCore`. Defaults to `Api`. */
  name?: string;
  /** Module the runtime helpers are imported from. */
  runtime?: string;
};

export type GenerateOptions = {
  /** OpenAPI `format` → Zod expression. `DateTime` names the date codec every schemas.ts exports. */
  formatMap?: Record<string, string>;
  warnOnUnknownFormat?: boolean;
  client?: ClientOptions;
  /** A JSON merge patch applied to the spec before generation (see `mergePatch` in `@bunny.net/openapi-effect/openapi`). */
  patch?: unknown;
};

const defaultRuntimeModule = "@bunny.net/api-client-zod-runtime";
const defaultClientName = "Api";

/** Name of the codec `schemas.ts` exports for date-time values: an ISO string on the wire, a `Date` in memory. */
export const DATE_TIME = "DateTime";

const BINARY = "z.instanceof(Uint8Array)";

const defaultFormatMap: Record<string, string> = {
  uuid: "z.uuid()",
  "date-time": DATE_TIME,
  date: DATE_TIME,
  // A `format: binary` string is a file's bytes (an octet-stream body).
  binary: BINARY,
};

const resolveFormatMap = (options?: GenerateOptions) => ({
  ...defaultFormatMap,
  ...(options?.formatMap ?? {}),
});

type SchemaContext = {
  componentNames: Map<string, string>;
  /** Component keys that take part in a reference cycle (declared with an explicit type, referenced lazily). */
  cyclic: Set<string>;
  refPrefix: string;
  warnings: string[];
  formatMap: Record<string, string>;
  warnOnUnknownFormat: boolean;
};

const createSourceFile = (fileName: string) => {
  const project = new Project({
    useInMemoryFileSystem: true,
    manipulationSettings: {
      indentationText: IndentationText.TwoSpaces,
      quoteKind: QuoteKind.Double,
      newLineKind: NewLineKind.LineFeed,
    },
  });
  return project.createSourceFile(fileName, "", { overwrite: true });
};

const getSourceText = (sourceFile: ReturnType<typeof createSourceFile>) => {
  const text = sourceFile.getFullText().trimEnd();
  return text.length === 0 ? "" : `${text}\n`;
};

const resolveRef = (
  ref: string,
  context: SchemaContext,
): { name: string; cyclic: boolean } | undefined => {
  const key = componentRefName(ref);
  if (key === undefined) {
    context.warnings.push(`Unsupported $ref: ${ref}`);
    return undefined;
  }
  const name = context.componentNames.get(key);
  if (!name) {
    context.warnings.push(`Unknown component schema reference: ${ref}`);
    return undefined;
  }
  return {
    name: `${context.refPrefix}${name}`,
    cyclic: context.cyclic.has(key),
  };
};

// ---------------------------------------------------------------------------
// Schema → Zod expression
// ---------------------------------------------------------------------------

const formatObject = (constructor: string, fields: string[]) => {
  if (fields.length === 0) return `${constructor}({})`;
  const body = fields.map((field) => `  ${field.replace(/\n/g, "\n  ")}`);
  return `${constructor}({\n${body.join(",\n")}\n})`;
};

const literal = (values: Array<string | number | boolean | null>) =>
  values.length === 1
    ? `z.literal(${JSON.stringify(values[0])})`
    : `z.literal([${values.map((v) => JSON.stringify(v)).join(", ")}])`;

const union = (members: string[]) =>
  members.length === 1 ? members[0]! : `z.union([${members.join(", ")}])`;

const schemaToExpression = (
  schema: OpenApiSchema | undefined,
  context: SchemaContext,
): string => {
  if (!schema) return "z.unknown()";

  const applyNullable = (expr: string) =>
    schema.nullable ? `${expr}.nullable()` : expr;

  if (schema.$ref) {
    const target = resolveRef(schema.$ref, context);
    if (!target) return "z.unknown()";
    return applyNullable(
      target.cyclic ? `z.lazy(() => ${target.name})` : target.name,
    );
  }

  if (schema.const !== undefined) {
    return applyNullable(literal([schema.const]));
  }

  if (schema.enum && schema.enum.length > 0) {
    return applyNullable(literal(schema.enum));
  }

  if (schema.oneOf && schema.oneOf.length > 0) {
    return applyNullable(
      union(schema.oneOf.map((m) => schemaToExpression(m, context))),
    );
  }

  if (schema.anyOf && schema.anyOf.length > 0) {
    return applyNullable(
      union(schema.anyOf.map((m) => schemaToExpression(m, context))),
    );
  }

  if (schema.allOf && schema.allOf.length > 0) {
    const merged = mergeAllOf(schema.allOf);
    if (!merged) {
      context.warnings.push(
        "allOf is only supported for inline object schemas.",
      );
      return "z.unknown()";
    }
    return applyNullable(schemaToExpression(merged, context));
  }

  if (schema.if) {
    const thenExpr = schema.then
      ? schemaToExpression(schema.then, context)
      : undefined;
    const elseExpr = schema.else
      ? schemaToExpression(schema.else, context)
      : undefined;
    context.warnings.push(
      "Conditional schemas (if/then/else) are approximated.",
    );
    if (thenExpr && elseExpr) return applyNullable(union([thenExpr, elseExpr]));
    if (thenExpr) return applyNullable(thenExpr);
    if (elseExpr) return applyNullable(elseExpr);
    return "z.unknown()";
  }

  if (Array.isArray(schema.type)) {
    const types = Array.from(new Set(schema.type));
    if (types.length === 1) {
      return schemaToExpression({ ...schema, type: types[0] }, context);
    }
    const hasNull = types.includes("null");
    const nonNull = types.filter((type) => type !== "null");
    if (hasNull && nonNull.length === 1) {
      return schemaToExpression(
        { ...schema, type: nonNull[0], nullable: true },
        context,
      );
    }
    if (nonNull.length === 0) return "z.null()";
    const members = nonNull.map((type) =>
      schemaToExpression({ ...schema, type, nullable: false }, context)
    );
    const base = union(members);
    return hasNull || schema.nullable ? `${base}.nullable()` : base;
  }

  const format = schema.format;
  const mappedFormat = format ? context.formatMap[format] : undefined;
  if (mappedFormat) {
    return applyNullable(
      mappedFormat === DATE_TIME
        ? `${context.refPrefix}${DATE_TIME}`
        : mappedFormat,
    );
  }
  const warnUnknownFormat = Boolean(format && context.warnOnUnknownFormat);
  const withFormatWarning = (expr: string) => {
    if (warnUnknownFormat) {
      context.warnings.push(`Unsupported schema format: ${format}`);
    }
    return applyNullable(expr);
  };

  const type = schema.type;

  if (type === "string") {
    if (schema.contentEncoding) {
      context.warnings.push(
        `contentEncoding ${schema.contentEncoding} is not validated beyond string content.`,
      );
    }
    if (schema.contentMediaType) {
      context.warnings.push(
        `contentMediaType ${schema.contentMediaType} is not validated beyond string content.`,
      );
    }
    return withFormatWarning("z.string()");
  }
  if (type === "number") return withFormatWarning("z.number()");
  if (type === "integer") return withFormatWarning("z.int()");
  if (type === "boolean") return withFormatWarning("z.boolean()");

  if (type === "array" || schema.items) {
    const prefix = (schema.prefixItems ?? []).map((item) =>
      schemaToExpression(item, context)
    );
    const items = schema.items;
    if (prefix.length > 0 || Array.isArray(items)) {
      if (Array.isArray(items)) {
        context.warnings.push(
          "Tuple array items are approximated with z.tuple.",
        );
        return withFormatWarning(
          `z.tuple([${
            items.map((i) => schemaToExpression(i, context)).join(", ")
          }])`,
        );
      }
      if (items === false || items === undefined) {
        return withFormatWarning(`z.tuple([${prefix.join(", ")}])`);
      }
      const rest = items === true
        ? "z.unknown()"
        : schemaToExpression(items, context);
      return withFormatWarning(`z.tuple([${prefix.join(", ")}], ${rest})`);
    }
    if (items === false) return withFormatWarning("z.tuple([])");
    if (items === true || items === undefined) {
      return withFormatWarning("z.array(z.unknown())");
    }
    return withFormatWarning(`z.array(${schemaToExpression(items, context)})`);
  }

  if (
    type === "object" ||
    schema.properties ||
    schema.additionalProperties !== undefined ||
    schema.patternProperties ||
    schema.propertyNames
  ) {
    const properties = schema.properties ?? {};
    const required = new Set(schema.required ?? []);
    const fields = Object.entries(properties).map(([name, propertySchema]) => {
      const expression = schemaToExpression(propertySchema, context);
      return `${quoteKey(name)}: ${
        required.has(name) ? expression : `${expression}.optional()`
      }`;
    });
    const hasProperties = fields.length > 0;

    const keySchema = schema.propertyNames
      ? schemaToExpression(schema.propertyNames, context)
      : "z.string()";
    if (schema.propertyNames && hasProperties) {
      context.warnings.push(
        "propertyNames is only enforced for additional properties in this generator.",
      );
    }

    const patternSchemas = schema.patternProperties
      ? Object.values(schema.patternProperties).map((p) =>
        schemaToExpression(p, context)
      )
      : [];
    if (patternSchemas.length > 0) {
      context.warnings.push(
        "patternProperties are approximated as additionalProperties without key pattern enforcement.",
      );
    }

    const additional = schema.additionalProperties !== undefined
      ? schema.additionalProperties
      : schema.unevaluatedProperties;
    if (schema.unevaluatedProperties !== undefined) {
      context.warnings.push(
        "unevaluatedProperties is approximated as additionalProperties.",
      );
    }
    const additionalSchema = additional === true
      ? "z.unknown()"
      : additional === false
      ? undefined
      : additional
      ? schemaToExpression(additional, context)
      : undefined;

    const extraValues: string[] = [];
    if (additionalSchema) extraValues.push(additionalSchema);
    extraValues.push(...patternSchemas);
    // Nothing said about extra keys: keep them, as the Effect flavour does.
    if (extraValues.length === 0 && additional === undefined) {
      extraValues.push("z.unknown()");
    }
    const extra = extraValues.length === 0
      ? undefined
      : extraValues.includes("z.unknown()")
      ? "z.unknown()"
      : union(extraValues);

    if (!hasProperties && extra) {
      return withFormatWarning(`z.record(${keySchema}, ${extra})`);
    }
    // `additionalProperties: false` (and no patternProperties): a plain
    // z.object strips unknown keys, the closest match to the Effect Struct.
    if (!extra) return withFormatWarning(formatObject("z.object", fields));
    if (extra === "z.unknown()" && keySchema === "z.string()") {
      return withFormatWarning(formatObject("z.looseObject", fields));
    }
    return withFormatWarning(
      `${formatObject("z.object", fields)}.catchall(${extra})`,
    );
  }

  if (type === "null") return "z.null()";

  return "z.unknown()";
};

// ---------------------------------------------------------------------------
// Schema → TypeScript type (only for members of a reference cycle, whose
// Zod constant needs an explicit `z.ZodType<T>` annotation)
// ---------------------------------------------------------------------------

const schemaToType = (
  schema: OpenApiSchema | undefined,
  context: SchemaContext,
): string => {
  if (!schema) return "unknown";
  const nullable = (t: string) => (schema.nullable ? `${t} | null` : t);
  const literals = (values: Array<string | number | boolean | null>) =>
    values.map((v) => JSON.stringify(v)).join(" | ");

  if (schema.$ref) {
    const target = resolveRef(schema.$ref, context);
    return target ? nullable(target.name) : "unknown";
  }
  if (schema.const !== undefined) return nullable(literals([schema.const]));
  if (schema.enum && schema.enum.length > 0) {
    return nullable(literals(schema.enum));
  }
  const members = schema.oneOf ?? schema.anyOf;
  if (members && members.length > 0) {
    return nullable(members.map((m) => schemaToType(m, context)).join(" | "));
  }
  if (schema.allOf && schema.allOf.length > 0) {
    const merged = mergeAllOf(schema.allOf);
    return merged ? nullable(schemaToType(merged, context)) : "unknown";
  }
  if (schema.if) {
    const branches = [schema.then, schema.else].filter(Boolean).map((b) =>
      schemaToType(b, context)
    );
    return branches.length > 0 ? nullable(branches.join(" | ")) : "unknown";
  }
  if (Array.isArray(schema.type)) {
    const types = Array.from(new Set(schema.type));
    const hasNull = types.includes("null");
    const nonNull = types.filter((t) => t !== "null");
    if (nonNull.length === 0) return "null";
    const t = nonNull.map((type) =>
      schemaToType({ ...schema, type, nullable: false }, context)
    ).join(" | ");
    return hasNull || schema.nullable ? `${t} | null` : t;
  }
  const mapped = schema.format ? context.formatMap[schema.format] : undefined;
  if (mapped === DATE_TIME) return nullable("Date");
  if (mapped === BINARY) return nullable("Uint8Array");

  const type = schema.type;
  if (type === "string") return nullable("string");
  if (type === "number" || type === "integer") return nullable("number");
  if (type === "boolean") return nullable("boolean");
  if (type === "array" || schema.items) {
    const prefix = (schema.prefixItems ?? []).map((i) =>
      schemaToType(i, context)
    );
    const items = schema.items;
    if (prefix.length > 0 || Array.isArray(items)) {
      if (Array.isArray(items)) {
        return nullable(
          `[${items.map((i) => schemaToType(i, context)).join(", ")}]`,
        );
      }
      const rest = items === false || items === undefined ? [] : [
        `...Array<${
          items === true ? "unknown" : schemaToType(items, context)
        }>`,
      ];
      return nullable(`[${[...prefix, ...rest].join(", ")}]`);
    }
    if (items === false) return nullable("[]");
    if (items === true || items === undefined) return nullable("unknown[]");
    return nullable(`Array<${schemaToType(items, context)}>`);
  }
  if (
    type === "object" || schema.properties ||
    schema.additionalProperties !== undefined || schema.patternProperties ||
    schema.propertyNames
  ) {
    const required = new Set(schema.required ?? []);
    const fields = Object.entries(schema.properties ?? {}).map(
      ([name, p]) =>
        `${quoteKey(name)}${required.has(name) ? "" : "?"}: ${
          schemaToType(p, context)
        }`,
    );
    const additional = schema.additionalProperties !== undefined
      ? schema.additionalProperties
      : schema.unevaluatedProperties;
    const extra = additional === false && !schema.patternProperties
      ? undefined
      : additional && additional !== true
      ? schemaToType(additional, context)
      : "unknown";
    if (extra !== undefined) fields.push(`[key: string]: ${extra}`);
    return nullable(fields.length === 0 ? "{}" : `{ ${fields.join("; ")} }`);
  }
  if (type === "null") return "null";
  return "unknown";
};

// ---------------------------------------------------------------------------
// schemas.ts
// ---------------------------------------------------------------------------

const dateTimePrelude = `/**
 * \`date-time\` / \`date\` values: an ISO string on the wire, a \`Date\` in memory.
 * \`z.decode\` parses, \`z.encode\` serializes; the clients encode inputs with it.
 * A date-time written without a zone (\`2026-11-18T10:00:00\`) is read as UTC,
 * where \`new Date\` reads local time: Bunny's API writes some that way and
 * means UTC. Every other string is parsed as \`new Date\` parses it.
 */
export const ${DATE_TIME} = z.codec(z.string(), z.date(), {
  decode: (value, ctx) => {
    const date = new Date(${ZONELESS_DATE_TIME}.test(value) ? \`\${value}Z\` : value);
    if (Number.isNaN(date.getTime())) {
      ctx.issues.push({
        code: "invalid_format",
        format: "date-time",
        input: value,
        message: \`Invalid date: \${value}\`,
      });
      return z.NEVER;
    }
    return date;
  },
  encode: (date) => date.toISOString(),
});`;

const generateSchemas = (
  spec: NormalizedSpec,
  componentNames: Map<string, string>,
  graph: { order: string[]; cyclic: Set<string> },
  options?: GenerateOptions,
) => {
  const warnings: string[] = [];
  const context: SchemaContext = {
    componentNames,
    cyclic: graph.cyclic,
    refPrefix: "",
    warnings,
    formatMap: resolveFormatMap(options),
    warnOnUnknownFormat: options?.warnOnUnknownFormat ?? true,
  };
  // The type emitter walks the same schemas; its warnings would be duplicates.
  const typeContext: SchemaContext = { ...context, warnings: [] };
  const sourceFile = createSourceFile("schemas.ts");

  sourceFile.addImportDeclaration({
    namedImports: ["z"],
    moduleSpecifier: "zod",
  });
  sourceFile.addStatements(dateTimePrelude);

  for (const key of graph.order) {
    const name = componentNames.get(key);
    if (!name) continue;
    const schema = spec.components[key];
    const expression = schemaToExpression(schema, context);
    if (graph.cyclic.has(key)) {
      sourceFile.addTypeAlias({
        isExported: true,
        name,
        type: schemaToType(schema, typeContext),
      });
      sourceFile.addVariableStatement({
        isExported: true,
        declarationKind: VariableDeclarationKind.Const,
        declarations: [{
          name,
          type: `z.ZodType<${name}>`,
          initializer: expression,
        }],
      });
      continue;
    }
    sourceFile.addVariableStatement({
      isExported: true,
      declarationKind: VariableDeclarationKind.Const,
      declarations: [{ name, initializer: expression }],
    });
    sourceFile.addTypeAlias({
      isExported: true,
      name,
      type: `z.infer<typeof ${name}>`,
    });
  }

  return { code: getSourceText(sourceFile), warnings };
};

// ---------------------------------------------------------------------------
// client.ts
// ---------------------------------------------------------------------------

const buildParamObject = (
  params: { name: string; required: boolean; schema?: OpenApiSchema }[],
  context: SchemaContext,
) => {
  if (params.length === 0) return undefined;
  const fields = params.map((param) => {
    const expression = schemaToExpression(param.schema, context);
    return `${quoteKey(param.name)}: ${
      param.required ? expression : `${expression}.optional()`
    }`;
  });
  return formatObject("z.object", fields);
};

const generateClient = (
  spec: NormalizedSpec,
  componentNames: Map<string, string>,
  graph: { order: string[]; cyclic: Set<string> },
  options?: GenerateOptions,
) => {
  const warnings: string[] = [];
  const context: SchemaContext = {
    componentNames,
    cyclic: graph.cyclic,
    refPrefix: "Schemas.",
    warnings,
    formatMap: resolveFormatMap(options),
    warnOnUnknownFormat: options?.warnOnUnknownFormat ?? true,
  };
  const clientName = options?.client?.name ?? defaultClientName;
  const hasSecurity = Object.keys(spec.securitySchemes).length > 0;
  const sourceFile = createSourceFile("client.ts");

  sourceFile.addImportDeclaration({
    namedImports: ["z"],
    moduleSpecifier: "zod",
  });
  sourceFile.addImportDeclaration({
    namedImports: [
      "createContext",
      "executeOperation",
      { name: "ClientOptions", isTypeOnly: true },
      { name: "OperationDescriptor", isTypeOnly: true },
      { name: "OperationFailure", isTypeOnly: true },
      { name: "ResponseUnion", isTypeOnly: true },
      ...(hasSecurity ? [{ name: "SecurityScheme", isTypeOnly: true }] : []),
    ],
    moduleSpecifier: options?.client?.runtime ?? defaultRuntimeModule,
  });
  sourceFile.addImportDeclaration({
    namespaceImport: "Schemas",
    // ".ts" so the generated pair is directly consumable under Deno.
    moduleSpecifier: "./schemas.ts",
  });

  const addTypeAlias = (name: string, type: string, isExported = false) => {
    sourceFile.addTypeAlias({ name, type, isExported });
  };
  const addConst = (
    name: string,
    initializer: string,
    isExported = false,
    type?: string,
  ) => {
    sourceFile.addVariableStatement({
      isExported,
      declarationKind: VariableDeclarationKind.Const,
      declarations: [{ name, initializer, type }],
    });
  };

  // When every operation carries a spec-provided server URL, callers don't
  // need to supply one — `baseUrl` becomes an optional override.
  const allOpsHaveBaseUrl = spec.operations.length > 0 &&
    spec.operations.every((operation) => operation.baseUrl !== undefined);

  const securitySchemeEntries = Object.entries(spec.securitySchemes);
  if (securitySchemeEntries.length > 0) {
    const securityFields = securitySchemeEntries
      .map(([name, scheme]) =>
        `  ${quoteKey(name)}: ${JSON.stringify(scheme)} as SecurityScheme`
      )
      .join(",\n");
    addConst("securitySchemes", `{\n${securityFields}\n} as const`, true);
  } else {
    addConst("securitySchemes", "{} as const", true);
  }

  type OperationInfo = {
    opName: string;
    hasInput: boolean;
    inputSchemaName?: string;
    descriptorName: string;
    successTypeName: string;
  };
  const operationInfos: OperationInfo[] = [];

  for (const operation of spec.operations) {
    const opName = toCamelIdentifier(operation.id);
    const opPascal = toPascalIdentifier(operation.id);
    const inputSchemaName = `${opPascal}Input`;

    const pathSchema = buildParamObject(operation.params.path, context);
    const querySchema = buildParamObject(operation.params.query, context);
    const headerSchema = buildParamObject(operation.params.header, context);
    const bodySchema = operation.requestBody
      ? schemaToExpression(operation.requestBody.schema, context)
      : undefined;
    const queryRequired = operation.params.query.some((p) => p.required);
    const headerRequired = operation.params.header.some((p) => p.required);
    const bodyRequired = Boolean(operation.requestBody?.required);

    const inputFields: string[] = [];
    if (pathSchema) inputFields.push(`path: ${pathSchema}`);
    if (querySchema) {
      inputFields.push(
        `query: ${queryRequired ? querySchema : `${querySchema}.optional()`}`,
      );
    }
    if (headerSchema) {
      inputFields.push(
        `headers: ${
          headerRequired ? headerSchema : `${headerSchema}.optional()`
        }`,
      );
    }
    if (bodySchema) {
      inputFields.push(
        `body: ${bodyRequired ? bodySchema : `${bodySchema}.optional()`}`,
      );
    }
    const hasInput = inputFields.length > 0;
    if (hasInput) {
      addConst(inputSchemaName, formatObject("z.object", inputFields), true);
      addTypeAlias(inputSchemaName, `z.infer<typeof ${inputSchemaName}>`, true);
    }

    // No responses documented: nothing resolves and nothing is typed, every
    // reply is an unexpected status (the normalizer already warned).
    const responseSchemaNames: Array<
      { status: string; name: string; kind: ResponseKind }
    > = [];
    for (const response of operation.responses) {
      const statusLabel = response.status === "default"
        ? "Default"
        : `Status${response.status}`;
      const name = `${opPascal}Response${toPascalIdentifier(statusLabel)}`;
      const kind = inferResponseKind(response.contentType, response.schema);
      // An error declared without content can still answer with a body
      // (Bunny's API does, with its error shapes); the runtime reads it, so its
      // type admits it. A success
      // without content has nothing to read.
      const expression = kind === "empty"
        ? isSuccessStatus(response.status) ? "z.undefined()" : "z.unknown()"
        : response.schema
        ? schemaToExpression(response.schema, context)
        : "z.undefined()";
      if (
        response.contentType && kind === "json" &&
        !response.contentType.includes("json")
      ) {
        warnings.push(
          `Operation ${operation.id} response ${response.status} uses ${response.contentType}; treated as JSON.`,
        );
      }
      addConst(name, expression, true);
      responseSchemaNames.push({ status: response.status, name, kind });
    }

    const { success: successSchemaNames, error: errorSchemaNames } =
      partitionResponses(responseSchemaNames);

    const mapEntries = (entries: typeof responseSchemaNames) =>
      entries.map((entry) => {
        const key = responseMapKey(entry.status);
        if (entry.status !== "default" && key === "default") {
          warnings.push(
            `Operation ${operation.id} response ${entry.status} cannot be matched; using default.`,
          );
        }
        return `  ${quoteKey(key)}: { schema: ${entry.name}, kind: ${
          JSON.stringify(entry.kind)
        } },`;
      }).join("\n");

    const successMapName = `${opPascal}SuccessSchemas`;
    addConst(
      successMapName,
      successSchemaNames.length === 0
        ? "{} as const"
        : `{\n${mapEntries(successSchemaNames)}\n} as const`,
    );
    const errorMapName = `${opPascal}ErrorSchemas`;
    const hasErrors = errorSchemaNames.length > 0;
    if (hasErrors) {
      addConst(errorMapName, `{\n${mapEntries(errorSchemaNames)}\n} as const`);
    }

    const successTypeName = `${opPascal}Success`;
    const errorTypeName = `${opPascal}Error`;
    const failureTypeName = `${opPascal}Failure`;
    addTypeAlias(
      successTypeName,
      `ResponseUnion<typeof ${successMapName}>`,
      true,
    );
    addTypeAlias(
      errorTypeName,
      hasErrors ? `ResponseUnion<typeof ${errorMapName}>` : "never",
      true,
    );
    addTypeAlias(
      `${opPascal}Response`,
      `${successTypeName} | ${errorTypeName}`,
      true,
    );
    addTypeAlias(
      failureTypeName,
      hasErrors ? `OperationFailure<typeof ${errorMapName}>` : "never",
      true,
    );

    const descriptorName = `${opName}Operation`;
    // `security` is the first alternative, which is all a runtime older than
    // `securityAlternatives` reads; the full list goes beside it, on one
    // line, only when there is more than one.
    const securityRefs = operation.securityNames.map((name) =>
      `securitySchemes[${JSON.stringify(name)}]`
    );
    const descriptorFields = [
      `name: ${JSON.stringify(opName)}`,
      `method: ${JSON.stringify(operation.method.toUpperCase())}`,
      `path: ${JSON.stringify(operation.path)}`,
      ...(operation.baseUrl
        ? [`baseUrl: ${JSON.stringify(operation.baseUrl)}`]
        : []),
      ...securityRefs.slice(0, 1).map((ref) => `security: ${ref}`),
      ...(securityRefs.length > 1
        ? [`securityAlternatives: [${securityRefs.join(", ")}]`]
        : []),
      ...(hasInput ? [`input: ${inputSchemaName}`] : []),
      ...(bodySchema
        ? [
          `contentType: ${
            JSON.stringify(
              operation.requestBody?.contentType ?? "application/json",
            )
          }`,
        ]
        : []),
      `success: ${successMapName}`,
      ...(hasErrors ? [`error: ${errorMapName}`] : []),
    ];
    addConst(
      descriptorName,
      `{\n${descriptorFields.map((f) => `  ${f},`).join("\n")}\n}`,
      false,
      hasErrors
        ? `OperationDescriptor<typeof ${successMapName}, typeof ${errorMapName}>`
        : `OperationDescriptor<typeof ${successMapName}>`,
    );

    operationInfos.push({
      opName,
      hasInput,
      inputSchemaName: hasInput ? inputSchemaName : undefined,
      descriptorName,
      successTypeName,
    });
  }

  // A client offers `bearerToken` when a token can be used on at least one
  // operation. The union is written here and not imported from the runtime:
  // against a runtime that lacks the export, `skipLibCheck` would turn the
  // options into `any`.
  const acceptsToken = spec.operations.some((operation) =>
    operation.securityNames.some((name) => {
      const scheme = spec.securitySchemes[name];
      return scheme !== undefined && securityKind(scheme) === "bearerToken";
    })
  );
  const requiredOptions = [
    ...(hasSecurity && !acceptsToken ? ["readonly accessKey: string"] : []),
    ...(allOpsHaveBaseUrl ? [] : ["readonly baseUrl: string"]),
  ];
  const optionsType = [
    "ClientOptions",
    ...(requiredOptions.length > 0
      ? [`{ ${requiredOptions.join("; ")} }`]
      : []),
    ...(acceptsToken
      ? [
        "({ readonly accessKey: string; readonly bearerToken?: never } | { readonly bearerToken: string; readonly accessKey?: never })",
      ]
      : []),
  ].join(" & ");
  const optionsParam = requiredOptions.length > 0 || acceptsToken
    ? `options: ${optionsType}`
    : `options: ${optionsType} = {}`;

  const members = operationInfos.map((info) =>
    `  readonly ${info.opName}: (${
      info.hasInput ? `input: ${info.inputSchemaName!}` : ""
    }) => Promise<${info.successTypeName}>`
  );
  sourceFile.addStatements(
    `/**
 * The operations of \`${clientName}\`, one method per spec operation. Each
 * resolves with \`{ status, value }\` and rejects with the operation's own
 * \`*Failure\` (a typed \`BunnyResponseError\`) or a \`BunnyClientError\`.
 */
export interface ${clientName} {
${members.join("\n")}
}`,
  );

  const implementations = operationInfos.map((info) =>
    info.hasInput
      ? `    ${info.opName}: (input) => executeOperation(ctx, ${info.descriptorName}, input),`
      : `    ${info.opName}: () => executeOperation(ctx, ${info.descriptorName}, undefined),`
  );
  sourceFile.addStatements(`/**
 * Create a \`${clientName}\` client over \`fetch\`${
    acceptsToken
      ? " with the API key or a bearer token"
      : hasSecurity
      ? " with the API key"
      : ""
  }. Pass \`baseUrl\` to target
 * another host than the spec's, and \`fetch\` to supply your own transport.
 */
export const create${clientName} = (${optionsParam}): ${clientName} => {
  const ctx = createContext(options)
  return {
${implementations.join("\n")}
  }
}`);

  return { code: getSourceText(sourceFile), warnings };
};

export const generateFromSpec = (
  spec: OpenApiSpec,
  options?: GenerateOptions,
): GenerateResult => {
  const normalized = normalizeOpenApi(
    options?.patch === undefined
      ? spec
      : (mergePatch(spec, options.patch) as OpenApiSpec),
  );
  // DateTime is the prelude's codec; a component of that name moves aside.
  const componentNames = buildComponentNameMap(normalized.components, [
    DATE_TIME,
  ]);
  const graph = componentOrder(normalized.components);
  const schemaResult = generateSchemas(
    normalized,
    componentNames,
    graph,
    options,
  );
  const clientResult = generateClient(
    normalized,
    componentNames,
    graph,
    options,
  );
  return {
    schemas: schemaResult.code,
    client: clientResult.code,
    warnings: [
      ...normalized.warnings,
      ...schemaResult.warnings,
      ...clientResult.warnings,
    ],
  };
};

export const generateFromOpenApi = async (
  input: string,
  options?: GenerateOptions,
): Promise<GenerateResult> => {
  const spec = await loadOpenApi(input);
  return generateFromSpec(spec, options);
};
