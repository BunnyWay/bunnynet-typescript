/**
 * Curated barrel for the Bunny core public API — pull zones, storage
 * zones, DNS, video libraries, billing, purge, statistics, search.
 * NOTE: Edge Scripting is NOT in this spec; it lives in the sibling
 * `../compute` module (compute.json).
 *
 * `./generated/{schemas,client}.ts` are produced by
 * `pnpm codegen:core-effect-v4` from
 * `https://core-api-public-docs.b-cdn.net/docs/v3/public.json`.
 * Do not hand-edit them — a re-run overwrites both.
 *
 * This barrel is the ONLY place consumers should import generated
 * shapes from. When live Bunny drifts from the spec, follow the
 * patches pattern (see the repo README "OpenAPI codegen
 * + drift patches"): add a `patches.ts` next to this file, re-export
 * the patched name here shadowing the generated one, and document the
 * upstream bug in the package README.
 */
export * from "./src/generated/schemas.ts";
export * from "./src/generated/client.ts";
