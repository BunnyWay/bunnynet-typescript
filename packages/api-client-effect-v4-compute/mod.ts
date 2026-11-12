/**
 * Curated barrel for the Bunny Compute (Edge Scripting) API —
 * `/compute/script/*`: scripts, code upload, publish/releases,
 * secrets, variables, statistics, deployment keys.
 *
 * `./generated/{schemas,client}.ts` are produced by
 * `pnpm codegen:compute-effect-v4` from
 * `https://core-api-public-docs.b-cdn.net/docs/v3/compute.json`.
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
