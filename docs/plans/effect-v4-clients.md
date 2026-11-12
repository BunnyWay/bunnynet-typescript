# Effect 4 clients: `@bunny.net/api-client-effect-v4-<surface>`

Design for adding an Effect 4 flavour of the generated clients beside the Effect
3 one, in the same repository, same spec sync, same release path. Written
2026-11-12 against `main` at `7f15484`. Facts below were measured on
`effect@4.1.4` installed in a scratch folder, not recalled. Status: implemented
on 2026-11-12; the decisions at the end are settled, and "Spike findings"
records what the implementation measured.

## One spelling

The flavour is called `effect-v4` everywhere: packages
`@bunny.net/api-client-effect-v4-<surface>`, generator target
`--target effect-v4` (default `effect-v3`), pnpm catalogs `effect-v3` and
`effect-v4`, root scripts `codegen:<name>-effect-v4` and `codegen:effect-v4`,
snapshot files `*.effect-v4.*`, consumer example
`examples/deno-consumer-effect-v4`. A prefix of `api-client-effect-` does not
select a flavour: `api-client-effect-v4-core` matches every
`api-client-effect-*` glob, so anything that must tell the flavours apart (the
consumer staging, prose that says "every `api-client-effect-*` client") works
from an explicit list, never a prefix.

## What Effect 4 is, today

| Fact                        | Measured                                                                                   |
| --------------------------- | ------------------------------------------------------------------------------------------ |
| `effect` dist-tags          | `latest` 4.1.4, `prev` 3.22.4 (last v3)                                                    |
| `@effect/platform`          | 0.97.x, v3 only; v4 has no platform package: HTTP lives at `effect/http`                   |
| `@effect/platform-node`     | 4.1.4, peer `effect ^4.1.4` and `redis`; this plan does not use it                         |
| `effect/http` stability     | every module tagged `@stability unstable` (102 tags in `HttpClient.d.ts` alone)            |
| `effect@4.1.4` dependencies | none, no peers; `exports` has `./http`                                                     |
| tsconfig                    | README asks for `strict: true` and `moduleResolution` bundler/node16/nodenext; ours comply |

### API deltas on the surface we emit or call

The runtime is 4 files, 1070 lines; the generator has 46 Effect-specific
emission sites in `generator.ts` (11 in the format map and type text, 20 in the
schema emitters, 14 in imports and legacy-mode helpers, 1 in the service head).
Measured, by file and line, against `dist/*.d.ts`:

| Effect 3 (today)                                                                                                                                                                                                                                                                                                                                                        | Effect 4.1.4                                                                                                                                                                                                                                                                | Where                                                                                                                  |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `import { HttpClient, HttpClientRequest, HttpClientResponse, HttpBody, HttpClientError } from "@effect/platform"`                                                                                                                                                                                                                                                       | same module names from `"effect/http"`                                                                                                                                                                                                                                      | runtime `operation.ts`, generated `client.ts`, consumer example                                                        |
| `HttpClientError.HttpClientError = RequestError \| ResponseError`, two classes, `_tag` `"RequestError"` / `"ResponseError"`                                                                                                                                                                                                                                             | one class, `_tag: "HttpClientError"`, with a `reason` from `TransportError \| EncodeError \| InvalidUrlError \| StatusCodeError \| DecodeError \| EmptyBodyError`; `RequestError` / `ResponseError` are type aliases over the reasons (`HttpClientError.d.ts:36, 262, 270`) | runtime `redactHttpClientError` (`operation.ts:298-328`), `testing.ts:128` stub, README error taxonomy                 |
| `Context.Tag(id)<Self, Shape>()`                                                                                                                                                                                                                                                                                                                                        | `Context.Service<Self, Shape>()(id)`, the curried class form (`Context.d.ts:196`); `Context.Tag` is gone                                                                                                                                                                    | generated service class, runtime `BunnyCredentials`                                                                    |
| `Schema.Number.pipe(Schema.int())`                                                                                                                                                                                                                                                                                                                                      | `Schema.Int`                                                                                                                                                                                                                                                                | generator `:409`                                                                                                       |
| `Schema.Literal(a, b, …)`                                                                                                                                                                                                                                                                                                                                               | `Schema.Literal(a)` takes one; `Schema.Literals([a, b, …])` (`:2242`, `:4228`)                                                                                                                                                                                              | generator `:298`; 69 sites in current output                                                                           |
| `Schema.Record({ key, value })`                                                                                                                                                                                                                                                                                                                                         | `Schema.Record(key, value)`, positional (`:3363`)                                                                                                                                                                                                                           | generator `:566, :571`; 88 sites                                                                                       |
| `Schema.Struct({…}, Schema.Record(…))` (index signature)                                                                                                                                                                                                                                                                                                                | `Schema.StructWithRest(Schema.Struct({…}), [Schema.Record(…)])` (`:3034`, `:3555`)                                                                                                                                                                                          | generator `formatStruct` `:262`; 6 sites (mc 4, storage 2)                                                             |
| `Schema.Tuple(a, b)` / `Schema.Tuple([…], rest)`                                                                                                                                                                                                                                                                                                                        | `Schema.Tuple([a, b])` / `Schema.TupleWithRest(tuple, [rest])` (`:3720`, `:3887`)                                                                                                                                                                                           | generator `:434-474`; 0 sites in Bunny output, exercised by fixtures                                                   |
| `Schema.Union(a, b, c)`                                                                                                                                                                                                                                                                                                                                                 | `Schema.Union([a, b, c])` (`:4173`); the empty-union rule stays                                                                                                                                                                                                             | generator union emission; 137 sites                                                                                    |
| `Schema.Date` (string → Date)                                                                                                                                                                                                                                                                                                                                           | `Schema.DateFromString` (`:7201`); v4 `Schema.Date` accepts only Date instances                                                                                                                                                                                             | generator `:74`; 61 sites                                                                                              |
| `Schema.Uint8ArrayFromSelf` (`format: binary`)                                                                                                                                                                                                                                                                                                                          | `Schema.Uint8Array` (`:7886`)                                                                                                                                                                                                                                               | generator `:76`; 4 sites                                                                                               |
| `Schema.UUID` (`format: uuid`)                                                                                                                                                                                                                                                                                                                                          | `Schema.String` with the `isUUID()` check (`:5712`)                                                                                                                                                                                                                         | generator `:72`; 0 sites, default format map                                                                           |
| `Schema.Schema<T, E>` / `Schema.Schema.Type<S>`                                                                                                                                                                                                                                                                                                                         | `Schema.Codec<T, E>` / `S["Type"]`                                                                                                                                                                                                                                          | generator recursive types `:284, :644, :772, :1256` (service mode; the legacy-mode sites are rejected for `effect-v4`) |
| `Schema.Schema.AnyNoContext` / `Schema.Schema.Any`                                                                                                                                                                                                                                                                                                                      | `Schema.Codec<unknown, unknown, never, never>`: pinned to no decoding and no encoding services. Not `Schema.Top`, whose services are `unknown` and would force a cast to keep `R = never`                                                                                   | runtime `ResponseEntry.schema`, `OperationDescriptor.input` (`operation.ts:103`), the cast at `:429`                   |
| `Schema.decodeUnknown` / `encodeUnknown`                                                                                                                                                                                                                                                                                                                                | `Schema.decodeUnknownEffect` / `encodeUnknownEffect`                                                                                                                                                                                                                        | runtime                                                                                                                |
| `ParseResult.ParseError`                                                                                                                                                                                                                                                                                                                                                | `Schema.SchemaError`                                                                                                                                                                                                                                                        | runtime `BunnyDecodeError` cause                                                                                       |
| `Either`                                                                                                                                                                                                                                                                                                                                                                | `Result` (`Either.d.ts` absent; `Effect.result` replaces `Effect.either`)                                                                                                                                                                                                   | runtime `testing.ts` (5 uses), `test/operation.test.ts` (7 uses)                                                       |
| `Config.redacted`                                                                                                                                                                                                                                                                                                                                                       | `Config.Redacted` (`Config.d.ts:1412`)                                                                                                                                                                                                                                      | runtime credentials                                                                                                    |
| `Effect.timeoutFail`                                                                                                                                                                                                                                                                                                                                                    | absent (`timeout`, `timeoutOrElse` exist)                                                                                                                                                                                                                                   | generator legacy `makeClient` mode only (`:1123`)                                                                      |
| `Effect.scoped` around `HttpClient.execute`                                                                                                                                                                                                                                                                                                                             | no longer load-bearing: v4 `execute` has no `Scope` in `R` (`HttpClient.d.ts:122`)                                                                                                                                                                                          | runtime `operation.ts:467`                                                                                             |
| `HttpBody.uint8Array/.text/.formData`, `HttpClientRequest.bearerToken/setHeader/setUrlParam/appendUrlParam(s)/setBody/make`, `HttpClientResponse.fromWeb`, `FetchHttpClient.layer`, `Layer.effect/succeed`, `Effect.withSpan/orElseSucceed/mapError/retry`, `Redacted.make/value/isRedacted`, `Data.TaggedError`, `Schema.optional/NullOr/Struct/Array/Unknown/suspend` | unchanged                                                                                                                                                                                                                                                                   | everywhere else                                                                                                        |

Verified already, so not spike items: v4 `Schema.optional` is
`optionalKey<UndefinedOr<S>>` (`:2000`) and its `Type` is
`{ readonly a?: string | undefined }`, the same as v3;
`Context.Service<Self, Shape>()(id)` with `make` / `layer` / `Default` statics
compiles to `Layer<Svc, never, HttpClient.HttpClient>`; `DateFromString` rejects
invalid strings.

## Packages

Six new packages, mirroring the Effect 3 set one to one:

| Package                                            | Role                                                                                                    | Version                              |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| `@bunny.net/api-client-effect-v4-runtime`          | port of the runtime (operation, errors, credentials, testing harness)                                   | 1.0.0                                |
| `@bunny.net/api-client-effect-v4-core`             | generated                                                                                               | spec-derived, same as the v3 sibling |
| `@bunny.net/api-client-effect-v4-compute`          | generated                                                                                               | same                                 |
| `@bunny.net/api-client-effect-v4-magic-containers` | generated; the narrow barrel, like its v3 sibling, because the name collision is a property of the spec | same                                 |
| `@bunny.net/api-client-effect-v4-storage`          | generated                                                                                               | same                                 |
| `@bunny.net/api-client-effect-v4`                  | umbrella, `workspace:^` on the five                                                                     | 0.1.0                                |

Rules:

- Peer `effect: catalog:effect-v4` only; no `@effect/platform` peer. pnpm named
  catalogs in `pnpm-workspace.yaml`:
  `catalogs: { effect-v3: { effect: ^3.21.3, "@effect/platform": ^0.97.1 }, effect-v4: { effect: ^4.1.4 } }`;
  `zod` stays in the default `catalog:`. Every current `catalog:` reference to
  Effect moves to `catalog:effect-v3`: the six Effect `package.json` files (four
  clients, runtime, umbrella), the root `package.json` devDependencies and
  `examples/deno-consumer/package.json`; the eight Zod files reference
  `catalog:` for `zod` only and do not move. Published v3 ranges do not change,
  so no v3 version moves. The `pnpm-workspace.yaml` comment is rewritten. Step
  4's `publish:dry-run` confirms `catalog:effect-v4` is rewritten to `^4.1.4` in
  the packed `package.json`.
- Service tag strings carry the package name as today:
  `@bunny.net/api-client-effect-v4-core/BunnyCore`. Exported names (`BunnyCore`,
  `PullZoneModel`, `BunnyCredentials`, the error classes) stay identical to v3.
  A consumer migrates by changing the import specifier, with one exception the
  README states: the transport member of the error channel is Effect 4's own
  `HttpClientError` (one tag, a `reason`), so a `catchTag("RequestError")`
  becomes `catchTag("HttpClientError")` plus a match on `reason._tag`.
- Generated clients of one spec version together: `specs.json` `packages[]`
  gains a third entry per spec (`codegenTask: codegen:<name>-effect-v4`), so the
  sync regenerates and restamps all three flavours in one PR and the breaking
  rule raises the minor for all three. The changelog section is the same text.
  `recordOne`, `check`, `sync`, `writeChangelog` and the PR summary already loop
  over `entry.packages` and assume nothing about their number.
- The `codegen:<name>-effect-v4` scripts carry the same
  `--patch
  specs/patches/<name>.json` as their v3 siblings (core and storage
  have one), `--runtime @bunny.net/api-client-effect-v4-runtime` and the v4
  service tag. The root `codegen:effect-v4` runs the four, and `codegen` runs
  it, so `pnpm codegen` still means every client.
- No `CHANGELOG.md` at first publish: the file is created by the first sync, and
  a first publish without it gets the publish and the tag and no GitHub release,
  which is the documented behaviour. The v3 sibling's changelog is not copied;
  its headings name versions the v4 package never published.
- `files`, `declarationMap: false`, inline sources, README shape, LICENSE copy:
  as the house rules in `docs/agent_development.md` "Adding a library".

Why separate names rather than a major of the existing packages: the generated
version is `<spec major>.<minor>.<fetch time>`, owned by the spec. There is no
digit left to encode the Effect major, and the two flavours must publish side by
side for as long as consumers run Effect 3.

### First generation of a new flavour

Adding a third `packages[]` entry changes no hash, so neither `record` nor
`sync` writes anything, and the live-URL default of the `codegen:*` scripts
would generate from today's spec while the registry claims the recorded one. The
bootstrap of a flavour is therefore its own procedure, which becomes a step in
"Adding a library" ("a new flavour of an existing spec"):

1. `pnpm codegen:<name>-effect-v4 --input specs/<name>.json`: the recorded
   canonical snapshot, the same trailing `--input` override `sync` uses; the
   script applies the spec patch. Regenerating from the snapshots reproduces the
   committed v3 and Zod files (measured in the bootstrap review), so the v4 code
   describes the same document as its siblings at the same version. Struct key
   order follows the sorted snapshot until the first sync, which feeds one
   fetched copy to all three flavours (`docs/spec-sync.md`, "up to key order").
2. `pnpm specs:adopt <name>`: a new `scripts/specs.ts` command that writes the
   entry's `packageVersion` into every package of the entry that has no version
   yet (`version` absent or `0.0.0`, the state a freshly created package is in),
   skips every package whose version already equals `packageVersion` (the
   existing siblings, always), writes no changelog and changes no registry
   field. It refuses a package carrying any other version, with a pointer to
   `restamp`, so it cannot be the tool that quietly undoes a bump (for example
   the one `changeset version` writes after a runtime major, where `restamp` is
   the right fix). It is the one sanctioned way a generated client gets its
   version outside `record`, `sync` and `restamp`, so the rule "never set a
   generated client's version by hand" keeps holding. `specs:verify` then passes
   for the same reason it passes today.

## Generator: one `openapi-effect`, a `--target` flag

The emission differences are the 46 sites above. A second generator package
would copy 1,800 lines to change those; a target switch keeps one code path and
one breaking-change differ.

- `generateFromOpenApi({ target: "effect-v3" | "effect-v4" })`, default
  `effect-v3`; CLI `--target effect-v4`.
- A `Target` record holds the per-target strings and the emitters read from it:
  http module specifier, runtime module, service constructor head, the format
  map as `format → { schema expression, Type text, Encoded text }` (so
  `schemaToTypeText` stops comparing emitted strings such as `"Schema.Date"`,
  and a v4 date or binary field inside a cycle cannot fall through to
  `unknown`), integer schema, literal renderer (`Literal` / `Literals`), record
  renderer, struct-with-rest renderer, tuple renderers, union renderer, codec
  type names. No `if (target === …)` in a template. A user `--format-map` is a
  set of schema expressions in one target's dialect; the generator README says
  it applies as written for the target selected.
- Legacy `makeClient` mode (no `--service`) inlines a runtime that uses
  `Schema.decodeUnknown`, `Effect.timeoutFail` and `Effect.retry`, which is
  exactly the policy surface Bunny's packages do not ship. `--target effect-v4`
  without `--service` is a CLI error, and the v4 snapshot set is service mode
  only.
- `--target` and `generateFromOpenApi({ target })` are new public surface of the
  published `@bunny.net/openapi-effect@1.0.0`: a minor changeset and a README
  section for the flag. Its version PR merges after the hand publish of the new
  names (see "Sync, release, docs").
- `openapi.ts` (content pick, operation naming, `ensureUniqueName`) and
  `breaking.ts` are target-independent (grep for `Schema.`, `"effect"`,
  `@effect` over both: 0), so operation names cannot diverge between flavours of
  one version and one differ serves three flavours.

### Snapshots and the compile gate

Snapshot files are excluded from every type-check today (`tsconfig.lint.json`,
`deno.json`, the generator's `tsconfig.json`), and Bunny's four specs contain 0
cycles, 0 tuples and 0 UUIDs, so the only compile proof of emitted code is the
real generated packages, and the cyclic `suspend` + `Codec<T, E>` path is
compiled by nothing. Effect 4 makes that gap matter, so step 2 adds:

- A v4 snapshot set over the same three fixtures, service mode
  (`__snapshots__/*.effect-v4.*`). The v3 snapshots gain lines only
  (`git diff --stat` of `__snapshots__` shows insertions only), because the
  fixtures gain cases additively: a tuple with and without rest, `format: uuid`,
  `format: binary`, a `date-time` inside a cycle, and an object with properties
  plus `additionalProperties`.
- A compile gate per Effect major: one private workspace member per flavour
  under `examples/` (`codegen-gate-effect-v3`, `codegen-gate-effect-v4`;
  `"private": true`, no `version`, so changesets neither version nor publish
  them, and `publish:dry-run` keeps its `./packages/*` filter), each depending
  on its Effect major and its runtime. A snapshot file cannot be type-checked
  where it sits: bare `effect` resolves from the importing file's directory,
  which for `packages/openapi-effect/test/__snapshots__/` is the root
  `node_modules/effect` (3.22.4), the runtime import resolves to nothing there,
  and every client snapshot imports `./schemas.ts`, whose sibling is named
  `<fixture>.service.schemas.snap.ts`. So a staging step, the same shape as
  `stage-consumer.ts`, copies each target's service-mode snapshots
  (`<fixture>.service.{schemas,client}.snap.ts` for `effect-v3`, whose names
  stay unsuffixed, and `<fixture>.service.{schemas,client}.effect-v4.snap.ts`
  for `effect-v4`) to
  `examples/codegen-gate-<target>/src/<fixture>/{schemas,client}.ts`, and
  asserts it copied exactly three fixtures times two files per target, exiting
  non-zero otherwise, so a glob that matches nothing or only some files fails by
  name rather than through `tsc`'s "no inputs" error (a gitignored folder,
  excluded from `deno fmt` and `deno lint` as
  `examples/deno-consumer/node_modules` is), and `tsc -p` runs on the member,
  where `effect`, the runtime and `./schemas.ts` all resolve from the member's
  own directory. The script is `scripts/stage-gates.ts` (or a mode of
  `stage-consumer.ts`), with its entry in `deno.json` `check` and the coverage
  exclude in `vitest.config.ts`; `pnpm example:check` runs the staging and both
  gates. The v3 gate closes the existing gap at the same time. `paths` could
  redirect the bare imports but not `./schemas.ts`, and renaming the snapshot
  files would move every v3 snapshot name.
- A regression measurement for the default target: regenerate the four v3
  clients from `specs/<name>.json` on a copy and compare sorted lines against
  the tree, excluding the `securitySchemes` literal. Expect 0 differing lines.
  That is the proof that `effect-v3` is the default in fact, and that the
  `Target` refactor moved nothing npm already has.

## Runtime port

`api-client-effect-v4-runtime` is a copy of the four files with the deltas in
the table applied. It is not shared source: the two Effect type systems cannot
be imported into one module, and the runtime is small enough that two copies
cost less than an abstraction over them.

Two functions are hand-ported, not copied, because the error shape changed:
`redactHttpClientError` (`operation.ts:298-328`), which rebuilds the failure
with the credential stripped from the request, has to rebuild a single
`HttpClientError` around a new reason with the redacted request on the reason,
for the transport reasons and the three response reasons alike (`request` and
`response` on the wrapper are getters derived from the reason); and the stub
transport in `testing.ts:128`. This is the function that makes "no rendering can
reveal the key" true, so it is also where the spike measures.

The guard on the port: the same `it` cases with the same names and the same
assertions as the v3 runtime's tests, with only Effect API spellings changed
(`Either` → `Result` touches bodies, not imports). The implementation review
checks the case names match between the two runtimes and none was dropped. Two
cases are added to both Effect runtimes, as runtime tests beside the contract
(`test/redaction.test.ts` on Effect 3, `test/effect4.semantics.test.ts` on
Effect 4; every generated service reaches the behaviour through
`executeOperation`): a transport failure and a response-reason failure, each
rendered with `JSON.stringify`, `String` and `Cause.pretty`, contain the stub
key 0 times; and the span name and its two attributes of one operation, asserted
through a capturing `Tracer.make` and `Effect.withTracer`. On Effect 4 a third
case records every span, ours and the HTTP client's, under a header, a cookie
and a query scheme, and finds the key on none. Neither applies to the Zod
runtime: it emits no span and its transport error carries no request-bearing
response. A binary-body case is in the Effect 4 semantics test; the Effect 3 and
Zod harnesses did not gain it.

`Effect.scoped` is kept around `execute` for symmetry with v3, with a comment
that v4 needs no scope there; the spike checks that a `binary` / `stream`
response read fully releases the loopback server's socket.

## Where the v4 flavour departs from v3, and where it does not

The maintainer allowed the v4 flavour to differ from v3 where Effect 4 changed
the idiom. The rule applied: adopt a v4 idiom when it costs a consumer nothing
to migrate from v3, and keep the v3 shape when the idiom would change a type a
consumer already holds. Any spike result that changes an item below goes back to
the Effect TS reviewer, and to Compliance for the docs, before step 2.

Adopted:

- **One dependency.** `effect/http` replaces `@effect/platform`, so the install
  line is `effect` plus our package, and the consumer provides
  `FetchHttpClient.layer` from `effect/http`. The README leads with that.
- **Effect 4's transport error.** The transport member of `BunnyClientError` is
  v4's `HttpClientError` (one tag, a `reason`), not a re-creation of v3's two
  classes. The README's error-taxonomy section shows the `catchTag` change.
- **`Context.Service`** for the generated service and `BunnyCredentials`, with
  the same `make` / `layer` / `Default` statics as today.
- **`Schema.Int`**, **`Schema.DateFromString`**, **`Schema.Literals`**,
  positional **`Schema.Record`**, **`StructWithRest`**, **`Schema.Uint8Array`**,
  **`Schema.Codec<T, E>`**. Same decoded types as v3; the spike checks the
  equivalence for every changed constructor, not only for `Int` and dates.
- **Decode errors carry `Schema.SchemaError`** as the cause of
  `BunnyDecodeError`; the message is produced by Effect 4's formatter rather
  than by the runtime's own flattening of a `ParseError` tree. No v3 test
  compares the message text; the spike adds one on the v4 runtime.
- **Codecs are pinned to no services** (`Schema.Codec<any, any, never,
  never>`
  for `ResponseEntry.schema` and `OperationDescriptor.input`), so every
  operation keeps the `Effect<A, E, never>` shape with no cast, and no v4 schema
  can smuggle a requirement into a client method.

Kept as in v3, deliberately:

- **`Schema.Struct` constants, not `Schema.Class`.** Classes would give every
  model a nominal type and a constructor, which is a different API from the
  structural one v3 consumers hold. The models stay data.
- **`Schema.optional`, not `optionalKey`.** OpenAPI's non-required property is
  "absent or present"; `optional` additionally admits an explicit `undefined`,
  which callers write and `JSON.stringify` drops. Verified: same `Type` as v3.
- **`Date`, not `DateTime.Utc`.** `Schema.DateTimeUtcFromString` is the more
  Effect-native choice and would change the type of every timestamp field.
  Rejected for the first v4 line; it can be a v4-only major later.
- **Spans stay in the runtime** (`Effect.withSpan` around `executeOperation`);
  generated methods are not wrapped in `Effect.fn`. One span per operation with
  the same name and attributes as v3 is the contract, and the generated code
  stays transport-free.

## Workspace mechanics

Every registration site, by file:

- `tsconfig.json` references: six more projects. Each package compiles against
  its own `node_modules/effect`, so v3 and v4 builds do not see each other.
- `tsconfig.lint.json`: an explicit `paths` entry for
  `@bunny.net/api-client-effect-v4-runtime/testing`, as the v3 and Zod
  `/testing` subpaths have (the `@bunny.net/*` wildcard would map it to a
  `testing/mod.ts` that does not exist). Two `effect` majors in one lint program
  are fine because the types never meet; the spike confirms `tsc` and `tsc-rs`
  agree, and that the `@effect/language-service` patch (which declares no peer)
  still raises `multipleEffectProvide` on v4 sources rather than skipping them.
- `deno.json`: six more `imports` mappings, six more `check` entries, and the
  `example` task runs `deno check` and `deno run` on the v4 example too, since
  `deno.yml` runs nothing but that task. The vitest alias is derived from
  `deno.json`, so tests pick the packages up without a vitest change.
  `nodeModulesDir: manual` resolves `effect` from the importing package's own
  `node_modules`; the spike confirms `deno check` agrees.
- Consumer examples: `examples/deno-consumer` holds `effect: catalog:effect-v3`
  and cannot hold two majors, so `examples/deno-consumer-effect-v4` (its own
  `package.json` with `catalog:effect-v4`, `deno.json` with
  `nodeModulesDir: manual`, `tsconfig.json`) imports the six v4 tarballs.
  `scripts/stage-consumer.ts` splits on an explicit list: the six v4 packages
  into the v4 example, everything else into the v3 one; `example:check` and
  `example:node` cover both directories. `pnpm example` and `deno task example`
  both run both.
- Root `package.json` scripts: `codegen:<name>-effect-v4` ×4,
  `codegen:effect-v4`, `codegen` extended, `specs:adopt`.
- `specs.json`: the third `packages[]` entry per spec and its `$comment` ("one
  per flavour").
- `scripts/specs.ts`: `adopt`; `restamp <name>` gains
  `--changed packages/<dir>...` and `--body <text>`: every package of the entry
  still republishes at one version, the packages named in `--changed` get
  `<text>` as their changelog section and the others get "Republished without a
  code change, to keep every flavour of this spec at one version" (see decision
  1); the doc comments at `:50` and `:83`.

## Sync, release, docs

- Sync: the third `packages[]` entry, the four scripts and `adopt` are the whole
  change. `specs:verify` holds the v4 versions to the registry like the others.
- Release: the merge carries two changesets (`openapi-effect` minor,
  `api-client-effect-runtime` patch), so the Release run on `main` opens the
  version PR and publishes nothing: the run is green. While that PR is open, the
  hand publish runs from a clean `main` (`pnpm verify`,
  `pnpm changeset publish`, `git push --follow-tags`): `changeset publish`
  ignores pending changesets and publishes exactly the six names not on npm.
  Then the six trusted publishers (repo, `changeset.yml`, environment `npm`) and
  "require 2FA and disallow tokens". Only then is the version PR merged; its
  Release run publishes the two bumps over OIDC and skips the six. The other
  order would publish the bumps and then fail on the six, leaving a bump on npm
  without its tag and release. The runtime and the umbrella get no changeset for
  their first publish (as `openapi-effect` did); "Adding a library" step 7 says
  so.
- Docs that restate the flavour count or the pattern, all amended in step 4:
  `CLAUDE.md:9` ("two flavours"), `docs/agent_development.md` (layout, "Adding a
  library" with the new-flavour step, the Commands list with `specs:adopt` and
  the `restamp` flags, CI section, the versioning paragraph),
  `docs/human_development.md` ("two packages, one per flavour", "both
  flavours"), `docs/spec-sync.md` (three packages per spec, `adopt`, the restamp
  `--changed` body), `docs/testing.md` (the contract harness in three runtimes,
  the snapshot compile gate), `packages/api-client-effect-runtime/README.md:10`
  ("every `api-client-effect-*` client shares" becomes an explicit list), the
  generator README (`--target`), the root README list, README per new package
  with an "Effect 3 or 4?" line pointing at the sibling and the error-taxonomy
  difference.
- Reviewer prompts, same change: `reviewer/codegen.md` (target rule: an emitter
  reads the `Target` record and a target-conditional in a template is a finding;
  the v4 mappings under "Settled mapping choices"; three flavours; the compile
  gate), `reviewer/effect-ts.md` (two runtimes, `effect/http`, the transport
  member differs between Effect majors), `reviewer/security.md` (three reveals,
  one per runtime; the v4 dependency list), `reviewer/release.md` (six more
  tarballs, the v4 runtime's `./testing` subpath, `adopt`, the restamp
  `--changed` body), `reviewer/prose.md:78` (three parallel READMEs),
  `reviewer/compliance.md` (named catalogs).

## Sequence

0. **Spike (one branch, nothing published).** Hand-port the runtime and
   regenerate all four specs plus the three fixtures with a throwaway
   `--target effect-v4` emitting the table above, in service mode, compiled.
   Goal: a green `pnpm verify` with the four v4 clients and their tests, plus
   these measurements, each written down with its number:
   - redaction under the v4 error shape: a transport failure and a
     response-reason failure, rendered with `JSON.stringify`, `String` and
     `Cause.pretty`, stub key count 0 in each;
   - `executeOperation`'s inferred `R` is `never` with no cast, as an assignment
     to `Effect<…, …, never>` in a type test;
   - one generated model per changed constructor (`Literals`, `Record`,
     `StructWithRest`, `Tuple`/`TupleWithRest`, `Uint8Array`, `isUUID`,
     `DateFromString`), decoded and encoded both ways; `DateFromString` on
     `format: date` values (`2026-11-12`) and on Bunny's offset-less timestamps,
     and the encode round-trip to an ISO string;
   - the `BunnyDecodeError` message under the v4 formatter, asserted;
   - a `binary` / `stream` response read fully releases the loopback socket;
   - `Config.Redacted("BUNNY_API_KEY")` under the README's `fromEnv` keeps
     `accessKey` a `Redacted<string>` end to end;
   - `tsc`, `tsc-rs`, `deno check` and the language-service patch over a lint
     program holding both Effect majors;
   - the fixture snapshots of both targets compile through the staging gate. Any
     result that changes a "departs / kept" item returns to review before
     step 2.
1. **Plan review**, then a fold of the spike's findings and a confirmation
   round.
2. **Generator target, snapshots, compile gate.** `Target` record, `--target`,
   the fixture additions, the two gate members, the `openapi-effect` minor
   changeset and README. The v3 snapshots gain lines only; the four v3 clients
   regenerate to 0 differing lines.
3. **Runtime package** with the copied contract cases green and the new cases on
   both runtimes.
4. **Four clients, umbrella, wiring.** Named catalogs, `specs.json` entries,
   scripts, `adopt`, the `restamp` `--changed` body, tsconfig and deno entries,
   the second example and the staging split, READMEs, the docs and reviewer
   prompts above. First generation per "First generation of a new flavour".
   `pnpm verify`, `deno task verify` and `specs:verify` green.
5. **Implementation review**, then the merge (green Release run, version PR
   opened), the hand publish while the version PR is open, the trusted
   publishers, the 2FA setting, then the version PR.

Size: the runtime port and the generator target are the real work, roughly a day
and a half each including the tests and the gate; the packages, wiring and docs
are a day of mechanical work, plus review.

## Decisions taken (2026-11-12)

1. **Peer range `^4.1.4`.** `effect/http` is still tagged unstable, so a v4
   minor may move something the runtime or the generated `client.ts` imports.
   Two cases: a break inside the runtime's own code ships as a runtime patch,
   which the clients' `^1.0.0` peer admits, and nothing republishes; a break in
   generated code is a generator change, a regeneration of the four v4 clients
   and
   `pnpm specs:restamp <name> --changed packages/<the v4 client> --body "<what moved>"`
   per spec. The registry holds one version per spec and `specs:verify` fails
   when any package of an entry differs from it, so a restamp always republishes
   all three flavours of the spec; `--changed` only decides which changelog
   sentence each package gets, so none is false. The v3 and Zod siblings
   republish without a code change, which is the cost decision 2 records. A
   generator-only fix with no version move publishes nothing, so the restamp is
   part of the fix, not an afterthought.
2. **Effect 3 stays.** Both flavours regenerate from every sync for as long as
   the repository exists; nothing in this design assumes v3 is retired. The cost
   is CI time for six more packages, six more trusted publishers, and the
   occasional no-op republish of the v3 and Zod clients when decision 1's
   restamp runs.
3. **The v4 umbrella exists**, for symmetry with the install line the READMEs
   lead with.

## Spike findings (2026-11-12, branch `spike/effect-v4`)

Step 0 was run as written, and since the port compiled and the measurements
held, steps 2 to 4 were carried through on the same branch. Measured:

- **The runtime port compiled on the first `tsc`** with the delta table applied;
  nothing in the table was missing for the runtime. One API the table did not
  list: `UrlParams.makeUrl` is gone in v4, and `HttpClient.make` hands the
  resolved `URL` to its callback instead, which the stub transport now uses.
  `request.urlParams` is an object with a `params` array rather than the array
  itself (one test assertion changed).
- **The four v4 clients compiled on the first `tsc -b`** after generation from
  the snapshots with the `Target` record; the three fixture snapshots compile
  through the gate; the default target regenerates the four v3 clients to 0
  differing lines (trailing commas normalised: the last field of a struct has
  none, so a sorted-keys regeneration moves which line lacks it).
- **Redaction:** a transport failure and a `StatusCodeError` failure, rendered
  as `String`, `JSON.stringify` (error and reason), `message`, `stack` and
  `Cause.pretty`, contain the stub key 0 times each; the scrubbed request
  reaches the wrapper's `request` getter, the shell response keeps status and
  headers and has an empty body. The HTTP client's own span records URL
  parameters always and request headers when a consumer opts in, so the
  query-scheme key is passed to `appendUrlParam` as the `Redacted` (Effect 4
  sends it unwrapped and keeps it redacted in spans) and the credential's header
  or parameter name is added to Effect's `CurrentRedactedNames` for the call; a
  test records every span under a header, a cookie and a query scheme and finds
  the key on none. The Effect 3 runtime has the same exposure through
  `@effect/platform`'s client span (every request header is recorded,
  `AccessKey` is not in its default redaction list); that is a separate patch of
  the Effect 3 runtime, not part of this change.
- **`R = never`** holds without a cast; `ServiceFreeCodec`
  (`Schema.Codec<unknown, unknown, never, never>`, covariant) carries the pin
  and a type test asserts it rejects a codec with services. The v3 executor's
  cast on the input schema is gone: `OperationDescriptor.input` is
  `Schema.Codec<unknown, DecodedInput, never, never>`, so the generated input
  schema's encoded side is checked by the compiler.
- **Constructors:** `Literals`, positional `Record`, `StructWithRest`, `Tuple`,
  `TupleWithRest`, `Uint8Array`, `String.check(isUUID())`, `Int`, `optional`
  decode and reject as the v3 shapes did; `optional`'s `Type` is
  `{ readonly a?: string | undefined }`. `DateFromString` decodes ISO, date-only
  (`2026-11-12` → midnight UTC) and offset-less timestamps, rejects garbage, and
  encodes back to the ISO string.
- **Decode message:** `getZone: HTTP 200 body does not match the spec —` plus
  Effect 4's formatter text naming the field.
- **Binary bodies over the loopback socket** are read fully and the transport
  serves the next request; keep-alive sockets stay open by design until
  `close()`.
- **`Config.Redacted`** keeps the key `Redacted` through `fromEnv`.
- **Spans:** one span `bunny.<operation>` with `http.request.method` and
  `url.template`, captured through `Tracer.make` + `Effect.withTracer`.
- **Lint program with both majors:** `tsc` and `tsc-rs` agree and report 0
  diagnostics. The language service reports `multipleEffectProvide` and
  `missingEffectContext` on Effect 4 sources. It also reports `duplicatePackage`
  on every Effect 3 file of the lint program (119 warnings), because that
  program is the one place both majors are loaded; `tsconfig.lint.json` turns
  that rule off for that program, and the package builds, which hold one major
  each, keep the default.
- **`unstableApiUsage`:** tsc-rs's built-in language service reports it on every
  `effect/http` use (94 warnings on the Effect 4 files) and exits non-zero on
  warnings; the npm language service does not report it. `tsconfig.lint.json`
  turns the rule off next to `duplicatePackage`, since the Effect 4 flavour
  accepts the unstable tag by decision 1.
- **A finding the plan predicted, now closed:** generating the v4 storage client
  from the sorted snapshot gave its structs sorted keys, and the storage
  contract case compared serialised values, so it failed on key order. Both
  Effect runtimes' `assertSameJson` now compare JSON with sorted keys at every
  depth, since property order follows the document a client came from and is not
  part of the contract.
- **Narrowing:** `instanceof`, the `_tag` discriminant and `Effect.catchTag`
  narrow the Effect 4 error classes; pinned in `test/narrowing.test.ts`.
- **Nothing in "departs / kept" changed.** No spike result returns to review
  under the rule in that section.
