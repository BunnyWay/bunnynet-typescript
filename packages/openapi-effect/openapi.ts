/**
 * `@bunny.net/openapi-effect/openapi` — the OpenAPI front end the generators
 * share: loading and normalizing a spec, naming helpers, and the pieces of
 * schema interpretation that do not depend on the target library
 * (`allOf` flattening, response kinds). `@bunny.net/openapi-zod` builds on
 * this; the root export of this package is the Effect generator itself.
 */
export {
  buildComponentNameMap,
  componentOrder,
  componentRefName,
  ensureUniqueName,
  httpMethods,
  inferOperationId,
  inferResponseKind,
  inlineNonSchemaRefs,
  loadOpenApi,
  mergeAllOf,
  mergePatch,
  normalizeOpenApi,
  partitionResponses,
  pickContent,
  resolveSecurity,
  resolveSecuritySchemeName,
  responseMapKey,
  securityKind,
  ZONELESS_DATE_TIME,
} from "./src/openapi.ts";
export type {
  CredentialKind,
  NormalizedOperation,
  NormalizedParameter,
  NormalizedRequestBody,
  NormalizedResponse,
  NormalizedSpec,
  OpenApiOperation,
  OpenApiParameter,
  OpenApiPathItem,
  OpenApiRequestBody,
  OpenApiResponse,
  OpenApiSchema,
  OpenApiSecurityScheme,
  OpenApiServer,
  OpenApiSpec,
  ResolvedSecurity,
  ResponseKind,
} from "./src/openapi.ts";
export {
  getFlagValue,
  isSuccessStatus,
  isValidIdentifier,
  quoteKey,
  toCamelCase,
  toCamelIdentifier,
  toIdentifier,
  toPascalCase,
  toPascalIdentifier,
} from "./src/utils.ts";
