# Development reference

> The complete rules of the repository: every command, invariant and gotcha,
> with the reason for each. Written for coding agents and reviewers, who need
> the exact rule rather than the overview. A person starting out reads
> [human_development.md](./human_development.md) first; this file is what it
> points at when it says "the reference".

## Setup

```
nix develop     # or `direnv allow`, .envrc is set up
pnpm install
```

Node 22.18 or newer (the `.ts` scripts run through type stripping), pnpm 11 and
Deno 2. Deno is only needed to run the Deno CI job locally.

## Commands

```
pnpm build              # tsc -b, then fix .ts → .js specifiers in the emitted .d.ts
pnpm check              # tsc -b --noEmit
pnpm lint               # deno lint, then tsc with the Effect diagnostics over the workspace
pnpm lint:ts-rs         # the same lint on tsc-rs (TypeScript 7 engine, from the flake)
pnpm test               # vitest
pnpm example            # pack the packages into both consumer examples, type-check the codegen gates, run the examples on Node
pnpm publish:dry-run    # what `pnpm publish` would ship
pnpm codegen            # regenerate every client, every flavour, from the live specs
pnpm codegen:<name>     # the Effect 3 client: core | compute | magic-containers | storage | database
pnpm codegen:<name>-effect-v4 # the Effect 4 client of the same spec
pnpm codegen:<name>-zod # the Zod client of the same spec
pnpm specs:check        # detect upstream OpenAPI drift against specs.json
pnpm specs:sync <name>  # regenerate one client, record the new hash, derive the version
pnpm specs:restamp      # re-derive the generated clients' versions without a spec change
                        #   [--changed packages/<dir>]... --body <text>: which packages moved (code, or a shipped file like the README), and what their changelog says
                        #   [--breaking]: raise the minor, when what moved breaks a consumer
pnpm specs:adopt <name> # give a new flavour's packages (version 0.0.0) the entry's version
pnpm changeset          # describe a user-visible change

deno task lint          # deno lint over the sources
deno task check         # deno check of every package entry point and the scripts
deno task test          # the same vitest suite, run by Deno
deno task example       # both consumer examples under Deno
```

## Layout

```
packages/
├── api-client-effect-<surface>/ # one generated Effect client per Bunny API: core, compute, magic-containers, storage, database
│   ├── mod.ts                   # the barrel consumers import
│   └── src/generated/           # codegen output: schemas.ts + client.ts (never hand-edit)
├── api-client-effect-runtime/   # BunnyCredentials, errors, the operation executor over @effect/platform's HttpClient
├── api-client-effect/           # umbrella re-exporting the runtime and every surface
├── api-client-effect-v4-<surface>/ # the same APIs for Effect 4 (effect/http), same layout
├── api-client-effect-v4-runtime/ # the Effect 4 port of the runtime
├── api-client-effect-v4/        # the Effect 4 umbrella
├── api-client-zod-<surface>/    # the same APIs with Zod schemas, same layout
├── api-client-zod-runtime/      # errors and the operation executor over fetch
├── api-client-zod/              # the Zod umbrella
├── openapi-effect/              # the Effect generator and its CLI; /openapi is the shared front end
└── openapi-zod/                 # the Zod generator and its CLI
examples/deno-consumer/          # imports the packed Effect 3 and Zod packages; run on Node and Deno in CI
examples/deno-consumer-effect-v4/ # the same for the Effect 4 packages (one node_modules cannot hold two effect majors)
examples/codegen-gate-<target>/  # private members whose tsc type-checks the staged generator snapshots of that target
scripts/
├── specs.ts                     # spec drift detection, sync, restamp and version derivation
├── changelog.ts                 # CHANGELOG.md sections of the generated clients
├── restamp.ts                   # what a restamp writes, decided before any file is touched
├── version.ts                   # the derived version scheme
├── canonical.ts                 # sorted-keys, minified spec form behind the hash
├── fix-dts-extensions.ts        # post-build .d.ts specifier fix
├── stage-consumer.ts            # pnpm pack → extract into the examples' node_modules, split by Effect major
├── stage-gates.ts               # copy the generator snapshots into the compile-gate members
├── peer-ranges.ts               # the changeset for a catalog bump, and the clients it leaves to do by hand
└── live-auth.ts                 # run by hand with a JWT: does the live API take it where the clients send it
specs.json                       # registry: spec URL, its generated packages (one per flavour), sha256, version
specs/<name>.json                # the spec snapshot (sorted keys) each client was generated from, one per entry of specs.json
specs/patches/<name>.json        # JSON merge patch applied to that spec before generation; database has none
tsconfig.base.json               # shared compiler options; each package extends it
tsconfig.lint.json               # the single program both linters check
pnpm-workspace.yaml              # workspace globs; the named `catalogs` (effect-v3, effect-v4) hold the Effect ranges
```

## Node and Deno

- Sources import siblings with explicit `.ts` extensions. Deno runs them as they
  are; tsc rewrites them to `.js` in the emitted JavaScript
  (`rewriteRelativeImportExtensions`), so `dist/` is plain ESM.
- tsc keeps `.ts` in the emitted `.d.ts` files. tsc consumers fall back to
  `.d.ts` on their own, Deno does not and the types silently become `any`.
  `scripts/fix-dts-extensions.ts` rewrites them after every build.
- Deno resolves dependencies through pnpm's `node_modules`
  (`nodeModulesDir: "manual"` in `deno.json`), so `package.json` is the only
  dependency manifest. The `imports` map only points workspace packages at their
  sources, the same thing the vitest alias does, because through a pnpm symlink
  Deno resolves them outside `node_modules` and loses the `.d.ts` chain.
- Library code uses only `node:` builtins and web APIs. No `Deno.*`, no
  `process` assumptions. The repo scripts are written the same way.
- The consumer examples test the tarball, not the workspace.
  `scripts/stage-consumer.ts` runs `pnpm pack` and extracts the result into
  `examples/deno-consumer/node_modules/@bunny.net/`, or into
  `examples/deno-consumer-effect-v4/` for the Effect 4 packages, from an
  explicit list: one `node_modules` cannot hold two majors of `effect`, and the
  name `api-client-effect-v4-*` matches every `api-client-effect-*` glob, so a
  prefix never selects a flavour. Both examples carry type-level guards that
  fail the build if an import degrades to `any`.

## Linting

Two engines check one configuration, `tsconfig.lint.json`: a single `noEmit`
program over every package source, test and script, with
`@effect/language-service` enabled through `compilerOptions.plugins` in
`tsconfig.base.json` so editors see the same diagnostics.

- `pnpm lint:ts` runs the npm `typescript` compiler.
  `effect-language-service
  patch`, run by the root `prepare` script on
  install, makes plain `tsc` report the Effect diagnostics.
- `pnpm lint:ts-rs` runs [tsc-rs](https://github.com/pingdotgg/ts-rust), the
  Rust port of the TypeScript 7 compiler, which has the Effect diagnostics built
  in. It comes from `flake.nix`: it is on PATH inside `nix develop`, and
  `nix run .#tsc-rs -- <tsc args>` or `nix run .#lint-ts-rs` work from anywhere.
  Outside the dev shell `pnpm lint:ts-rs` falls back to `nix run`. CI downloads
  the same pinned release and verifies its checksum. TypeScript 7 removes
  `baseUrl` and non-relative `paths`, which is why `tsconfig.lint.json` uses
  `./`-relative mappings. It is about 15× faster than `tsc` here.

Both must report the same findings; a divergence is a tsc-rs bug worth reporting
upstream. The lint program is the one place both Effect majors are loaded (the
Effect 3 and Effect 4 packages never import each other), so `tsconfig.lint.json`
turns the language service's `duplicatePackage` warning off for that program
only; every other diagnostic keeps its severity, and the service still reports
on Effect 4 sources (`multipleEffectProvide` fires there too). The same file
turns `unstableApiUsage` off: every `effect/http` module is tagged unstable by
Effect itself, which the Effect 4 flavour accepts on purpose, and tsc-rs, whose
built-in language service knows that rule, counts a warning as a failed run.
Silence a rule locally with `// @effect-diagnostics effect/<rule>:off`, or
project-wide with the plugin's `diagnosticSeverity` map. `deno lint` covers the
Deno-specific rules.

## Testing

Vitest, three suites by file suffix: `*.test.ts` (unit, including fast-check
property tests), `*.contract.test.ts` (every service over a stub and a real
socket, through `@bunny.net/api-client-effect-runtime/testing` or
`@bunny.net/api-client-effect-v4-runtime/testing`) and `*.snapshot.test.ts`
(codegen regression). `pnpm test` runs all of them. See
[testing.md](./testing.md).

## CI

- **CI (Node)**: `pnpm specs:verify`, `pnpm build`, `pnpm lint:ts`,
  `pnpm lint:ts-rs`, the unit, contract and snapshot suites, coverage,
  `pnpm example`, `pnpm publish:dry-run`.
- **CI (Deno)**: the same install and build, then `deno fmt --check`,
  `deno task lint`, `deno task check`, `deno task test`, `deno task example`.
  Both CI workflows run on every branch (`"**"`, so the bot branches too) and on
  pull requests. Their job names, `CI (Node)` and `CI (Deno)`, are the required
  checks of `main`; renaming a job silently blocks every merge until the ruleset
  names the new one. Bot pull requests get these checks only with `GH_BOT_TOKEN`
  set (see the human guide).
- **Spec sync**: daily. Regenerates every flavour of each drifted spec and opens
  one PR per spec and fetch day. See [spec-sync.md](./spec-sync.md).
- **Dependabot**: weekly version updates from `.github/dependabot.yml`, grouped
  (Effect minors and patches in one PR, everything else in another, the pinned
  actions in a third). Effect stays on its major, `@effect/platform` on 0.97.x,
  `@types/node` on the Node major CI runs, and TypeScript majors are excluded;
  the gate on the PR decides the rest.
- **Peer range changeset**: on a Dependabot PR that edits a catalog of
  `pnpm-workspace.yaml`. The catalogs are the peer ranges the packages publish,
  so such a bump changes what consumers must install. `scripts/peer-ranges.ts`
  works out which ranges moved and who publishes them. The workflow commits a
  changeset for the runtimes and umbrellas concerned, a patch each and one file
  per set of packages that publish the same ranges, and comments with the
  generated clients that publish the range too. Those take no changeset; the
  range reaches npm the next time each is published, so say it in that changelog
  section: in the `--body` of a restamp, or, when a spec sync comes first, by
  adding the sentence to the section the sync wrote, in the sync's PR. Three
  things follow from it. Every such PR now leaves a changeset on `main`, so it
  opens a version PR, and nothing else publishes until that one merges, a spec
  sync included. The added commit gets no CI run (the default token starts no
  workflow); where `main` requires the checks on the head commit, push to the
  branch with your own token. And Dependabot keeps rebasing the PR, since the
  commit carries `[dependabot skip]`: its force-push drops the commit and the
  workflow adds it again.
- **Release**: on every push to `main`. With changesets pending it opens or
  updates the version PR; with none it publishes every package whose version is
  not on npm (the hand-maintained ones after a version PR merges, the generated
  clients after a sync PR merges) through npm trusted publishing (OIDC), bound
  to the `npm` environment. A new package name is published once by hand before
  its trusted publisher is configured. See "How a release happens" in
  [human_development.md](./human_development.md).

## Codegen and drift patches

`packages/api-client-<flavour>-<surface>/src/generated/{schemas,client}.ts` are
produced by `pnpm codegen:<surface>` (Effect 3),
`pnpm codegen:<surface>-effect-v4` (Effect 4, the same generator with
`--target effect-v4`) and `pnpm codegen:<surface>-zod` (Zod). Do not hand-edit
them. A defect lives in one of two places, and both survive a codegen re-run:

- **The spec is wrong or incomplete** (a response documented without a body, a
  wrong type): `specs/patches/<name>.json` is a JSON merge patch (RFC 7386) that
  every codegen task of the spec applies with `--patch` before generating, so
  all flavours see the same corrected document. The storage spec's download is
  the standing example. A spec with nothing known to correct has no patch file
  and its codegen tasks no `--patch`: database is the one such spec. The patch
  of magic-containers also adds a JWT alternative to the root `security` and to
  the requirement every operation states itself, and declares the `bearer`
  scheme as core declares it, so every operation of that spec that takes a key
  accepts a token. That one is the maintainer's decision of 2026-11-30, not a
  defect reported upstream: `scripts/live-auth.ts` measured it with a token on
  two of the patched operations, that day and again on 2026-12-28 (200 with the
  token, 401 without a credential), and the patch file says so. An operation
  upstream adds with a requirement of its own is not in the patch: its sync
  fails on the pin until the operation is added there. The two operations that
  sync brought (`GET /apps/by-slug/{slug}`, `POST /apps/{appId}/exec`) were
  added on the ruling, not measured: the script has no row for them. Core had
  the same patch on its root until its spec declared the alternative itself
  (synced 2026-12-28), as compute's always has. Edge Storage takes its zone
  password only: the storage patch adds no token, and
  `scripts/spec-patches.test.ts` pins that.
- **Live Bunny disagrees with a correct spec at decode time** (a `null` where
  the spec says `number`, a 5xx where it says 404): put the fix in a
  `patches.ts` next to the surface's `mod.ts` and re-export the patched name
  from the barrel, shadowing the generated one.

Document the upstream bug next to the patch and delete the patch when the spec
is fixed.

Changing a spec patch moves the generated code while the upstream hash stays
put, so nothing syncs. Regenerate every task of the entry, then restamp it with
`--changed` for each package and a `--body`, adding `--breaking` when the
patched document breaks a consumer against the previous patched one by the rules
of [spec-sync.md](./spec-sync.md#what-counts-as-breaking). A package whose code
still sits in the snapshot's key order (a bootstrapped flavour before its first
sync) is regenerated with `--input specs/<name>.json`, or the whole file
reorders.

The daily sync compares the unpatched documents and cannot see a patch go stale.
A patch that replaces or removes what upstream wrote (an enum, a response body,
a `security` requirement) therefore has a test in `scripts/spec-patches.test.ts`
pinning what it assumes about the snapshot. One that changes a reply's schema
also has a `drift.test.ts` in each package decoding the reply the patch is for
and a normal one; the `security` patch has the `token` case of each
magic-containers package's contract test instead.

`pnpm specs:check` canonicalizes each live spec (recursive key sort plus
minify), hashes it and compares the hash with `specs.json`. `--diff` lists the
breaking changes and additions against the snapshot in `specs/<name>.json`. It
exits 1 when a spec drifted and 2 when it could not tell: a spec that cannot be
fetched, or a registry entry or package version that disagrees with the tree.
Unknown is not unchanged. `pnpm specs:sync <name>` fetches the spec once,
generates every package of the entry from that one document, records its hash
and derives the version. `pnpm specs:record` decides every entry before it
writes anything, so a fetch that fails halfway changes nothing.

## Versioning

The version of each generated client is derived from `specs.json`, not chosen by
hand. The Effect 3, Effect 4 and Zod packages of one spec always carry the same
version:

```
<spec info.version major>.<minor>.<fetch time as YYYYMMDDHHmm, UTC>     e.g. 1.0.202610290109
```

- The patch moves only when the canonical spec content changed. Identical
  republishes never bump.
- The minor is raised by one when the change is breaking for consumers of the
  generated client. The rules, with an example of each, are in
  [spec-sync.md](./spec-sync.md). The spec's own `info.version` is the floor for
  major.minor.
- `pnpm specs:verify` runs on every CI push and requires `package.json` to equal
  the registry exactly, so never bump the generated clients by hand or with a
  changeset.
- The runtimes, the umbrellas and the generators are hand-maintained and version
  through changesets. An umbrella depends on its clients with `workspace:^`, so
  its ranges follow their versions at publish time.
- A widened error union in a runtime is a minor, named in the changeset. A new
  member of `BunnyClientError` stops an exhaustive match over it from compiling,
  and every published client keeps working, so the changeset says which member
  was added and that such a match must handle it.
- The clients declare their runtime as a peer dependency (`workspace:^`), so an
  app gets one runtime copy and one set of service tags and error classes.
  Changesets only bumps a peer dependent when the peer leaves its range
  (`onlyUpdatePeerDependentsWhenOutOfRange`), so runtime patch and minor
  releases leave the clients untouched. The runtime starts at `1.0.0` for this
  reason: on `0.x` a minor would already leave `^0.x` and changesets would
  major-bump the clients, which `specs:verify` rejects. Only a runtime major has
  that effect now. It moves the clients' peer range, so they must republish:
  after `changeset version`, run `pnpm specs:restamp` to give them a derived
  version stamped now, which replaces the patch bump changesets wrote and keeps
  `specs:verify` green. The other reason to restamp is a generator change that
  moved one flavour's emitted code without a spec change (an Effect 4 minor
  moving something `effect/http` exports, say): regenerate, then
  `pnpm specs:restamp <name> --changed packages/<dir> --body "<what moved>"`,
  with `--breaking` when the move breaks a consumer by the rules of
  [spec-sync.md](./spec-sync.md#what-counts-as-breaking) (the minor rises and
  the changelog says so). The registry holds one version per spec, so every
  package of the entry republishes; the packages named in `--changed` get the
  body as their changelog section and the others a sentence saying they
  republish without a code change, so no changelog lies. A change that ships in
  the tarball but not in the code (every README, say) is restamped the same way:
  name every package in `--changed` and say in `--body` what moved and that the
  code did not; a changeset on a generated client would bump it to a version
  `specs:verify` rejects. The changelog section must also state any peer range
  that moved since the package last published: in `--body` when it moved for
  every package, otherwise added by hand to the sections restamp wrote.

## Publishing

Packages are plain ESM with `.d.ts` files, published to npm with `pnpm publish`
from `dist/`. Node, Bun and Deno (`npm:` specifiers) consume them from there.
`pnpm publish:dry-run` shows what would ship.

## Adding a library

1. Create `packages/<name>` with a `package.json` (`name: "@bunny.net/<name>"`,
   `type: module`,
   `files: ["dist", "README.md", "CHANGELOG.md",
   "!dist/tsconfig.tsbuildinfo"]`,
   `exports` with `types` and `default` per subpath, `build: tsc -b`), a
   `tsconfig.json` extending `../../tsconfig.base.json` with `rootDir: "."` and
   `outDir: "dist"`, a `README.md` in the house shape and a copy of the root
   `LICENSE`.
2. Add it to the root `tsconfig.json` `references`; the root `build` script
   already runs `fix-dts-extensions` over `packages/*/dist`.
3. Add it to `deno.json` twice: its entry point to the `check` task, and the
   package, with each subpath, to the `imports` map. `vitest.config.ts` builds
   its aliases from that map, so the map is also what makes the tests resolve
   the package to its sources.
4. If a consumer example should cover it, add its runtime deps to that example's
   `package.json` (`examples/deno-consumer` for Effect 3 and Zod,
   `examples/deno-consumer-effect-v4` for Effect 4), import it from its
   `main.ts`. An Effect 4 package goes into `EFFECT_V4_PACKAGES` in
   `scripts/stage-consumer.ts` whether or not an example imports it: the script
   packs every package, and a name missing from the list is staged into the
   Effect 3 example without anything failing.
5. For a generated client, add the spec to `specs.json` with one `packages`
   entry per flavour, and the matching scripts: `codegen:<name>` with
   `--service <Name> --service-tag @bunny.net/<name>/<Name>` for Effect 3,
   `codegen:<name>-effect-v4` with the same flags plus `--target effect-v4` and
   the `-v4-` package in the tag and output for Effect 4, `codegen:<name>-zod`
   with `--client <Name>` for Zod, each added to its aggregate
   (`codegen:effect`, `codegen:effect-v4`, `codegen:zod`). Declare the flavour's
   runtime (`workspace:^`) under both `peerDependencies` and `devDependencies`,
   reference it in `tsconfig.json`, and add the package to the flavour's
   umbrella. A client that needs a runtime still waiting in a pending changeset
   is not published, and not added to the umbrella, until that runtime is
   released: it stays `"private": true` meanwhile, as the database clients did
   (the human guide, "The order matters"). In its contract test, a surface whose
   spec declares a scheme a token fits names `token.accepted`, and one with an
   operation a token cannot use names `token.refused` (in Zod only when the
   client's options accept `bearerToken`). A member left out is a case not run,
   see [testing.md](./testing.md).

   The first record of a new spec: `loadRegistry` refuses, for every command, an
   entry without `sha256`, `specVersion`, `fetchedAt` and `packageVersion`, so
   there is no empty entry to sync from. Seed the four with placeholders
   (`"none"`, `"0.0.0"`, `"1970-01-01T00:00Z"`, `"0.0.0"`), keep the packages at
   version `0.0.0`, and run `pnpm specs:sync <name>` in the same step: it
   generates, writes the snapshot, records the hash and derives the first
   version, and each `CHANGELOG.md` gets its first section. Never leave an
   unsynced entry in the tree.
6. Declare `effect` (and, on Effect 3, `@effect/platform`) as
   `catalog:effect-v3` or `catalog:effect-v4`, and `zod` as `catalog:`, in
   `peerDependencies` and `devDependencies`. Each range lives once in
   `pnpm-workspace.yaml`, and pnpm rewrites `catalog:…` and `workspace:^` to
   concrete ranges on publish. Only the umbrella lists the clients and the
   runtime as regular `dependencies`, which satisfies their peers for anyone
   installing just the umbrella.
7. `pnpm changeset` for a change to a hand-maintained library. A new library's
   first publish gets none: it starts at the version in its `package.json` and
   is published by hand before any version PR merges (the human guide, "The
   order matters"), and a changeset would bump that version before anyone has
   used it. A generated client never gets one (its version is derived); add one
   to its umbrella instead, which gains the dependency.
8. A new flavour of an existing spec is bootstrapped, not synced: adding a third
   `packages[]` entry changes no hash, so `record` and `sync` write nothing, and
   the live-URL default of the codegen scripts would generate from today's spec
   while the registry claims the recorded one. Generate from the snapshot
   (`pnpm codegen:<name>-<flavour> --input specs/<name>.json`; the script
   applies the patch), then `pnpm specs:adopt <name>` writes the entry's
   `packageVersion` into the packages still at `0.0.0`. Struct key order follows
   the sorted snapshot until the first sync. No `CHANGELOG.md` yet: the first
   sync creates it.

Package names carry the flavour: `api-client-effect-<surface>`,
`api-client-effect-v4-<surface>` and `api-client-zod-<surface>` coexist and
version together. A prefix of `api-client-effect-` does not select a flavour,
since the Effect 4 names match it too; anything that must tell the flavours
apart works from an explicit list.
