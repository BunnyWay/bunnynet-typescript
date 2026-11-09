/**
 * Curated barrel for the Bunny Magic Containers API — `/apps/*`
 * (application lifecycle, deploy/undeploy, containers, endpoints,
 * volumes, autoscaling, region settings), `/registries/*` (container
 * registries + image search), and `/regions`, `/nodes`, `/limits`,
 * `/log/forwarding`. Generated from the STAGING spec: its default server
 * is the staging host, override `baseUrl` in production.
 *
 * `./src/generated/{schemas,client}.ts` are produced by
 * `pnpm codegen:magic-containers-zod`. Do not hand-edit them — a re-run
 * overwrites both.
 *
 * NOTE: unlike the core/compute barrels, this one does NOT blanket
 * `export *` from BOTH generated files. This spec names ~10 response
 * component schemas (e.g. `ListApplicationsResponse`) identically to the
 * per-operation response TYPE aliases the client generates, which makes
 * a double `export *` ambiguous. Component schemas (from `schemas.ts`)
 * are the canonical shapes consumers want, so we export those wholesale
 * and re-export only the client's runtime surface. The per-op response
 * aliases stay internal to `client.ts`.
 *
 * When live Bunny drifts from the spec, add a `patches.ts` next to this
 * file and re-export the patched name here, shadowing the generated one.
 */
export * from "./src/generated/schemas.ts";
export {
  type BunnyMagicContainers,
  createBunnyMagicContainers,
  securitySchemes,
} from "./src/generated/client.ts";
// Per-operation Input TYPES are safe to re-export: the collision that
// forces the narrow barrel above is on RESPONSE type aliases, not these.
export type {
  AddApplicationEndpointInput,
  AddApplicationInput,
  SearchForPublicContainerImagesInput,
  UpdateApplicationAutoscalingInput,
  UpdateApplicationEndpointInput,
  UpdateApplicationInput,
  UpdateApplicationRegionSettingsInput,
  UpdateLogForwardingConfigurationInput,
} from "./src/generated/client.ts";
