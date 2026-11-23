# @bunny.net/openapi-zod

## 0.3.0

### Minor Changes

- 19e6073: The `DateTime` codec of a generated `schemas.ts` reads a value written without a
  zone (`2026-11-18T10:00:00`) as UTC, where it read local time, and parses every
  other string as before. Regenerating a client changes the instant of every such
  date on any machine that is not in UTC. The exported name and its type are
  unchanged.

### Patch Changes

- Updated dependencies [19e6073]
  - @bunny.net/openapi-effect@1.3.0

## 0.2.1

### Patch Changes

- 4e07673: Republished without a code change.
- Updated dependencies [4e07673]
  - @bunny.net/openapi-effect@1.2.1

## 0.2.0

### Minor Changes

- e9e8638: An error status the spec declares without content is now typed `Schema.Unknown`
  / `z.unknown()` instead of `Schema.Undefined` / `z.undefined()`: the runtimes
  read its body. This widens the emitted error types. A consumer that reads
  `value` of an error union mixing such a status with a typed one must narrow on
  `status` first. A success without content stays `undefined`. The standalone
  client that `openapi-effect` emits without `--service` reads the body the same
  way.

### Patch Changes

- Updated dependencies [e9e8638]
  - @bunny.net/openapi-effect@1.2.0
