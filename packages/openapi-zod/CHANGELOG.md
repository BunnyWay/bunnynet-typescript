# @bunny.net/openapi-zod

## 0.4.1

### Patch Changes

- f1e9d83: The README banner is now the bunny.net logo.
- Updated dependencies [f1e9d83]
  - @bunny.net/openapi-effect@1.4.1

## 0.4.0

### Minor Changes

- 6d12225: An operation whose spec lists several security alternatives, such as
  `[{ AccessKey }, { bearer }]`, is now generated with all of them: `security`
  keeps the first and a new `securityAlternatives` field lists every one. When a
  spec has a scheme a token fits, the generated `create*` takes `{ bearerToken }`
  in place of `{ accessKey }`, one or the other. Everything else is generated as
  before.
  
  Generated code for a spec with several alternatives, or with a scheme a token
  fits, needs `@bunny.net/api-client-zod-runtime` 1.2.0: on an older runtime the
  first does not compile, and the second compiles and then fails every call made
  with a token.
  
  `security` now comes from the alternatives that can be honoured, so it changes
  for four shapes of requirement, none of which Bunny's specs have:
  `[{Unknown},{K}]` and `[{},{K}]` go from no `security` to `K`, `[{A,B},{K}]`
  from `A` to `K`, and `[{A,B}]` from `A` to no `security`, with a warning.

### Patch Changes

- Updated dependencies [6d12225]
  - @bunny.net/openapi-effect@1.4.0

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
