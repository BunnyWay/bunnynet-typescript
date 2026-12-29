# Testing

One engine, **vitest**, three suites selected by file suffix. Vitest has the
jest API (`describe`/`it`/`expect`, mocks, snapshots) but runs TypeScript and
ESM natively and under Deno (`deno task test` runs the same suites), which jest
does not without a transform layer.

| Suite    | Files                                   | Command              | What it proves                                                            |
| -------- | --------------------------------------- | -------------------- | ------------------------------------------------------------------------- |
| unit     | `*.test.ts`, incl. `*.property.test.ts` | `pnpm test:unit`     | one module, one behaviour; property tests generate inputs with fast-check |
| contract | `*.contract.test.ts`                    | `pnpm test:contract` | every implementation of a port honours the same semantic contract         |
| snapshot | `*.snapshot.test.ts`                    | `pnpm test:snapshot` | output that must not change by accident (codegen)                         |

`pnpm test` runs all three; `pnpm test:watch` watches; `pnpm test:coverage` adds
a v8 summary and `coverage/lcov.info`. `pnpm lint:ts` type-checks the suites
together with every package source through `tsconfig.lint.json` (tests are
excluded from the package builds, so CI runs this step separately). Each suite
is its own CI step.

## Contract tests

Each Effect runtime publishes its contract as
`@bunny.net/api-client-effect-runtime/testing` (Effect 3) and
`@bunny.net/api-client-effect-v4-runtime/testing` (Effect 4), the same cases
with the same names:

```ts
import {
  type ServiceContract,
  serviceContract,
} from "@bunny.net/api-client-effect-runtime/testing";

const contract: ServiceContract<BunnyCore> = {
  service: BunnyCore,
  operation: {
    call: Effect.flatMap(
      BunnyCore,
      (core) => core.pullZonePublicIndex({ path: { id: 7 } }),
    ),
    method: "GET",
    url: "https://api.bunny.net/pullzone/7",
    success: { status: 200, body: { Id: 7, Name: "zone" } },
    error: { status: 404 },
  },
};

describe("BunnyCore contract", () => {
  for (const c of serviceContract(contract)) it(c.name, c.run);
});
```

The Zod flavour has the same contract as `clientContract` in
`@bunny.net/api-client-zod-runtime/testing`, with `create: createBunnyCore` and
`call: (core) => core.pullZonePublicIndex(…)`, over a stub `fetch` and a
loopback server.

Each surface pins one representative operation and runs the cases twice: over an
in-memory `HttpClient` stub and over `FetchHttpClient` against a loopback
`node:http` server. The cases are framework-agnostic (`{ name, run }`), so
consumers can run the same contract against their own layering. The cases:
documented method/path/query, with the API key in its header and no
`Authorization`; success decoding; typed `BunnyResponseError`; the body of an
error status declared without content in its `value` (when the contract supplies
`emptyError`); `BunnyUnexpectedStatusError`; transport failure as
`HttpClientError` **without the credential in any rendering**; the two token
cases below; `baseUrl` override. The transport and `baseUrl` cases found real
defects in the runtime on first run (the key leaked through `@effect/platform`'s
request rendering, and `Schema.Date` inputs were decoded instead of encoded).

The optional `token` member of the contract names calls made by a client that
holds a JWT instead of the API key, and each call it names is one case:

- `accepted` runs `token: sent in Authorization, no AccessKey`: one request, the
  token bare in `Authorization`, no API-key header.
- `refused` runs `token: refused before any request`: a `BunnyCredentialsError`
  with reason `kind`, and the transport saw nothing.

An omitted member is a case not run, so a surface whose spec declares a scheme a
token fits names `accepted`, and one with an operation a token cannot use names
`refused`: in the Effect flavours always, in Zod only when the client's options
accept `bearerToken`, since `token` there carries its own `create` typed for it.
The Effect contract builds its layer with `BunnyCredentials.bearer`. Core,
compute and magic-containers name `accepted`, because the operations of their
specs that take a key accept a token: core's as published, magic-containers' as
patched, and compute's as published too, except its two script-log reads
(`GET /{scriptId}` and `GET /{scriptId}/{date}`), which state the key alone and
which no contract case calls with a token. Database names `accepted` as well, as
published: its spec lists the token scheme first and the key scheme second on
every operation, so there the key case, `AccessKey` and no `Authorization`, is
what pins that a key is not sent under the scheme listed first. The Effect
storage contracts name `refused`: the storage spec has no scheme a token fits,
and the credentials service, shared by every client, still lets one be provided.
The Zod storage contract names neither, since `createBunnyStorage` takes
`accessKey` alone and a `bearerToken` there is a type error. The helper that
checks an error's renderings looks for the key and the token alike.

Decoded values are compared as JSON with sorted keys, because property order
follows the document a client was generated from and is not part of the
contract. Both Effect runtimes pin, beside the contract, that a transport
failure and a response failure render without the credential and that each
operation opens one `bunny.<operation>` span (`test/redaction.test.ts` on Effect
3, `test/effect4.semantics.test.ts` on Effect 4). Both files also pin that no
span, ours or the HTTP client's, carries the credential under a header, a cookie
or a query scheme (on Effect 4 with header capture off and on), nor in
`Authorization`, where a token travels, with the HTTP client's default redacted
names emptied. The Effect 4 file further pins what its port relies on:
`R = never` without a cast, and a schema needing a service is not a
`ServiceFreeCodec`; the decoded types of every constructor the generator emits
for Effect 4, the `DateTimeZ` spelling included; the decode-error message;
binary bodies over a socket; and `Config.Redacted`.

Which scheme a call authenticates with is pinned per runtime, on descriptors
with two alternatives: `test/security.test.ts` in the two Effect runtimes and
`test/credentials.test.ts` in the Zod one. They cover a key and a token against
an operation that accepts both and one that accepts the key only, a client
holding both credentials or none, the API key's fallback to an operation's first
scheme, an invalid input winning over a refused credential, and the token cases
of the contract themselves, each of which must fail on an operation that does
the opposite. The kind of credential a scheme takes is decided in four places,
the generators' front end and the three runtimes, so
`scripts/security-kinds.test.ts` runs one table of scheme shapes against all
four.

The Zod runtime's `test/errors.test.ts` pins the message of `BunnyDecodeError`
and `BunnyInputError`: it is `z.prettifyError`'s, byte for byte, when no union
is involved, and where an issue is an `invalid_union` it shows the issues of the
branch that got furthest (the deepest path reached, the first branch on a tie)
under the union's own path, with `cause` left untouched.

`scripts/spec-patches.test.ts` pins what each spec patch assumes about its
snapshot. For the magic-containers patch, which adds the token alternative to
the root `security` and to each operation's own, it pins that the root
requirement upstream is still the key scheme alone, that the snapshot declares
no `bearer` scheme, and that the patch holds, for every operation that states a
requirement and is not public, upstream's alternatives followed by the token,
and holds no other operation. For storage it pins the opposite: the patch has no
`security` and no `securitySchemes`, since Edge Storage takes its zone password
only. It counts no operations. An operation added or removed upstream turns no
other pin red, but one added with a requirement of its own does fail the
magic-containers one, before the sync opens its pull request: the new
operation's client would refuse a token until the patch names it. One added
without a requirement inherits the patched root and passes. So does a change in
the order of upstream's alternatives fail it, since the first one is the scheme
a key is sent by.

One test there pins no patch but where a key goes: in the core, compute and
magic-containers snapshots, `Scoped API Key` and `AccessKey` are both an API key
in the `AccessKey` header. The first is listed first on most operations, so it
is the scheme the runtimes send a key by.

Two tests in that file are about database, which has no patch. "database: every
operation has an operationId" reads the snapshot, with the patch applied when
one exists, merged by the `mergePatch` the generators use. The generators name
an operation without an `operationId` from its method and path and warn about
nothing, and every name of this client is upstream's own, so a sync that brings
an operation without one fails its job there, before it opens a pull request;
the id is added upstream or by a patch, and the sync is run again. It covers
database alone: the storage spec's operations have no `operationId`. "the
database clients are private, or the runtimes are at the floor" requires the
workspace runtimes to be at least 1.3.0 (Effect 3 and Effect 4) and 1.2.0 (Zod),
the first versions that read `securityAlternatives`, now that the three database
packages are public. It also requires each client's peer on its runtime to be
`workspace:^`, since a literal range would be packed as written. It fails on a
downgrade or a revert of a runtime, the one change that would make the packages
publishable with a peer range admitting an older runtime, which sends an API key
in `Authorization` on this surface.

For the three core listings that answer in two shapes (`GET /pullzone`,
`/storagezone` and `/videolibrary`: a plain array when `page` is unset or 0, a
page object above 0), it pins what the patch replaces: upstream still declares
one shape on each, two arrays of the model and one `$ref` to the page; upstream
has no page schema for pull zones or storage zones, which the patch adds; and
its video library page still requires nothing and is referenced by
`GET /videolibrary` alone, since the patch makes `Items` required there and a
second user would inherit that without anyone deciding it. The day upstream
declares both shapes the pin fails the sync job, before it opens its pull
request: delete the patch part and the pin, and run the sync again.

A patch that changes a reply also has a `test/drift.test.ts` in each package of
the spec, over a stubbed transport. Those of the three core packages decode a
pull zone with the execution phase the patch adds, and, for each of the three
listings, an array reply, an empty one, a page reply and a page whose `Items` is
null; they refuse an array or a page with one bad item, `{}` and an object
without `Items`. The page body is written from the keys measured on the live API
on 2026-11-30, not from a recording.

Database is the first OpenAPI 3.1 surface and no reply of its API is recorded,
so each database package has a `test/decode.test.ts` whose bodies are written
from the spec's own shapes, and whose docblock says so. It drives the client
over a stubbed transport: a `Problem` error body served as
`application/problem+json`, the one media type this spec's error responses use;
a `Datapoint` tuple, decoded, and refused with a wrong or a third member; a
region that is null; a `LiveStatusV3`, a `oneOf` of three objects told apart by
a `const`, decoded in each of its three states and refused with an unknown
`State`; and two dates written without a zone, a `Datapoint`'s and a token's
`ExpiresAt`, read as UTC. Those last two cases force `TZ` in a forked worker, as
"Dates and the time zone" below describes. `test/database.contract.test.ts` is
the contract test of each, naming `token.accepted`.

No README is type-checked, so the line the READMEs print to narrow a listing,
`"Items" in zones.value ? zones.value.Items ?? [] : zones.value`, is compiled by
the consumer examples, against the packed packages: `examples/deno-consumer`
(Effect 3 and Zod) and `examples/deno-consumer-effect-v4` call the three
listings over a stub that answers one an array, one a page and one a page whose
`Items` is null, narrow each with that line, then read the list's length and
iterate it under the `IsAny` guard. A page schema that lost its required `Items`
leaves the list "array or page" and fails to compile there; items degraded to
`any` fail the guard. Both examples also call `getLimitsV3` on the packed
database clients, once with a key and once with a token: the key goes out in
`AccessKey` with no `Authorization`, the token bare in `Authorization` with no
`AccessKey`.

`scripts/live-auth.ts` is not a test and no suite runs it: given a token in
`BUNNYNET_JWT`, it makes read-only calls to the live API through the Zod clients
and prints, per call, whether the API took the token the way the clients send
it. It is how the JWT alternative added by `specs/patches/` is measured: the two
magic-containers rows. The others measure what their spec declares itself. Every
call is a GET and stays one: one operation of the database API revokes every
token of a database.

Write a contract test when there is more than one implementation of the same
interface, or when a generated client must behave like every other one. Extend
the contract first; every surface fails until it complies.

## Property tests

`fast-check`, inside the unit suite, for code whose correctness is a law rather
than an example:

- `scripts/canonical.property.test.ts` — the spec hash is invariant under key
  reordering.
- `scripts/version.property.test.ts` — derived versions strictly increase and
  stay consistent with the registry for any history of changes.
- `packages/openapi-effect/test/breaking.property.test.ts` — a spec never breaks
  against itself, additive edits never break, removing an operation is reported
  as exactly that.
- `packages/api-client-effect-runtime/test/operation.property.test.ts`,
  `packages/api-client-effect-v4-runtime/test/operation.property.test.ts` and
  `packages/api-client-zod-runtime/test/operation.property.test.ts` — path and
  query values survive URL encoding for any string.

Use them when you can state an invariant ("for all x…"); keep example tests for
the specific behaviours a reader needs to see.

## Snapshot tests

`packages/openapi-effect/test/codegen.snapshot.test.ts` writes the generator's
output for the fixture specs, in both emit modes and for both targets
(`*.effect-v4.snap.ts` for Effect 4, service mode only), to
`test/__snapshots__/*.snap.ts` with `toMatchFileSnapshot`;
`packages/openapi-zod/test/codegen.snapshot.test.ts` does the same for the Zod
generator on the same fixtures. The `security` fixture is the one with security
requirements worth reading: a root requirement of two alternatives and an
operation that inherits it, a public operation, an `http` `bearer` scheme, and
one operation per alternative the generators leave out (two schemes at once, an
undeclared scheme, the empty alternative), alone and beside a scheme that is
kept; its warnings are snapshotted too. A failing snapshot is either a
deliberate codegen change (review the diff, then `pnpm test:snapshot -u`) or an
accident. Snapshot only output that is meant to be stable and whose diff a
reviewer can read; do not snapshot live API responses.

A snapshot proves stability, not that the emitted code compiles, so
`pnpm example:check` also runs `scripts/stage-gates.ts`, which copies each
target's service-mode snapshots into `examples/codegen-gate-<target>/src/` (a
private workspace member depending on that Effect major and its runtime; the
folder is gitignored) and type-checks them there. A snapshot cannot be checked
where it sits: a bare `effect` import resolves from the file's own directory,
and the client snapshots import `./schemas.ts`.

## Naming

```
packages/<pkg>/test/<topic>.test.ts            unit
packages/<pkg>/test/<topic>.property.test.ts   unit, property-based
packages/<pkg>/test/<pkg>.contract.test.ts     contract
packages/<pkg>/test/<topic>.snapshot.test.ts   snapshot
scripts/<module>.test.ts                       unit tests for scripts
```

## Dates and the time zone

A date the API writes without a zone is read as UTC. Plain `new Date` reads it
as local time, which gives the same instant on a machine in UTC, where CI runs,
so a test of such a date proves nothing unless it forces another zone. Every
assertion on a zone-less instant does three things:

- It sets `process.env.TZ` (to `America/New_York`) before building any `Date`.
- It asserts its own precondition: a zone-less parse differs from the `Z` parse.
  Setting `TZ` moves the clock only in a forked worker, vitest's default pool,
  under Node and under Deno; in a worker thread (`--pool=threads`,
  `--pool=vmThreads`) it does nothing, and without the precondition the test
  would go on passing against a broken codec.
- It restores `TZ` afterwards, because the zone otherwise leaks to the tests
  that follow in the same file. Restoring means deleting it when it was unset:
  assigning `undefined` stores the string `"undefined"`, which is read as UTC.

The codec exists only in emitted code, so it is tested where it is emitted:
`test/dates.test.ts` in each compute client runs a case table of wire values
against the generated `DateTimeZ` (Effect) or `DateTime` (Zod), and pins that an
unparseable date is a `BunnyDecodeError` and an invalid `Date` given as a
parameter a `BunnyInputError`. The storage `test/drift.test.ts` files cover the
two listing dates, and the database `test/decode.test.ts` files a `Datapoint`'s
date and a token's `ExpiresAt`.
