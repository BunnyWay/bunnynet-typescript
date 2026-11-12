#!/usr/bin/env node
/**
 * OpenAPI spec registry: drift detection, snapshots, breaking-change
 * detection and derived package versions. See docs/spec-sync.md.
 *
 *   pnpm specs:check [--only <name>] — fetch every registered spec (or one),
 *                                      hash it, and fail if it differs from
 *                                      the sha256 recorded when we last
 *                                      generated, or if the package version
 *                                      no longer matches the registry.
 *                                      Exit 1: at least one spec drifted
 *                                      (sync it). Exit 2: nothing drifted
 *                                      but the check is incomplete — a spec
 *                                      could not be fetched, or a registry
 *                                      entry or package version is
 *                                      inconsistent (fix that first).
 *   pnpm specs:check --diff          — also diff the live spec against the
 *                                      stored snapshot (breaking + the rest).
 *   pnpm specs:check --offline       — only verify package versions against
 *                                      the registry (no network; every CI push).
 *   pnpm specs:record [name]         — re-seed the registry from upstream:
 *                                      hash, snapshot, fetch time, and the
 *                                      package version (minor +1 when the
 *                                      diff against the previous snapshot is
 *                                      breaking). Run after regenerating.
 *   pnpm specs:sync <name>           — codegen (every flavour) + record for one
 *                                      spec, writing
 *                                      a markdown summary (`--summary <file>`)
 *                                      and GitHub Actions outputs; what the
 *                                      spec-sync workflow runs. Needs
 *                                      openapi-effect built first (the Zod
 *                                      generator loads its front end from
 *                                      dist/); exits 2 when it is not.
 *
 * The hash is over the CANONICAL form of the spec (keys sorted recursively,
 * then minified), so cosmetic reordering / whitespace upstream does NOT count
 * as drift — only a real content change does. The canonical spec is also
 * stored pretty-printed under specs/<name>.json so the next change can be
 * diffed against it.
 *
 * Versioning (scripts/version.ts):
 *
 *   <spec major>.<minor>.<fetch time as YYYYMMDDHHmm, UTC>
 *
 * `record` moves `fetchedAt` (and the hash) only when the canonical spec
 * content changed, so a republish of identical content never bumps anything,
 * while any real change yields a new, strictly increasing patch. The minor
 * is raised by one when the change is breaking (per openapi-effect's
 * diffOpenApi). The result is written to every generated package.json of the
 * spec (one per flavour: Effect 3, Effect 4, Zod) and to the registry's `packageVersion`;
 * `check` requires them to be exactly equal, so the generated packages must
 * never be bumped by hand or by a changeset.
 */

import { spawnSync } from "node:child_process";
import {
  access,
  appendFile,
  mkdtemp,
  readFile,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import process from "node:process";
import {
  diffOpenApi,
  formatSpecDiff,
  type SpecDiff,
} from "../packages/openapi-effect/src/breaking.ts";
import { canonicalize, hashSpec, sha256Hex } from "./canonical.ts";
import { type ChangelogEntry, insertChangelogEntry } from "./changelog.ts";
import {
  FETCHED_AT,
  nextVersion,
  normalizeSpecVersion,
  nowUtc,
  versionConsistent,
} from "./version.ts";

/** One generated package of a spec: a flavour (Effect 3, Effect 4, Zod) with its own codegen task and output. */
interface SpecPackage {
  /** Workspace package the client is generated into (its version is derived from the spec entry). */
  package: string;
  output: string;
  codegenTask: string;
}
interface SpecEntry {
  name: string;
  url: string;
  packages: SpecPackage[];
  sha256: string;
  /** `info.version` of the spec at the last `record`, normalized to semver. */
  specVersion: string;
  /** UTC time (YYYY-MM-DDTHH:mmZ) of the fetch on which `sha256` last changed. */
  fetchedAt: string;
  /** The version `record` derived and wrote to the package; package.json must equal it. */
  packageVersion: string;
}
interface Registry {
  $comment?: string;
  specs: SpecEntry[];
}

// Runs under both `node scripts/specs.ts` (type stripping, Node >= 22.18) and
// `deno run -A scripts/specs.ts` — only node: builtins and web APIs are used.
const REGISTRY_PATH = fileURLToPath(new URL("../specs.json", import.meta.url));
const repoPath = (rel: string): string =>
  fileURLToPath(new URL(`../${rel}`, import.meta.url));

/**
 * The Zod generator imports the shared OpenAPI front end from
 * `@bunny.net/openapi-effect/openapi`, whose exports map points at `dist/`.
 * Without a build the codegen dies with a module-resolution stack trace, so
 * the sync refuses up front with the command that fixes it.
 */
const GENERATOR_FRONT_END = "packages/openapi-effect/dist/openapi.js";
const generatorsBuilt = async (): Promise<boolean> => {
  try {
    await access(repoPath(GENERATOR_FRONT_END));
    return true;
  } catch {
    return false;
  }
};
const snapshotPath = (entry: SpecEntry): string =>
  repoPath(`specs/${entry.name}.json`);
const packageJsonPath = (pkg: SpecPackage): string =>
  repoPath(`${pkg.package}/package.json`);

const fetchSpec = async (url: string): Promise<unknown> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`fetch ${url} → HTTP ${res.status}`);
  return await res.json();
};

const specInfoVersion = (spec: unknown): string =>
  normalizeSpecVersion(
    (spec as { info?: { version?: unknown } }).info?.version,
  );

/**
 * The upstream release named in `info.description` ("Release version:
 * v1.11.2.1"), for specs whose `info.version` never moves. Undefined when
 * the description does not say.
 */
const upstreamRelease = (spec: unknown): string | undefined => {
  const description = (spec as { info?: { description?: unknown } }).info
    ?.description;
  const match = typeof description === "string"
    ? /release version:\s*(v?[0-9][0-9A-Za-z.\-]*)/i.exec(description)
    : null;
  return match?.[1];
};

type PackageJson = Record<string, unknown> & { name: string; version: string };

/**
 * Prepend a section to the package's CHANGELOG.md (created on first use).
 * Changesets do not write these files, except that a runtime major makes
 * `changeset version` bump a client before `restamp` replaces the version;
 * see scripts/changelog.ts.
 */
const writeChangelog = async (
  pkg: SpecPackage,
  packageName: string,
  entry: ChangelogEntry,
): Promise<void> => {
  const path = join(dirname(packageJsonPath(pkg)), "CHANGELOG.md");
  let existing: string | undefined;
  try {
    existing = await readFile(path, "utf8");
  } catch {
    existing = undefined;
  }
  await writeFile(
    path,
    insertChangelogEntry(existing, packageName, entry),
    "utf8",
  );
};

const readPackageJson = async (pkg: SpecPackage): Promise<PackageJson> =>
  JSON.parse(await readFile(packageJsonPath(pkg), "utf8"));

const writePackageJson = (
  pkg: SpecPackage,
  json: Record<string, unknown>,
): Promise<void> =>
  writeFile(
    packageJsonPath(pkg),
    JSON.stringify(json, null, 2) + "\n",
    "utf8",
  );

/** The versions of a spec's generated packages, keyed by package path. */
const readPackageVersions = async (
  entry: SpecEntry,
): Promise<Map<string, string>> =>
  new Map(
    await Promise.all(
      entry.packages.map(async (p) =>
        [p.package, (await readPackageJson(p)).version] as const
      ),
    ),
  );

const readSnapshot = async (entry: SpecEntry): Promise<unknown | undefined> => {
  try {
    return JSON.parse(await readFile(snapshotPath(entry), "utf8"));
  } catch {
    return undefined;
  }
};

const hasSnapshot = (entry: SpecEntry): Promise<boolean> =>
  access(snapshotPath(entry)).then(() => true, () => false);

/** `canonical` must already be in canonical form (see scripts/canonical.ts). */
const writeSnapshot = (entry: SpecEntry, canonical: unknown): Promise<void> =>
  writeFile(
    snapshotPath(entry),
    JSON.stringify(canonical, null, 2) + "\n",
    "utf8",
  );

const loadRegistry = async (): Promise<Registry> => {
  const reg: Registry = JSON.parse(await readFile(REGISTRY_PATH, "utf8"));
  for (const e of reg.specs) {
    for (
      const field of [
        "name",
        "url",
        "sha256",
        "specVersion",
        "fetchedAt",
        "packageVersion",
      ] as const
    ) {
      if (typeof e[field] !== "string" || e[field] === "") {
        throw new Error(`specs.json: "${e.name}" is missing ${field}`);
      }
    }
    if (!Array.isArray(e.packages) || e.packages.length === 0) {
      throw new Error(`specs.json: "${e.name}" needs at least one package`);
    }
    for (const p of e.packages) {
      for (const field of ["package", "output", "codegenTask"] as const) {
        if (typeof p[field] !== "string" || p[field] === "") {
          throw new Error(
            `specs.json: a package of "${e.name}" is missing ${field}`,
          );
        }
      }
    }
    if (!FETCHED_AT.test(e.fetchedAt)) {
      throw new Error(
        `specs.json: "${e.name}" fetchedAt must be YYYY-MM-DDTHH:mmZ`,
      );
    }
  }
  return reg;
};

const saveRegistry = (reg: Registry): Promise<void> =>
  writeFile(REGISTRY_PATH, JSON.stringify(reg, null, 2) + "\n", "utf8");

const selectEntries = (reg: Registry, only?: string): SpecEntry[] => {
  const targets = only ? reg.specs.filter((s) => s.name === only) : reg.specs;
  if (only && targets.length === 0) {
    throw new Error(`no spec named "${only}" in specs.json`);
  }
  return targets;
};

const selectEntry = (reg: Registry, name: string): SpecEntry =>
  selectEntries(reg, name)[0]!;

// ---------------------------------------------------------------------------

const check = async (
  opts: { diff: boolean; offline: boolean; only?: string },
): Promise<number> => {
  const reg = await loadRegistry();
  const targets = selectEntries(reg, opts.only);
  // The four fetches are independent; results are reported in registry order.
  const live = opts.offline
    ? []
    : await Promise.allSettled(targets.map((e) =>
      fetchSpec(e.url).then(async (spec) => ({
        spec,
        hash: await hashSpec(spec),
      }))
    ));
  let drifted = 0;
  let unreachable = 0;
  let inconsistent = 0;
  for (const [i, entry] of targets.entries()) {
    const versions = await readPackageVersions(entry);
    if (
      !versionConsistent(
        entry.packageVersion,
        entry.specVersion,
        entry.fetchedAt,
      )
    ) {
      inconsistent++;
      console.error(
        `❌ ${entry.name}: registry entry is inconsistent — run pnpm specs:record ${entry.name}`,
      );
      continue;
    }
    const stale = [...versions].find(([, v]) => v !== entry.packageVersion);
    if (stale) {
      inconsistent++;
      console.error(
        `❌ ${entry.name}: package ${stale[0]} is ${
          stale[1]
        } but the registry recorded ${entry.packageVersion}`,
      );
      console.error(
        `     its version is derived from specs.json — never bump it by hand or by changeset;`,
      );
      console.error(`     sync: pnpm specs:sync ${entry.name}`);
      continue;
    }
    const pkgVersion = entry.packageVersion;
    if (opts.offline) {
      console.log(
        `✅ ${entry.name}: ${versions.size} package(s) at ${pkgVersion} match the registry (offline)`,
      );
      continue;
    }
    const fetched = live[i]!;
    if (fetched.status === "rejected") {
      // Unknown is not "unchanged": a dead host must not read as no drift.
      unreachable++;
      console.error(
        `❌ ${entry.name}: could not fetch ${entry.url} (${
          String(fetched.reason)
        })`,
      );
      continue;
    }
    if (fetched.value.hash === entry.sha256) {
      console.log(
        `✅ ${entry.name}: unchanged (spec ${entry.specVersion}, fetched ${entry.fetchedAt}, package ${pkgVersion})`,
      );
      continue;
    }
    drifted++;
    console.error(`❌ ${entry.name}: DRIFTED from generated snapshot`);
    console.error(
      `     recorded ${entry.sha256.slice(0, 16)} · live ${
        fetched.value.hash.slice(0, 16)
      }`,
    );
    console.error(`     regenerate: pnpm specs:sync ${entry.name}`);
    if (opts.diff) {
      const previous = await readSnapshot(entry);
      if (previous) {
        console.error(
          formatSpecDiff(diffOpenApi(previous, fetched.value.spec)).replace(
            /^/gm,
            "     ",
          ),
        );
      } else {
        console.error(
          `     no snapshot at specs/${entry.name}.json to diff against`,
        );
      }
    }
  }
  if (drifted === 0 && unreachable === 0 && inconsistent === 0) {
    console.log(
      opts.offline
        ? `\nAll ${targets.length} package versions match the registry.`
        : `\nAll ${targets.length} specs match their generated snapshots.`,
    );
    return 0;
  }
  if (drifted > 0) {
    console.error(
      `\n${drifted} spec(s) drifted — the generated clients may be stale.`,
    );
  }
  if (unreachable > 0) {
    console.error(
      `\n${unreachable} spec(s) could not be fetched — drift unknown.`,
    );
  }
  if (inconsistent > 0) {
    console.error(
      `\n${inconsistent} registry entr(y/ies) inconsistent with the tree — fix before syncing.`,
    );
  }
  // 1 means "drifted, sync it"; 2 means "could not tell" — the sync workflow
  // only regenerates on 1, so a dead host or a broken registry never opens
  // a pull request that claims the spec changed.
  return drifted > 0 ? 1 : 2;
};

// ---------------------------------------------------------------------------

interface RecordResult {
  readonly entry: SpecEntry;
  readonly changed: boolean;
  readonly breaking: boolean;
  readonly previousVersion: string;
  readonly version: string;
  readonly previousHash: string;
  readonly diff?: SpecDiff;
  /** The upstream release named in `info.description`, when the spec says. */
  readonly release?: string;
  /** Write the snapshot and the package versions this result decided. */
  readonly apply: () => Promise<void>;
}

/**
 * Decide what recording `live` (fetched once by the caller, or here) as the
 * current spec of `entry` changes: the registry entry is updated in memory
 * and the file writes are returned in `apply`, so a caller recording several
 * entries fetches and decides them all before anything touches the tree — a
 * fetch that fails halfway must not leave package.json files bumped against
 * an unchanged specs.json.
 */
const recordOne = async (
  entry: SpecEntry,
  fetched?: unknown,
): Promise<RecordResult> => {
  const [live, pkgs] = await Promise.all([
    fetched ?? fetchSpec(entry.url),
    Promise.all(entry.packages.map(readPackageJson)),
  ]);
  const canonical = canonicalize(live);
  const hash = await sha256Hex(JSON.stringify(canonical));
  const specVersion = specInfoVersion(live);
  const release = upstreamRelease(live);
  const previousHash = entry.sha256;
  // The packages of one spec always move together; the first one is the reference.
  const previousVersion = pkgs[0]!.version;
  // info.version is part of the hashed content, so the hash alone decides.
  const changed = hash !== previousHash;

  let diff: SpecDiff | undefined;
  let version = entry.packageVersion;
  if (changed) {
    // Only a change with a baseline to compare against can be breaking.
    const previous = await readSnapshot(entry);
    diff = previous ? diffOpenApi(previous, live) : undefined;
  }
  const breaking = (diff?.breaking.length ?? 0) > 0;
  if (changed) {
    const fetchedAt = nowUtc();
    version = nextVersion({
      previous: entry.packageVersion,
      specVersion,
      fetchedAt,
      breaking,
    });
    entry.sha256 = hash;
    entry.specVersion = specVersion;
    entry.fetchedAt = fetchedAt;
    entry.packageVersion = version;
    console.log(
      `↻ ${entry.name}: recorded ${
        hash.slice(0, 16)
      } (spec ${specVersion}, fetched ${fetchedAt})`,
    );
    if (diff) {
      console.log(formatSpecDiff(diff).replace(/^/gm, "   "));
      if (breaking) console.log(`⚠️  ${entry.name}: breaking — minor raised`);
    }
  } else {
    console.log(
      `= ${entry.name}: already current (spec ${specVersion}, fetched ${entry.fetchedAt})`,
    );
  }
  const writeSnapshotToo = changed || !(await hasSnapshot(entry));

  const apply = async (): Promise<void> => {
    if (writeSnapshotToo) await writeSnapshot(entry, canonical);
    for (const [i, p] of entry.packages.entries()) {
      const current = pkgs[i]!;
      if (current.version === version) {
        console.log(`= ${entry.name}: ${p.package} stays ${version}`);
      } else {
        await writePackageJson(p, { ...current, version });
        console.log(
          `↑ ${entry.name}: ${p.package} ${current.version} → ${version}`,
        );
      }
      if (changed) {
        await writeChangelog(
          p,
          current.name,
          changelogEntry(entry, diff, breaking, release),
        );
      }
    }
  };
  return {
    entry,
    changed,
    breaking,
    previousVersion,
    version,
    previousHash,
    diff,
    release,
    apply,
  };
};

/**
 * The spec diff as the changelog and the PR body print it: the breaking
 * table, then the Added / Changed / Removed / Documentation sections. A diff
 * that lists nothing although the hash moved says where the spec moved.
 */
const describeDiff = (diff: SpecDiff | undefined): string => {
  if (!diff) return "No previous snapshot to diff against.";
  const text = formatSpecDiff(diff);
  return diff.breaking.length === 0 && diff.changes.length === 0
    ? `${text} The spec moved only in parts the generated code does not read (examples or vendor extensions).`
    : text;
};

/** "Upstream release v1.11.2.1 (…)" when the spec names one, else "Regenerated from the upstream spec (…)". */
const releaseHeadline = (entry: SpecEntry, release: string | undefined) =>
  `${
    release
      ? `Upstream release ${release}`
      : "Regenerated from the upstream spec"
  } (\`info.version\` ${entry.specVersion}, fetched ${entry.fetchedAt}).`;

/**
 * The changelog section of a release caused by a spec change: where the spec
 * came from and the same diff the PR body shows, so the file reads on its
 * own after the PR is gone.
 */
const changelogEntry = (
  entry: SpecEntry,
  diff: SpecDiff | undefined,
  breaking: boolean,
  release: string | undefined,
): ChangelogEntry => ({
  version: entry.packageVersion,
  body: [
    releaseHeadline(entry, release) +
    (breaking ? " **Breaking: the minor was raised.**" : ""),
    "",
    describeDiff(diff),
  ].join("\n"),
});

const summaryMarkdown = (r: RecordResult): string => {
  const e = r.entry;
  const packages = e.packages.map((p) => `\`${p.package}\``).join(", ");
  return [
    `Regenerated ${packages} from [${e.url}](${e.url}).`,
    "",
    `| | |`,
    `|---|---|`,
    `| spec \`info.version\` | ${e.specVersion} |`,
    ...(r.release ? [`| upstream release | ${r.release} |`] : []),
    `| fetched | ${e.fetchedAt} |`,
    `| snapshot | \`${r.previousHash.slice(0, 12)}\` → \`${
      e.sha256.slice(0, 12)
    }\` |`,
    `| package version | \`${r.previousVersion}\` → \`${r.version}\`${
      r.breaking ? " **(minor raised: breaking)**" : ""
    } |`,
    "",
    describeDiff(r.diff),
    "",
    `Review \`specs/${e.name}.json\` for the full spec diff and the regenerated clients under ${
      e.packages.map((p) => `\`${p.output}\``).join(", ")
    }.`,
    "Opened by the spec-sync workflow; `pnpm specs:verify` holds the version to the registry.",
  ].join("\n");
};

const emitOutputs = async (
  r: RecordResult,
  summaryFile?: string,
): Promise<void> => {
  if (summaryFile) {
    await writeFile(summaryFile, summaryMarkdown(r) + "\n", "utf8");
  }
  const out = process.env["GITHUB_OUTPUT"];
  if (!out) return;
  const title =
    `chore(${r.entry.name}): sync generated client to upstream spec → ${r.version}${
      r.breaking ? " [breaking]" : ""
    }`;
  await appendFile(
    out,
    [
      `changed=${r.changed}`,
      `version=${r.version}`,
      // The fetch date (UTC), for the PR branch name: one branch per spec and day.
      `date=${r.entry.fetchedAt.slice(0, 10)}`,
      `breaking=${r.breaking}`,
      `title=${title}`,
      "",
    ].join("\n"),
  );
};

const record = async (
  only: string | undefined,
  summaryFile?: string,
): Promise<number> => {
  const reg = await loadRegistry();
  const targets = selectEntries(reg, only);
  const results: RecordResult[] = [];
  // Every fetch and decision first; the tree is only written once all of
  // them succeeded.
  for (const entry of targets) results.push(await recordOne(entry));
  for (const r of results) await r.apply();
  await saveRegistry(reg);
  if (results.length === 1) await emitOutputs(results[0]!, summaryFile);
  return 0;
};

/**
 * Fetch the spec ONCE, generate every package of the entry from that one
 * document, then record it. Each codegen task names the upstream URL; the
 * fetched copy is appended as a later `--input`, which the generators let
 * win, so the hash recorded is the hash of the document the code came from.
 */
const sync = async (name: string, summaryFile?: string): Promise<number> => {
  if (!(await generatorsBuilt())) {
    console.error(
      `${GENERATOR_FRONT_END} is missing: the Zod generator loads the OpenAPI front end from there.\n` +
        "Run `pnpm --filter @bunny.net/openapi-effect build` (or `pnpm build`) first.",
    );
    return 2;
  }
  const reg = await loadRegistry();
  const entry = selectEntry(reg, name);
  const live = await fetchSpec(entry.url);
  const fetchedPath = join(
    await mkdtemp(join(tmpdir(), "specs-")),
    `${name}.json`,
  );
  await writeFile(fetchedPath, JSON.stringify(live), "utf8");
  for (const p of entry.packages) {
    console.log(`$ pnpm ${p.codegenTask} --input ${fetchedPath}`);
    const run = spawnSync("pnpm", [p.codegenTask, "--input", fetchedPath], {
      stdio: "inherit",
      cwd: repoPath(""),
    });
    if (run.status !== 0) {
      console.error(`codegen failed for ${name} (${p.codegenTask})`);
      return run.status ?? 1;
    }
  }
  const result = await recordOne(entry, live);
  await result.apply();
  await saveRegistry(reg);
  await emitOutputs(result, summaryFile);
  return 0;
};

/**
 * Re-derive the version of every package of an entry from the current time
 * without touching the spec: for a republish the spec did not cause, such as
 * a runtime major that moves the clients' peer range, or a generator change
 * that moved one flavour's emitted code. Replaces the version a
 * `changeset version` run may have put in `package.json`. The registry holds
 * one version per spec, so every package of the entry republishes; `changed`
 * names the packages whose code moved and `body` the changelog section they
 * get, while the others get a sentence that is true for them.
 */
const restamp = async (
  only?: string,
  changed: ReadonlyArray<string> = [],
  body?: string,
): Promise<number> => {
  const reg = await loadRegistry();
  if (changed.length > 0 && body === undefined) {
    console.error("restamp: --changed needs --body <what moved>");
    return 2;
  }
  if (body !== undefined && changed.length === 0) {
    console.error(
      "restamp: --body needs --changed <package> (the path, e.g. packages/api-client-effect-v4-core)",
    );
    return 2;
  }
  const entries = selectEntries(reg, only);
  const changedSet = new Set(changed);
  // Only the packages of the entries being restamped qualify: a typo would
  // otherwise give the one package whose code moved the "no code change" line.
  const known = new Set(
    entries.flatMap((e) => e.packages.map((p) => p.package)),
  );
  for (const name of changedSet) {
    if (!known.has(name)) {
      console.error(
        `restamp: --changed ${name} is not a package of the restamped entr(y/ies); give the path under packages/`,
      );
      return 2;
    }
  }
  for (const entry of entries) {
    const fetchedAt = nowUtc();
    const version = nextVersion({
      previous: entry.packageVersion,
      specVersion: entry.specVersion,
      fetchedAt,
      breaking: false,
    });
    entry.fetchedAt = fetchedAt;
    entry.packageVersion = version;
    for (const p of entry.packages) {
      const current = await readPackageJson(p);
      await writePackageJson(p, { ...current, version });
      console.log(
        `↑ ${entry.name}: ${p.package} ${current.version} → ${version}`,
      );
      await writeChangelog(p, current.name, {
        version,
        body: changedSet.has(p.package)
          ? body!
          : changedSet.size > 0
          ? `Republished without a code change (restamped at ${fetchedAt}), to keep every flavour of this spec at one version.`
          : `Republished without a spec change (restamped at ${fetchedAt}): the same generated code, for a change in the packages it depends on.`,
      });
    }
  }
  await saveRegistry(reg);
  return 0;
};

/**
 * Give the packages of an entry that have no version yet (a new flavour of
 * an existing spec: `version` absent or `0.0.0`) the entry's
 * `packageVersion`, so the registry stays the only source of a generated
 * client's version. A package already at `packageVersion` is left alone; any
 * other version is refused, with a pointer to `restamp`, so this cannot undo
 * a bump (the one `changeset version` writes after a runtime major, say).
 * Writes no changelog and changes no registry field: the first sync writes
 * the first section.
 */
const adopt = async (name: string): Promise<number> => {
  const reg = await loadRegistry();
  const entry = selectEntry(reg, name);
  // Decide every package first, write after: a refusal must not leave a
  // partial write behind (the same rule `record` follows).
  const writes: Array<
    { p: SpecPackage; current: PackageJson; from: string }
  > = [];
  for (const p of entry.packages) {
    const current = await readPackageJson(p);
    const version = (current as { version?: string }).version;
    if (version === entry.packageVersion) {
      console.log(`= ${entry.name}: ${p.package} already ${version}`);
      continue;
    }
    if (version !== undefined && version !== "0.0.0") {
      console.error(
        `❌ ${entry.name}: ${p.package} is ${version} but the registry recorded ${entry.packageVersion}; adopt only sets a first version (absent or 0.0.0). To republish, run pnpm specs:restamp ${entry.name}.`,
      );
      return 2;
    }
    writes.push({ p, current, from: version ?? "(none)" });
  }
  for (const { p, current, from } of writes) {
    await writePackageJson(p, { ...current, version: entry.packageVersion });
    console.log(
      `↑ ${entry.name}: ${p.package} ${from} → ${entry.packageVersion}`,
    );
  }
  return 0;
};

const USAGE =
  "usage: specs.ts <check [--diff] [--offline] [--only <name>] | record [name] [--summary <file>] | sync <name> [--summary <file>] | restamp [name] [--changed packages/<dir>]... [--body <text>] | adopt <name>>";

const main = async (): Promise<void> => {
  const { values, positionals } = parseArgs({
    args: process.argv.slice(2),
    allowPositionals: true,
    options: {
      diff: { type: "boolean", default: false },
      offline: { type: "boolean", default: false },
      only: { type: "string" },
      summary: { type: "string" },
      changed: { type: "string", multiple: true, default: [] },
      body: { type: "string" },
    },
  });
  const [cmd, name] = positionals;
  if (cmd === "check") {
    process.exit(
      await check({
        diff: values.diff,
        offline: values.offline,
        only: values.only,
      }),
    );
  } else if (cmd === "record") {
    process.exit(await record(name, values.summary));
  } else if (cmd === "sync" && name) {
    process.exit(await sync(name, values.summary));
  } else if (cmd === "restamp") {
    process.exit(await restamp(name, values.changed, values.body));
  } else if (cmd === "adopt" && name) {
    process.exit(await adopt(name));
  } else {
    console.error(USAGE);
    process.exit(2);
  }
};

await main();
