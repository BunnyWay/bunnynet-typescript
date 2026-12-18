# @bunny.net/api-client-effect-compute

## 1.4.202612181230

The README banner is now the bunny.net logo. The generated code did not change.

## 1.4.202612150610

Regenerated from the upstream spec (`info.version` 1.0.0, fetched 2026-12-15T06:10Z).

No breaking changes.

### Added

- `POST /compute/script/{id} › response 400`: new response, ApiErrorData
- `POST /compute/script/{id} › response 403`: new response, ApiErrorData
- `POST /compute/script/{id} › response 409`: new response, ApiErrorData
- `EdgeScriptReleaseModel.Source`: optional property, string, nullable
- `DELETE /compute/script/{id}/integration`: new operation `disconnectEdgeScriptIntegrationEndpointDisconnect`

### Documentation

- `POST /compute/script/{id}`: summary updated

## 1.4.202612140614

Regenerated from the upstream spec (`info.version` 1.0.0, fetched 2026-12-14T06:14Z). **Breaking: the minor was raised.**

2 breaking change(s):

| Rule | Location | Detail |
|---|---|---|
| `operation-removed` | `DELETE /compute/script/{id}/integration` | operation gone |
| `property-removed` | `GET /compute/script/{id}/releases › response 200 › PaginationListModelOfEdgeScriptReleaseModel.Items[] › EdgeScriptReleaseModel.Source` | readers of it will get undefined |

### Removed

- `POST /compute/script/{id} › response 400`: error status gone
- `POST /compute/script/{id} › response 403`: error status gone
- `POST /compute/script/{id} › response 409`: error status gone

### Documentation

- `POST /compute/script/{id}`: summary updated

## 1.3.202612110610

Regenerated from the upstream spec (`info.version` 1.0.0, fetched 2026-12-11T06:10Z).

No breaking changes.

### Added

- `UpdateEdgeScriptModel.Integration`: optional property, object, nullable
- `POST /compute/script/{id} › response 400`: new response, ApiErrorData
- `POST /compute/script/{id} › response 403`: new response, ApiErrorData
- `POST /compute/script/{id} › response 409`: new response, ApiErrorData
- `EdgeScriptReleaseModel.Source`: optional property, string, nullable
- `DELETE /compute/script/{id}/integration`: new operation `disconnectEdgeScriptIntegrationEndpointDisconnect`

### Documentation

- `POST /compute/script/{id}`: summary updated

## 1.3.202612090610

Regenerated from the upstream spec (`info.version` 1.0.0, fetched 2026-12-09T06:10Z).

No breaking changes. The spec moved only in parts the generated code does not read (examples or vendor extensions).

## 1.3.202612040608

Regenerated from the upstream spec (`info.version` 1.0.0, fetched 2026-12-04T06:08Z).

No breaking changes.

### Added

- `GET /{scriptId}`: new operation `edgeScriptLogsList`
- `GET /{scriptId}/{date}`: new operation `edgeScriptLogsListByDate`
- `EdgeScriptLogEntry`: new schema
- `EdgeScriptLogsResponse`: new schema
- `securitySchemes.Scoped API Key`: new security scheme

### Documentation

- `GET /compute/script`: description updated
- `POST /compute/script`: description updated
- `GET /compute/script/{id}`: description updated
- `POST /compute/script/{id}`: description updated
- `DELETE /compute/script/{id}`: description updated
- `GET /compute/script/{id}/code`: description updated
- `POST /compute/script/{id}/code`: description updated
- `POST /compute/script/{id}/deploymentKey/rotate`: description updated
- `POST /compute/script/{id}/publish`: description updated
- `POST /compute/script/{id}/publish/{uuid}`: description updated
- `GET /compute/script/{id}/releases`: description updated
- `GET /compute/script/{id}/releases/active`: description updated
- `GET /compute/script/{id}/secrets`: description updated
- `POST /compute/script/{id}/secrets`: description updated
- `PUT /compute/script/{id}/secrets`: description updated
- `POST /compute/script/{id}/secrets/{secretId}`: description updated
- `DELETE /compute/script/{id}/secrets/{secretId}`: description updated
- `GET /compute/script/{id}/statistics`: description updated
- `PUT /compute/script/{id}/variables`: description updated
- `POST /compute/script/{id}/variables/add`: description updated
- `GET /compute/script/{id}/variables/{variableId}`: description updated
- `POST /compute/script/{id}/variables/{variableId}`: description updated
- `DELETE /compute/script/{id}/variables/{variableId}`: description updated

## 1.3.202612030612

Regenerated from the upstream spec (`info.version` 1.0.0, fetched 2026-12-03T06:12Z).

No breaking changes. The spec moved only in parts the generated code does not read (examples or vendor extensions).

## 1.3.202611300846

The client can now authenticate with a JWT instead of the API key, on every operation. With Effect (`@bunny.net/api-client-effect-compute`, `@bunny.net/api-client-effect-v4-compute`), provide `BunnyCredentials.bearer(jwt)` in place of `BunnyCredentials.layer(key)`; with Zod (`@bunny.net/api-client-zod-compute`), pass `createBunnyCompute({ bearerToken: jwt })` in place of `{ accessKey }`. A client holds one or the other, and the token is sent bare in the `Authorization` header. Nothing changes for a client built with an API key.

All 23 operations already declared the token in Bunny's spec; the generated client only ever used the first scheme listed, the key.

A token needs the runtime that understands it, and each package's peer range now starts there: `@bunny.net/api-client-effect-runtime` `^1.3.0`, `@bunny.net/api-client-effect-v4-runtime` `^1.3.0`, `@bunny.net/api-client-zod-runtime` `^1.2.0`.

## 1.3.202611231408

**Breaking: the minor was raised.** A `date-time` the API writes without a zone (`2026-11-18T10:00:00`) is now read as UTC. It was read in the machine's local zone, so every such date was off by that zone's offset; on a machine in UTC nothing changes. If you corrected these dates yourself, remove the correction. A caret range on the previous minor installs this version without asking; to stay on the previous minor until you have checked your code, use a `~` range on it.

This version also carries the change of `1.2.202611231050`, which was not published on its own and is breaking too: the 204 of `upsertEdgeScriptVariableEndpointUpsertEdgeScriptVariable` (`PUT /compute/script/{id}/variables`, the variable already existed) is declared without a body, so its `value` is `undefined` instead of the variable. The API sends none, and updating an existing variable failed although the request had succeeded.

The Effect 3 client, `@bunny.net/api-client-effect-compute`, now requires `effect` `^3.22.5`; it was `^3.21.3`. The Effect 4 and Zod clients keep their ranges.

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
