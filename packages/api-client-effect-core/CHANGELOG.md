# @bunny.net/api-client-effect-core

## 1.6.202612181230

The README banner is now the bunny.net logo. The generated code did not change. The `effect` peer range is now `^3.22.6`; it was `^3.22.5`.

## 1.6.202612030613

Regenerated from the upstream spec (`info.version` 1.0.0, fetched 2026-12-03T06:13Z). **Breaking: the minor was raised.**

1 breaking change(s):

| Rule | Location | Detail |
|---|---|---|
| `enum-value-added` | `GET /pullzone › response 200[] › PullZoneModel.OriginType › PullZoneOriginType` | may now return 8 |

### Changed

- `PullZoneOriginType`: now also accepts 8

### Documentation

- `PullZoneOriginType`: description updated
- `PullZoneAddModel`: property `OriginType` updated
- `PullZoneSettingsModel`: property `OriginType` updated

## 1.5.202612010613

Regenerated from the upstream spec (`info.version` 1.0.0, fetched 2026-12-01T06:13Z).

No breaking changes.

### Added

- `DELETE /videolibrary/{id} › response 400`: new response, ApiErrorData
- `GET /pullzone/{id}/tags`: new operation `getPullZoneTagsEndpointGetTags`
- `POST /pullzone/{id}/tags`: new operation `addPullZoneTagsEndpointAddTags`
- `DELETE /pullzone/{id}/tags`: new operation `removePullZoneTagsEndpointRemoveTags`
- `GET /pullzone/tags`: new operation `listPullZoneTagsEndpointListTags`
- `PullZoneTagModel`: new schema
- `AddPullZoneTagsModel`: new schema
- `PaginationListModelOfPullZoneTagsModel`: new schema
- `PullZoneTagsModel`: new schema

### Documentation

- `GET /statistics`: query parameter `pullZone`, query parameter `loadUserBalanceHistory` updated

## 1.5.202611301050

**Breaking: the minor was raised.** Three listings now return an array or a page: `pullZonePublicIndexAll` (`GET /pullzone`), `storageZonePublicIndexAll` (`GET /storagezone`) and `listVideoLibrariesEndpointListVideoLibraries` (`GET /videolibrary`). The API answers a plain array when `page` is unset or 0, and a page object (`Items`, `CurrentPage`, `TotalItems`, `HasMoreItems`) when it is above 0; Bunny's spec declares one of the two for each, so the client failed to decode the other. Asking pull zones or storage zones for a page failed, and so did listing video libraries without one. Both work now, and the `value` of the three is typed as either shape, whatever `page` you sent. Read the items from both with `const list = "Items" in result.value ? result.value.Items ?? [] : result.value;`. Code that iterated `value`, or read `value.Items` on the video libraries, no longer compiles until it reads the items that way. Corrected by `specs/patches/core.json`, on replies measured on the live API on 2026-11-30, until the spec declares both shapes. To stay on the previous minor until you have changed your code, use a `~1.4.202611231408` range; that also means staying without the token described next.

This version also carries the change of `1.4.202611300846`, which was not published on its own: the client can now authenticate with a JWT instead of the API key, on every operation. With Effect (`@bunny.net/api-client-effect-core`, `@bunny.net/api-client-effect-v4-core`), provide `BunnyCredentials.bearer(jwt)` in place of `BunnyCredentials.layer(key)`; with Zod (`@bunny.net/api-client-zod-core`), pass `createBunnyCore({ bearerToken: jwt })` in place of `{ accessKey }`. A client holds one or the other, and the token is sent bare in the `Authorization` header. Nothing changes for a client built with an API key. A token needs the runtime that understands it, and each package's peer range now starts there: `@bunny.net/api-client-effect-runtime` `^1.3.0`, `@bunny.net/api-client-effect-v4-runtime` `^1.3.0`, `@bunny.net/api-client-zod-runtime` `^1.2.0`.

## 1.4.202611300846

The client can now authenticate with a JWT instead of the API key, on every operation. With Effect (`@bunny.net/api-client-effect-core`, `@bunny.net/api-client-effect-v4-core`), provide `BunnyCredentials.bearer(jwt)` in place of `BunnyCredentials.layer(key)`; with Zod (`@bunny.net/api-client-zod-core`), pass `createBunnyCore({ bearerToken: jwt })` in place of `{ accessKey }`. A client holds one or the other, and the token is sent bare in the `Authorization` header. Nothing changes for a client built with an API key.

60 operations already declared the token in Bunny's spec; the 53 others (pull zones, DNS zones, storage zones, countries, purge, regions) inherit the document's default, which names the key alone. `specs/patches/core.json` adds the token to that default. The API accepts it there: measured on 2026-11-30 on the pull zone, DNS zone and storage zone listings, which answer 200 to the token and 401 without a credential.

A token needs the runtime that understands it, and each package's peer range now starts there: `@bunny.net/api-client-effect-runtime` `^1.3.0`, `@bunny.net/api-client-effect-v4-runtime` `^1.3.0`, `@bunny.net/api-client-zod-runtime` `^1.2.0`.

## 1.4.202611231408

**Breaking: the minor was raised.** A `date-time` the API writes without a zone (`2026-11-18T10:00:00`) is now read as UTC. It was read in the machine's local zone, so every such date was off by that zone's offset; on a machine in UTC nothing changes. If you corrected these dates yourself, remove the correction. A caret range on the previous minor installs this version without asking; to stay on the previous minor until you have checked your code, use a `~` range on it.

This version also carries the change of `1.3.202611231050`, which was not published on its own and is breaking too: `ExecutionPhase` accepts `3` (Before Cache) besides `0`, `1` and `2`. The spec declares three values, but live pull zones carry `EdgeScriptExecutionPhase: 3`, and the strict enum rejected the whole pull zone on decode; a `switch` over the phase needs a branch for the new value.

The Effect 3 client, `@bunny.net/api-client-effect-core`, now requires `effect` `^3.22.5`; it was `^3.21.3`. The Effect 4 and Zod clients keep their ranges.

## 1.3.202611231050

**Breaking: the minor was raised.** `ExecutionPhase` accepts `3` (Before Cache) besides `0`, `1` and `2`. The spec declares three values, but live pull zones carry `EdgeScriptExecutionPhase: 3`, and the strict enum rejected the whole pull zone on decode. Corrected by `specs/patches/core.json` until the spec is fixed; a `switch` over the phase needs a branch for the new value.

## 1.2.202611172017

Regenerated from the upstream spec (`info.version` 1.0.0, fetched 2026-11-17T20:17Z). **Breaking: the minor was raised.**

1 breaking change(s):

| Rule | Location | Detail |
|---|---|---|
| `type-changed` | `GET /billing › response 200 › BillingModel.MonthlyAiGatewayCachedTokens[oneOf:0] › UsageBreakdown.TotalUnits` | integer → number |

## 1.1.202611171049

**Breaking: the minor was raised.** `value` of an error status the spec declares
without content is now `unknown` instead of `undefined`: it carries the API's
body, parsed when it is JSON (with the runtime minor released alongside; older
runtimes leave it `undefined`). The per-status schema constant of each such
status accepts any value instead of only `undefined`. An error union mixing such
a status with a typed one now has an `unknown` `value`: narrow on `status`
before reading it.

## 1.0.202611131919

The `@effect/platform` peer range is now `^0.97.1`, the range
`@bunny.net/api-client-effect-runtime` requires. The previous version declared
`^0.96.1`, which excludes 0.97, so it could not be installed alongside the
current runtime without a peer conflict. The generated code is unchanged.
