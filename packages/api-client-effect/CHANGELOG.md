# @bunny.net/api-client-effect

## 0.1.8

### Patch Changes

- f1e9d83: The README banner is now the bunny.net logo.
- Updated dependencies [f1e9d83]
  - @bunny.net/api-client-effect-runtime@1.3.2

## 0.1.7

### Patch Changes

- 0e61942: The peer range of `effect` is now `^3.22.6`; it was `^3.22.5`.
- Updated dependencies [0e61942]
  - @bunny.net/api-client-effect-runtime@1.3.1

## 0.1.6

### Patch Changes

- 4834546: Adds the Bunny Database API as a fifth surface, under the `BunnyDatabase`
  namespace: databases, their usage, statistics and access tokens, the regions and
  limits, and live metrics. It is also published on its own, as
  `@bunny.net/api-client-effect-database`,
  `@bunny.net/api-client-effect-v4-database` and
  `@bunny.net/api-client-zod-database`, and takes an API key or a JWT.

## 0.1.5

### Patch Changes

- 6d12225: The core, compute and magic-containers clients can now authenticate with a JWT
  instead of the API key; the README says how. Edge Storage still takes its zone
  password only. The clients and the runtime this package installs are the
  versions that carry it.
  
  Depends on the core client's new minor, in which three listings return an array
  or a page: `pullZonePublicIndexAll`, `storageZonePublicIndexAll` and
  `listVideoLibrariesEndpointListVideoLibraries`. The API answers a page object
  when `page` is above 0 and a plain array otherwise, and the client used to
  decode one of the two. Code that iterates their `value` no longer compiles; read
  the items from both shapes with
  `"Items" in result.value ? result.value.Items ?? [] : result.value`, as the
  README's example now does.
- Updated dependencies [6d12225]
  - @bunny.net/api-client-effect-runtime@1.3.0

## 0.1.4

### Patch Changes

- 9e63a1d: The peer range of `effect` is now `^3.22.5`; it was `^3.21.3`.
- Updated dependencies [9e63a1d]
  - @bunny.net/api-client-effect-runtime@1.2.2

## 0.1.3

### Patch Changes

- 4e07673: Republished without a code change.
- Updated dependencies [4e07673]
  - @bunny.net/api-client-effect-runtime@1.2.1

## 0.1.2

### Patch Changes

- e9e8638: Depends on the clients' new minors, in which `value` of an error status the spec
  declares without content is `unknown` (the API's body) instead of `undefined`;
  their changelogs list what that breaks.
- Updated dependencies [e9e8638]
  - @bunny.net/api-client-effect-runtime@1.2.0

## 0.1.1

### Patch Changes

- 84abb57: The `@effect/platform` peer range is now `^0.97.1`, the range the
  Effect 3 clients and `@bunny.net/api-client-effect-runtime` require. `0.1.0`
  declared `^0.96.1`, which excludes 0.97, so it could not be installed
  alongside them without a peer conflict. It also depends on the republished
  `core` and `storage` clients, which carry the same fix.
