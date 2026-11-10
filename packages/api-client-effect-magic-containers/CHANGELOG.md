# @bunny.net/api-client-effect-magic-containers

## 1.3.202611101041

Regenerated from the upstream spec (`info.version` 1.0.0, fetched 2026-11-10T10:41Z). **Breaking: the minor was raised.**

1 breaking change(s):

| Rule | Location | Detail |
|---|---|---|
| `property-removed` | `GET /apps/{appId} › response 200 › Application.terminationGracePeriodSeconds` | readers of it will get undefined |

## 1.2.202611100829

Regenerated from the upstream spec (`info.version` 1.0.0, fetched 2026-11-10T08:29Z). **Breaking: the minor was raised.**

6 breaking change(s):

| Rule | Location | Detail |
|---|---|---|
| `property-removed` | `GET /apps/{appId}/volumes › response 200 › ListVolumesResponse.items[] › VolumeInList.mounts` | readers of it will get undefined |
| `operation-removed` | `POST /apps/{appId}/volumes/{volumeId}/attach` | operation gone |
| `schema-removed` | `#/components/schemas/AttachVolumeMountRequest` | exported schema gone |
| `schema-removed` | `#/components/schemas/AttachVolumeRequest` | exported schema gone |
| `schema-removed` | `#/components/schemas/AttachVolumeResponse` | exported schema gone |
| `schema-removed` | `#/components/schemas/VolumeMountInList` | exported schema gone |
