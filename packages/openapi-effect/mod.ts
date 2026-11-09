/**
 * @bunny.net/openapi-effect
 *
 * OpenAPI 3.0/3.1 → effect/Schema codegen. Vendored into the bunnynet-typescript monorepo from
 * `github.com/jbt95/openapi-effect` so we can iterate on the codegen
 * ourselves.
 *
 * Runtime: Deno (with npm: compat). Two npm deps: `@apidevtools/swagger-parser`
 * for spec loading (bundling, references kept) and `ts-morph` for TS AST emission.
 *
 * See LICENSE (MIT) for the upstream copyright.
 */
export { generateFromOpenApi, generateFromSpec } from "./src/generator.ts";
export type {
  GenerateOptions,
  GenerateResult,
  ServiceOptions,
} from "./src/generator.ts";
export { diffOpenApi, formatSpecDiff } from "./src/breaking.ts";
export type { BreakingChange, Direction, SpecDiff } from "./src/breaking.ts";
