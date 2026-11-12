/**
 * Curated barrel for the Bunny Edge Storage API (the DATA plane —
 * reading/writing files inside a storage zone): list, upload, download,
 * delete files at `storage.bunnycdn.com`.
 *
 * NOTE: this is NOT storage-zone MANAGEMENT (create/delete zones, reset
 * passwords, stats) — that control plane lives in the core public spec
 * and is exposed via `the DDD port in the MCP repo`. Auth here is the per-zone
 * STORAGE PASSWORD (sent in the `AccessKey` header), a different
 * credential from the account API key.
 *
 * `./generated/{schemas,client}.ts` are produced by
 * `pnpm codegen:storage-effect-v4` from
 * `https://docs.bunny.net/api-reference/storage/openapi.json`.
 * Do not hand-edit them — a re-run overwrites both.
 *
 * When live Bunny drifts from the spec, follow the patches pattern
 * (see the repo README "OpenAPI codegen + drift patches").
 */
export * from "./src/generated/schemas.ts";
export * from "./src/generated/client.ts";
