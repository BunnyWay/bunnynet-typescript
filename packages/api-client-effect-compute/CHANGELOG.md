# @bunny.net/api-client-effect-compute

## 1.2.202611231050

**Breaking: the minor was raised.** The 204 of `upsertEdgeScriptVariableEndpointUpsertEdgeScriptVariable` (`PUT /compute/script/{id}/variables`, the variable already existed) is now declared without a body: its `value` is `undefined` instead of the variable. The spec documents a JSON body there, but the API sends none, so updating an existing variable failed (a `BunnyDecodeError` with Effect, a `BunnyRequestError` with Zod) although the request had succeeded. Corrected by `specs/patches/compute.json` until the spec is fixed; the 200 (the variable was created) still carries the variable.

## 1.1.202611172020

Republished without a code change (restamped at 2026-11-17T20:20Z): the same generated code as the previous version.

## 1.1.202611171049

**Breaking: the minor was raised.** `value` of an error status the spec declares
without content is now `unknown` instead of `undefined`: it carries the API's
body, parsed when it is JSON (with the runtime minor released alongside; older
runtimes leave it `undefined`). The per-status schema constant of each such
status accepts any value instead of only `undefined`. An error union mixing such
a status with a typed one now has an `unknown` `value`: narrow on `status`
before reading it.

## 1.0.202611132029

Republished without a code change (restamped at 2026-11-13T20:29Z), alongside
the `@effect/platform` peer range fix in the `core` and `storage` clients.

## 1.0.202611121515

Regenerated from the upstream spec (`info.version` 1.0.0, fetched
2026-11-12T15:15Z).

No breaking changes.

### Documentation

- `EdgeScriptTypes`: description updated
