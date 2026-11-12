# @bunny.net/openapi-effect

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
