/**
 * Curated barrel for the Bunny core public API — pull zones, storage zones, DNS, video libraries, billing, purge, statistics, search. Edge Scripting is NOT in this spec; it lives in `@bunny.net/api-client-zod-compute`.
 *
 * `./src/generated/{schemas,client}.ts` are produced by
 * `pnpm codegen:core-zod`. Do not hand-edit them — a re-run overwrites both.
 *
 * This barrel is the only place consumers should import generated shapes
 * from. When live Bunny drifts from the spec, add a `patches.ts` next to
 * this file and re-export the patched name here, shadowing the generated
 * one (see docs/agent_development.md, "Codegen and drift patches").
 */
export * from "./src/generated/schemas.ts";
export * from "./src/generated/client.ts";
