import SwaggerParser from "@apidevtools/swagger-parser";
import {
  isSuccessStatus,
  toCamelIdentifier,
  toPascalIdentifier,
} from "./utils.ts";

export type OpenApiSchema = {
  $ref?: string;
  type?: string | string[];
  format?: string;
  const?: string | number | boolean | null;
  enum?: Array<string | number | boolean | null>;
  nullable?: boolean;
  items?: OpenApiSchema | OpenApiSchema[] | boolean;
  prefixItems?: OpenApiSchema[];
  properties?: Record<string, OpenApiSchema>;
  patternProperties?: Record<string, OpenApiSchema>;
  propertyNames?: OpenApiSchema;
  required?: string[];
  allOf?: OpenApiSchema[];
  oneOf?: OpenApiSchema[];
  anyOf?: OpenApiSchema[];
  if?: OpenApiSchema;
  then?: OpenApiSchema;
  else?: OpenApiSchema;
  additionalProperties?: boolean | OpenApiSchema;
  unevaluatedProperties?: boolean | OpenApiSchema;
  contentEncoding?: string;
  contentMediaType?: string;
};

export type OpenApiParameter = {
  name: string;
  in: "path" | "query" | "header" | "cookie";
  required?: boolean;
  schema?: OpenApiSchema;
};

export type OpenApiRequestBody = {
  required?: boolean;
  content?: Record<string, { schema?: OpenApiSchema }>;
};

export type OpenApiResponse = {
  description?: string;
  content?: Record<string, { schema?: OpenApiSchema }>;
};

export type OpenApiServer = {
  url: string;
  description?: string;
  variables?: Record<string, { default?: string; enum?: string[] }>;
};

export type OpenApiSecurityScheme =
  | { type: "http"; scheme: "bearer" | "basic"; description?: string }
  | {
    type: "apiKey";
    in: "header" | "query" | "cookie";
    name: string;
    description?: string;
  }
  | { type: "oauth2"; flows: unknown; description?: string }
  | { type: "openIdConnect"; openIdConnectUrl: string; description?: string };

export type OpenApiOperation = {
  operationId?: string;
  tags?: string[];
  parameters?: OpenApiParameter[];
  requestBody?: OpenApiRequestBody;
  responses?: Record<string, OpenApiResponse>;
  security?: Array<Record<string, string[]>>;
  servers?: OpenApiServer[];
};

export type OpenApiPathItem = {
  parameters?: OpenApiParameter[];
  servers?: OpenApiServer[];
  get?: OpenApiOperation;
  post?: OpenApiOperation;
  put?: OpenApiOperation;
  patch?: OpenApiOperation;
  delete?: OpenApiOperation;
  head?: OpenApiOperation;
  options?: OpenApiOperation;
  trace?: OpenApiOperation;
};

export type OpenApiSpec = {
  openapi?: string;
  info?: { title?: string; version?: string };
  servers?: OpenApiServer[];
  paths?: Record<string, OpenApiPathItem>;
  security?: Array<Record<string, string[]>>;
  components?: {
    schemas?: Record<string, OpenApiSchema>;
    securitySchemes?: Record<string, OpenApiSecurityScheme>;
  };
};

export type NormalizedParameter = {
  name: string;
  required: boolean;
  schema?: OpenApiSchema;
};

export type NormalizedRequestBody = {
  required: boolean;
  schema?: OpenApiSchema;
  contentType?: string;
};

export type NormalizedResponse = {
  status: string;
  schema?: OpenApiSchema;
  contentType?: string;
};

export type NormalizedOperation = {
  id: string;
  method: string;
  path: string;
  tags: string[];
  baseUrl?: string;
  params: {
    path: NormalizedParameter[];
    query: NormalizedParameter[];
    header: NormalizedParameter[];
  };
  requestBody?: NormalizedRequestBody;
  responses: NormalizedResponse[];
  /** The operation's own requirement, as the spec writes it. */
  security?: Array<Record<string, string[]>>;
  /**
   * The schemes the operation accepts, by name, in the spec's order: what
   * `resolveSecurity` returned for it. Both generators read this and never
   * the raw requirement.
   */
  securityNames: string[];
};

export type NormalizedSpec = {
  components: Record<string, OpenApiSchema>;
  operations: NormalizedOperation[];
  baseUrl?: string;
  securitySchemes: Record<string, OpenApiSecurityScheme>;
  globalSecurity?: Array<Record<string, string[]>>;
  warnings: string[];
};

export const httpMethods = [
  "get",
  "post",
  "put",
  "patch",
  "delete",
  "head",
  "options",
  "trace",
] as const;
type HttpMethod = (typeof httpMethods)[number];

/**
 * The media type the generator binds to a body. An exact `application/json`
 * entry with a schema wins, then a concrete JSON type (`+json`, no wildcard)
 * with a schema, then any entry with a schema, then the same three without
 * one, then the first entry: Bunny's storage spec documents a listing as
 * `*\/*` with the schema next to an `application/json` entry holding only
 * examples, and the schema is what the generated types need.
 *
 * The choice must not depend on key order: the keys are sorted before the
 * tiers apply, so a tie inside a tier is decided by name, never by position.
 * `specs/<name>.json` is stored with sorted keys, where `application/*+json`
 * sorts before `application/json`, and the type picked for a request body is
 * emitted verbatim as its Content-Type, so a media range there would reach
 * the wire.
 */
export const pickContent = <S>(content?: Record<string, { schema?: S }>) => {
  if (!content) return undefined;
  const types = Object.keys(content).sort();
  const pick = (type: string | undefined) =>
    type === undefined
      ? undefined
      : { contentType: type, schema: content[type]?.schema };
  const withSchema = (type: string) => content[type]?.schema !== undefined;
  const preferences: ReadonlyArray<(type: string) => boolean> = [
    (t) => isExactJsonContentType(t) && withSchema(t),
    (t) => isConcreteJsonContentType(t) && withSchema(t),
    withSchema,
    isExactJsonContentType,
    isConcreteJsonContentType,
  ];
  for (const prefer of preferences) {
    const found = types.find(prefer);
    if (found !== undefined) return pick(found);
  }
  return pick(types[0]);
};

const mediaType = (contentType: string) =>
  (contentType.toLowerCase().split(";")[0] ?? "").trim();

const isExactJsonContentType = (contentType: string) =>
  mediaType(contentType) === "application/json";

const isJsonContentType = (contentType: string) => {
  const normalized = contentType.toLowerCase();
  return normalized.includes("application/json") ||
    normalized.endsWith("+json");
};

/** A JSON type a request may carry: no media range (`application/*+json`). */
const isConcreteJsonContentType = (contentType: string) =>
  isJsonContentType(contentType) && !mediaType(contentType).includes("*");

const isTextContentType = (contentType: string) =>
  contentType.toLowerCase().startsWith("text/");

const isMultipartContentType = (contentType: string) =>
  contentType.toLowerCase().startsWith("multipart/form-data");

const isBinaryContentType = (contentType: string) => {
  const normalized = contentType.toLowerCase();
  return (
    normalized === "application/octet-stream" ||
    normalized === "application/pdf" ||
    normalized.startsWith("image/") ||
    normalized.startsWith("audio/") ||
    normalized.startsWith("video/")
  );
};

const isSupportedRequestContentType = (contentType: string) =>
  isJsonContentType(contentType) || isMultipartContentType(contentType) ||
  isBinaryContentType(contentType);

const isSupportedResponseContentType = (contentType: string) =>
  isJsonContentType(contentType) ||
  isTextContentType(contentType) ||
  isBinaryContentType(contentType);

/** `base`, or `base2`, `base3`, … when already taken; records the pick in `used`. */
export const ensureUniqueName = (base: string, used: Set<string>) => {
  let name = base;
  let index = 1;
  while (used.has(name)) {
    index += 1;
    name = `${base}${index}`;
  }
  used.add(name);
  return name;
};

/** The generator's fallback when `operationId` is absent. */
export const inferOperationId = (method: string, path: string) => {
  const segments = path
    .replace(/[{}]/g, " ")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean);
  const base = [method, ...segments].join(" ");
  return toCamelIdentifier(base);
};

/** Lower-cased header name → scheme name, for every apiKey-in-header scheme the requirements name. */
const apiKeyHeaders = (
  spec: OpenApiSpec,
  requirements: Array<Record<string, string[]>> | undefined,
): Map<string, string> => {
  const schemes = spec.components?.securitySchemes ?? {};
  const headers = new Map<string, string>();
  for (const requirement of requirements ?? []) {
    for (const schemeName of Object.keys(requirement)) {
      const scheme = schemes[schemeName];
      if (scheme?.type === "apiKey" && scheme.in === "header") {
        headers.set(scheme.name.toLowerCase(), schemeName);
      }
    }
  }
  return headers;
};

/**
 * JSON merge patch (RFC 7386): objects merge recursively, `null` deletes a
 * member, anything else replaces. This is how a spec defect is corrected
 * before generation (a response the spec leaves without content, a wrong
 * type), in a file kept next to the snapshot so a codegen re-run keeps it.
 */
export const mergePatch = (target: unknown, patch: unknown): unknown => {
  if (patch === null || typeof patch !== "object" || Array.isArray(patch)) {
    return patch;
  }
  const base: Record<string, unknown> =
    target !== null && typeof target === "object" && !Array.isArray(target)
      ? { ...(target as Record<string, unknown>) }
      : {};
  for (const [key, value] of Object.entries(patch)) {
    if (value === null) delete base[key];
    else base[key] = mergePatch(base[key], value);
  }
  return base;
};

const resolveServerUrl = (server: OpenApiServer): string => {
  let url = server.url;
  const variables = server.variables ?? {};

  for (const [variableName, variable] of Object.entries(variables)) {
    const defaultValue = variable?.default ?? "";
    url = url.replaceAll(`{${variableName}}`, defaultValue);
  }

  return url;
};

/**
 * Load a spec from a path or URL. External references are bundled into the
 * document; internal ones are KEPT, so a `$ref` to a component schema
 * reaches the generators as a reference and comes out as a reference to the
 * component's constant (dereferencing would inline every component at every
 * use, and loop forever on a self-referential schema).
 */
export const loadOpenApi = async (input: string): Promise<OpenApiSpec> => {
  const parser = new SwaggerParser();

  return (await parser.bundle(input)) as OpenApiSpec;
};

/** The component schema key a `$ref` names, when it points at one (`#/components/schemas/<key>`). */
export const componentRefName = (ref: string): string | undefined => {
  const match = ref.match(/^#\/components\/schemas\/([^/]+)$/);
  return match ? decodePointerSegment(match[1]!) : undefined;
};

const decodePointerSegment = (segment: string) =>
  segment.replace(/~1/g, "/").replace(/~0/g, "~");

const resolvePointer = (doc: unknown, pointer: string): unknown => {
  if (!pointer.startsWith("#/")) {
    throw new Error(`Unsupported $ref: ${pointer} (only local references)`);
  }
  return pointer.slice(2).split("/").map(decodePointerSegment).reduce<
    unknown
  >(
    (node, segment) =>
      node !== null && typeof node === "object"
        ? (node as Record<string, unknown>)[segment]
        : undefined,
    doc,
  );
};

/**
 * Inline every `$ref` that does not name a component schema (a shared
 * parameter, request body, response or path item), so the normalizer only
 * ever sees references to `#/components/schemas/<key>`. Those are the ones
 * the generators turn into references between the emitted constants.
 */
export const inlineNonSchemaRefs = <T>(doc: T): T => {
  const inline = (node: unknown, trail: ReadonlySet<string>): unknown => {
    if (Array.isArray(node)) return node.map((item) => inline(item, trail));
    if (node === null || typeof node !== "object") return node;
    const ref = (node as { $ref?: unknown }).$ref;
    if (typeof ref === "string" && componentRefName(ref) === undefined) {
      if (trail.has(ref)) {
        throw new Error(`Circular $ref outside components/schemas: ${ref}`);
      }
      const target = resolvePointer(doc, ref);
      if (target === undefined) throw new Error(`Unresolvable $ref: ${ref}`);
      return inline(target, new Set([...trail, ref]));
    }
    return Object.fromEntries(
      Object.entries(node).map(([key, value]) => [key, inline(value, trail)]),
    );
  };
  return inline(doc, new Set()) as T;
};

export const normalizeOpenApi = (rawSpec: OpenApiSpec): NormalizedSpec => {
  const spec = inlineNonSchemaRefs(rawSpec);
  const warnings: string[] = [];
  const version = spec.openapi ?? "";
  if (!version.startsWith("3.0") && !version.startsWith("3.1")) {
    throw new Error(`Unsupported OpenAPI version: ${version || "unknown"}`);
  }

  const components = spec.components?.schemas ?? {};
  const operations: NormalizedOperation[] = [];
  const usedOperationIds = new Set<string>();

  // Extract global baseUrl from first server
  const globalBaseUrl = spec.servers?.[0]
    ? resolveServerUrl(spec.servers[0])
    : undefined;

  for (const [path, pathItem] of Object.entries(spec.paths ?? {})) {
    if (!pathItem) continue;
    const commonParams = pathItem.parameters ?? [];

    // Check for per-path server (overrides global)
    const pathBaseUrl = pathItem.servers?.[0]
      ? resolveServerUrl(pathItem.servers[0])
      : undefined;

    for (const method of httpMethods) {
      const operation = pathItem[method];
      if (!operation) continue;

      const rawId = operation.operationId ?? inferOperationId(method, path);
      const id = ensureUniqueName(toCamelIdentifier(rawId), usedOperationIds);

      const params = [...commonParams, ...(operation.parameters ?? [])];
      // Every alternative of the raw requirement, not the resolved names: the
      // header of a scheme left out of the list must still not become an
      // input, where an error would print it.
      const credentialHeaders = apiKeyHeaders(
        spec,
        operation.security ?? spec.security,
      );
      const resolved = resolveSecurity(spec, operation);
      for (const warning of resolved.warnings) {
        warnings.push(`Operation ${id} ${warning}`);
      }
      const normalizedParams = {
        path: [] as NormalizedParameter[],
        query: [] as NormalizedParameter[],
        header: [] as NormalizedParameter[],
      };

      for (const param of params) {
        if (!param || !param.name || !param.in) continue;
        const required = param.in === "path" ? true : Boolean(param.required);
        const normalized: NormalizedParameter = {
          name: param.name,
          required,
          schema: param.schema,
        };
        if (param.in === "path") normalizedParams.path.push(normalized);
        else if (param.in === "query") normalizedParams.query.push(normalized);
        else if (param.in === "header") {
          const credential = credentialHeaders.get(param.name.toLowerCase());
          if (credential !== undefined) {
            // The storage spec declares `AccessKey` both as a required header
            // parameter and as the apiKey scheme. The credential is set by
            // the runtime from the client's credentials; asking for it in the
            // input too would make callers pass a value that is then
            // overwritten.
            warnings.push(
              `Operation ${id} header ${param.name} is the ${credential} credential; it comes from the client's credentials and is omitted from the input.`,
            );
            continue;
          }
          normalizedParams.header.push(normalized);
        } else if (param.in === "cookie") {
          warnings.push(
            `Operation ${id} uses cookie parameters which are currently ignored (${param.name}).`,
          );
        }
      }

      const requestBodyContent = pickContent(operation.requestBody?.content);
      const requestBody = requestBodyContent
        ? {
          required: Boolean(operation.requestBody?.required),
          schema: requestBodyContent.schema,
          contentType: requestBodyContent.contentType,
        }
        : undefined;

      if (
        requestBody?.contentType &&
        !isSupportedRequestContentType(requestBody.contentType)
      ) {
        warnings.push(
          `Operation ${id} uses request content type ${requestBody.contentType}; only JSON, multipart/form-data and binary are fully supported.`,
        );
      }

      const responses: NormalizedResponse[] = [];
      const responseEntries = Object.entries(
        operation.responses ?? {},
      ) as Array<
        [string, OpenApiResponse]
      >;
      if (responseEntries.length === 0) {
        warnings.push(`Operation ${id} has no responses defined.`);
      } else if (!responseEntries.some(([status]) => isSuccessStatus(status))) {
        // Bunny's core spec documents the invoice PDF download with a 404
        // only. The documented statuses stay errors; the undocumented 2xx
        // fails as an unexpected status until a spec patch adds it.
        warnings.push(
          `Operation ${id} documents no success response; a 2xx reply fails as an unexpected status until a spec patch adds one.`,
        );
      }

      for (const [status, response] of responseEntries) {
        const responseContent = pickContent(response?.content);
        if (
          responseContent?.contentType &&
          !isSupportedResponseContentType(responseContent.contentType)
        ) {
          warnings.push(
            `Operation ${id} response ${status} uses content type ${responseContent.contentType}; only JSON, text, and binary streams are fully supported.`,
          );
        }
        responses.push({
          status,
          schema: responseContent?.schema,
          contentType: responseContent?.contentType,
        });
      }

      // Determine baseUrl: operation-level > path-level > global
      const operationBaseUrl = operation.servers?.[0]
        ? resolveServerUrl(operation.servers[0])
        : (pathBaseUrl ?? globalBaseUrl);

      operations.push({
        id,
        method,
        path,
        tags: operation.tags ?? [],
        baseUrl: operationBaseUrl,
        params: normalizedParams,
        requestBody,
        responses,
        security: operation.security,
        securityNames: resolved.names,
      });
    }
  }

  return {
    components,
    operations,
    warnings,
    baseUrl: globalBaseUrl,
    securitySchemes: spec.components?.securitySchemes ?? {},
    globalSecurity: spec.security,
  };
};

/** Component schema key → TypeScript identifier, unique across the spec (sorted, so the mapping is stable). */
export const buildComponentNameMap = (
  components: Record<string, OpenApiSchema>,
  reserved: Iterable<string> = [],
) => {
  const used = new Set<string>(reserved);
  const map = new Map<string, string>();
  for (const key of Object.keys(components).sort()) {
    map.set(key, ensureUniqueName(toPascalIdentifier(key), used));
  }
  return map;
};

const collectComponentRefs = (node: unknown, out: Set<string>): Set<string> => {
  if (Array.isArray(node)) {
    for (const item of node) collectComponentRefs(item, out);
  } else if (node && typeof node === "object") {
    const ref = (node as { $ref?: unknown }).$ref;
    if (typeof ref === "string") {
      const key = componentRefName(ref);
      if (key !== undefined) out.add(key);
    }
    for (const value of Object.values(node)) collectComponentRefs(value, out);
  }
  return out;
};

/**
 * Tarjan's strongly connected components over the component `$ref` graph.
 * `order` lists the components dependencies-first, the order they must be
 * declared in for a plain (non-lazy) reference to be defined when it is
 * read; `cyclic` holds the members of a reference cycle, which need a lazy
 * reference and an explicit type annotation in both flavours.
 */
export const componentOrder = (
  components: Record<string, OpenApiSchema>,
): { order: string[]; cyclic: Set<string> } => {
  const graph = new Map<string, string[]>();
  for (const key of Object.keys(components).sort()) {
    graph.set(
      key,
      [...collectComponentRefs(components[key], new Set())].filter((k) =>
        k in components
      ).sort(),
    );
  }
  const index = new Map<string, number>();
  const low = new Map<string, number>();
  const onStack = new Set<string>();
  const stack: string[] = [];
  const order: string[] = [];
  const cyclic = new Set<string>();
  let counter = 0;
  const visit = (v: string): void => {
    index.set(v, counter);
    low.set(v, counter);
    counter += 1;
    stack.push(v);
    onStack.add(v);
    for (const w of graph.get(v) ?? []) {
      if (!index.has(w)) {
        visit(w);
        low.set(v, Math.min(low.get(v)!, low.get(w)!));
      } else if (onStack.has(w)) {
        low.set(v, Math.min(low.get(v)!, index.get(w)!));
      }
    }
    if (low.get(v) === index.get(v)) {
      const scc: string[] = [];
      let w: string;
      do {
        w = stack.pop()!;
        onStack.delete(w);
        scc.push(w);
      } while (w !== v);
      const selfRef = scc.length === 1 && (graph.get(v) ?? []).includes(v);
      if (scc.length > 1 || selfRef) { for (const m of scc) cyclic.add(m); }
      order.push(...scc.sort());
    }
  };
  for (const key of graph.keys()) if (!index.has(key)) visit(key);
  return { order, cyclic };
};

/**
 * Which responses of an operation resolve and which fail: a numeric 2xx
 * status is a success; `default` and every other status are errors. That
 * holds when the operation documents no success at all (then a 2xx reply
 * is an unexpected status, and the spec needs a patch): a documented 404
 * must never resolve as a value because nothing better was documented.
 */
export const partitionResponses = <T extends { status: string }>(
  responses: readonly T[],
): { success: T[]; error: T[] } => ({
  success: responses.filter((r) => isSuccessStatus(r.status)),
  error: responses.filter((r) => !isSuccessStatus(r.status)),
});

/**
 * The key a response gets in a generated status map: its numeric status,
 * else `default`. A non-numeric status other than `default` (a `2XX`
 * range) cannot be matched at runtime and falls back to `default`; the
 * caller warns about it.
 */
export const responseMapKey = (status: string): string =>
  /^\d+$/.test(status) ? status : "default";

/** The two kinds of credential a client can hold. */
export type CredentialKind = "accessKey" | "bearerToken";

/**
 * The kind of credential a scheme takes, from its shape and not its name. A
 * token's every shape is the `Authorization` header (compared without case),
 * so a token never travels in a URL or a cookie; any `http` scheme other
 * than `basic` is written `Bearer <value>` and is a token's too. Each
 * runtime holds a copy of this table, since a runtime cannot import a
 * generator; `scripts/` tests the four against one list of shapes.
 */
export const securityKind = (scheme: OpenApiSecurityScheme): CredentialKind => {
  switch (scheme.type) {
    case "apiKey":
      // The diff hands this an upstream document nobody validated: a scheme
      // without a name is a key's, not a crash of the daily sync.
      return scheme.in === "header" && typeof scheme.name === "string" &&
          scheme.name.toLowerCase() === "authorization"
        ? "bearerToken"
        : "accessKey";
    case "http":
      // Compared without case, as the header name is: IANA's registry of
      // HTTP authentication schemes spells them `Basic` and `Bearer`.
      return typeof scheme.scheme === "string" &&
          scheme.scheme.toLowerCase() === "basic"
        ? "accessKey"
        : "bearerToken";
    default:
      return "bearerToken";
  }
};

/** What `resolveSecurity` returns. */
export type ResolvedSecurity = {
  /** The schemes the operation accepts, by name, in the spec's order. */
  names: string[];
  /**
   * One sentence per alternative left out for a reason worth reporting,
   * written to follow `Operation <id> `.
   */
  warnings: string[];
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * The alternatives an operation accepts: its own `security` requirement when
 * it has one (an empty array means public), else the spec's root one. Each
 * alternative that names one declared scheme is kept, by name, in the spec's
 * order; scopes are dropped, since the server enforces them and a client
 * cannot send them. Left out:
 *
 * - two schemes at once (`{ A, B }`), with a warning: a client holds one
 *   credential;
 * - a scheme `components.securitySchemes` does not declare, with a warning;
 * - the empty alternative (`{}`, anonymous access also allowed), silently.
 *
 * When nothing is kept the operation is generated without `security`, and
 * each warning says so.
 *
 * The arguments are typed as what a raw document holds, and nothing about
 * their shape is assumed, because the diff (`breaking.ts`) calls this on
 * documents it never normalizes. Normalization calls it once per operation
 * and is the only caller that reports the warnings.
 */
export const resolveSecurity = (
  spec: { readonly security?: unknown; readonly components?: unknown },
  operation: { readonly security?: unknown },
): ResolvedSecurity => {
  const components = isRecord(spec.components) ? spec.components : {};
  const schemes = isRecord(components["securitySchemes"])
    ? components["securitySchemes"]
    : {};
  const requirement = operation.security ?? spec.security;
  const names: string[] = [];
  const leftOut: string[] = [];
  for (const alternative of Array.isArray(requirement) ? requirement : []) {
    if (!isRecord(alternative)) {
      leftOut.push("has a security alternative that is not an object");
      continue;
    }
    const wanted = Object.keys(alternative);
    const [name] = wanted;
    if (name === undefined) continue;
    if (wanted.length > 1) {
      leftOut.push(
        `security alternative { ${
          wanted.join(", ")
        } } asks for ${wanted.length} schemes at once, and a client holds one credential`,
      );
    } else if (!Object.hasOwn(schemes, name) || !isRecord(schemes[name])) {
      leftOut.push(
        `security alternative { ${name} } names a scheme the spec does not declare`,
      );
    } else if (!names.includes(name)) {
      names.push(name);
    }
  }
  const outcome = names.length === 0
    ? "it is left out, which leaves none: the operation is generated without `security`."
    : "it is left out.";
  return { names, warnings: leftOut.map((reason) => `${reason}; ${outcome}`) };
};

/**
 * The first scheme of the first alternative of an operation's requirement
 * (its own if declared, an empty array meaning public, else the spec's
 * global one), when the spec declares it. The generators no longer call
 * this: an operation may accept several alternatives (Bunny's core and
 * compute specs list the API key and a JWT), and `resolveSecurity` returns
 * all of them. It stays, unchanged, for the published
 * `@bunny.net/openapi-zod` 0.3.0, which imports it.
 *
 * @deprecated Use `resolveSecurity`.
 */
export const resolveSecuritySchemeName = (
  spec: Pick<NormalizedSpec, "securitySchemes" | "globalSecurity">,
  operation: Pick<NormalizedOperation, "security">,
): string | undefined => {
  const requirements = operation.security ?? spec.globalSecurity;
  if (!requirements || requirements.length === 0) return undefined;
  const name = Object.keys(requirements[0] ?? {})[0];
  return name !== undefined && name in spec.securitySchemes ? name : undefined;
};

/** Flatten an `allOf` of inline object schemas into one object schema; `undefined` when a member is a `$ref` or not an object. */
export const mergeAllOf = (
  schemas: OpenApiSchema[],
): OpenApiSchema | undefined => {
  const merged: OpenApiSchema & {
    properties: Record<string, OpenApiSchema>;
    required: string[];
  } = {
    type: "object",
    properties: {},
    required: [],
  };

  for (const schema of schemas) {
    if (schema.$ref) return undefined;
    if (schema.type && schema.type !== "object" && !schema.properties) {
      return undefined;
    }
    if (schema.properties) {
      Object.assign(merged.properties, schema.properties);
    }
    if (schema.required) {
      merged.required = [
        ...new Set([...(merged.required ?? []), ...schema.required]),
      ];
    }
    if (schema.additionalProperties !== undefined) {
      merged.additionalProperties = schema.additionalProperties;
    }
  }

  return merged;
};

/** How a response body is read before (or instead of) schema decoding. */
export type ResponseKind = "json" | "text" | "empty" | "binary" | "stream";

/** The `ResponseKind` for a response media type (JSON when in doubt, `empty` without a schema). */
export const inferResponseKind = (
  contentType?: string,
  schema?: OpenApiSchema,
): ResponseKind => {
  if (!contentType) return "empty";
  const normalized = contentType.toLowerCase();
  if (normalized.includes("text/event-stream")) return "stream";
  // A `format: binary` body is bytes whatever the media type says (a PDF).
  if (schema?.format === "binary") return "binary";
  if (
    normalized.includes("application/octet-stream") ||
    normalized === "application/pdf" ||
    normalized.startsWith("image/") ||
    normalized.startsWith("audio/") ||
    normalized.startsWith("video/")
  ) {
    return "binary";
  }
  if (!schema) return "empty";
  if (normalized.includes("application/json") || normalized.endsWith("+json")) {
    return "json";
  }
  if (normalized.startsWith("text/")) return "text";
  return "json";
};

/**
 * Source text of the pattern for a date-time without a zone designator
 * (`2026-11-18T10:00:00`), the one shape the generated date codecs correct:
 * they append `Z` to a match and leave every other string to `new Date`.
 * Matching the shape, rather than excluding the zones we know, leaves a zone
 * spelling nobody listed to `new Date`. Shared so every
 * flavour emits the same rule.
 */
export const ZONELESS_DATE_TIME =
  "/^\\d{4}-\\d{2}-\\d{2}[Tt]\\d{2}:\\d{2}(?::\\d{2}(?:\\.\\d+)?)?$/";
