# @bunny.net/api-client-effect-core

## 1.6.202612281651

Regenerated from the upstream spec (`info.version` 1.0.0, fetched 2026-12-28T16:51Z).

No breaking changes.

The 53 `security` lines under Added are Bunny's spec catching up with the clients: these operations have taken a bearer token here since 1.5.202611301050, through `specs/patches/core.json`, and that part of the patch is now deleted. Nothing changes for a caller.

### Added

- `GET /country › security`: now also accepts a bearer token
- `GET /dnszone › security`: now also accepts a bearer token
- `POST /dnszone › security`: now also accepts a bearer token
- `POST /dnszone/checkavailability › security`: now also accepts a bearer token
- `GET /dnszone/{id} › security`: now also accepts a bearer token
- `POST /dnszone/{id} › security`: now also accepts a bearer token
- `DELETE /dnszone/{id} › security`: now also accepts a bearer token
- `GET /dnszone/{id}/export › security`: now also accepts a bearer token
- `POST /dnszone/{zoneId}/certificate/issue › security`: now also accepts a bearer token
- `POST /dnszone/{zoneId}/import › security`: now also accepts a bearer token
- `GET /dnszone/{zoneId}/records › security`: now also accepts a bearer token
- `PUT /dnszone/{zoneId}/records › security`: now also accepts a bearer token
- `POST /dnszone/{zoneId}/records/{id} › security`: now also accepts a bearer token
- `DELETE /dnszone/{zoneId}/records/{id} › security`: now also accepts a bearer token
- `GET /pullzone › security`: now also accepts a bearer token
- `GET /pullzone › response 429`: new response, ApiErrorData
- `POST /pullzone › security`: now also accepts a bearer token
- `POST /pullzone/checkavailability › security`: now also accepts a bearer token
- `POST /pullzone/completeExternalDnsCertificate › security`: now also accepts a bearer token
- `POST /pullzone/completeExternalHttpCertificate › security`: now also accepts a bearer token
- `GET /pullzone/count › security`: now also accepts a bearer token
- `GET /pullzone/loadFreeCertificate › security`: now also accepts a bearer token
- `POST /pullzone/requestExternalDnsCertificate › security`: now also accepts a bearer token
- `POST /pullzone/requestExternalHttpCertificate › security`: now also accepts a bearer token
- `GET /pullzone/{id} › security`: now also accepts a bearer token
- `POST /pullzone/{id} › security`: now also accepts a bearer token
- `DELETE /pullzone/{id} › security`: now also accepts a bearer token
- `POST /pullzone/{id}/addAllowedReferrer › security`: now also accepts a bearer token
- `POST /pullzone/{id}/addBlockedIp › security`: now also accepts a bearer token
- `POST /pullzone/{id}/addBlockedReferrer › security`: now also accepts a bearer token
- `POST /pullzone/{id}/addCertificate › security`: now also accepts a bearer token
- `POST /pullzone/{id}/addHostname › security`: now also accepts a bearer token
- `POST /pullzone/{id}/purgeCache › security`: now also accepts a bearer token
- `POST /pullzone/{id}/removeAllowedReferrer › security`: now also accepts a bearer token
- `POST /pullzone/{id}/removeBlockedIp › security`: now also accepts a bearer token
- `POST /pullzone/{id}/removeBlockedReferrer › security`: now also accepts a bearer token
- `DELETE /pullzone/{id}/removeCertificate › security`: now also accepts a bearer token
- `DELETE /pullzone/{id}/removeHostname › security`: now also accepts a bearer token
- `POST /pullzone/{id}/setForceSSL › security`: now also accepts a bearer token
- `POST /pullzone/{id}/updatePrivateKeyType › security`: now also accepts a bearer token
- `POST /pullzone/{pullZoneId}/edgerules/addOrUpdate › security`: now also accepts a bearer token
- `DELETE /pullzone/{pullZoneId}/edgerules/{edgeRuleId} › security`: now also accepts a bearer token
- `POST /pullzone/{pullZoneId}/edgerules/{edgeRuleId}/setEdgeRuleEnabled › security`: now also accepts a bearer token
- `POST /purge › security`: now also accepts a bearer token
- `GET /region › security`: now also accepts a bearer token
- `GET /storagezone › security`: now also accepts a bearer token
- `StorageZoneModel.ReadOnly`: optional property, boolean
- `StorageZoneModel.FtpEnabled`: optional property, boolean
- `StorageZoneModel.SftpEnabled`: optional property, boolean
- `POST /storagezone › security`: now also accepts a bearer token
- `StorageZoneModelAdd.FtpEnabled`: optional property, boolean, nullable
- `StorageZoneModelAdd.SftpEnabled`: optional property, boolean, nullable
- `POST /storagezone/checkavailability › security`: now also accepts a bearer token
- `GET /storagezone/regions › security`: now also accepts a bearer token
- `POST /storagezone/resetReadOnlyPassword › security`: now also accepts a bearer token
- `GET /storagezone/{id} › security`: now also accepts a bearer token
- `POST /storagezone/{id} › security`: now also accepts a bearer token
- `StorageZoneSettingsModel.FtpEnabled`: optional property, boolean, nullable
- `StorageZoneSettingsModel.SftpEnabled`: optional property, boolean, nullable
- `DELETE /storagezone/{id} › security`: now also accepts a bearer token
- `POST /storagezone/{id}/resetPassword › security`: now also accepts a bearer token
- `GET /dnszone/resolve`: new operation `dnsZonePublicResolve`
- `POST /apikey/scoped/{id}/copy`: new operation `copyScopedApiKeyEndpointCopyScopedApiKey`
- `GET /apikey/scoped`: new operation `listScopedApiKeysEndpointListScopedApiKeys`
- `POST /apikey/scoped`: new operation `createScopedApiKeyEndpointCreateScopedApiKey`
- `GET /apikey/scoped/{id}`: new operation `getScopedApiKeyEndpointGetScopedApiKey`
- `DELETE /apikey/scoped/{id}`: new operation `deleteScopedApiKeyEndpointDeleteScopedApiKey`
- `GET /apikey/scoped/permissions`: new operation `getScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissions`
- `ResolvedDnsZoneModel`: new schema
- `CreateScopedApiKeyResponse`: new schema
- `CopyScopedApiKeyRequest`: new schema
- `CreateScopedApiKeyRequest`: new schema
- `GetScopedApiKeyResponse`: new schema
- `ScopedResourceNameResponse`: new schema
- `ScopedResourceTypeInfo`: new schema
- `ScopedPermissionInfo`: new schema
- `PaginationListModelOfGetScopedApiKeyResponse`: new schema
- `securitySchemes.Scoped API Key`: new security scheme

### Documentation

- `GET /billing`: description updated
- `GET /billing/affiliate`: description updated
- `GET /billing/payment-request-invoice/{id}/pdf`: description updated
- `GET /billing/payment-requests`: description updated
- `GET /billing/summary`: description updated
- `GET /billing/summary/{billingRecordId}/pdf`: description updated
- `GET /dnszone`: description updated
- `POST /dnszone`: description updated
- `POST /dnszone/checkavailability`: description updated
- `POST /dnszone/records/scan`: description updated
- `GET /dnszone/{id}`: description updated
- `POST /dnszone/{id}`: description updated
- `DELETE /dnszone/{id}`: description updated
- `POST /dnszone/{id}/dnssec`: description updated
- `DELETE /dnszone/{id}/dnssec`: description updated
- `GET /dnszone/{id}/export`: description updated
- `GET /dnszone/{id}/statistics`: description updated
- `POST /dnszone/{zoneId}/certificate/issue`: description updated
- `POST /dnszone/{zoneId}/import`: description updated
- `GET /dnszone/{zoneId}/records`: description updated
- `PUT /dnszone/{zoneId}/records`: description updated
- `GET /dnszone/{zoneId}/records/scan`: description updated
- `POST /dnszone/{zoneId}/records/{id}`: description updated
- `DELETE /dnszone/{zoneId}/records/{id}`: description updated
- `GET /loadbalancer`: description updated
- `POST /loadbalancer`: description updated
- `GET /loadbalancer/statistics`: description updated
- `GET /loadbalancer/{loadBalancerId}`: description updated
- `POST /loadbalancer/{loadBalancerId}`: description updated
- `DELETE /loadbalancer/{loadBalancerId}`: description updated
- `POST /loadbalancer/{loadBalancerId}/origingroup`: description updated
- `POST /loadbalancer/{loadBalancerId}/origingroup/{id}`: description updated
- `DELETE /loadbalancer/{loadBalancerId}/origingroup/{id}`: description updated
- `POST /loadbalancer/{loadBalancerId}/origingroup/{originGroupId}/origin`: description updated
- `POST /loadbalancer/{loadBalancerId}/origingroup/{originGroupId}/origin/{originId}`: description updated
- `DELETE /loadbalancer/{loadBalancerId}/origingroup/{originGroupId}/origin/{originId}`: description updated
- `GET /loadbalancer/{loadBalancerId}/pullzones`: description updated
- `GET /loadbalancer/{loadBalancerId}/statistics`: description updated
- `GET /loadbalancer/{loadBalancerId}/usage`: description updated
- `GET /pullzone`: description updated
- `POST /pullzone`: description updated
- `POST /pullzone/checkavailability`: description updated
- `POST /pullzone/completeExternalDnsCertificate`: description updated
- `POST /pullzone/completeExternalHttpCertificate`: description updated
- `GET /pullzone/count`: description updated
- `GET /pullzone/loadFreeCertificate`: description updated
- `POST /pullzone/requestExternalDnsCertificate`: description updated
- `POST /pullzone/requestExternalHttpCertificate`: description updated
- `GET /pullzone/tags`: description updated
- `GET /pullzone/{id}`: description updated
- `POST /pullzone/{id}`: description updated
- `DELETE /pullzone/{id}`: description updated
- `POST /pullzone/{id}/addAllowedReferrer`: description updated
- `POST /pullzone/{id}/addBlockedIp`: description updated
- `POST /pullzone/{id}/addBlockedReferrer`: description updated
- `POST /pullzone/{id}/addCertificate`: description updated
- `POST /pullzone/{id}/addHostname`: description updated
- `POST /pullzone/{id}/purgeCache`: description updated
- `POST /pullzone/{id}/removeAllowedReferrer`: description updated
- `POST /pullzone/{id}/removeBlockedIp`: description updated
- `POST /pullzone/{id}/removeBlockedReferrer`: description updated
- `DELETE /pullzone/{id}/removeCertificate`: description updated
- `DELETE /pullzone/{id}/removeHostname`: description updated
- `POST /pullzone/{id}/resetSecurityKey`: description updated
- `POST /pullzone/{id}/setForceSSL`: description updated
- `GET /pullzone/{id}/tags`: description updated
- `POST /pullzone/{id}/tags`: description updated
- `DELETE /pullzone/{id}/tags`: description updated
- `POST /pullzone/{id}/updatePrivateKeyType`: description updated
- `POST /pullzone/{pullZoneId}/edgerules/addOrUpdate`: description updated
- `DELETE /pullzone/{pullZoneId}/edgerules/{edgeRuleId}`: description updated
- `POST /pullzone/{pullZoneId}/edgerules/{edgeRuleId}/setEdgeRuleEnabled`: description updated
- `GET /pullzone/{pullZoneId}/optimizer/statistics`: description updated
- `GET /pullzone/{pullZoneId}/originshield/queuestatistics`: description updated
- `GET /pullzone/{pullZoneId}/safehop/statistics`: description updated
- `POST /purge`: description updated
- `GET /statistics`: description updated
- `GET /storagezone`: description updated
- `POST /storagezone`: description updated
- `POST /storagezone/checkavailability`: description updated
- `POST /storagezone/resetReadOnlyPassword`: description updated
- `GET /storagezone/{id}`: description updated
- `POST /storagezone/{id}`: description updated
- `DELETE /storagezone/{id}`: description updated
- `POST /storagezone/{id}/resetPassword`: description updated
- `GET /storagezone/{id}/statistics`: description updated
- `GET /storagezone/{id}/statistics/egress`: description updated
- `GET /user/audit/{date}`: description updated
- `GET /v1/pricing/{source}/{resourceId}`: description updated
- `GET /videolibrary`: description updated
- `POST /videolibrary`: description updated
- `GET /videolibrary/{id}`: description updated
- `POST /videolibrary/{id}`: description updated
- `DELETE /videolibrary/{id}`: description updated
- `POST /videolibrary/{id}/addAllowedReferrer`: description updated
- `POST /videolibrary/{id}/addBlockedReferrer`: description updated
- `GET /videolibrary/{id}/drm/statistics`: description updated
- `POST /videolibrary/{id}/live/resetAutoCreateStreamKey`: description updated
- `PUT /videolibrary/{id}/live/thumbnail`: description updated
- `DELETE /videolibrary/{id}/live/thumbnail`: description updated
- `PUT /videolibrary/{id}/live/watermark`: description updated
- `DELETE /videolibrary/{id}/live/watermark`: description updated
- `POST /videolibrary/{id}/removeAllowedReferrer`: description updated
- `POST /videolibrary/{id}/removeBlockedReferrer`: description updated
- `POST /videolibrary/{id}/resetApiKey`: description updated
- `POST /videolibrary/{id}/resetReadOnlyApiKey`: description updated
- `POST /videolibrary/{id}/resetWebhookSigningSecret`: description updated
- `GET /videolibrary/{id}/transcribing/statistics`: description updated
- `PUT /videolibrary/{id}/watermark`: description updated
- `DELETE /videolibrary/{id}/watermark`: description updated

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
