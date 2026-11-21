# @bunny.net/api-client-effect-magic-containers

## 1.4.202611210608

Upstream release v1.12.1.0 (`info.version` 1.0.0, fetched 2026-11-21T06:08Z).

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

## 1.3.202611121515

Upstream release v1.11.2.1 (`info.version` 1.0.0, fetched 2026-11-12T15:15Z).

No breaking changes.

### Added

- `Application.terminationGracePeriodSeconds`: optional property, integer
  (int64)

### Documentation

- `DELETE /apps/{appId}/volumes/{volumeId}`: description, response 400, response
  404 updated

## 1.3.202611101041

First published release, generated from the upstream spec (`info.version` 1.0.0,
fetched 2026-11-10T10:41Z). The line starts at minor 3 because two regenerations
before any publish were classified as breaking and raised the minor; no 1.0, 1.1
or 1.2 exists on npm.
