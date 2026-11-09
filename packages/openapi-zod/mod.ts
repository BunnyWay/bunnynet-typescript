/**
 * @bunny.net/openapi-zod — generate Zod schemas and a typed `fetch` client
 * from an OpenAPI 3.0 / 3.1 spec. The Zod counterpart of
 * `@bunny.net/openapi-effect`, sharing its OpenAPI front end
 * (`@bunny.net/openapi-effect/openapi`); breaking-change detection stays
 * there (`diffOpenApi`), since it is about the spec, not the target.
 */
export {
  DATE_TIME,
  generateFromOpenApi,
  generateFromSpec,
} from "./src/generator.ts";
export type {
  ClientOptions,
  GenerateOptions,
  GenerateResult,
} from "./src/generator.ts";
