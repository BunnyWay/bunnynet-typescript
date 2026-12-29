# @bunny.net/api-client-effect-magic-containers

## 1.5.202612281651

Upstream release v1.12.9.0 (`info.version` 1.0.0, fetched 2026-12-28T16:51Z).

No breaking changes.

### Added

- `AppListItem.slug`: optional property, string, nullable
- `CdnEndpointRequest.containerUsesHttps`: optional property, boolean, nullable
- `AddApplicationRequest.slug`: optional property, string, nullable
- `AddApplicationResponse.slug`: optional property, string, nullable
- `ContainerEndpoint.containerUsesHttps`: optional property, boolean, nullable
- `Application.slug`: optional property, string, nullable
- `EndpointListItem.containerUsesHttps`: optional property, boolean, nullable
- `GET /apps/by-slug/{slug}`: new operation `getApplicationBySlug`
- `POST /apps/{appId}/exec`: new operation `postAppsAppIdExec`
- `ExecSessionRequest`: new schema
- `ExecSessionResponse`: new schema
- `securitySchemes.Scoped API Key`: new security scheme

### Changed

- `GET /nodes › security`: no longer needs a credential
- `GET /nodes/plain › security`: no longer needs a credential

### Documentation

- `GET /apps`: description updated
- `POST /apps`: description updated
- `CdnEndpointRequest`: property `isSslEnabled` updated
- `GET /apps/{appId}`: description updated
- `PUT /apps/{appId}`: description updated
- `PATCH /apps/{appId}`: description updated
- `DELETE /apps/{appId}`: description updated
- `GET /apps/{appId}/autoscaling`: description updated
- `PUT /apps/{appId}/autoscaling`: description updated
- `POST /apps/{appId}/containers`: description updated
- `GET /apps/{appId}/containers/{containerId}`: description updated
- `PATCH /apps/{appId}/containers/{containerId}`: description updated
- `DELETE /apps/{appId}/containers/{containerId}`: description updated
- `POST /apps/{appId}/containers/{containerId}/endpoints`: description updated
- `PUT /apps/{appId}/containers/{containerId}/env`: description updated
- `POST /apps/{appId}/deploy`: description updated
- `GET /apps/{appId}/endpoints`: description updated
- `PUT /apps/{appId}/endpoints/{endpointId}`: description updated
- `DELETE /apps/{appId}/endpoints/{endpointId}`: description updated
- `GET /apps/{appId}/logs`: description updated
- `GET /apps/{appId}/logs/labels`: description updated
- `GET /apps/{appId}/logs/labels/{labelId}`: description updated
- `GET /apps/{appId}/overview`: description updated
- `POST /apps/{appId}/pods/{podId}/recreate`: description updated
- `GET /apps/{appId}/region-settings`: description updated
- `PUT /apps/{appId}/region-settings`: description updated
- `POST /apps/{appId}/restart`: description updated
- `GET /apps/{appId}/statistics`: description updated
- `GET /apps/{appId}/statistics/charts`: description updated
- `GET /apps/{appId}/summary`: description updated
- `POST /apps/{appId}/undeploy`: description updated
- `GET /apps/{appId}/volumes`: description updated
- `PATCH /apps/{appId}/volumes/{volumeId}`: description updated
- `DELETE /apps/{appId}/volumes/{volumeId}`: description updated
- `POST /apps/{appId}/volumes/{volumeId}/detach`: description updated
- `DELETE /apps/{appId}/volumes/{volumeId}/instances/{instanceId}`: description updated
- `PUT /apps/{appId}/volumes/{volumeId}/mounts`: description updated
- `GET /limits`: description updated
- `GET /log/forwarding`: description updated
- `POST /log/forwarding`: description updated
- `GET /log/forwarding/{appId}`: description updated
- `PUT /log/forwarding/{appId}`: description updated
- `DELETE /log/forwarding/{appId}`: description updated
- `GET /regions`: description updated
- `GET /regions/optimal`: description updated
- `GET /registries`: description updated
- `POST /registries`: description updated
- `POST /registries/config-suggestions`: description updated
- `POST /registries/digest`: description updated
- `POST /registries/image-config`: description updated
- `POST /registries/images`: description updated
- `POST /registries/images/find`: description updated
- `POST /registries/public-images/search`: description updated
- `POST /registries/tags`: description updated
- `POST /registries/tags/paged`: description updated
- `GET /registries/{registryId}`: description updated
- `PUT /registries/{registryId}`: description updated
- `DELETE /registries/{registryId}`: description updated

## 1.5.202612181230

The README banner is now the bunny.net logo. The generated code did not change. The `effect` peer range is now `^3.22.6`; it was `^3.22.5`.

## 1.5.202611300846

The client can now authenticate with a JWT instead of the API key, on every operation. With Effect (`@bunny.net/api-client-effect-magic-containers`, `@bunny.net/api-client-effect-v4-magic-containers`), provide `BunnyCredentials.bearer(jwt)` in place of `BunnyCredentials.layer(key)`; with Zod (`@bunny.net/api-client-zod-magic-containers`), pass `createBunnyMagicContainers({ bearerToken: jwt })` in place of `{ accessKey }`. A client holds one or the other, and the token is sent bare in the `Authorization` header. Nothing changes for a client built with an API key.

Bunny's spec declares the key alone. `specs/patches/magic-containers.json` adds the token scheme, so `securitySchemes` gains `bearer`, and accepts it on all 59 operations. The API accepts it: measured on 2026-11-30 on the application listing and the limits, which answer 200 to the token and 401 without a credential.

A token needs the runtime that understands it, and each package's peer range now starts there: `@bunny.net/api-client-effect-runtime` `^1.3.0`, `@bunny.net/api-client-effect-v4-runtime` `^1.3.0`, `@bunny.net/api-client-zod-runtime` `^1.2.0`.

## 1.5.202611260609

Upstream release v1.12.2.2 (`info.version` 1.0.0, fetched 2026-11-26T06:09Z).

No breaking changes.

### Added

- `AddApplicationRequest.rollingUpdateFailurePolicy`: optional property, RollingUpdateFailurePolicy
- `AddApplicationRequest.deploy`: optional property, boolean, nullable
- `Application.rollingUpdateFailurePolicy`: property, RollingUpdateFailurePolicy
- `PatchApplicationRequest.rollingUpdateFailurePolicy`: optional property, RollingUpdateFailurePolicy
- `PatchApplicationRequest.deploy`: optional property, boolean, nullable
- `GET /apps/{appId}/logs/labels/{labelId}`: new operation `getApplicationLogLabelValues`
- `GET /apps/{appId}/logs`: new operation `getApplicationLogs`
- `GET /apps/{appId}/logs/labels`: new operation `listApplicationLogLabels`
- `ApplicationLogRecord`: new schema
- `GetApplicationLogLabelValuesResponse`: new schema
- `ListApplicationLogLabelsResponse`: new schema
- `LogLabel`: new schema
- `RollingUpdateFailurePolicy`: new schema
- `SearchApplicationLogsMeta`: new schema
- `SearchApplicationLogsResponse`: new schema
- `Sorting`: new schema

## 1.5.202611231408

**Breaking: the minor was raised.** A `date-time` the API writes without a zone (`2026-11-18T10:00:00`) is now read as UTC. It was read in the machine's local zone, so every such date was off by that zone's offset; on a machine in UTC nothing changes. If you corrected these dates yourself, remove the correction. A caret range on the previous minor installs this version without asking; to stay on the previous minor until you have checked your code, use a `~` range on it.

The Effect 3 client, `@bunny.net/api-client-effect-magic-containers`, now requires `effect` `^3.22.5`; it was `^3.21.3`. The Effect 4 and Zod clients keep their ranges.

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
