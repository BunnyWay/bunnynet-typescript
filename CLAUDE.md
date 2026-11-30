# CLAUDE.md

Guidance for agents working in this repository. The facts about the code live in
`docs/`; this file holds the rules of the house.

## What this is

The Bunny TypeScript libraries, published on npm under `@bunny.net`: the
generated API clients in three flavours (Effect 3, Effect 4 and Zod), their
runtimes and umbrellas, and the two generators that produce them from Bunny's
OpenAPI specs. The root `README.md` is the user-facing overview;
`docs/README.md` indexes the docs; `docs/human_development.md` is the onboarding
guide for a person and `docs/agent_development.md` the reference with every
rule: setup, commands, layout, versioning and the "Adding a library" checklist;
`docs/spec-sync.md` the drift detection and version derivation;
`docs/testing.md` the suites.

## Rules

- **Never commit or push.** Verify locally and stop; the author commits.
- **The gate is `pnpm verify`** (registry, build, both linters, every suite, the
  consumer examples, the publish dry-run) and `deno task verify` for the Deno
  side. A change is done when both pass, not when `pnpm test` does.
- **Never hand-edit `src/generated/`.** Regenerate with `pnpm codegen:*`;
  live-API drift goes in a `patches.ts` beside the package's `mod.ts`.
- **Never bump a generated client's version by hand or with a changeset.** It is
  derived from `specs.json`. Runtimes, umbrellas and generators version through
  `pnpm changeset`.
- **Every README follows the same shape** as the root one: banner, intro,
  `## 🥕 Usage` with one runnable example, `## 🔧 Contributing`. No marketing
  prose.
- Library code uses `node:` builtins and web APIs only, with explicit `.ts`
  relative imports and erasable TypeScript, because the sources run unbuilt
  under Node and Deno.

## Review

Seven reviewers are defined in `reviewer/`, one `.md` per specialism, each a
system prompt. `reviewer/README.md` holds the rules all of them follow. Read the
relevant file before dispatching; it tells you what that reviewer already
considers settled, which stops a round being spent re-arguing it.

| reviewer   | file                     | send it                                                                        |
| ---------- | ------------------------ | ------------------------------------------------------------------------------ |
| Codegen    | `reviewer/codegen.md`    | a generator change, a snapshot update, a new generated package, a drift patch  |
| TypeScript | `reviewer/typescript.md` | new casts, a widened type, anything touching `any`, a lint exclusion           |
| Effect TS  | `reviewer/effect-ts.md`  | the Effect runtime, layer wiring, a changed error channel, an Effect example   |
| Security   | `reviewer/security.md`   | anything touching the API key, token or zone password, workflows, dependencies |
| Release    | `reviewer/release.md`    | `specs.json`, versions, changesets, `exports`, CI workflows                    |
| Compliance | `reviewer/compliance.md` | every change: it checks registration sites and the house rules                 |
| Prose      | `reviewer/prose.md`      | any README, doc, changeset or commit message                                   |

### When to review

- **A plan, before implementing it.** Cheaper than reviewing the code that came
  from a wrong plan.
- **A change, before handing it over.** With `pnpm verify` already green;
  reviewers read code, not broken builds.
- **A spec sync that bumps a minor**, because a breaking classification is a
  claim about every consumer.

Not every change needs all seven. Send the two or three whose specialisms the
change actually touches, plus Compliance. A reviewer with nothing to say costs a
round and teaches nothing.

### How to dispatch

Reviewers run as herdr agents when herdr is available (`HERDR_ENV=1`); the panes
hold context from previous rounds, which is where the settled rulings live.

```sh
herdr agent list                      # who exists, and their status
herdr agent prompt <name> "$BRIEF"    # dispatch
herdr agent wait <name>               # blocks until idle, done or blocked
herdr agent read <name>               # read the verdict
```

Use `herdr agent wait`, not a hand-rolled polling loop; its default matches
`idle`, `done` or `blocked`. Write the brief to a file and pass it as
`"$(cat …)"`: a double-quoted prompt containing backticks executes them.

Without herdr, spawn one subagent per reviewer with the reviewer file as the
first part of its prompt and the brief as the second. It starts with no memory
of earlier rounds, so the brief must carry what was settled.

Verdicts are written to `.reviews/<topic>-<plan|impl>-<reviewer>[-vN].md` so the
next round can read what was found and what was folded. The directory is
gitignored: a verdict lives as long as its review, and what it changed lands in
the tree and the commit message.

### What a brief must carry

- **What changed**, by file, and what the gate says now.
- **What you measured**, with the numbers: reviewers verify claims, and an
  unmeasured assertion wastes their round and yours.
- **What you decided alone**, flagged for challenge. These are where review
  earns its keep.
- **What you got wrong on the way**, if anything. A reviewer who knows where you
  already slipped looks in the right places.
- **Which spec snapshot and generator version** the generated code came from,
  when generated code is in scope.

### After the verdicts

Fold ALL of them before re-dispatching, and say in the next brief what you
folded and what you rejected.

- **A fold that loses a true finding is worse than no fold**: it converts an
  open item into a settled one. If a reviewer ranked something first and it is
  not in your document, that is the finding.
- **Verify a reviewer's claim before folding it.** They are wrong sometimes, and
  a plan built on an unverified finding sends the next person to fix what is not
  broken.

Rounds continue until the reviewers you sent return READY. Three to four is
typical; more than that usually means the plan is wrong rather than the code.

### Keep the reviewer instructions fresh

The files in `reviewer/` describe the repository at the moment they were
written. They name modules, tests, symbols and directories, and record rulings
as settled fact. A stale reviewer file is worse than a missing one: it enforces
a world that no longer exists, and it does so with authority.

Refresh them when a file, directory or symbol they name is moved, renamed or
deleted; when a ruling they record is revisited; when a guard they cite changes
what it asserts; when `docs/` changes a rule they restate. Re-read the file as
if you were the reviewer and check every concrete claim against the tree. Fix
what drifted; delete what no longer applies rather than leaving it hedged. Dated
examples stay as history; a present-tense claim about changed code does not.

Cheapest habit: when a change makes a reviewer file wrong, fix it in the same
change.
