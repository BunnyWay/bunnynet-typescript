/**
 * Curated barrel for the Bunny Edge Storage (file) API — upload, download, list and delete inside a storage zone. The credential is the zone's own password, not the account key.
 *
 * `./src/generated/{schemas,client}.ts` are produced by
 * `pnpm codegen:storage-zod`. Do not hand-edit them — a re-run overwrites both.
 *
 * This barrel is the only place consumers should import generated shapes
 * from. When live Bunny drifts from the spec, add a `patches.ts` next to
 * this file and re-export the patched name here, shadowing the generated
 * one (see docs/agent_development.md, "Codegen and drift patches").
 */
export * from "./src/generated/schemas.ts";
export * from "./src/generated/client.ts";
