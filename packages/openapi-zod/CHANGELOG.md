# @bunny.net/openapi-zod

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
