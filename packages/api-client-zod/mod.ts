/**
 * Umbrella over every Bunny.net API client surface with Zod schemas. Each
 * surface is also published on its own (`@bunny.net/api-client-zod-core`,
 * `-compute`, `-magic-containers`, `-storage`, `-database`) and versions
 * independently; install one of those if you only need a single API.
 *
 * Namespaced because every surface exports the same scaffolding names.
 */
export * as BunnyCore from "@bunny.net/api-client-zod-core";
export * as BunnyCompute from "@bunny.net/api-client-zod-compute";
export * as BunnyMagicContainers from "@bunny.net/api-client-zod-magic-containers";
export * as BunnyStorage from "@bunny.net/api-client-zod-storage";
export * as BunnyDatabase from "@bunny.net/api-client-zod-database";
export * from "@bunny.net/api-client-zod-runtime";
