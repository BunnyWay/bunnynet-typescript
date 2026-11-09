# Spec sync, versions and breaking changes

The `@bunny.net/api-client-effect-<surface>` and
`@bunny.net/api-client-zod-<surface>` packages are generated from Bunny's public
OpenAPI specs, one spec feeding both flavours. `specs.json` is the registry;
`specs/<name>.json` is the canonical snapshot each client was generated from.

## The loop

```
daily cron ──▶ specs:check --only <name>      exit 0: unchanged, done · exit 2: could not tell, job fails
                      │ exit 1: drifted
                      ▼
               specs:sync <name>              fetch once → codegen (both flavours) → snapshot → diff old/new → version → summary
                      │
                      ▼
               build + test ──▶ PR on specs/<name>   title ends with [breaking] when the minor moved
```

One pull request per spec, carrying both flavours at the same version. Merging
it is the release of that version. Run it by hand with `pnpm specs:sync <name>`
after `pnpm build` (the Zod generator loads the OpenAPI front end from
`packages/openapi-effect/dist`; the sync refuses with exit 2 when it is
missing), or trigger the workflow with a name.

## The version

```
<spec major>.<minor>.<fetch time, UTC, YYYYMMDDHHmm>        1.0.202610290109
```

| Event                                  | Example                                                            |
| -------------------------------------- | ------------------------------------------------------------------ |
| First record                           | spec `1.0`, fetched 2026-10-29 01:09 UTC → `1.0.202610290109`      |
| Upstream republishes identical content | hash unchanged → nothing moves                                     |
| Content changed, nothing breaking      | `1.0.202610290109` → `1.0.202611020830`                            |
| Content changed, something breaking    | `1.0.202611020830` → `1.1.202611150945`                            |
| Two changes within one minute          | `1.1.202611150945` → `1.1.202611150946`                            |
| Bunny bumps `info.version` to `1.3`    | `1.1.…` → `1.3.<time>`; a breaking change after that gives `1.4.…` |
| Bunny bumps to `2.0`                   | fresh line `2.0.<time>`, whatever the minor was before             |

`record` writes the version to the `package.json` of every package of the spec
and to `packageVersion` in `specs.json`. `pnpm specs:verify` (every CI push,
offline) fails unless they are all equal. Never bump these packages by hand or
with a changeset.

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
| (not a change)                 | `$ref: X` ↔ `oneOf: [$ref: X]` — a single-member composition is its member  |

Not breaking, and listed as additions in the PR body: new operations, new
component schemas, new optional input properties, new output properties, output
optional → required, input required → optional, error statuses removed.

A shared schema referenced from many operations is reported once per direction.

## Files

| File                                      | Role                                                                                          |
| ----------------------------------------- | --------------------------------------------------------------------------------------------- |
| `specs.json`                              | registry: url, packages (one per flavour), hash, `specVersion`, `fetchedAt`, `packageVersion` |
| `specs/<name>.json`                       | canonical snapshot (sorted keys), the diff baseline                                           |
| `specs/patches/<name>.json`               | merge patch applied before generation, for defects in the upstream spec                       |
| `scripts/specs.ts`                        | `check`, `record`, `sync`, `restamp`                                                          |
| `scripts/version.ts`                      | the version arithmetic, unit-tested                                                           |
| `packages/openapi-effect/src/breaking.ts` | the rules, one test each in `test/breaking.test.ts`                                           |
| `.github/workflows/specs-sync.yml`        | the daily job, one PR per spec                                                                |
