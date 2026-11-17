# @bunny.net/openapi-effect

## 1.2.1

### Patch Changes

- 4e07673: Republished without a code change.

## 1.2.0

### Minor Changes

- e9e8638: An error status the spec declares without content is now typed `Schema.Unknown`
  / `z.unknown()` instead of `Schema.Undefined` / `z.undefined()`: the runtimes
  read its body. This widens the emitted error types. A consumer that reads
  `value` of an error union mixing such a status with a typed one must narrow on
  `status` first. A success without content stays `undefined`. The standalone
  client that `openapi-effect` emits without `--service` reads the body the same
  way.

## 1.1.0

### Minor Changes

- 2f21afc: `--target effect-v4` (`generateFromOpenApi({ target: "effect-v4" })`) emits
  services for Effect 4: `HttpClient` from `effect/http`, `Context.Service`,
  `Schema.Int`, `Schema.Literals`, positional `Schema.Record`, `StructWithRest`,
  `DateFromString`, `Schema.Codec` inside a cycle, and
  `@bunny.net/api-client-effect-v4-runtime` as the runtime. The default target,
  `effect-v3`, emits what it did before, byte for byte. A `formatMap` entry may
  now give the `Type` and `Encoded` text of its schema
  (`{ schema, type, encoded }`). A `format` that names an `Object.prototype`
  member (`constructor`, `toString`) is no longer looked up there, on either
  target.
