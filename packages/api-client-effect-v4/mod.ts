/**
 * Umbrella over every Bunny.net API client surface for Effect 4. Each surface
 * is also published on its own (`@bunny.net/api-client-effect-v4-core`,
 * `-compute`, `-magic-containers`, `-storage`, `-database`) and versions
 * independently; install one of those if you only need a single API.
 *
 * Namespaced because every surface exports the same scaffolding names.
 */
export * as BunnyCore from "@bunny.net/api-client-effect-v4-core";
export * as BunnyCompute from "@bunny.net/api-client-effect-v4-compute";
export * as BunnyMagicContainers from "@bunny.net/api-client-effect-v4-magic-containers";
export * as BunnyStorage from "@bunny.net/api-client-effect-v4-storage";
export * as BunnyDatabase from "@bunny.net/api-client-effect-v4-database";
export * from "@bunny.net/api-client-effect-v4-runtime";
