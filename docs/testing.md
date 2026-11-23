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

Each surface pins one representative operation and runs the seven cases twice:
over an in-memory `HttpClient` stub and over `FetchHttpClient` against a
loopback `node:http` server. The cases are framework-agnostic (`{ name, run }`),
so consumers can run the same contract against their own layering. The cases:
documented method/path/query and API-key header only; success decoding; typed
`BunnyResponseError`; the body of an error status declared without content in
its `value` (when the contract supplies `emptyError`);
`BunnyUnexpectedStatusError`; transport failure as `HttpClientError` **without
the credential in any rendering**; `baseUrl` override. The last two found real
defects in the runtime on first run (the key leaked through `@effect/platform`'s
request rendering, and `Schema.Date` inputs were decoded instead of encoded).
Decoded values are compared as JSON with sorted keys, because property order
follows the document a client was generated from and is not part of the
contract. Both Effect runtimes pin, beside the contract, that a transport
failure and a response failure render without the credential and that each
operation opens one `bunny.<operation>` span (`test/redaction.test.ts` on Effect
3, `test/effect4.semantics.test.ts` on Effect 4). Both files also pin that no
span, ours or the HTTP client's, carries the credential under a header, a cookie
or a query scheme (on Effect 4 with header capture off and on). The Effect 4
file further pins what its port relies on: `R = never` without a cast, and a
schema needing a service is not a `ServiceFreeCodec`; the decoded types of every
constructor the generator emits for Effect 4, the `DateTimeZ` spelling included;
the decode-error message; binary bodies over a socket; and `Config.Redacted`.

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
generator on the same fixtures. A failing snapshot is either a deliberate
codegen change (review the diff, then `pnpm test:snapshot -u`) or an accident.
Snapshot only output that is meant to be stable and whose diff a reviewer can
read; do not snapshot live API responses.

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
two listing dates.
