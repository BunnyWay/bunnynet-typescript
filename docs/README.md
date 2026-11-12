# Documentation

What is in this folder and who it is for.

- [human_development.md](./human_development.md): start here if you are a person
  working on the repository. What the packages are, how to set up, the everyday
  change, verify and changeset loop, and how releases happen.
- [agent_development.md](./agent_development.md): the reference, written for
  coding agents and reviewers. Every command, the layout, the Node and Deno
  gotchas, linting, versioning and the "Adding a library" checklist. The guide
  above points here whenever a rule needs its exact form.
- [testing.md](./testing.md): the three vitest suites, what each proves and how
  to run one.
- [spec-sync.md](./spec-sync.md): the daily spec sync, how the generated
  clients' versions are derived and what counts as a breaking change.

If you use the packages rather than work on them, the root
[README.md](../README.md) and each package's README are what you want. The
review process and the rules the repository holds itself to are in
[CLAUDE.md](../CLAUDE.md) and the prompts under [reviewer/](../reviewer/).

`plans/` holds the dated design records of larger changes, written before the
work and kept as the record of the decisions they settled.
