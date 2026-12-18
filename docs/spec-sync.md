# Spec sync, versions and breaking changes

The `@bunny.net/api-client-effect-<surface>`,
`@bunny.net/api-client-effect-v4-<surface>` and
`@bunny.net/api-client-zod-<surface>` packages are generated from Bunny's public
OpenAPI specs, one spec feeding every flavour. `specs.json` is the registry;
`specs/<name>.json` is the canonical snapshot (sorted keys) of the document each
client was generated from; the code itself comes from the live fetch (a new
flavour's first generation excepted, which comes from the snapshot), so
regenerating from the snapshot reproduces it up to key order: the order of
properties inside structs and object literals, which also shows in `Object.keys`
of a decoded value but not in the Effect contract tests, which compare JSON with
sorted keys (the Zod contract still compares in order).

## The loop

```
daily cron ──▶ specs:check --only <name>      exit 0: unchanged, done · exit 2: could not tell, job fails
                      │ exit 1: drifted
                      ▼
               specs:sync <name>              fetch once → codegen (every flavour) → snapshot → diff old/new → version → summary
                      │
                      ▼
               build + test ──▶ PR on specs/<name>/<date>   title ends with [breaking] when the minor moved
```

One pull request per spec and fetch day, on `specs/<name>/<YYYY-MM-DD>`,
carrying every flavour at the same version; a second drift on the same day
updates that day's PR, and a drift on a later day opens a new one and closes the
older open one as superseded. Merging a PR is the release of its version, with
one delay: the release workflow publishes only while no changeset is pending, so
a sync merged while a version PR is open ships when that PR is merged. Run it by
hand with `pnpm specs:sync <name>` after `pnpm build` (the Zod generator loads
the OpenAPI front end from `packages/openapi-effect/dist`; the sync refuses with
exit 2 when it is missing), or trigger the workflow with a name.

## The version

```
<spec major>.<minor>.<fetch time, UTC, YYYYMMDDHHmm>        1.0.202610290109
```

| Event                                             | Example                                                            |
| ------------------------------------------------- | ------------------------------------------------------------------ |
| First record                                      | spec `1.0`, fetched 2026-10-29 01:09 UTC → `1.0.202610290109`      |
| Upstream republishes identical content            | hash unchanged → nothing moves                                     |
| Content changed, nothing breaking                 | `1.0.202610290109` → `1.0.202611020830`                            |
| Content changed, something breaking               | `1.0.202611020830` → `1.1.202611150945`                            |
| Two changes within one minute                     | `1.1.202611150945` → `1.1.202611150946`                            |
| Bunny bumps `info.version` to `1.3`               | `1.1.…` → `1.3.<time>`; a breaking change after that gives `1.4.…` |
| Bunny bumps to `2.0`                              | fresh line `2.0.<time>`, whatever the minor was before             |
| Generator change, breaking (`restamp --breaking`) | `1.0.202611131919` → `1.1.202611171049`                            |

`record` writes the version to the `package.json` of every package of the spec
and to `packageVersion` in `specs.json`. `pnpm specs:verify` (every CI push,
offline) fails unless they are all equal. Never bump these packages by hand or
with a changeset.

The two `info.version` rows have happened to no spec yet, and database is where
to expect them: its `info.version` moves upstream (`0.0.157` on 2026-11-26,
`1.0.1` on 2026-11-30), while core, compute, magic-containers and storage have
never moved theirs.

## The changelog

The sync PR carries no changeset, on purpose: a changeset would bump the version
a second time and `specs:verify` would reject it. Instead `record` and `sync`
prepend a section to each generated package's `CHANGELOG.md`
(`scripts/changelog.ts`, same layout changesets produce: `# <package>`, then
`## <version>` sections, newest first) with the upstream release (the "Release
version" named in `info.description`, for specs whose `info.version` never
moves), the spec's `info.version`, the fetch time and the same diff the PR body
shows: the breaking table, then Added, Changed, Removed and Documentation
sections written in the words of the generated code (`Zone.Name`, `getZone`). A
documentation-only change still publishes, since the descriptions flow into the
generated doc comments; a diff that lists nothing although the hash moved says
the spec moved in parts the generator does not read. `restamp` adds a section
saying the code did not change, or, with
`--changed packages/<dir> --body <text>`, the given text for the packages whose
code or shipped files (a README) moved and a "republished with its siblings"
sentence for the others, since one spec entry has one version and all its
packages move together. With `--breaking` (which needs `--changed` and `--body`)
the minor rises and the moved packages' section opens with the same "Breaking:
the minor was raised" line a breaking sync writes. The file ships in the
tarball. One exception to "changesets never touch these files": when a runtime
major takes a client's peer range out of range, `changeset version` bumps the
client and writes its own section before `restamp` replaces the version, so a
heading for a version that was never published stays in the file as history.

## When the spec major moves

The umbrellas (`api-client-effect`, `api-client-effect-v4`, `api-client-zod`)
depend on the clients with `workspace:^`, so their published range is caret on
the client's current major. Breaking spec changes raise the minor and stay
inside that range; nothing else needs to move. A new spec major (`1.x` →
`2.0.<time>`) leaves the range, and the sync does not touch the umbrellas: add a
changeset to each umbrella in the sync PR (or right after) so they republish
with the new range. Until then an install of the umbrella resolves the last
`1.x` client.

## What counts as breaking

`openapi-effect diff --old a.json --new b.json` (also exported as `diffOpenApi`)
applies the rules below. Request schemas are judged as **input** (what callers
send), response schemas as **output** (what callers read). One example each, old
→ new.

| Rule                           | Example                                                                     |
| ------------------------------ | --------------------------------------------------------------------------- |
| `operation-removed`            | `DELETE /pullzone/{id}` present → absent                                    |
| `operation-id-changed`         | `operationId: getPullZone` → `fetchPullZone` (generated method renamed)     |
| `parameter-removed`            | query `?page` present → absent                                              |
| `parameter-required-added`     | `?search` optional → required, or a new required `X-Trace` header           |
| `request-body-required-added`  | `requestBody.required: false` → `true`                                      |
| `request-content-type-removed` | body `application/json` → only `multipart/form-data`                        |
| `response-removed`             | `200` response → gone (error statuses may go)                               |
| `response-body-removed`        | `200` with a JSON body → `200` with none                                    |
| `schema-removed`               | `components.schemas.PullZone` → gone (an exported name disappears)          |
| `type-changed`                 | `Id: integer` → `Id: string` (either direction)                             |
| `format-changed`               | `format: int64` → `int32` (either direction)                                |
| `nullable-added`               | output `Name: string` → `string \| null`                                    |
| `nullable-removed`             | input `Name: string \| null` → `string`                                     |
| `enum-value-removed`           | input `Tier: [free, pro]` → `[pro]`                                         |
| `enum-value-added`             | output `Tier: [free, pro]` → `[free, pro, enterprise]`, or the enum dropped |
| `enum-narrowed`                | input `Region: string` → `enum: [eu, us]`                                   |
| `property-removed`             | `Tags` property → gone (either direction)                                   |
| `required-property-added`      | input gains `Owner` in `required`                                           |
| `property-now-required`        | input `Name` optional → required                                            |
| `property-now-optional`        | output `Name` required → optional                                           |
| `composition-changed`          | `oneOf: [string, integer]` → `oneOf: [string]`                              |
| `security-kind-removed`        | `security: [{ AccessKey }, { bearer }]` → `[{ AccessKey }]` (no JWT now)    |
| `security-required-added`      | `security: []` → `[{ AccessKey }]`, written or inherited from the root      |
| `security-scheme-removed`      | `components.securitySchemes.bearer` → gone (an exported key disappears)     |
| (not a change)                 | `$ref: X` ↔ `oneOf: [$ref: X]` — a single-member composition is its member  |

Not breaking, and listed under Added, Changed or Removed: new operations,
schemas, properties, optional parameters, responses and optional bodies; input
enum values added or output enum values dropped; input nullability gained or
output nullability lost; output optional → required, input required → optional,
parameters or bodies made optional; deprecations; a changed `servers` list;
error statuses removed; an operation that accepts one more kind of credential, a
new security scheme; an operation made public. Changed descriptions and
summaries are collected under Documentation, one line per operation or schema.

A shared schema referenced from many operations is reported once per direction.

Security is compared as the generator resolves it (`resolveSecurity`), per
operation and by the kind of credential an alternative takes, an API key or a
token, not by scheme name. A requirement inherited from the root equals the same
one written on the operation, a root change is seen on every operation that
inherits it, a scheme that keeps its name and moves out of the `Authorization`
header loses the token kind, and scopes are ignored. An operation made public
(`security: []` or `[{}]`) is listed under Changed: the regenerated client sends
nothing and every caller keeps working. One left without alternatives because
they cannot be generated (two schemes at once, a scheme no longer declared) is
`security-kind-removed`.

The same rules judge a generator change that moves the emitted code without a
spec change: an output it widens is breaking (2026-11-17: error statuses
declared without content went from `undefined` to `unknown`), and the clients
republish with `pnpm specs:restamp <name> --breaking`. So is a change that makes
the same wire bytes decode to a different value, which no row of the table
describes because every type stays put (2026-11-23: a `date-time` written
without a zone went from local time to UTC). A spec patch that moves the emitted
code is judged the same way, by the diff between the patched documents, since
the sync compares the unpatched ones and sees nothing (2026-11-30: the 200 of
three core listings went from one shape to a union of an array and a page,
`composition-changed`, and core was restamped with `--breaking`). A caret range
still takes the new minor, so the changelog section is what tells a consumer;
write it for someone who compensated for the old value.

## Files

| File                                      | Role                                                                                                           |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `specs.json`                              | registry: url, packages (one per flavour), hash, `specVersion`, `fetchedAt`, `packageVersion`                  |
| `specs/<name>.json`                       | canonical snapshot (sorted keys), the diff baseline                                                            |
| `specs/patches/<name>.json`               | merge patch applied before generation: upstream defects, and what the API accepts beyond the spec              |
| `scripts/specs.ts`                        | `check`, `record`, `sync`, `restamp` (`--breaking` raises the minor), `adopt` (first version of a new flavour) |
| `scripts/changelog.ts`                    | the CHANGELOG.md sections the sync writes, unit-tested                                                         |
| `scripts/version.ts`                      | the version arithmetic, unit-tested                                                                            |
| `scripts/restamp.ts`                      | what a restamp writes (versions, changelog sections, refusals), unit-tested                                    |
| `packages/openapi-effect/src/breaking.ts` | the rules, one test each in `test/breaking.test.ts`                                                            |
| `.github/workflows/specs-sync.yml`        | the daily job, one PR per spec                                                                                 |
