# Developing bunnynet-typescript

This is the guide for a person working on the repository. It explains what is
here, how to set up, and how a change goes from your editor to npm. The
reference that spells out every rule and gotcha is
[agent_development.md](./agent_development.md); it is written for coding agents
and reviewers, and you will want it when something behaves unexpectedly.

## What you are working on

The repository publishes TypeScript clients for Bunny's public APIs in three
flavours: two built on [Effect](https://effect.website), one per Effect major
(`api-client-effect-*` for Effect 3, `api-client-effect-v4-*` for Effect 4), and
one on [Zod](https://zod.dev). There are two kinds of packages, and the
difference decides how you work on them:

- **Generated clients** (`api-client-effect-<surface>`,
  `api-client-effect-v4-<surface>`, `api-client-zod-<surface>` for `core`,
  `compute`, `magic-containers`, `storage` and `database`). Their code is
  produced from Bunny's OpenAPI specs by the generators in this repository. You
  never edit it, and you never choose its version: a daily job regenerates it
  when Bunny changes a spec, and the version is derived from the spec and the
  fetch time.
- **Hand-maintained packages**: the three runtimes the clients run on
  (`api-client-effect-runtime`, `api-client-effect-v4-runtime`,
  `api-client-zod-runtime`), the three umbrellas (`api-client-effect`,
  `api-client-effect-v4`, `api-client-zod`) and the two generators
  (`openapi-effect`, which emits both Effect flavours, and `openapi-zod`). These
  are ordinary libraries: you edit them, write tests, and describe the change in
  a changeset.

Everything is plain ESM that runs on Node, Bun and Deno. The repository itself
runs on Node with pnpm, and Deno runs the same tests and example in CI to prove
the published packages work there too.

## Setup

```
nix develop     # or `direnv allow`; .envrc is set up
pnpm install
```

Without Nix you need Node 22.18 or newer, pnpm 11 and Deno 2. Deno is only
needed to run the Deno CI job locally.

## The everyday loop

1. Make the change, with a test next to it. Tests are vitest; a file ending in
   `.test.ts` is a unit test, `.contract.test.ts` drives a whole client through
   a stub and a real socket, and `.snapshot.test.ts` pins generator output. See
   [testing.md](./testing.md).
2. Run the gate before you consider it done:

   ```
   pnpm verify         # registry, build, both linters, tests, consumer examples, publish dry-run
   deno task verify    # the same on Deno
   ```

   Both pass or the change is not finished. For a quicker loop while you work:
   `pnpm test`, `pnpm lint`, `pnpm build`.
3. If a user of a hand-maintained package would notice the change, run
   `pnpm changeset` and describe it in one line, the way it should read in the
   changelog.
4. Open a pull request. CI runs the same gate on Node and on Deno.

If your change touches a generator, regenerate the clients and look at the diff
of the generated code, not just at a green build: the build compiles the files
on disk, which are the old output until you regenerate.

```
pnpm build                    # the Zod generator loads the Effect front end from dist/
pnpm codegen                  # every client, every flavour, from the live specs
```

## Where things live

```
packages/
├── api-client-effect-<surface>/   # generated Effect client; src/generated/ is codegen output
├── api-client-zod-<surface>/      # generated Zod client, same layout
├── api-client-effect-v4-<surface>/ # the same for Effect 4
├── api-client-effect-runtime/     # credentials, errors, the operation executor over HttpClient
├── api-client-effect-v4-runtime/  # the Effect 4 port of the runtime
├── api-client-zod-runtime/        # errors and the operation executor over fetch
├── api-client-effect/             # umbrella over the Effect 3 clients and runtime
├── api-client-effect-v4/          # umbrella over the Effect 4 clients and runtime
├── api-client-zod/                # umbrella over the Zod clients and runtime
├── openapi-effect/                # the Effect generator; /openapi is the front end both share
└── openapi-zod/                   # the Zod generator
examples/deno-consumer/            # a consumer of the packed tarballs, run on Node and Deno
examples/deno-consumer-effect-v4/  # the same for the Effect 4 packages
examples/codegen-gate-<target>/    # type-check the generator's snapshots against each Effect major
scripts/                           # specs.ts (spec registry), build helpers
specs.json, specs/                 # the spec registry and the snapshot each client came from
specs/patches/                     # corrections applied to a spec before generation
reviewer/                          # the review prompts described in CLAUDE.md
docs/                              # this guide, agent_development.md, testing.md, spec-sync.md
```

## Working with the generated clients

Three situations come up. Each has one right place for the fix, and all of them
survive the next regeneration.

- **Bunny's spec is wrong or incomplete.** A response documented without a body,
  a wrong type. Write a JSON merge patch in `specs/patches/<name>.json`; every
  codegen task of that spec applies it. The storage download and the core
  invoice PDF are the standing examples. The same file also holds what the API
  accepts and the spec does not say: since 2026-11-30 the magic-containers patch
  adds the JWT as an alternative to the key, on the root requirement at first
  and, since upstream wrote a requirement on each operation (2026-12-28), with
  one entry per operation that takes a key (core's patch added it too, until its
  spec said so itself). `scripts/live-auth.ts` measured it on two of the patched
  operations; a sync that brings a new operation with a requirement of its own
  fails until it is added to the patch. The storage patch adds none: Edge
  Storage takes its zone password only.
- **The live API disagrees with a correct spec.** A `null` where the spec says
  `number`. Put a corrected schema in a `patches.ts` next to the package's
  `mod.ts` and re-export it from the barrel under the generated name.
- **The generator emits the wrong thing.** Fix the generator, add a case to its
  tests or fixtures, regenerate, and review the snapshot diff as code.

In all three cases, write down the upstream bug next to the fix so it can be
removed when Bunny fixes the spec. Never edit anything under `src/generated/`;
the next sync overwrites it.

Versions of the generated clients look like `1.0.202610290109`: the spec's own
major and minor, then the fetch time. They are written by `pnpm specs:sync` and
checked by `pnpm specs:verify` on every push, so do not bump them by hand or
with a changeset. [spec-sync.md](./spec-sync.md) explains the daily sync, what
counts as a breaking change and how the minor moves.

## Adding a surface or a library

A new Bunny API gets three packages, one per flavour, generated from one spec
entry in `specs.json`. A new hand-maintained library gets a `package.json`, a
`tsconfig.json` extending the base one, and entries in the root build, check and
example configuration. The exact steps, with the fields each file needs, are in
the "Adding a library" section of
[agent_development.md](./agent_development.md).

## Review

The repository carries review prompts under `reviewer/`, one per specialism
(codegen, TypeScript, Effect, security, release, compliance, prose). A change of
any size gets a review from the specialisms it touches before it is considered
ready; the "Review" section of `CLAUDE.md` says how they are run and where the
verdicts go. A review verdict is READY or NOT READY and names what it checked,
so read it as a second pair of eyes, not as a gate to be argued with.

## How a release happens

- A merged changeset accumulates in a version pull request that the release
  workflow keeps open. Merging that PR builds and publishes the hand-maintained
  packages to npm, tags each published version and creates a GitHub release for
  it from the `## <version>` section of its `CHANGELOG.md`, with a link to that
  version's page on npm appended (a package without that file yet, as on its
  first publish, gets the publish and the tag only).
- A generated client releases when its spec-sync pull request is merged; the
  version and its `CHANGELOG.md` entry were written when the PR was opened, so
  the PR needs no changeset. One exception: while a version pull request is
  open, nothing publishes, so a sync merged in that window ships together with
  the version PR.
- `pnpm publish:dry-run` lists the packages whose version is not on npm yet;
  `pnpm pack` in a package shows its tarball.

The publish credential lives in the `npm` GitHub environment, whose deployment
branches are `main` only, so no other branch can reach it. Create it and
restrict it before anything else, since a workflow run that names a missing
environment creates it unprotected, and check that it took:

```
gh api repos/BunnyWay/bunnynet-typescript/environments/npm --jq .deployment_branch_policy
gh api repos/BunnyWay/bunnynet-typescript/environments/npm/deployment-branch-policies --jq '[.branch_policies[].name]'
```

The first shows `custom_branch_policies: true`, the second `["main"]`. There is
no npm token anywhere: each package has a trusted publisher on npmjs.com naming
this repository, `changeset.yml` and the `npm` environment, and the workflow
authenticates with its OIDC token. A trusted publisher can only be configured on
a package that exists, so a new package name is published once by hand, from a
clean checkout of `main` and an npm account that can publish to the `@bunny.net`
scope:

```
npm login
pnpm verify
pnpm changeset publish
git push --follow-tags
```

`changeset publish` publishes every package whose version is not on npm (it asks
for the one-time password if the account requires one) and tags each version;
the push sends the tags. Then configure the trusted publisher for each new name
and set its publishing access to "require 2FA and disallow tokens".

The order matters when a changeset is pending: a new name is hand-published
before any version PR merges. While changesets are pending, the Release run on
`main` opens or updates the version PR and publishes nothing, so the merge that
adds the new packages is green; hand-publish from that `main`
(`changeset publish` ignores pending changesets and publishes every version that
is not on npm, the new names or not), add the trusted publishers, and only then
merge the version PR, whose Release run publishes the pending bumps over OIDC
and skips the new names. Merging the version PR first would publish its bump and
then fail on the new names, leaving that bump on npm without its tag and
release. When the bump is an umbrella that gains the new client, it also leaves
on npm an umbrella that depends on a client npm does not have: it is `latest`,
and it cannot be installed until the hand publish.

A changeset is pending when a new generated client lands, because the commit
that adds it includes the changeset of its umbrella. A new package with no
umbrella to change (a runtime, a generator, the umbrella of a new flavour) has
no such guarantee: with no changeset pending, the Release run on `main` runs
`changeset publish`, which would try to publish the new names from CI, where
they have no trusted publisher.

The hand publish comes right after the merge that adds the new names, and
spec-sync pull requests are held until it is done. A sync merged while a
changeset is pending is published by nothing: the Release run only updates the
version PR. `publish-plan` then lists the sync's versions beside the new names,
and the rule below, go ahead only if it lists the new names alone, has no way
out: the run that would publish the sync is the one that follows the version PR,
and the version PR waits for the hand publish. So do not merge a sync in that
window.

Before any hand publish, read what it would send. `changeset publish` ships
every version npm does not have, a merged spec sync included, and from your
machine it ships them without provenance. Run `pnpm changeset publish-plan` and
go ahead only if it lists the new names alone. Then run `pnpm pack` in each new
package and read two things in the tarball: its file list, and, for a client,
the peer range on its runtime in the packed `package.json`. pnpm writes that
range from `workspace:^` and the runtime's version in the checkout, and a
published version is never replaced.

So a new client that needs a runtime still waiting in a pending changeset waits
for that release. Published before it, the client would carry the old floor for
good: its version is derived, and cannot be bumped by hand to ship a corrected
range.

The three database clients were held `"private": true` on 2026-11-30 for this
reason. Their spec lists the JWT scheme first on every operation, and a runtime
older than 1.3.0 (Effect 3 and Effect 4) or 1.2.0 (Zod), the first versions that
read `securityAlternatives`, sends an API key in the `Authorization` header
there. They became public, and joined the umbrellas, once those runtimes were on
`main`; a test in `scripts/spec-patches.test.ts` fails if the workspace runtimes
ever fall below those versions while the packages are public.

Two repository settings complete the loop. `main` requires the checks
`CI (Node)` and `CI (Deno)`, the job names in the two CI workflows; renaming a
job silently blocks every merge until the ruleset names the new one. And
`GH_BOT_TOKEN`, a repository secret, holds a classic token with the `repo` scope
from a machine user with the Write role, never an admin: the pull requests the
workflows open (`specs/<name>/<date>`, `changeset-release/main`) trigger no CI
with the default token, so without it the required checks never report and those
PRs cannot merge. The manual way out of a stuck bot PR is to push to its branch
with your own token. A Dependabot PR that moves a peer range is a third such PR:
`peer-ranges.yml` adds a changeset to it with the default token, by choice, so
its head commit has no CI run.

Two things worth knowing before your first release: the clients declare their
runtime as a peer dependency, so a runtime major forces the clients to republish
(`pnpm specs:restamp` does that), and the umbrellas depend on the clients with
`workspace:^`, so their ranges follow the clients at publish time.

## When something is odd

The Node and Deno dual setup has a few sharp edges: `.ts` extensions in imports,
a post-build step that fixes the emitted `.d.ts` files, two TypeScript engines
that must agree on the lint. They are all explained, with the reason for each,
in [agent_development.md](./agent_development.md). Start there before changing a
tsconfig or a build script.
