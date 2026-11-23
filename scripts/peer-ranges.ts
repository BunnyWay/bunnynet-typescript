/**
 * The peer ranges every package publishes live in the catalogs of
 * `pnpm-workspace.yaml`, so a pull request that edits a catalog changes what
 * consumers must install, and nothing else in the tree says so. Dependabot
 * edits them weekly.
 *
 *   node scripts/peer-ranges.ts --base <file> [--root <dir>] [--summary <file>]
 *
 * compares the catalogs of `<file>` (the workspace file of the base branch)
 * with those of `<dir>/pnpm-workspace.yaml` and, for every range that moved:
 *
 * - writes a changeset for the hand-maintained packages that publish the range
 *   as a peer (the runtimes and the umbrellas), a patch each. Packages that
 *   publish different moved ranges get different changesets, so no changelog
 *   is told about a range its package does not publish;
 * - lists the generated clients that publish it too. Their version is derived
 *   from `specs.json` and they take no changeset, so the line for their
 *   changelog is printed for whoever publishes them next.
 *
 * It writes nothing when no published range moved, and the same files when
 * run twice. `.github/workflows/peer-ranges.yml` runs it on Dependabot's pull
 * requests, with a token that can write, on files it did not write: every
 * name and range it copies into a file is checked against the alphabet npm
 * allows first, and it imports `node:` builtins only, so the workflow runs it
 * without installing the workspace.
 */
import { createHash } from "node:crypto";
import { lstat, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

/** Catalog name → dependency → range. The default catalog is `""`. */
export type Catalogs = Map<string, Map<string, string>>;

export type RangeChange = {
  /** `""` for the default catalog. */
  readonly catalog: string;
  readonly dependency: string;
  /** `undefined` when the entry is new. */
  readonly from: string | undefined;
  readonly to: string;
};

export type PackageManifest = {
  /** Path from the repository root, `packages/<dir>`. */
  readonly dir: string;
  readonly name: string;
  readonly private: boolean;
  readonly peerDependencies: Record<string, string>;
};

/** Packages that publish the same moved ranges, and so share one changelog text. */
export type Group = {
  readonly changes: readonly RangeChange[];
  /** Hand-maintained packages, by name: they go in the group's changeset. */
  readonly changeset: readonly string[];
  /** Generated clients, by name: they take no changeset. */
  readonly clients: readonly string[];
};

const PACKAGE_NAME = /^(?:@[a-z0-9~-][a-z0-9._~-]*\/)?[a-z0-9~-][a-z0-9._~-]*$/;
const CATALOG_NAME = /^[A-Za-z0-9._-]+$/;
/**
 * A semver range: comparators (`^1.2.3`, `>=4`, `1.x`) joined by a space,
 * ` - ` or ` || `. Nothing Markdown, HTML or GitHub reads fits this shape.
 */
const COMPARATOR =
  "(?:\\^|~|>=|<=|>|<|=)?[0-9xX*]+(?:\\.[0-9xX*]+){0,2}(?:-[0-9A-Za-z.-]+)?(?:\\+[0-9A-Za-z.-]+)?";
const RANGE = new RegExp(
  `^${COMPARATOR}(?:(?: - | \\|\\| | )${COMPARATOR})*$`,
);

const fail = (message: string): never => {
  throw new Error(`pnpm-workspace.yaml: ${message}`);
};

/** The value of a `key: value` line: a quoted string taken whole, or bare text up to a ` #` comment. */
const scalar = (text: string): string => {
  const value = text.trim();
  const quoted = /^(["'])(.*?)\1\s*(?:#.*)?$/.exec(value);
  if (quoted) return quoted[2]!;
  return value.replace(/\s+#.*$/, "").trim();
};

/**
 * The `catalog:` and `catalogs:` blocks of a `pnpm-workspace.yaml`, in the
 * block style pnpm and Dependabot write. This is not a YAML reader. A file
 * that names a catalog in a form it does not read (flow style, a quoted
 * top-level key) is an error, never an empty result: an empty result would
 * report that no range moved.
 */
export const parseCatalogs = (yaml: string): Catalogs => {
  const catalogs: Catalogs = new Map();
  let block: "catalog" | "catalogs" | undefined;
  let named: Map<string, string> | undefined;
  for (const raw of yaml.split(/\r?\n/)) {
    if (raw.trim() === "" || raw.trimStart().startsWith("#")) continue;
    const indent = raw.length - raw.trimStart().length;
    if (indent === 0) {
      const top = raw.replace(/\s+#.*$/, "").trimEnd();
      if (top === "catalog:") {
        block = "catalog";
        if (!catalogs.has("")) catalogs.set("", new Map());
      } else if (top === "catalogs:") {
        block = "catalogs";
      } else {
        if (/^["']?catalogs?["']?\s*:/.test(top)) {
          fail(`cannot read the catalog written as "${top}"`);
        }
        block = undefined;
      }
      named = undefined;
      continue;
    }
    if (block === undefined) continue;
    const entry = /^\s+(.+?):(.*)$/.exec(raw);
    if (!entry) return fail(`cannot read catalog line "${raw.trim()}"`);
    const key = scalar(entry[1]!);
    const value = scalar(entry[2]!);
    if (block === "catalogs" && value === "") {
      if (!CATALOG_NAME.test(key)) fail(`catalog name "${key}" is not a name`);
      named = catalogs.get(key) ?? new Map();
      catalogs.set(key, named);
      continue;
    }
    const target = block === "catalog" ? catalogs.get("")! : named;
    if (target === undefined) {
      return fail(`entry ${key} is outside a named catalog`);
    }
    if (!PACKAGE_NAME.test(key)) fail(`"${key}" is not a package name`);
    if (!RANGE.test(value)) fail(`the range of ${key} is not a semver range`);
    target.set(key, value);
  }
  return catalogs;
};

/** Entries whose range differs or is new in `head`, sorted. A removed entry is not a range a package can still publish. */
export const diffCatalogs = (
  base: Catalogs,
  head: Catalogs,
): RangeChange[] => {
  const changes: RangeChange[] = [];
  for (const catalog of [...head.keys()].sort()) {
    const entries = head.get(catalog)!;
    for (const dependency of [...entries.keys()].sort()) {
      const to = entries.get(dependency)!;
      const from = base.get(catalog)?.get(dependency);
      if (from !== to) changes.push({ catalog, dependency, from, to });
    }
  }
  return changes;
};

/** The catalog a `catalog:` / `catalog:<name>` specifier names, or `undefined` for any other specifier. */
const catalogOf = (specifier: string): string | undefined => {
  if (!specifier.startsWith("catalog:")) return undefined;
  const name = specifier.slice("catalog:".length);
  return name === "default" ? "" : name;
};

const publishes = (pkg: PackageManifest, change: RangeChange): boolean => {
  const specifier = pkg.peerDependencies[change.dependency];
  return specifier !== undefined && catalogOf(specifier) === change.catalog;
};

/**
 * Which public packages publish a moved range as a peer, grouped by the set
 * of ranges they publish. Only peers count: a `devDependencies` entry is not
 * in what npm receives (no package here puts a catalog range in
 * `dependencies`). `generated` holds the directories `specs.json` lists;
 * every other public package is hand-maintained.
 */
export const planPeerRanges = (
  changes: readonly RangeChange[],
  packages: readonly PackageManifest[],
  generated: ReadonlySet<string>,
): Group[] => {
  const groups = new Map<
    string,
    { changes: RangeChange[]; changeset: string[]; clients: string[] }
  >();
  for (
    const pkg of [...packages].sort((a, b) => a.name.localeCompare(b.name))
  ) {
    if (pkg.private) continue;
    const own = changes.filter((change) => publishes(pkg, change));
    if (own.length === 0) continue;
    const key = JSON.stringify(own);
    const group = groups.get(key) ??
      { changes: own, changeset: [], clients: [] };
    groups.set(key, group);
    (generated.has(pkg.dir) ? group.clients : group.changeset).push(pkg.name);
  }
  return [...groups.keys()].sort().map((key) => groups.get(key)!);
};

/** One sentence per moved range, the text a changeset and the client changelogs carry. */
export const describeChanges = (
  changes: readonly RangeChange[],
): string[] =>
  changes.map((change) =>
    change.from === undefined
      ? `The peer range of \`${change.dependency}\` is \`${change.to}\`.`
      : `The peer range of \`${change.dependency}\` is now \`${change.to}\`; it was \`${change.from}\`.`
  );

/** Breaks a paragraph at 80 columns, as `deno fmt` would: the file must pass `deno fmt --check` as written. */
const wrap = (text: string): string => {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    if (line !== "" && line.length + 1 + word.length > 80) {
      lines.push(line);
      line = word;
    } else {
      line = line === "" ? word : `${line} ${word}`;
    }
  }
  if (line !== "") lines.push(line);
  return lines.join("\n");
};

/** Stable across runs on the same change, distinct across changes, so two pull requests never write the same file. */
export const changesetFileName = (changes: readonly RangeChange[]): string => {
  const hash = createHash("sha256").update(JSON.stringify(changes)).digest(
    "hex",
  ).slice(0, 8);
  return `peer-ranges-${hash}.md`;
};

/** One paragraph per range: a line break alone would join them into one. */
export const changesetText = (group: Group): string =>
  [
    "---",
    ...group.changeset.map((name) => `${JSON.stringify(name)}: patch`),
    "---",
    "",
    describeChanges(group.changes).map(wrap).join("\n\n"),
    "",
  ].join("\n");

/** What the workflow posts on the pull request. Empty when nothing moved. */
export const summaryText = (groups: readonly Group[]): string => {
  if (groups.length === 0) return "";
  const lines = ["This pull request moves a peer range the packages publish."];
  for (const group of groups) {
    lines.push(
      "",
      ...describeChanges(group.changes).map((line) => `- ${line}`),
    );
    if (group.changeset.length > 0) {
      lines.push(
        "",
        `\`.changeset/${
          changesetFileName(group.changes)
        }\` was added for the hand-maintained packages that publish it (a patch each): ${
          group.changeset.map((name) => `\`${name}\``).join(", ")
        }.`,
      );
    }
    if (group.clients.length > 0) {
      lines.push(
        "",
        "These generated clients publish it too. Their version is derived from `specs.json`, so they take no changeset, and the range reaches npm the next time each one is published. Say it in that changelog section: in the `--body` of a restamp (`pnpm specs:restamp <name> --changed packages/<dir> --body <text>`), or, when a spec sync comes first, by adding the sentence to the section the sync wrote, in the sync's pull request.",
        "",
        ...group.clients.map((name) => `- \`${name}\``),
      );
    }
  }
  return `${lines.join("\n")}\n`;
};

const readManifests = async (root: string): Promise<PackageManifest[]> => {
  const manifests: PackageManifest[] = [];
  for (const entry of (await readdir(join(root, "packages"))).sort()) {
    let text: string;
    try {
      text = await readFile(
        join(root, "packages", entry, "package.json"),
        "utf8",
      );
    } catch {
      continue;
    }
    const json = JSON.parse(text) as {
      name?: unknown;
      private?: unknown;
      peerDependencies?: Record<string, unknown>;
    };
    if (typeof json.name !== "string") continue;
    if (!PACKAGE_NAME.test(json.name)) {
      throw new Error(`packages/${entry}/package.json: "name" is not a name`);
    }
    manifests.push({
      dir: `packages/${entry}`,
      name: json.name,
      private: json.private === true,
      peerDependencies: Object.fromEntries(
        Object.entries(json.peerDependencies ?? {}).filter(
          (pair): pair is [string, string] => typeof pair[1] === "string",
        ),
      ),
    });
  }
  return manifests;
};

export type RunOptions = {
  /** The `pnpm-workspace.yaml` of the base branch. */
  readonly base: string;
  /** The tree of the pull request. */
  readonly root: string;
  readonly summary?: string | undefined;
};

/** Reads both workspace files, writes the changesets (and the summary when asked), and returns what it decided and wrote. */
export const run = async (
  options: RunOptions,
): Promise<{ groups: Group[]; written: string[] }> => {
  const { root } = options;
  const head = parseCatalogs(
    await readFile(join(root, "pnpm-workspace.yaml"), "utf8"),
  );
  if (head.size === 0) fail("no catalog found; the peer ranges live there");
  const changes = diffCatalogs(
    parseCatalogs(await readFile(options.base, "utf8")),
    head,
  );
  const registry = JSON.parse(
    await readFile(join(root, "specs.json"), "utf8"),
  ) as { specs: Array<{ packages: Array<{ package: string }> }> };
  const generated = new Set(
    registry.specs.flatMap((spec) => spec.packages.map((p) => p.package)),
  );
  const groups = planPeerRanges(changes, await readManifests(root), generated);

  const written: string[] = [];
  const directory = join(root, ".changeset");
  for (const group of groups) {
    if (group.changeset.length === 0) continue;
    await mkdir(directory, { recursive: true });
    // The tree is not ours: a `.changeset` that is a link would send the file elsewhere.
    if (!(await lstat(directory)).isDirectory()) {
      throw new Error(".changeset is not a directory");
    }
    const path = `.changeset/${changesetFileName(group.changes)}`;
    await writeFile(join(root, path), changesetText(group));
    written.push(path);
  }
  if (options.summary !== undefined) {
    await writeFile(options.summary, summaryText(groups));
  }
  return { groups, written };
};

const main = async (): Promise<number> => {
  const { values } = parseArgs({
    options: {
      base: { type: "string" },
      root: { type: "string", default: "." },
      summary: { type: "string" },
    },
  });
  if (values.base === undefined) {
    console.error(
      "usage: peer-ranges.ts --base <pnpm-workspace.yaml of the base branch> [--root <dir>] [--summary <file>]",
    );
    return 2;
  }
  const { groups, written } = await run({
    base: values.base,
    root: values.root,
    summary: values.summary,
  });
  for (const path of written) console.log(`wrote ${path}`);
  if (groups.length === 0) console.log("no published peer range moved");
  return 0;
};

// Compared by path rather than `import.meta.main`, which older Node 22 minors
// lack: there this file would do nothing and exit 0, reporting no moved range.
if (
  process.argv[1] !== undefined &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  process.exit(await main());
}
