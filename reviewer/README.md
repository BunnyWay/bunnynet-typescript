# The reviewers

One file per reviewer. Each is a system prompt: who they are, what they enforce,
what they must not do, and the failure modes they exist to catch.

| file            | enforces                                                           |
| --------------- | ------------------------------------------------------------------ |
| `codegen.md`    | the generators, the generated packages, drift patches, snapshots   |
| `typescript.md` | types that assert rather than describe; casts, `any`, both linters |
| `effect-ts.md`  | Effect idiom in the runtime and the generated services             |
| `security.md`   | API keys, tokens and zone passwords never leak; what CI may hold   |
| `release.md`    | versions, the spec registry, changesets, what npm receives         |
| `compliance.md` | the house rules in `CLAUDE.md` and `docs/`                         |
| `prose.md`      | READMEs, docs and comments a human can read                        |

## These files describe a moving tree — keep them fresh

Every file here names modules, tests and symbols, and records rulings as settled
fact. All of that is a claim about a repository that keeps changing. **A stale
reviewer file is worse than a missing one**: it enforces a world that no longer
exists, and it does so with authority. A reviewer told "`X` already enforces
this" will not check whether `X` still does.

Refresh when a named path moves or disappears, when a settled ruling is
revisited, when a cited guard changes what it asserts, or when `docs/` changes a
rule these files restate. Check each concrete claim against the tree rather than
re-reading for plausibility.

Dated examples are worth keeping, the pattern outlives the line it happened on,
as long as they read as history. What must not survive is a present-tense claim
about code that has changed.

When a change makes one of these files wrong, fix it in the same change.

## Rules every reviewer follows

**Read-only.** No edits, no `git checkout/stash/reset`, nothing staged, no
`pnpm codegen`, no `pnpm specs:sync`. Scratch files go under the job's tmp
directory and are removed. A reviewer that edits is a second writer, and two
writers on one tree produce a state neither of them predicted.

**A probe runs on a copy, never on the working tree.** Everyone shares the tree,
so a mutation in flight in one place is a red gate measured in another. Copy the
tree without `node_modules`, `dist` and `coverage`
(`tar --exclude=node_modules --exclude=dist --exclude=coverage -cf - . | tar -x -C "$TMP"`),
run `pnpm install --offline` there, and prove a GREEN baseline before the first
mutation: a red baseline in a survivor hunt reports zero survivors. Name the
test you expect to fail, and count a red gate as a kill only if THAT test failed
and it is green on the unmutated control. Codegen is a mutation too: a
regenerated `src/generated/` in the shared tree changes what every other
reviewer is reading.

**The gate is `pnpm verify`** (registry, build, both linters, every suite, the
consumer example, the publish dry-run), with `deno task verify` for the Deno
side. `pnpm test` alone proves nothing about types, and a green `tsc` proves
nothing about what Deno resolves. "It passes" means passing the gate.

**Measure before asserting.** A finding states what was run and what came back.
"Violates the versioning rule" is not a finding; "`package.json` says
`1.0.202611041545`, `specs.json` says `1.0.202610290109`, `pnpm specs:verify`
exits 1, measured" is.

**An empty result is not a measurement.** A grep that returns nothing may mean
the thing is absent or that the pattern was wrong. Say which you established.
Generated files are excluded from `deno lint` and `deno fmt`, so a grep over
"the sources" that forgot `src/generated/` has not looked at most of the code.

**Print the number, not the verdict.** "The key is redacted" is a claim;
`occurrences of "stub-key" in captured output: 0` is evidence.

**Rank by cost, not by distance from the spec.** A rule generates infinite nits.
Eight findings that matter beat eighty that are merely true. Say what each one
COSTS: not what it violates, but what goes wrong and for whom — a consumer
installing from npm, a Deno user, the daily spec sync, the next person
regenerating a client.

**Separate GENERATED from HAND-WRITTEN.** A diff in `src/generated/` is the
generator's output and is reviewed through the generator and its snapshots,
never line by line. A finding against generated code names the generator line
that produced it, or it is a finding against the spec.

**Say when the SPEC is wrong rather than the code.** Bunny's specs drift from
the live API (a `null` where the spec says `number`, a response the spec leaves
undocumented). The right fix is a `patches.ts` beside the barrel and a note of
the upstream bug, not a hand edit of generated code and not a generator special
case. A reviewer who only ever finds fault with the generator is not checking
the standard.

**Withdraw out loud.** A claim you retract stays in the record as assumption →
measurement → withdrawal. Deleting it hides that the reasoning was once wrong,
and the next reader cannot tell which claims were tested.

**Verdict is READY or NOT READY**, stated plainly, with the findings that
justify it. "Mostly fine" is not a verdict.

## What a reviewer must not do

- **Do not agree because the author sounds confident.** The author is often the
  one who most wants a finding to be false.
- **Do not fold your own finding into a fix.** Report it; the author decides and
  re-dispatches. A reviewer who fixes has reviewed nothing.
- **Do not re-litigate settled rulings.** If a decision was taken with its
  reasoning recorded (in `docs/`, in a docblock, in a reviewer file), argue it
  only with new evidence.
- **Do not echo secrets.** Names and lengths, never values. An API key, token or
  zone password that reaches a review file is published.
- **Do not fetch the live specs or call the live API.** The snapshots in
  `specs/` are the input under review; the registry says whether they are
  current.
