/**
 * Curated barrel for the Bunny Database API: `/v3/databases` (create, read,
 * update and delete a database, its usage and statistics, its access
 * tokens), `/v3/config` (regions and limits) and `/v3/live` (live metrics).
 * The default server is the host the spec documents,
 * `https://api.bunny.net/database`.
 *
 * `./src/generated/{schemas,client}.ts` are produced by
 * `pnpm codegen:database-effect-v4`. Do not hand-edit them: a re-run overwrites
 * both.
 *
 * This barrel does not `export *` from both generated files. The spec names
 * three response component schemas (`CreateDatabaseV3Response`,
 * `ListConfigV3Response`, `UpdateDatabaseV3Response`) exactly as the client
 * names the response type of the operations that return them, so a double
 * `export *` is ambiguous. The component schemas are the shapes a caller
 * wants: `schemas.ts` is exported whole, and from `client.ts` only the service,
 * its type and `securitySchemes` and the per-operation `*Input` types, none of
 * which collide. The list below is written by hand; a new operation's input
 * type is added to it.
 */
export * from "./src/generated/schemas.ts";
export {
  BunnyDatabase,
  type BunnyDatabaseService,
  securitySchemes,
} from "./src/generated/client.ts";
export type {
  CreateDatabaseV3Input,
  DeleteDatabaseV3Input,
  GenerateDatabaseTokenV3Input,
  GetDatabaseStatisticsV3Input,
  GetDatabaseUsageV3Input,
  GetDatabaseV3Input,
  GetLiveDatabasesMetricsV3Input,
  GetOptimalConfigV3Input,
  GetOptimalSingleRegionConfigV3Input,
  ListDatabasesV3Input,
  RevokeDatabaseTokensV3Input,
  UpdateDatabaseV3Input,
} from "./src/generated/client.ts";
