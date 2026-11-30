import {
  buildComponentNameMap,
  componentOrder,
  componentRefName,
  inferResponseKind,
  loadOpenApi,
  mergeAllOf,
  mergePatch,
  type NormalizedOperation,
  type NormalizedSpec,
  normalizeOpenApi,
  type OpenApiSchema,
  type OpenApiSpec,
  partitionResponses,
  type ResponseKind,
  responseMapKey,
  ZONELESS_DATE_TIME,
} from "./openapi.ts";
import {
  isSuccessStatus,
  quoteKey,
  toCamelIdentifier,
  toPascalIdentifier,
} from "./utils.ts";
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
 * Emit the client as an Effect SERVICE instead of a `makeClient(config)`
 * factory: a service class (`Context.Tag` on Effect 3, `Context.Service` on
 * Effect 4) with `make`/`layer`/`Default` statics that reads `HttpClient`
 * and `BunnyCredentials` from context and runs each operation through the
 * runtime package's `executeOperation`. No fetch, retry or timeout code is
 * generated — those belong to the caller's `HttpClient` layer.
 */
export type ServiceOptions = {
  /** Class / service name, e.g. `BunnyCore`. */
  name: string;
  /** Service tag identifier; defaults to the service name. */
  tagId?: string;
  /** Module the runtime helpers are imported from; defaults to the target's runtime package. */
  runtime?: string;
};

/** The Effect major the emitted code is written for. */
export type Target = "effect-v3" | "effect-v4";

export const targets: ReadonlyArray<Target> = ["effect-v3", "effect-v4"];

/**
 * How an OpenAPI `format` maps to a schema expression, with the TypeScript
 * text of the schema's `Type` and `Encoded` sides when known (a member of a
 * reference cycle needs them for its explicit annotation). A mapping given
 * as a bare expression has no type text and is typed `unknown` inside a
 * cycle, with a warning.
 */
export type FormatMapping = {
  readonly schema: string;
  readonly type?: string;
  readonly encoded?: string;
};

export type GenerateOptions = {
  /** Overrides of the target's format map, as expressions in that target's dialect. */
  formatMap?: Record<string, string | FormatMapping>;
  warnOnUnknownFormat?: boolean;
  service?: ServiceOptions;
  /** A JSON merge patch applied to the spec before generation (see `mergePatch`). */
  patch?: unknown;
  /** Defaults to `effect-v3`. `effect-v4` emits services only. */
  target?: Target;
};

/**
 * Everything the emitters spell differently per Effect major. They read from
 * this record and nothing else: a target-conditional inside a template is a
 * defect, because the next spelling difference would then hide in prose.
 */
type TargetSpec = {
  readonly httpModule: string;
  readonly runtimeModule: string;
  readonly formatMap: Record<string, FormatMapping>;
  /**
   * The `DateTimeZ` codec `schemas.ts` declares when a `date-time` is mapped
   * to it, and the names it needs from `effect` beside `Schema`.
   */
  readonly dateTimePrelude: {
    readonly imports: readonly string[];
    readonly text: string;
  };
  readonly integer: string;
  /** `enum` members, already JSON-encoded. */
  readonly literals: (values: string[]) => string;
  readonly union: (members: string[]) => string;
  readonly tuple: (elements: string[], rest?: string) => string;
  readonly record: (key: string, value: string) => string;
  /** A struct with named fields plus an index signature. */
  readonly structWithRest: (structLiteral: string, rest: string) => string;
  /** The explicit codec type of a cycle member. */
  readonly codec: (type: string, encoded: string) => string;
  /** The constraint and the `Type` projection behind the client's `SchemaType<S>` alias. */
  readonly anySchema: string;
  readonly typeOf: (schema: string) => string;
  readonly serviceClass: (
    name: string,
    shape: string,
    tagId: string,
  ) => string;
};

/**
 * Name of the codec `schemas.ts` exports for `date-time` values. It is not
 * `DateTime`, which `effect` exports as a module. Always reserved, so a
 * component of that name does not move the day a spec gains its first date.
 */
export const DATE_TIME_Z = "DateTimeZ";

const dateTimeDoc = `/**
 * \`date-time\` values: an ISO string on the wire, a \`Date\` in memory.
 * A date-time written without a zone (\`2026-11-18T10:00:00\`) is read as UTC,
 * where \`new Date\` reads local time: Bunny's API writes some that way and
 * means UTC. Every other string is parsed as \`new Date\` parses it.
 */`;

const dateTimeDecode =
  `(value) => new Date(${ZONELESS_DATE_TIME}.test(value) ? \`\${value}Z\` : value)`;

const effectV3: TargetSpec = {
  httpModule: "@effect/platform",
  runtimeModule: "@bunny.net/api-client-effect-runtime",
  formatMap: {
    uuid: { schema: "Schema.UUID", type: "string" },
    "date-time": { schema: DATE_TIME_Z, type: "Date", encoded: "string" },
    date: { schema: "Schema.Date", type: "Date", encoded: "string" },
    // A `format: binary` string is a file's bytes (an octet-stream body).
    binary: { schema: "Schema.Uint8ArrayFromSelf", type: "Uint8Array" },
  },
  // Onto ValidDateFromSelf, not DateFromSelf: an unparseable string must fail
  // to decode and an invalid Date must fail to encode, both typed.
  dateTimePrelude: {
    imports: [],
    text: `${dateTimeDoc}
export const ${DATE_TIME_Z} = Schema.transform(Schema.String, Schema.ValidDateFromSelf, {
  strict: true,
  decode: ${dateTimeDecode},
  encode: (date) => date.toISOString(),
}).annotations({
  identifier: "${DATE_TIME_Z}",
  description: "a string to be decoded into a Date",
});`,
  },
  integer: "Schema.Number.pipe(Schema.int())",
  literals: (values) => `Schema.Literal(${values.join(", ")})`,
  union: (members) => `Schema.Union(${members.join(", ")})`,
  tuple: (elements, rest) =>
    rest === undefined
      ? `Schema.Tuple(${elements.join(", ")})`
      : `Schema.Tuple([${elements.join(", ")}], ${rest})`,
  record: (key, value) => `Schema.Record({ key: ${key}, value: ${value} })`,
  structWithRest: (struct, rest) => `Schema.Struct(${struct}, ${rest})`,
  codec: (type, encoded) => `Schema.Schema<${type}, ${encoded}>`,
  anySchema: "Schema.Schema.Any",
  typeOf: (schema) => `Schema.Schema.Type<${schema}>`,
  serviceClass: (name, shape, tagId) =>
    `Context.Tag(${JSON.stringify(tagId)})<${name}, ${shape}>()`,
};

const effectV4: TargetSpec = {
  httpModule: "effect/http",
  runtimeModule: "@bunny.net/api-client-effect-v4-runtime",
  formatMap: {
    uuid: { schema: "Schema.String.check(Schema.isUUID())", type: "string" },
    "date-time": { schema: DATE_TIME_Z, type: "Date", encoded: "string" },
    date: { schema: "Schema.DateFromString", type: "Date", encoded: "string" },
    binary: { schema: "Schema.Uint8Array", type: "Uint8Array" },
  },
  dateTimePrelude: {
    imports: ["SchemaTransformation"],
    text: `${dateTimeDoc}
export const ${DATE_TIME_Z} = Schema.String.pipe(
  Schema.decodeTo(
    Schema.Date,
    SchemaTransformation.transform({
      decode: ${dateTimeDecode},
      encode: (date) => date.toISOString(),
    }),
  ),
);`,
  },
  integer: "Schema.Int",
  literals: (values) =>
    values.length === 1
      ? `Schema.Literal(${values[0]})`
      : `Schema.Literals([${values.join(", ")}])`,
  union: (members) => `Schema.Union([${members.join(", ")}])`,
  tuple: (elements, rest) =>
    rest === undefined
      ? `Schema.Tuple([${elements.join(", ")}])`
      : `Schema.TupleWithRest(Schema.Tuple([${
        elements.join(", ")
      }]), [${rest}])`,
  record: (key, value) => `Schema.Record(${key}, ${value})`,
  structWithRest: (struct, rest) =>
    `Schema.StructWithRest(Schema.Struct(${struct}), [${rest}])`,
  codec: (type, encoded) => `Schema.Codec<${type}, ${encoded}>`,
  anySchema: "Schema.Top",
  typeOf: (schema) => `${schema}["Type"]`,
  serviceClass: (name, shape, tagId) =>
    `Context.Service<${name}, ${shape}>()(${JSON.stringify(tagId)})`,
};

const targetSpecs: Record<Target, TargetSpec> = {
  "effect-v3": effectV3,
  "effect-v4": effectV4,
};

const resolveTarget = (target: Target | undefined): TargetSpec =>
  targetSpecs[target ?? "effect-v3"];

type SchemaContext = {
  componentNames: Map<string, string>;
  /** Component keys that take part in a reference cycle (declared with an explicit type, referenced through `Schema.suspend`). */
  cyclic: Set<string>;
  refPrefix: string;
  warnings: string[];
  formatMap: Record<string, FormatMapping>;
  warnOnUnknownFormat: boolean;
  target: TargetSpec;
  /** Set when an emitted expression names `DateTimeZ`; `schemas.ts` then declares it. */
  uses: { dateTimeZ: boolean };
};

/** Own entries only: a spec `format` named `constructor` or `__proto__` must not reach `Object.prototype`. */
const formatMapping = (
  context: SchemaContext,
  format: string,
): FormatMapping | undefined =>
  Object.hasOwn(context.formatMap, format)
    ? context.formatMap[format]
    : undefined;

const resolveFormatMap = (
  target: TargetSpec,
  options?: GenerateOptions,
): Record<string, FormatMapping> => ({
  ...target.formatMap,
  ...Object.fromEntries(
    Object.entries(options?.formatMap ?? {}).map((
      [format, mapping],
    ) => [format, typeof mapping === "string" ? { schema: mapping } : mapping]),
  ),
});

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

const indentLines = (value: string, indent = "  ") =>
  value
    .split("\n")
    .map((line) => `${indent}${line}`)
    .join("\n");

const addTrailingComma = (value: string) => {
  const lines = value.split("\n");
  if (lines.length === 0) return value;
  lines[lines.length - 1] = `${lines[lines.length - 1]},`;
  return lines.join("\n");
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

/** The `Type` or `Encoded` side of a cycle member's explicit annotation. */
type TypeSide = "Type" | "Encoded";

/**
 * The TypeScript type of a schema, for the members of a reference cycle:
 * their constant needs an explicit `Schema.Schema<Type, Encoded>` so the
 * compiler does not have to infer a type from its own initializer. Mirrors
 * what `Schema.Struct` & co. infer (readonly, `ReadonlyArray`, optional
 * keys as `?: T | undefined`); a mismatch is a type error in the output.
 */
const schemaToTypeText = (
  schema: OpenApiSchema | undefined,
  context: SchemaContext,
  side: TypeSide,
): string => {
  if (!schema) return "unknown";
  const recurse = (s: OpenApiSchema | undefined) =>
    schemaToTypeText(s, context, side);
  const nullable = (t: string) => (schema.nullable ? `${t} | null` : t);
  const literals = (values: Array<string | number | boolean | null>) =>
    values.map((v) => JSON.stringify(v)).join(" | ");

  if (schema.$ref) {
    const target = resolveRef(schema.$ref, context);
    if (!target) return "unknown";
    return nullable(
      target.cyclic
        ? (side === "Type" ? target.name : `${target.name}Encoded`)
        : `typeof ${target.name}.${side}`,
    );
  }
  if (schema.const !== undefined) return nullable(literals([schema.const]));
  if (schema.enum && schema.enum.length > 0) {
    return nullable(literals(schema.enum));
  }
  const members = schema.oneOf ?? schema.anyOf;
  if (members && members.length > 0) {
    return nullable(members.map(recurse).join(" | "));
  }
  if (schema.allOf && schema.allOf.length > 0) {
    const merged = mergeAllOf(schema.allOf);
    return merged ? nullable(recurse(merged)) : "unknown";
  }
  if (schema.if) {
    const branches = [schema.then, schema.else].filter(Boolean).map(recurse);
    return branches.length > 0 ? nullable(branches.join(" | ")) : "unknown";
  }
  if (Array.isArray(schema.type)) {
    const types = Array.from(new Set(schema.type));
    const hasNull = types.includes("null");
    const nonNull = types.filter((t) => t !== "null");
    if (nonNull.length === 0) return "null";
    const t = nonNull.map((type) =>
      recurse({ ...schema, type, nullable: false })
    ).join(" | ");
    return hasNull || schema.nullable ? `${t} | null` : t;
  }
  const mapped = schema.format
    ? formatMapping(context, schema.format)
    : undefined;
  if (mapped !== undefined) {
    if (mapped.type !== undefined) {
      return nullable(
        side === "Type" ? mapped.type : mapped.encoded ?? mapped.type,
      );
    }
    context.warnings.push(
      `Format ${schema.format} (${mapped.schema}) inside a reference cycle is typed as unknown; give it a type by hand.`,
    );
    return "unknown";
  }

  const type = schema.type;
  if (type === "string") return nullable("string");
  if (type === "number" || type === "integer") return nullable("number");
  if (type === "boolean") return nullable("boolean");
  if (type === "array" || schema.items) {
    const prefix = (schema.prefixItems ?? []).map(recurse);
    const items = schema.items;
    if (prefix.length > 0 || Array.isArray(items)) {
      if (Array.isArray(items)) {
        return nullable(`readonly [${items.map(recurse).join(", ")}]`);
      }
      const rest = items === false || items === undefined
        ? []
        : [`...Array<${items === true ? "unknown" : recurse(items)}>`];
      return nullable(`readonly [${[...prefix, ...rest].join(", ")}]`);
    }
    if (items === false) return nullable("readonly []");
    if (items === true || items === undefined) {
      return nullable("ReadonlyArray<unknown>");
    }
    return nullable(`ReadonlyArray<${recurse(items)}>`);
  }
  if (
    type === "object" || schema.properties ||
    schema.additionalProperties !== undefined || schema.patternProperties ||
    schema.propertyNames
  ) {
    const required = new Set(schema.required ?? []);
    const fields = Object.entries(schema.properties ?? {}).map(
      ([name, p]) =>
        required.has(name)
          ? `readonly ${quoteKey(name)}: ${recurse(p)}`
          : `readonly ${quoteKey(name)}?: ${recurse(p)} | undefined`,
    );
    const additional = schema.additionalProperties !== undefined
      ? schema.additionalProperties
      : schema.unevaluatedProperties;
    const extra = additional === false && !schema.patternProperties
      ? undefined
      : additional && additional !== true
      ? recurse(additional)
      : "unknown";
    if (extra !== undefined) fields.push(`readonly [x: string]: ${extra}`);
    return nullable(fields.length === 0 ? "{}" : `{ ${fields.join("; ")} }`);
  }
  if (type === "null") return "null";
  return "unknown";
};

const formatStruct = (
  target: TargetSpec,
  fields: string[],
  extra?: string,
) => {
  const formattedFields = fields.map((field) => {
    const indented = field.replace(/\n/g, "\n  ");
    return `  ${indented}`;
  });
  const objectLiteral = formattedFields.length === 0 ? "{}" : `{
${formattedFields.join(",\n")}
}`;
  if (extra) {
    return target.structWithRest(objectLiteral, extra);
  }
  return `Schema.Struct(${objectLiteral})`;
};

const schemaToExpression = (
  schema: OpenApiSchema | undefined,
  context: SchemaContext,
): string => {
  if (!schema) return "Schema.Unknown";

  const applyNullable = (
    expr: string,
  ) => (schema.nullable ? `Schema.NullOr(${expr})` : expr);

  if (schema.$ref) {
    const target = resolveRef(schema.$ref, context);
    if (!target) return "Schema.Unknown";
    // Components are declared dependencies-first, so a plain reference is
    // defined when read; only a cycle member needs the lazy, annotated form.
    return applyNullable(
      target.cyclic
        ? `Schema.suspend((): ${
          context.target.codec(target.name, `${target.name}Encoded`)
        } => ${target.name})`
        : target.name,
    );
  }

  if (schema.const !== undefined) {
    const base = `Schema.Literal(${JSON.stringify(schema.const)})`;
    return applyNullable(base);
  }

  if (schema.enum && schema.enum.length > 0) {
    const base = context.target.literals(
      schema.enum.map((value) => JSON.stringify(value)),
    );
    return applyNullable(base);
  }

  if (schema.oneOf && schema.oneOf.length > 0) {
    const members = schema.oneOf.map((member) =>
      schemaToExpression(member, context)
    );
    const base = context.target.union(members);
    return applyNullable(base);
  }

  if (schema.anyOf && schema.anyOf.length > 0) {
    const members = schema.anyOf.map((member) =>
      schemaToExpression(member, context)
    );
    const base = context.target.union(members);
    return applyNullable(base);
  }

  if (schema.allOf && schema.allOf.length > 0) {
    const merged = mergeAllOf(schema.allOf);
    if (!merged) {
      context.warnings.push(
        "allOf is only supported for inline object schemas.",
      );
      return "Schema.Unknown";
    }
    const base = schemaToExpression(merged, context);
    return applyNullable(base);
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
    if (thenExpr && elseExpr) {
      return applyNullable(context.target.union([thenExpr, elseExpr]));
    }
    if (thenExpr) return applyNullable(thenExpr);
    if (elseExpr) return applyNullable(elseExpr);
    return "Schema.Unknown";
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
    if (nonNull.length === 0) {
      return "Schema.Null";
    }
    const members = nonNull.map((type) =>
      schemaToExpression({ ...schema, type, nullable: false }, context)
    );
    const base = members.length === 1
      ? members[0]
      : context.target.union(members);
    return hasNull || schema.nullable ? `Schema.NullOr(${base})` : base;
  }

  const format = schema.format;
  const mappedFormat = format ? formatMapping(context, format) : undefined;
  if (mappedFormat) {
    // By name, as `openapi-zod` does for its `DateTime`: a `formatMap` entry
    // that maps another format to the codec is prefixed and declared too.
    if (mappedFormat.schema === DATE_TIME_Z) {
      context.uses.dateTimeZ = true;
      return applyNullable(`${context.refPrefix}${DATE_TIME_Z}`);
    }
    return applyNullable(mappedFormat.schema);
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
    const base = "Schema.String";
    return withFormatWarning(base);
  }

  if (type === "number") {
    const base = "Schema.Number";
    return withFormatWarning(base);
  }

  if (type === "integer") {
    const base = context.target.integer;
    return withFormatWarning(base);
  }

  if (type === "boolean") {
    const base = "Schema.Boolean";
    return withFormatWarning(base);
  }

  if (type === "array" || schema.items) {
    const prefixItems = schema.prefixItems ?? [];
    const prefixExpressions = prefixItems.map((item) =>
      schemaToExpression(item, context)
    );

    const items = schema.items;
    if (prefixExpressions.length > 0 || Array.isArray(items)) {
      if (Array.isArray(items)) {
        const tupleExpressions = items.map((item) =>
          schemaToExpression(item, context)
        );
        context.warnings.push(
          "Tuple array items are approximated with Schema.Tuple.",
        );
        const base = context.target.tuple(tupleExpressions);
        return withFormatWarning(base);
      }

      if (items === false) {
        const base = context.target.tuple(prefixExpressions);
        return withFormatWarning(base);
      }

      if (!items) {
        const base = context.target.tuple(prefixExpressions);
        return withFormatWarning(base);
      }

      if (items === true) {
        if (prefixExpressions.length === 0) {
          const base = "Schema.Array(Schema.Unknown)";
          return withFormatWarning(base);
        }
        const base = context.target.tuple(prefixExpressions, "Schema.Unknown");
        return withFormatWarning(base);
      }

      if (prefixExpressions.length === 0) {
        const base = `Schema.Array(${schemaToExpression(items, context)})`;
        return withFormatWarning(base);
      }

      const restSchema = schemaToExpression(items, context);
      const base = context.target.tuple(prefixExpressions, restSchema);
      return withFormatWarning(base);
    }

    if (items === false) {
      const base = context.target.tuple([]);
      return withFormatWarning(base);
    }

    if (items === true || items === undefined) {
      const base = "Schema.Array(Schema.Unknown)";
      return withFormatWarning(base);
    }

    const base = `Schema.Array(${schemaToExpression(items, context)})`;
    return withFormatWarning(base);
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
      const wrapped = required.has(name)
        ? expression
        : `Schema.optional(${expression})`;
      return `${quoteKey(name)}: ${wrapped}`;
    });

    const hasProperties = fields.length > 0;
    const keySchema = schema.propertyNames
      ? schemaToExpression(schema.propertyNames, context)
      : "Schema.String";
    if (schema.propertyNames && hasProperties) {
      context.warnings.push(
        "propertyNames is only enforced for additional properties in this generator.",
      );
    }

    const patternSchemas = schema.patternProperties
      ? Object.values(schema.patternProperties).map((patternSchema) =>
        schemaToExpression(patternSchema, context)
      )
      : [];
    if (patternSchemas.length > 0) {
      context.warnings.push(
        "patternProperties are approximated as additionalProperties without key pattern enforcement.",
      );
    }
    const patternUnion = patternSchemas.length === 0
      ? undefined
      : patternSchemas.length === 1
      ? patternSchemas[0]
      : context.target.union(patternSchemas);

    const additional = schema.additionalProperties !== undefined
      ? schema.additionalProperties
      : schema.unevaluatedProperties;
    if (schema.unevaluatedProperties !== undefined) {
      context.warnings.push(
        "unevaluatedProperties is approximated as additionalProperties.",
      );
    }
    const additionalSchema = additional === true
      ? "Schema.Unknown"
      : additional === false
      ? undefined
      : additional
      ? schemaToExpression(additional, context)
      : undefined;

    const recordValueSchemas: string[] = [];
    if (additionalSchema) recordValueSchemas.push(additionalSchema);
    if (patternUnion) recordValueSchemas.push(patternUnion);
    if (recordValueSchemas.length === 0 && additional === undefined) {
      recordValueSchemas.push("Schema.Unknown");
    }
    // `additionalProperties: false` (and no patternProperties) must NOT
    // produce an index signature: an empty `Schema.Union()` is `Never`,
    // which makes the struct reject every key. A plain Struct already
    // strips excess properties on decode, which is the closest match.
    const recordValue = recordValueSchemas.length === 0
      ? undefined
      : recordValueSchemas.includes("Schema.Unknown")
      ? "Schema.Unknown"
      : recordValueSchemas.length === 1
      ? recordValueSchemas[0]
      : context.target.union(recordValueSchemas);

    if (!hasProperties && recordValue) {
      const base = context.target.record(keySchema, recordValue);
      return withFormatWarning(base);
    }

    const recordExpr = recordValue
      ? context.target.record(keySchema, recordValue)
      : undefined;
    const base = formatStruct(context.target, fields, recordExpr);
    return withFormatWarning(base);
  }

  if (type === "null") {
    return "Schema.Null";
  }

  return "Schema.Unknown";
};

const buildParamStruct = (
  params: { name: string; required: boolean; schema?: OpenApiSchema }[],
  context: SchemaContext,
) => {
  if (params.length === 0) return undefined;
  const fields = params.map((param) => {
    const expression = schemaToExpression(param.schema, context);
    const wrapped = param.required
      ? expression
      : `Schema.optional(${expression})`;
    return `${quoteKey(param.name)}: ${wrapped}`;
  });
  return formatStruct(context.target, fields);
};

const generateSchemas = (
  spec: NormalizedSpec,
  componentNames: Map<string, string>,
  graph: { order: string[]; cyclic: Set<string> },
  options: GenerateOptions | undefined,
  /** Whether `client.ts` names `Schemas.DateTimeZ` (a parameter, an inline response). */
  clientUsesDateTimeZ: boolean,
) => {
  const warnings: string[] = [];
  const target = resolveTarget(options?.target);
  const context: SchemaContext = {
    componentNames,
    cyclic: graph.cyclic,
    refPrefix: "",
    warnings,
    formatMap: resolveFormatMap(target, options),
    warnOnUnknownFormat: options?.warnOnUnknownFormat ?? true,
    target,
    uses: { dateTimeZ: clientUsesDateTimeZ },
  };
  const sourceFile = createSourceFile("schemas.ts");

  const effectImport = sourceFile.addImportDeclaration({
    namedImports: ["Schema"],
    moduleSpecifier: "effect",
  });

  // The type emitter walks the same schemas; its warnings would be duplicates.
  const typeContext: SchemaContext = { ...context, warnings: [] };
  for (const key of graph.order) {
    const name = componentNames.get(key);
    if (!name) continue;
    const schema = spec.components[key];
    const expression = schemaToExpression(schema, context);
    if (graph.cyclic.has(key)) {
      sourceFile.addTypeAlias({
        isExported: true,
        name,
        type: schemaToTypeText(schema, typeContext, "Type"),
      });
      sourceFile.addTypeAlias({
        isExported: true,
        name: `${name}Encoded`,
        type: schemaToTypeText(schema, typeContext, "Encoded"),
      });
      sourceFile.addVariableStatement({
        isExported: true,
        declarationKind: VariableDeclarationKind.Const,
        declarations: [{
          name,
          type: target.codec(name, `${name}Encoded`),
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
      type: `typeof ${name}.Type`,
    });
  }

  // Declared only when something names it, in either file: a spec without
  // dates (or with `date-time` overridden) gets no prelude and no extra import.
  if (context.uses.dateTimeZ) {
    effectImport.addNamedImports([...target.dateTimePrelude.imports]);
    sourceFile.insertStatements(1, `\n${target.dateTimePrelude.text}`);
  }

  return { code: getSourceText(sourceFile), warnings };
};

type GroupedOperations = Map<string, NormalizedOperation[]>;

const groupOperationsByTag = (
  operations: NormalizedOperation[],
): GroupedOperations => {
  const groups = new Map<string, NormalizedOperation[]>();
  for (const operation of operations) {
    const tag = operation.tags[0] ?? "default";
    const existing = groups.get(tag) ?? [];
    existing.push(operation);
    groups.set(tag, existing);
  }
  return groups;
};

const generateClient = (
  spec: NormalizedSpec,
  componentNames: Map<string, string>,
  graph: { cyclic: Set<string> },
  options?: GenerateOptions,
) => {
  const warnings: string[] = [];
  const target = resolveTarget(options?.target);
  const context: SchemaContext = {
    componentNames,
    cyclic: graph.cyclic,
    refPrefix: "Schemas.",
    warnings,
    formatMap: resolveFormatMap(target, options),
    warnOnUnknownFormat: options?.warnOnUnknownFormat ?? true,
    target,
    uses: { dateTimeZ: false },
  };
  const service = options?.service;
  const sourceFile = createSourceFile("client.ts");
  if (service) {
    sourceFile.addImportDeclaration({
      namedImports: ["Context", "Effect", "Layer", "Schema"],
      moduleSpecifier: "effect",
    });
    sourceFile.addImportDeclaration({
      namedImports: ["HttpClient"],
      moduleSpecifier: target.httpModule,
    });
    sourceFile.addImportDeclaration({
      namedImports: [
        "BunnyCredentials",
        "executeOperation",
        { name: "BunnyClientError", isTypeOnly: true },
        { name: "ClientContext", isTypeOnly: true },
        { name: "ClientOptions", isTypeOnly: true },
        { name: "OperationDescriptor", isTypeOnly: true },
        { name: "OperationFailure", isTypeOnly: true },
        { name: "ResponseUnion", isTypeOnly: true },
        ...(Object.keys(spec.securitySchemes).length > 0
          ? [{ name: "SecurityScheme", isTypeOnly: true }]
          : []),
      ],
      moduleSpecifier: service.runtime ?? target.runtimeModule,
    });
  } else {
    sourceFile.addImportDeclaration({
      namedImports: ["Effect", "Schema", "Schedule"],
      moduleSpecifier: "effect",
    });
  }
  sourceFile.addImportDeclaration({
    namespaceImport: "Schemas",
    // ".ts" so the generated pair is directly consumable under Deno;
    // Node consumers would need allowImportingTsExtensions anyway since
    // this workspace ships TS sources, not transpiled JS.
    moduleSpecifier: "./schemas.ts",
  });

  const addTypeAlias = (name: string, type: string, isExported = false) => {
    sourceFile.addTypeAlias({ name, type, isExported });
  };
  const addConst = (name: string, initializer: string, isExported = false) => {
    sourceFile.addVariableStatement({
      isExported,
      declarationKind: VariableDeclarationKind.Const,
      declarations: [{ name, initializer }],
    });
  };
  const addFunction = (options: {
    name: string;
    parameters?: { name: string; type?: string }[];
    typeParameters?: string[];
    returnType?: string;
    statements: string[];
    isExported?: boolean;
  }) => {
    sourceFile.addFunction({
      name: options.name,
      parameters: options.parameters ?? [],
      typeParameters: options.typeParameters,
      returnType: options.returnType,
      statements: options.statements,
      isExported: options.isExported ?? false,
    });
  };

  // When every operation carries a spec-provided server URL, callers
  // don't need to supply one — `baseUrl` becomes an optional override
  // (config wins over the spec default). Otherwise it stays required.
  const allOpsHaveBaseUrl = spec.operations.length > 0 &&
    spec.operations.every((operation) => operation.baseUrl !== undefined);

  addTypeAlias(`SchemaType<S extends ${target.anySchema}>`, target.typeOf("S"));
  if (!service) {
    addTypeAlias(
      "ClientConfig",
      `{
  baseUrl${allOpsHaveBaseUrl ? "?" : ""}: string
  headers?: Record<string, string>
  fetch?: typeof fetch
  auth?: AuthConfig
  interceptors?: Interceptors
  timeoutMs?: number
  retry?: RetryConfig
}`,
      true,
    );
    addTypeAlias(
      "OperationConfig",
      `ClientConfig & {
  baseUrl?: string
}`,
      true,
    );
    addTypeAlias(
      "SecurityScheme",
      [
        '| { type: "http"; scheme: "bearer" | "basic"; description?: string }',
        '| { type: "apiKey"; in: "header" | "query" | "cookie"; name: string; description?: string }',
        '| { type: "oauth2"; flows: unknown; description?: string }',
        '| { type: "openIdConnect"; openIdConnectUrl: string; description?: string }',
      ].join("\n"),
      true,
    );
    addTypeAlias("RetryPredicate", "(error: unknown) => boolean", true);
    addTypeAlias(
      "RetryConfig",
      `{
  times: number
  delayMs?: number
  while?: RetryPredicate
}`,
      true,
    );
    addTypeAlias(
      "AuthConfig",
      [
        '| { type: "bearer"; token: string }',
        '| { type: "basic"; username: string; password: string }',
        '| { type: "apiKey"; in: "header" | "query"; name: string; value: string }',
      ].join("\n"),
      true,
    );
    addTypeAlias(
      "RequestContext",
      `{
  url: string
  method: string
  headers: Record<string, string>
  body?: BodyInit
}`,
      true,
    );
    addTypeAlias(
      "RequestInterceptor",
      "(request: RequestContext) => Effect.Effect<RequestContext, unknown, never>",
      true,
    );
    addTypeAlias(
      "ResponseInterceptor",
      "(response: Response, request: RequestContext) => Effect.Effect<Response, unknown, never>",
      true,
    );
    addTypeAlias(
      "Interceptors",
      `{
  request?: RequestInterceptor[]
  response?: ResponseInterceptor[]
}`,
      true,
    );
    addTypeAlias(
      "ClientError",
      [
        '| { _tag: "InputError"; error: unknown }',
        '| { _tag: "RequestError"; error: unknown }',
        '| { _tag: "ResponseError"; error: unknown }',
        '| { _tag: "ResponseDecodeError"; status: number; error: unknown }',
        '| { _tag: "InterceptorError"; stage: "request" | "response"; error: unknown }',
        '| { _tag: "TimeoutError"; timeoutMs: number }',
      ].join("\n"),
      true,
    );
    addTypeAlias(
      "ResponseKind",
      '"json" | "text" | "empty" | "binary" | "stream"',
    );
    addTypeAlias("StreamValue", "ReadableStream<Uint8Array> | null");
    addTypeAlias("BinaryValue", "ArrayBuffer");
    addTypeAlias(
      "ResponseEntry",
      "{ schema: Schema.Schema.Any; kind: ResponseKind }",
    );
    addTypeAlias(
      "ResponseValue<T extends ResponseEntry>",
      'T["kind"] extends "stream" ? StreamValue : T["kind"] extends "binary" ? BinaryValue : SchemaType<T["schema"]>',
    );
    addTypeAlias("ResponseSpec", "Record<string, ResponseEntry>");
    addTypeAlias(
      "ResponseUnion<T extends ResponseSpec>",
      `{
  [K in keyof T]: K extends \"default\"
    ? { status: number; value: ResponseValue<T[K]> }
    : K extends \`\${infer N extends number}\`
      ? { status: N; value: ResponseValue<T[K]> }
      : K extends number
        ? { status: K; value: ResponseValue<T[K]> }
        : { status: number; value: ResponseValue<T[K]> }
}[keyof T]`,
    );
    addTypeAlias(
      "HttpError<T extends ResponseSpec>",
      `{ _tag: \"HttpError\"; response: ResponseUnion<T> }`,
      true,
    );
    addTypeAlias(
      "ErrorChannel<T extends ResponseSpec | undefined>",
      "HttpError<Exclude<T, undefined>>",
    );
  }

  // Export security schemes from spec
  const securitySchemeEntries = Object.entries(spec.securitySchemes);
  if (securitySchemeEntries.length > 0) {
    const securityFields = securitySchemeEntries
      .map(([name, scheme]) =>
        `  ${quoteKey(name)}: ${JSON.stringify(scheme)} as SecurityScheme`
      )
      .join(",\n");
    addConst(
      "securitySchemes",
      `{
${securityFields}
} as const`,
      true,
    );
  } else {
    addConst("securitySchemes", "{} as const", true);
  }

  if (!service) {
    addFunction({
      name: "resolveFetch",
      parameters: [{ name: "custom?", type: "typeof fetch" }],
      returnType: "typeof fetch",
      statements: [
        "if (custom) return custom",
        'if (typeof fetch === "function") return fetch',
        'throw new Error("fetch is not available in this runtime")',
      ],
    });
    addFunction({
      name: "trimSlash",
      parameters: [{ name: "value", type: "string" }],
      returnType: "string",
      statements: ['return value.replace(/\\/+$/, "")'],
    });
    addFunction({
      name: "encodeQuery",
      parameters: [{ name: "query?", type: "Record<string, unknown>" }],
      returnType: "string",
      statements: [
        'if (!query) return ""',
        "const params = new URLSearchParams()",
        "for (const [key, value] of Object.entries(query)) {",
        "  if (value === undefined) continue",
        "  if (Array.isArray(value)) {",
        "    for (const item of value) {",
        "      if (item === undefined) continue",
        "      params.append(key, String(item))",
        "    }",
        "    continue",
        "  }",
        "  params.append(key, String(value))",
        "}",
        "const qs = params.toString()",
        'return qs ? `?${qs}` : ""',
      ],
    });
    addFunction({
      name: "buildUrl",
      parameters: [
        { name: "baseUrl", type: "string" },
        { name: "path", type: "string" },
        { name: "pathParams?", type: "Record<string, unknown>" },
        { name: "query?", type: "Record<string, unknown>" },
      ],
      returnType: "string",
      statements: [
        "const resolvedPath = path.replace(/\\{([^}]+)\\}/g, (_match, key) => {",
        "  const raw = pathParams?.[key]",
        "  if (raw === undefined || raw === null) {",
        "    throw new Error(`Missing path param: ${key}`)",
        "  }",
        "  return encodeURIComponent(String(raw))",
        "})",
        "const base = trimSlash(baseUrl)",
        'const url = `${base}${resolvedPath.startsWith("/") ? "" : "/"}${resolvedPath}`',
        "return `${url}${encodeQuery(query)}`",
      ],
    });
    addFunction({
      name: "encodeBasicAuth",
      parameters: [
        { name: "username", type: "string" },
        { name: "password", type: "string" },
      ],
      returnType: "string",
      statements: [
        "const raw = `${username}:${password}`",
        // Untyped globalThis lookup so the emitted code type-checks in
        // runtimes without Node type definitions (Deno, workers).
        "const nodeBuffer = (globalThis as { Buffer?: { from(input: string): { toString(encoding: string): string } } }).Buffer",
        "if (nodeBuffer) {",
        '  return nodeBuffer.from(raw).toString("base64")',
        "}",
        'if (typeof btoa === "function") {',
        "  return btoa(raw)",
        "}",
        'throw new Error("Basic auth encoding is not available in this runtime")',
      ],
    });
    addFunction({
      name: "applyAuth",
      parameters: [
        { name: "auth", type: "AuthConfig | undefined" },
        { name: "headers", type: "Record<string, string>" },
        { name: "query?", type: "Record<string, unknown>" },
      ],
      returnType:
        "{ headers: Record<string, string>; query?: Record<string, unknown> }",
      statements: [
        "if (!auth) return { headers, query }",
        "const nextHeaders: Record<string, string> = { ...headers }",
        "let nextQuery = query ? { ...query } : undefined",
        'if (auth.type === "bearer") {',
        "  nextHeaders.authorization = `Bearer ${auth.token}`",
        '} else if (auth.type === "basic") {',
        "  nextHeaders.authorization = `Basic ${encodeBasicAuth(auth.username, auth.password)}`",
        '} else if (auth.type === "apiKey") {',
        '  if (auth.in === "header") {',
        "    nextHeaders[auth.name] = auth.value",
        "  } else {",
        "    nextQuery = { ...(nextQuery ?? {}), [auth.name]: auth.value }",
        "  }",
        "}",
        "return { headers: nextHeaders, query: nextQuery }",
      ],
    });
    addFunction({
      name: "applyRequestInterceptors",
      parameters: [
        { name: "request", type: "RequestContext" },
        { name: "interceptors?", type: "RequestInterceptor[]" },
      ],
      returnType: "Effect.Effect<RequestContext, ClientError, never>",
      statements: [
        "return (interceptors ?? []).reduce<Effect.Effect<RequestContext, ClientError, never>>(",
        "  (effect, interceptor) =>",
        "    effect.pipe(",
        "      Effect.flatMap((current) => interceptor(current)),",
        '      Effect.mapError((error) => ({ _tag: "InterceptorError" as const, stage: "request" as const, error }))',
        "    ),",
        "  Effect.succeed(request)",
        ")",
      ],
    });
    addFunction({
      name: "applyResponseInterceptors",
      parameters: [
        { name: "response", type: "Response" },
        { name: "request", type: "RequestContext" },
        { name: "interceptors?", type: "ResponseInterceptor[]" },
      ],
      returnType: "Effect.Effect<Response, ClientError, never>",
      statements: [
        "return (interceptors ?? []).reduce<Effect.Effect<Response, ClientError, never>>(",
        "  (effect, interceptor) =>",
        "    effect.pipe(",
        "      Effect.flatMap((current) => interceptor(current, request)),",
        '      Effect.mapError((error) => ({ _tag: "InterceptorError" as const, stage: "response" as const, error }))',
        "    ),",
        "  Effect.succeed(response)",
        ")",
      ],
    });
    addFunction({
      name: "isRetryableStatus",
      parameters: [{ name: "status", type: "number" }],
      returnType: "boolean",
      statements: [
        "return status === 408 || status === 429 || (status >= 500 && status < 600)",
      ],
    });
    addFunction({
      name: "defaultRetryPredicate",
      parameters: [{ name: "error", type: "unknown" }],
      returnType: "boolean",
      statements: [
        'if (!error || typeof error !== "object") return false',
        "const tagged = error as { _tag?: string; response?: { status?: number } }",
        'if (tagged._tag === "RequestError" || tagged._tag === "ResponseError") return true',
        'if (tagged._tag === "TimeoutError") return true',
        'if (tagged._tag === "HttpError") {',
        "  const status = tagged.response?.status",
        '  return typeof status === "number" && isRetryableStatus(status)',
        "}",
        "return false",
      ],
    });
    addFunction({
      name: "applyRetry",
      typeParameters: ["A", "E", "R"],
      parameters: [
        { name: "effect", type: "Effect.Effect<A, E, R>" },
        { name: "retry?", type: "RetryConfig" },
      ],
      returnType: "Effect.Effect<A, E, R>",
      statements: [
        "return retry",
        "  ? effect.pipe(",
        "      Effect.retry({",
        "        times: retry.times,",
        "        while: retry.while ?? defaultRetryPredicate,",
        "        schedule: retry.delayMs ? Schedule.fixed(retry.delayMs) : undefined",
        "      })",
        "    )",
        "  : effect",
      ],
    });
    addFunction({
      name: "applyTimeout",
      typeParameters: ["A", "E", "R"],
      parameters: [
        { name: "effect", type: "Effect.Effect<A, E, R>" },
        { name: "timeoutMs?", type: "number" },
      ],
      returnType: "Effect.Effect<A, E | ClientError, R>",
      statements: [
        "return timeoutMs === undefined",
        "  ? effect",
        "  : effect.pipe(",
        "      Effect.timeoutFail({",
        "        duration: timeoutMs,",
        '        onTimeout: () => ({ _tag: "TimeoutError" as const, timeoutMs })',
        "      })",
        "    )",
      ],
    });
    addFunction({
      name: "applyResilience",
      typeParameters: ["A", "E", "R"],
      parameters: [
        { name: "effect", type: "Effect.Effect<A, E, R>" },
        { name: "config", type: "ClientConfig" },
      ],
      returnType: "Effect.Effect<A, E | ClientError, R>",
      statements: [
        "return applyRetry(applyTimeout(effect, config.timeoutMs), config.retry)",
      ],
    });
    addFunction({
      name: "mergeHeaders",
      parameters: [
        { name: "base?", type: "Record<string, string>" },
        { name: "extra?", type: "Record<string, string>" },
        { name: "contentType?", type: "string" },
        { name: "hasBody?", type: "boolean" },
      ],
      returnType: "Record<string, string>",
      statements: [
        "const headers: Record<string, string> = { ...(base ?? {}), ...(extra ?? {}) }",
        'if (hasBody && contentType && !contentType.toLowerCase().includes("multipart/form-data")) {',
        '  headers["content-type"] = contentType',
        "}",
        "return headers",
      ],
    });
    addFunction({
      name: "encodeFormData",
      parameters: [{ name: "body", type: "unknown" }],
      returnType: "FormData",
      statements: [
        'if (typeof FormData === "undefined") {',
        '  throw new Error("FormData is not available in this runtime")',
        "}",
        "if (body instanceof FormData) return body",
        'if (!body || typeof body !== "object" || Array.isArray(body)) {',
        '  throw new Error("multipart/form-data body must be an object")',
        "}",
        "const form = new FormData()",
        "for (const [key, value] of Object.entries(body as Record<string, unknown>)) {",
        "  if (value === undefined) continue",
        "  if (Array.isArray(value)) {",
        "    for (const item of value) {",
        "      if (item === undefined) continue",
        "      if (item === null) {",
        '        form.append(key, "")',
        "        continue",
        "      }",
        '      if (typeof Blob !== "undefined" && item instanceof Blob) {',
        "        form.append(key, item)",
        "        continue",
        "      }",
        '      if (typeof item === "object") {',
        "        form.append(key, JSON.stringify(item))",
        "        continue",
        "      }",
        "      form.append(key, String(item))",
        "    }",
        "    continue",
        "  }",
        "  if (value === null) {",
        '    form.append(key, "")',
        "    continue",
        "  }",
        '  if (typeof Blob !== "undefined" && value instanceof Blob) {',
        "    form.append(key, value)",
        "    continue",
        "  }",
        '  if (typeof value === "object") {',
        "    form.append(key, JSON.stringify(value))",
        "    continue",
        "  }",
        "  form.append(key, String(value))",
        "}",
        "return form",
      ],
    });
    addFunction({
      name: "encodeBody",
      parameters: [
        { name: "body", type: "unknown" },
        { name: "contentType?", type: "string" },
      ],
      returnType: "BodyInit | undefined",
      statements: [
        "if (body === undefined) return undefined",
        "const normalized = contentType?.toLowerCase()",
        'if (normalized && normalized.includes("multipart/form-data")) {',
        "  return encodeFormData(body)",
        "}",
        'if (!normalized || normalized.includes("application/json")) {',
        "  return JSON.stringify(body)",
        "}",
        'if (normalized.startsWith("text/")) {',
        "  return String(body)",
        "}",
        "return JSON.stringify(body)",
      ],
    });
    addFunction({
      name: "executeRequest",
      parameters: [
        { name: "fetcher", type: "typeof fetch" },
        { name: "method", type: "string" },
        { name: "url", type: "string" },
        { name: "headers", type: "Record<string, string>" },
        { name: "body?", type: "BodyInit" },
      ],
      returnType: "Effect.Effect<Response, ClientError, unknown>",
      statements: [
        "return Effect.tryPromise({",
        "  try: () => fetcher(url, { method, headers, body }),",
        '  catch: (error) => ({ _tag: "RequestError" as const, error })',
        "})",
      ],
    });
    addFunction({
      name: "decodeInput",
      typeParameters: ["S extends Schema.Schema.Any"],
      parameters: [
        { name: "schema", type: "S" },
        { name: "input", type: "unknown" },
      ],
      returnType: "Effect.Effect<Schema.Schema.Type<S>, ClientError, unknown>",
      statements: [
        "return Schema.decodeUnknown(schema)(input).pipe(",
        '  Effect.mapError((error) => ({ _tag: "InputError" as const, error }))',
        ")",
      ],
    });
    addFunction({
      name: "tryParseJson",
      parameters: [{ name: "text", type: "string | undefined" }],
      returnType: "unknown",
      statements: [
        'if (text === undefined || text === "") return undefined',
        "try {",
        "  return JSON.parse(text)",
        "} catch {",
        "  return text",
        "}",
      ],
    });
    addFunction({
      name: "decodeResponse",
      typeParameters: [
        "TSuccess extends ResponseSpec",
        "TError extends ResponseSpec | undefined",
      ],
      parameters: [
        { name: "response", type: "Response" },
        { name: "successSpec", type: "TSuccess" },
        { name: "errorSpec?", type: "TError" },
      ],
      returnType:
        "Effect.Effect<ResponseUnion<TSuccess>, ClientError | ErrorChannel<TError>, unknown>",
      statements: [
        "return Effect.tryPromise({",
        "  try: async () => {",
        "    const successEntry =",
        "      (successSpec as Record<string, ResponseEntry>)[response.status] ?? successSpec.default",
        "    const errorEntry =",
        "      errorSpec ? (errorSpec as Record<string, ResponseEntry>)[response.status] ?? errorSpec.default : undefined",
        "    const entry = successEntry ?? errorEntry",
        "    if (!entry) {",
        "      throw new Error(`Unexpected status: ${response.status}`)",
        "    }",
        "    let raw: unknown = undefined",
        '    if (entry.kind === "empty" && !successEntry) {',
        "      // An error declared without content: its body, parsed when it is JSON;",
        "      // dropped below when its schema rejects it.",
        "      raw = tryParseJson(await response.text().catch(() => undefined))",
        '    } else if (entry.kind === "json") {',
        "      raw = await response.json()",
        '    } else if (entry.kind === "text") {',
        "      raw = await response.text()",
        '    } else if (entry.kind === "binary") {',
        "      raw = await response.arrayBuffer()",
        '    } else if (entry.kind === "stream") {',
        "      raw = response.body",
        "    }",
        "    return { status: response.status, schema: entry.schema, raw, isError: !successEntry, kind: entry.kind }",
        "  },",
        '  catch: (error) => ({ _tag: "ResponseError" as const, error })',
        "}).pipe(",
        "  Effect.flatMap(({ status, schema, raw, isError, kind }) =>",
        '    (kind === "stream" || kind === "binary")',
        "      ? (() => {",
        "          const decoded = { status, value: raw }",
        "          return isError",
        '            ? Effect.fail({ _tag: "HttpError" as const, response: decoded as ResponseUnion<Exclude<TError, undefined>> })',
        "            : Effect.succeed(decoded as ResponseUnion<TSuccess>)",
        "        })()",
        "      : Schema.decodeUnknown(schema)(raw).pipe(",
        "          Effect.map((value) => ({ status, value })),",
        '          Effect.mapError((error) => ({ _tag: "ResponseDecodeError" as const, status, error })),',
        '          (decoding) => kind === "empty" && isError',
        "            ? Effect.orElseSucceed(decoding, () => ({ status, value: undefined }))",
        "            : decoding",
        "        ).pipe(",
        "          Effect.flatMap((decoded) =>",
        "            isError",
        '              ? Effect.fail({ _tag: "HttpError" as const, response: decoded as ResponseUnion<Exclude<TError, undefined>> })',
        "              : Effect.succeed(decoded as ResponseUnion<TSuccess>)",
        "          )",
        "        )",
        "  )",
        ")",
      ],
    });
  }

  type OperationInfo = {
    opName: string;
    tag: string;
    hasInput: boolean;
    inputSchemaName?: string;
    successMapName: string;
    errorMapName?: string;
    responseTypeName: string;
    effectBody: string;
    descriptorName: string;
    successTypeName: string;
    failureTypeName: string;
  };

  const operationInfos: OperationInfo[] = [];

  for (const operation of spec.operations) {
    const opName = toCamelIdentifier(operation.id);
    const opPascal = toPascalIdentifier(operation.id);
    const inputSchemaName = `${opPascal}Input`;
    const responseTypeName = `${opPascal}Response`;

    const pathSchema = buildParamStruct(operation.params.path, context);
    const querySchema = buildParamStruct(operation.params.query, context);
    const headerSchema = buildParamStruct(operation.params.header, context);
    const bodySchema = operation.requestBody
      ? schemaToExpression(operation.requestBody.schema, context)
      : undefined;

    const queryRequired = operation.params.query.some((param) =>
      param.required
    );
    const headerRequired = operation.params.header.some((param) =>
      param.required
    );
    const bodyRequired = Boolean(operation.requestBody?.required);

    const inputFields: string[] = [];
    if (pathSchema) inputFields.push(`path: ${pathSchema}`);
    if (querySchema) {
      inputFields.push(
        `query: ${
          queryRequired ? querySchema : `Schema.optional(${querySchema})`
        }`,
      );
    }
    if (headerSchema) {
      inputFields.push(
        `headers: ${
          headerRequired ? headerSchema : `Schema.optional(${headerSchema})`
        }`,
      );
    }
    if (bodySchema) {
      inputFields.push(
        `body: ${bodyRequired ? bodySchema : `Schema.optional(${bodySchema})`}`,
      );
    }

    const hasInput = inputFields.length > 0;
    if (hasInput) {
      addConst(inputSchemaName, formatStruct(target, inputFields), true);
      addTypeAlias(
        inputSchemaName,
        `SchemaType<typeof ${inputSchemaName}>`,
        true,
      );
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
      // (Bunny's API does, with its error shapes); the runtimes read it, so its
      // type admits it. A success
      // without content has nothing to read.
      const expression = kind === "empty"
        ? isSuccessStatus(response.status)
          ? "Schema.Undefined"
          : "Schema.Unknown"
        : response.schema
        ? schemaToExpression(response.schema, context)
        : "Schema.Undefined";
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
        return `  ${
          quoteKey(key)
        }: { schema: ${entry.name}, kind: \"${entry.kind}\" },`;
      }).join("\n");

    const successMapName = `${opPascal}SuccessSchemas`;
    addConst(
      successMapName,
      successSchemaNames.length === 0 ? "{} as const" : `{
${mapEntries(successSchemaNames)}
} as const`,
    );

    const errorMapName = `${opPascal}ErrorSchemas`;
    if (errorSchemaNames.length > 0) {
      addConst(
        errorMapName,
        `{
${mapEntries(errorSchemaNames)}
} as const`,
      );
    }

    const successTypeName = `${opPascal}Success`;
    const errorTypeName = `${opPascal}Error`;
    addTypeAlias(
      successTypeName,
      `ResponseUnion<typeof ${successMapName}>`,
      true,
    );

    if (errorSchemaNames.length > 0) {
      addTypeAlias(
        errorTypeName,
        `ResponseUnion<typeof ${errorMapName}>`,
        true,
      );
    } else {
      addTypeAlias(errorTypeName, "never", true);
    }

    addTypeAlias(
      responseTypeName,
      `${successTypeName} | ${errorTypeName}`,
      true,
    );

    const failureTypeName = `${opPascal}Failure`;
    if (errorSchemaNames.length > 0) {
      addTypeAlias(
        failureTypeName,
        service
          ? `OperationFailure<typeof ${errorMapName}>`
          : `HttpError<typeof ${errorMapName}>`,
        true,
      );
    } else {
      addTypeAlias(failureTypeName, "never", true);
    }

    const descriptorName = `${opName}Operation`;
    if (service) {
      // `security` is the first alternative, which is all a runtime older
      // than `securityAlternatives` reads; the full list goes beside it, on
      // one line, only when there is more than one.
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
        ...(errorSchemaNames.length > 0 ? [`error: ${errorMapName}`] : []),
      ];
      const descriptorType = errorSchemaNames.length > 0
        ? `OperationDescriptor<typeof ${successMapName}, typeof ${errorMapName}>`
        : `OperationDescriptor<typeof ${successMapName}>`;
      sourceFile.addVariableStatement({
        declarationKind: VariableDeclarationKind.Const,
        declarations: [{
          name: descriptorName,
          type: descriptorType,
          initializer: `{\n${
            descriptorFields.map((f) => `  ${f},`).join("\n")
          }\n}`,
        }],
      });
      operationInfos.push({
        opName,
        tag: operation.tags[0] ?? "default",
        hasInput,
        inputSchemaName: hasInput ? inputSchemaName : undefined,
        successMapName,
        errorMapName: errorSchemaNames.length > 0 ? errorMapName : undefined,
        responseTypeName,
        effectBody: "",
        descriptorName,
        successTypeName,
        failureTypeName,
      });
      continue;
    }

    const pathArg = pathSchema ? "decoded.path" : "undefined";
    const queryArg = querySchema ? "decoded.query" : "undefined";
    const headerArg = headerSchema ? "decoded.headers" : "undefined";
    const bodyArg = bodySchema ? "decoded.body" : "undefined";
    const contentType = bodySchema
      ? JSON.stringify(operation.requestBody?.contentType ?? "application/json")
      : "undefined";
    const decodeResponseCall = errorSchemaNames.length > 0
      ? `decodeResponse(response, ${successMapName}, ${errorMapName})`
      : `decodeResponse(response, ${successMapName})`;

    const requestSetupLines: string[] = [];
    // Caller config takes precedence over the spec's server URL —
    // essential for pointing a generated client at a staging host.
    const baseUrlExpression = operation.baseUrl && allOpsHaveBaseUrl
      ? `(config.baseUrl ?? ${JSON.stringify(operation.baseUrl)})`
      : "config.baseUrl";
    if (bodySchema) {
      requestSetupLines.push(`const hasBody = ${bodyArg} !== undefined`);
      requestSetupLines.push(
        `const body = encodeBody(${bodyArg}, ${contentType})`,
      );
      requestSetupLines.push(
        `const baseHeaders = mergeHeaders(config.headers, ${headerArg}, ${contentType}, hasBody)`,
      );
      requestSetupLines.push(
        `const auth = applyAuth(config.auth, baseHeaders, ${queryArg})`,
      );
      requestSetupLines.push(
        `const url = buildUrl(${baseUrlExpression}, ${
          JSON.stringify(operation.path)
        }, ${pathArg}, auth.query)`,
      );
      requestSetupLines.push(
        `const request: RequestContext = { url, method: ${
          JSON.stringify(
            operation.method.toUpperCase(),
          )
        }, headers: auth.headers, body }`,
      );
    } else {
      requestSetupLines.push(
        `const baseHeaders = mergeHeaders(config.headers, ${headerArg})`,
      );
      requestSetupLines.push(
        `const auth = applyAuth(config.auth, baseHeaders, ${queryArg})`,
      );
      requestSetupLines.push(
        `const url = buildUrl(${baseUrlExpression}, ${
          JSON.stringify(operation.path)
        }, ${pathArg}, auth.query)`,
      );
      requestSetupLines.push(
        `const request: RequestContext = { url, method: ${
          JSON.stringify(
            operation.method.toUpperCase(),
          )
        }, headers: auth.headers }`,
      );
    }

    const requestPipeline = [
      ...requestSetupLines,
      "return applyRequestInterceptors(request, config.interceptors?.request).pipe(",
      "  Effect.flatMap((prepared) =>",
      "    executeRequest(",
      "      fetcher,",
      "      prepared.method,",
      "      prepared.url,",
      "      prepared.headers,",
      "      prepared.body",
      "    ).pipe(",
      "      Effect.flatMap((response) =>",
      "        applyResponseInterceptors(response, prepared, config.interceptors?.response)",
      "      )",
      "    )",
      "  )",
      ")",
    ].join("\n");

    const effectFlow = hasInput
      ? [
        `decodeInput(${inputSchemaName}, input).pipe(`,
        "  Effect.flatMap((decoded) => {",
        indentLines(requestPipeline, "    "),
        "  }),",
        `  Effect.flatMap((response) => ${decodeResponseCall})`,
        ")",
      ].join("\n")
      : [
        "Effect.sync(() => undefined).pipe(",
        "  Effect.flatMap(() => {",
        indentLines(requestPipeline, "    "),
        "  }),",
        `  Effect.flatMap((response) => ${decodeResponseCall})`,
        ")",
      ].join("\n");

    const applyResilienceBlock = [
      "applyResilience(",
      indentLines(addTrailingComma(effectFlow), "  "),
      "  config",
      ")",
    ].join("\n");

    operationInfos.push({
      opName,
      tag: operation.tags[0] ?? "default",
      hasInput,
      inputSchemaName: hasInput ? inputSchemaName : undefined,
      successMapName,
      errorMapName: errorSchemaNames.length > 0 ? errorMapName : undefined,
      responseTypeName,
      effectBody: applyResilienceBlock,
      descriptorName,
      successTypeName,
      failureTypeName,
    });
  }

  if (service) {
    const serviceName = service.name;
    const tagId = service.tagId ?? serviceName;
    const serviceShapeName = `${serviceName}Service`;
    const requirements = "HttpClient.HttpClient | BunnyCredentials";
    // Same rule as the legacy client: when every operation has a spec
    // server URL the caller may omit baseUrl, otherwise it is required
    // and there is no parameterless Default layer.
    const optionsType = allOpsHaveBaseUrl
      ? "ClientOptions"
      : "ClientOptions & { readonly baseUrl: string }";
    const optionsParam = allOpsHaveBaseUrl
      ? `options: ${optionsType} = {}`
      : `options: ${optionsType}`;

    const members = operationInfos.map((info) => {
      const params = info.hasInput ? `input: ${info.inputSchemaName!}` : "";
      const errorType = info.failureTypeName;
      return `  readonly ${info.opName}: (${params}) => Effect.Effect<${info.successTypeName}, ${errorType} | BunnyClientError>`;
    });
    sourceFile.addStatements(
      `/** The operations of \`${serviceName}\`, one method per spec operation. */
export interface ${serviceShapeName} {
${members.join("\n")}
}`,
    );

    const implementations = operationInfos.map((info) =>
      info.hasInput
        ? `        ${info.opName}: (input) => executeOperation(ctx, ${info.descriptorName}, input),`
        : `        ${info.opName}: () => executeOperation(ctx, ${info.descriptorName}, undefined),`
    );
    const defaultLayer = allOpsHaveBaseUrl
      ? `
  /** The service with the spec's own server URL. */
  static readonly Default: Layer.Layer<${serviceName}, never, ${requirements}> = ${serviceName}.layer()`
      : "";
    sourceFile.addStatements(`/**
 * \`${serviceName}\` as an Effect service. Provide \`${serviceName}.Default\` (or
 * \`${serviceName}.layer({ baseUrl })\`) together with an \`HttpClient\` layer and
 * \`BunnyCredentials\`; every method is an Effect that fails with the
 * operation's typed \`BunnyResponseError\` or a \`BunnyClientError\`.
 */
export class ${serviceName} extends ${
      target.serviceClass(serviceName, serviceShapeName, tagId)
    } {
  static readonly make = (${optionsParam}): Effect.Effect<${serviceShapeName}, never, ${requirements}> =>
    Effect.gen(function* () {
      const ctx: ClientContext = {
        http: yield* HttpClient.HttpClient,
        credentials: yield* BunnyCredentials,
        options
      }
      return {
${implementations.join("\n")}
      }
    })

  static readonly layer = (${optionsParam}): Layer.Layer<${serviceName}, never, ${requirements}> =>
    Layer.effect(${serviceName}, ${serviceName}.make(options))
${defaultLayer}
}`);

    return {
      code: getSourceText(sourceFile),
      warnings,
      usesDateTimeZ: context.uses.dateTimeZ,
    };
  }

  // Generate makeClient (backward compatible - all operations)
  const makeClientBody = [
    "const fetcher = resolveFetch(config.fetch)",
    "return {",
    indentLines(
      operationInfos
        .map((info) => {
          const signature = info.hasInput
            ? `${info.opName}: (input: ${info.inputSchemaName!}) =>`
            : `${info.opName}: () =>`;
          return `${signature}\n${indentLines(info.effectBody, "  ")}`;
        })
        .join(",\n"),
      "  ",
    ),
    "}",
  ];

  const makeClientInitializer = [
    "(config: ClientConfig) => {",
    indentLines(makeClientBody.join("\n"), "  "),
    "}",
  ].join("\n");
  addConst("makeClient", makeClientInitializer, true);

  // Generate makeClients (tag-based grouping)
  const grouped = groupOperationsByTag(spec.operations);
  if (grouped.size > 0) {
    const tagEntries: string[] = [];
    for (const [tag, operations] of grouped) {
      const tagOpNames = new Set(
        operations.map((op) => toCamelIdentifier(op.id)),
      );
      const tagOperations = operationInfos.filter((info) =>
        tagOpNames.has(info.opName)
      );
      const tagClientName = toCamelIdentifier(tag);

      const tagClientBody = [
        "const fetcher = resolveFetch(config.fetch)",
        "return {",
        indentLines(
          tagOperations
            .map((info) => {
              const signature = info.hasInput
                ? `${info.opName}: (input: ${info.inputSchemaName!}) =>`
                : `${info.opName}: () =>`;
              return `${signature}\n${indentLines(info.effectBody, "  ")}`;
            })
            .join(",\n"),
          "    ",
        ),
        "  }",
      ].join("\n");

      tagEntries.push(`${quoteKey(tagClientName)}: (config: ClientConfig) => {
${indentLines(tagClientBody, "    ")}
  }`);
    }

    const makeClientsBody = [
      "(config: ClientConfig) => {",
      indentLines(
        `return {\n${indentLines(tagEntries.join(",\n"), "  ")}\n}`,
        "  ",
      ),
      "}",
    ].join("\n");

    addConst("makeClients", makeClientsBody, true);
  }

  return {
    code: getSourceText(sourceFile),
    warnings,
    usesDateTimeZ: context.uses.dateTimeZ,
  };
};

export const generateFromSpec = (
  spec: OpenApiSpec,
  options?: GenerateOptions,
): GenerateResult => {
  if (options?.target === "effect-v4" && options.service === undefined) {
    // The legacy makeClient mode inlines its own runtime (Schema.decodeUnknown,
    // Effect.timeoutFail, Effect.retry); none of it exists on Effect 4, and
    // Bunny's packages ship no such policy code. Services only.
    throw new Error(
      "target effect-v4 emits Effect services only: pass `service` (--service <Name>)",
    );
  }
  const normalized = normalizeOpenApi(
    options?.patch === undefined
      ? spec
      : (mergePatch(spec, options.patch) as OpenApiSpec),
  );
  const target = resolveTarget(options?.target);
  const componentNames = buildComponentNameMap(normalized.components, [
    DATE_TIME_Z,
    ...target.dateTimePrelude.imports,
  ]);
  const graph = componentOrder(normalized.components);
  // The client first: `schemas.ts` declares the date codec when either file
  // names it, and a spec may carry its only date in a parameter.
  const clientResult = generateClient(
    normalized,
    componentNames,
    graph,
    options,
  );
  const schemaResult = generateSchemas(
    normalized,
    componentNames,
    graph,
    options,
    clientResult.usesDateTimeZ,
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
