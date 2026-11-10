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
pnpm example            # pack the packages into the consumer example, type-check and run it on Node
pnpm publish:dry-run    # what `pnpm publish` would ship
pnpm codegen            # regenerate every client, both flavours, from the live specs
pnpm codegen:<name>     # the Effect client: core | compute | magic-containers | storage
pnpm codegen:<name>-zod # the Zod client of the same spec
pnpm specs:check        # detect upstream OpenAPI drift against specs.json
pnpm specs:sync <name>  # regenerate one client, record the new hash, derive the version
pnpm specs:restamp      # re-derive the generated clients' versions without a spec change
pnpm changeset          # describe a user-visible change

deno task lint          # deno lint over the sources
deno task check         # deno check of every package entry point and the scripts
deno task test          # the same vitest suite, run by Deno
deno task example       # the consumer example under Deno
```

## Layout

```
packages/
├── api-client-effect-<surface>/ # one generated Effect client per Bunny API
│   ├── mod.ts                   # the barrel consumers import
│   └── src/generated/           # codegen output: schemas.ts + client.ts (never hand-edit)
├── api-client-effect-runtime/   # BunnyCredentials, errors, the operation executor over HttpClient
├── api-client-effect/           # umbrella re-exporting the surfaces and the runtime
├── api-client-zod-<surface>/    # the same four APIs with Zod schemas, same layout
├── api-client-zod-runtime/      # errors and the operation executor over fetch
├── api-client-zod/              # the Zod umbrella
├── openapi-effect/              # the Effect generator and its CLI; /openapi is the shared front end
└── openapi-zod/                 # the Zod generator and its CLI
examples/deno-consumer/          # imports the packed packages; run on Node and Deno in CI
scripts/
├── specs.ts                     # spec drift detection, sync, restamp and version derivation
├── changelog.ts                 # CHANGELOG.md sections of the generated clients
├── version.ts                   # the derived version scheme
├── canonical.ts                 # sorted-keys, minified spec form behind the hash
├── fix-dts-extensions.ts        # post-build .d.ts specifier fix
└── stage-consumer.ts            # pnpm pack → extract into the example's node_modules
specs.json                       # registry: spec URL, its generated packages (both flavours), sha256, version
specs/<name>.json                # the spec snapshot (sorted keys) each client was generated from
specs/patches/<name>.json        # JSON merge patch applied to that spec before generation
tsconfig.base.json               # shared compiler options; each package extends it
tsconfig.lint.json               # the single program both linters check
pnpm-workspace.yaml              # workspace globs and the `catalog:` with the Effect ranges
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
- The consumer example tests the tarball, not the workspace.
  `scripts/stage-consumer.ts` runs `pnpm pack` and extracts the result into
  `examples/deno-consumer/node_modules/@bunny.net/`. The example carries
  type-level guards that fail the build if an import degrades to `any`.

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
upstream. Silence a rule locally with
`// @effect-diagnostics effect/<rule>:off`, or project-wide with the plugin's
`diagnosticSeverity` map. `deno lint` covers the Deno-specific rules.

## Testing

Vitest, three suites by file suffix: `*.test.ts` (unit, including fast-check
property tests), `*.contract.test.ts` (every service over a stub and a real
socket, through `@bunny.net/api-client-effect-runtime/testing`) and
`*.snapshot.test.ts` (codegen regression). `pnpm test` runs all of them. See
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
- **Spec sync**: daily. Regenerates both flavours of each drifted spec and opens
  one PR per spec and fetch day. See [spec-sync.md](./spec-sync.md).
- **Release**: on every push to `main`. With changesets pending it opens or
  updates the version PR; with none it publishes every package whose version is
  not on npm (the hand-maintained ones after a version PR merges, the generated
  clients after a sync PR merges) through npm trusted publishing (OIDC), bound
  to the `npm` environment. A new package name is published once by hand before
  its trusted publisher is configured. See "How a release happens" in
  [human_development.md](./human_development.md).

## Codegen and drift patches

`packages/api-client-<flavour>-<surface>/src/generated/{schemas,client}.ts` are
produced by `pnpm codegen:<surface>` (Effect) and `pnpm codegen:<surface>-zod`
(Zod). Do not hand-edit them. A defect lives in one of two places, and both
survive a codegen re-run:

- **The spec is wrong or incomplete** (a response documented without a body, a
  wrong type): `specs/patches/<name>.json` is a JSON merge patch (RFC 7386) that
  both codegen tasks of the spec apply with `--patch` before generating, so the
  two flavours see the same corrected document. The storage spec's download is
  the standing example.
- **Live Bunny disagrees with a correct spec at decode time** (a `null` where
  the spec says `number`, a 5xx where it says 404): put the fix in a
  `patches.ts` next to the surface's `mod.ts` and re-export the patched name
  from the barrel, shadowing the generated one.

Document the upstream bug next to the patch and delete the patch when the spec
is fixed.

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
hand. The Effect and Zod packages of one spec always carry the same version:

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
  `specs:verify` green.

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
3. Add its entry point to the `check` task in `deno.json`.
4. If the consumer example should cover it, add its runtime deps to
   `examples/deno-consumer/package.json` and import it from `main.ts`.
5. For a generated client, add the spec to `specs.json` with one `packages`
   entry per flavour, and the matching scripts: `codegen:<name>` with
   `--service <Name> --service-tag @bunny.net/<name>/<Name>` for Effect,
   `codegen:<name>-zod` with `--client <Name>` for Zod. Declare the flavour's
   runtime (`workspace:^`) under both `peerDependencies` and `devDependencies`,
   reference it in `tsconfig.json`, and add the package to the flavour's
   umbrella.
6. Declare `effect` and `@effect/platform` (or `zod`) as `catalog:` in
   `peerDependencies` and `devDependencies`. The range lives once in
   `pnpm-workspace.yaml`, and pnpm rewrites `catalog:` and `workspace:^` to
   concrete ranges on publish. Only the umbrella lists the clients and the
   runtime as regular `dependencies`, which satisfies their peers for anyone
   installing just the umbrella.
7. `pnpm changeset` for a hand-maintained library. A generated client gets no
   changeset (its version is derived); add one to its umbrella instead, which
   gains the dependency.

Package names carry the flavour: `api-client-effect-<surface>` and
`api-client-zod-<surface>` coexist and version together.
