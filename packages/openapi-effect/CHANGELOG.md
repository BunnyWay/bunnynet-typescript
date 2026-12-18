# @bunny.net/openapi-effect

## 1.4.1

### Patch Changes

- f1e9d83: The README banner is now the bunny.net logo.

## 1.4.0

### Minor Changes

- 6d12225: An operation whose spec lists several security alternatives, such as
  `[{ AccessKey }, { bearer }]`, is now generated with all of them: `security`
  keeps the first and a new `securityAlternatives` field lists every one, so the
  runtime can send whichever fits the credential the client holds. An operation
  with one alternative is generated as before.
  
  Generated code for a spec with several alternatives needs
  `@bunny.net/api-client-effect-runtime` 1.3.0 or
  `@bunny.net/api-client-effect-v4-runtime` 1.3.0 to compile.
  
  `security` now comes from the alternatives that can be honoured, so it changes
  for four shapes of requirement, none of which Bunny's specs have:
  
  | Requirement       | Before        | Now                           |
  | ----------------- | ------------- | ----------------------------- |
  | `[{Unknown},{K}]` | no `security` | `K`                           |
  | `[{},{K}]`        | no `security` | `K`                           |
  | `[{A,B},{K}]`     | `A`           | `K`                           |
  | `[{A,B}]`         | `A`           | no `security`, with a warning |
  
  `diff` now judges security. Breaking: an operation stops accepting a kind of
  credential (`security-kind-removed`), an operation that needed none starts
  needing one (`security-required-added`), a scheme leaves
  `components.securitySchemes` (`security-scheme-removed`). An operation that
  accepts one more kind of credential, and a new scheme, are listed under Added;
  an operation made public under Changed.
  
  `@bunny.net/openapi-effect/openapi` exports `resolveSecurity` and
  `securityKind`. `resolveSecuritySchemeName` is deprecated and unchanged.

## 1.3.0

### Minor Changes

- 19e6073: A `date-time` is now generated as `DateTimeZ`, a codec `schemas.ts` declares and
  exports when the spec uses the format, instead of `Schema.Date` (Effect 3) or
  `Schema.DateFromString` (Effect 4). It reads a value written without a zone
  (`2026-11-18T10:00:00`) as UTC, where those schemas read local time, and parses
  every other string as before. An unparseable string still fails to decode, and
  an invalid `Date` still fails to encode.
  
  Regenerating a client changes the instant of every date the API writes without a
  zone, on any machine that is not in UTC. `DateTimeZ` is a reserved name, with
  `SchemaTransformation` on Effect 4: a component with either name gets a `2`
  suffix. A `formatMap` entry for `date-time` still replaces the mapping, and the
  codec is then not declared; `format: date` is unchanged.
  
  The schema of a date field is no longer `typeof Schema.Date` (or
  `typeof Schema.DateFromString`), and the text of an Effect 3 decode failure on a
  date differs; the error tag and channel do not.
  
  `@bunny.net/openapi-effect/openapi` exports `ZONELESS_DATE_TIME`, the pattern
  the codec matches.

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
