/**
 * Curated barrel for the Bunny Magic Containers API — `/apps/*`
 * (application lifecycle, deploy/undeploy, containers, endpoints,
 * volumes, autoscaling, region settings), `/registries/*` (container
 * registries + image search), and `/regions`, `/nodes`, `/limits`,
 * `/log/forwarding`.
 *
 * `./src/generated/{schemas,client}.ts` are produced by
 * `pnpm codegen:magic-containers-effect-v4` from
 * `https://api-mc.opsbunny.net/docs/public/swagger.json`, whose documented
 * server is the production host `https://api.bunny.net/mc`.
 * Do not hand-edit them — a re-run overwrites both.
 *
 * NOTE: unlike the core/compute barrels, this one does NOT blanket
 * `export *` from BOTH generated files. This spec names ~10 response
 * component schemas (e.g. `ListApplicationsResponse`) identically to the
 * per-operation response TYPE aliases the client generates, which makes
 * a double `export *` ambiguous. Component schemas (from `schemas.ts`)
 * are the canonical shapes consumers want, so we export those wholesale
 * and re-export only the client's RUNTIME surface (the service class and `securitySchemes`).
 * The per-op response aliases stay internal to `client.ts`; consumers
 * read responses structurally.
 *
 * When live Bunny drifts from the spec, follow the patches pattern
 * (docs/agent_development.md, "Codegen and drift patches").
 */
export * from "./src/generated/schemas.ts";
export {
  BunnyMagicContainers,
  type BunnyMagicContainersService,
  securitySchemes,
} from "./src/generated/client.ts";
// Per-operation Input TYPES are safe to re-export: the collision that
// forces the narrow barrel above is on RESPONSE type aliases (this spec
// names several response component schemas identically to per-operation
// response aliases), not on these `*Input` types.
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
