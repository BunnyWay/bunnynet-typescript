/**
 * Umbrella over every Bunny.net API client surface for Effect. Each surface is
 * also published on its own (`@bunny.net/api-client-effect-core`, `-compute`,
 * `-magic-containers`, `-storage`, `-database`) and versions independently;
 * install one of those if you only need a single API.
 *
 * Namespaced because every surface exports the same scaffolding names.
 */
export * as BunnyCore from "@bunny.net/api-client-effect-core";
export * as BunnyCompute from "@bunny.net/api-client-effect-compute";
export * as BunnyMagicContainers from "@bunny.net/api-client-effect-magic-containers";
export * as BunnyStorage from "@bunny.net/api-client-effect-storage";
export * as BunnyDatabase from "@bunny.net/api-client-effect-database";
export * from "@bunny.net/api-client-effect-runtime";
