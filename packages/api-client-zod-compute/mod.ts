/**
 * Curated barrel for the Bunny Edge Scripting (compute) API — scripts, code, releases, secrets, variables, statistics, deployment keys.
 *
 * `./src/generated/{schemas,client}.ts` are produced by
 * `pnpm codegen:compute-zod`. Do not hand-edit them — a re-run overwrites both.
 *
 * This barrel is the only place consumers should import generated shapes
 * from. When live Bunny drifts from the spec, add a `patches.ts` next to
 * this file and re-export the patched name here, shadowing the generated
 * one (see docs/agent_development.md, "Codegen and drift patches").
 */
export * from "./src/generated/schemas.ts";
export * from "./src/generated/client.ts";
