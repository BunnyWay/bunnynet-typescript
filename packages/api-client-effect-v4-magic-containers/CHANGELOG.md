# @bunny.net/api-client-effect-v4-magic-containers

## 1.4.202611230611

Upstream release v1.12.1.0 (`info.version` 1.0.0, fetched 2026-11-23T06:11Z).

No breaking changes.

### Added

- `VolumeInList.mounts`: optional property, VolumeMountInList[]
- `PUT /apps/{appId}/volumes/{volumeId}/mounts`: new operation `setVolumeMounts`
- `SetVolumeMountRequest`: new schema
- `SetVolumeMountsRequest`: new schema
- `SetVolumeMountsResponse`: new schema
- `VolumeMountInList`: new schema

### Documentation

- `DELETE /apps/{appId}/volumes/{volumeId}`: response 400 updated

## 1.4.202611172020

Republished without a code change (restamped at 2026-11-17T20:20Z): the same generated code as the previous version.

## 1.4.202611171049

**Breaking: the minor was raised.** `value` of an error status the spec declares
without content is now `unknown` instead of `undefined`: it carries the API's
body, parsed when it is JSON (with the runtime minor released alongside; older
runtimes leave it `undefined`). The per-status schema constant of each such
status accepts any value instead of only `undefined`. An error union mixing such
a status with a typed one now has an `unknown` `value`: narrow on `status`
before reading it.

## 1.3.202611132029

Republished without a code change (restamped at 2026-11-13T20:29Z), alongside
the `@effect/platform` peer range fix in the `core` and `storage` clients.
