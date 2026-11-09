/** Shared helpers for tests that build and mutate raw OpenAPI JSON. */
export type Json = Record<string, unknown>;

/** Walk nested objects: `path(spec, "paths", "/zones", "get")`. Throws on a missing step. */
export const path = (root: Json, ...keys: string[]): Json =>
  keys.reduce<Json>((cur, k) => {
    const next = cur[k];
    if (typeof next !== "object" || next === null) {
      throw new Error(`no object at ${keys.join(".")} (stopped at ${k})`);
    }
    return next as Json;
  }, root);
