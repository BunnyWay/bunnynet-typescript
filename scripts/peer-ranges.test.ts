import {
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  changesetFileName,
  changesetText,
  diffCatalogs,
  type Group,
  type PackageManifest,
  parseCatalogs,
  planPeerRanges,
  run,
  summaryText,
} from "./peer-ranges.ts";

const workspace = `packages:
  - "packages/*"

# The Zod range lives in the default catalog.
catalog:
  zod: ^4.6.7

catalogs:
  # one catalog per Effect major
  effect-v3:
    effect: ^3.21.3
    "@effect/platform": ^0.97.1 # frozen line
  effect-v4:
    effect: ^4.1.4

allowBuilds:
  esbuild: true
`;

const plain = (yaml: string) =>
  Object.fromEntries(
    [...parseCatalogs(yaml)].map((
      [name, entries],
    ) => [name, Object.fromEntries(entries)]),
  );

const pkg = (
  dir: string,
  peerDependencies: Record<string, string>,
  isPrivate = false,
): PackageManifest => ({
  dir: `packages/${dir}`,
  name: `@bunny.net/${dir}`,
  private: isPrivate,
  peerDependencies,
});

const packages = [
  pkg("api-client-effect-runtime", {
    effect: "catalog:effect-v3",
    "@effect/platform": "catalog:effect-v3",
  }),
  pkg("api-client-effect", { effect: "catalog:effect-v3" }),
  pkg("api-client-effect-core", { effect: "catalog:effect-v3" }),
  pkg("api-client-effect-v4-runtime", { effect: "catalog:effect-v4" }),
  pkg("api-client-zod-runtime", { zod: "catalog:" }),
  pkg("openapi-effect", {}),
];
const generated = new Set(["packages/api-client-effect-core"]);

const moved = (
  catalog: string,
  dependency: string,
  from = "^1.0.0",
  to = "^1.1.0",
) => ({ catalog, dependency, from, to });

describe("parseCatalogs", () => {
  it("reads the default catalog and the named ones, quoted keys and comments included", () => {
    expect(plain(workspace)).toEqual({
      "": { zod: "^4.6.7" },
      "effect-v3": { effect: "^3.21.3", "@effect/platform": "^0.97.1" },
      "effect-v4": { effect: "^4.1.4" },
    });
  });

  it("keeps a # inside a quoted range and drops one after it", () => {
    expect(plain('catalog:\n  zod: ">=4 <5" # two bounds\n')).toEqual({
      "": { zod: ">=4 <5" },
    });
  });

  it("reads the workspace file of this repository", async () => {
    const catalogs = plain(
      await readFile(
        new URL("../pnpm-workspace.yaml", import.meta.url),
        "utf8",
      ),
    );
    expect(Object.keys(catalogs).sort()).toEqual([
      "",
      "effect-v3",
      "effect-v4",
    ]);
    expect(catalogs[""]!["zod"]).toMatch(/^\^\d/);
    expect(catalogs["effect-v3"]!["effect"]).toMatch(/^\^3\./);
    expect(catalogs["effect-v4"]!["effect"]).toMatch(/^\^4\./);
  });

  it("refuses a catalog it cannot read, rather than report that nothing moved", () => {
    expect(() => parseCatalogs("catalog:\n  - zod\n")).toThrow(
      /cannot read catalog line/,
    );
    expect(() => parseCatalogs("catalogs:\n  effect: ^3.0.0\n")).toThrow(
      /outside a named catalog/,
    );
    expect(() => parseCatalogs("catalog: { zod: ^4.6.7 }\n")).toThrow(
      /cannot read the catalog written as/,
    );
    expect(() => parseCatalogs('"catalog":\n  zod: ^4.6.7\n')).toThrow(
      /cannot read the catalog written as/,
    );
    expect(() => parseCatalogs("catalog:\n  zod:\n")).toThrow(
      /not a semver range/,
    );
  });

  it("refuses a name or a range that is not one, so nothing else reaches a changelog", () => {
    expect(() => parseCatalogs('catalog:\n  zod: "^4 `x` @someone"\n'))
      .toThrow(/not a semver range/);
    expect(() => parseCatalogs("catalog:\n  zod: <img src=x>\n")).toThrow(
      /not a semver range/,
    );
    expect(() => parseCatalogs("catalog:\n  Not A Name: ^1.0.0\n")).toThrow(
      /not a package name/,
    );
    expect(() => parseCatalogs("catalogs:\n  a b:\n    zod: ^1.0.0\n"))
      .toThrow(/is not a name/);
  });

  it("does not let a key named __proto__ reach Object.prototype", () => {
    parseCatalogs("catalogs:\n  __proto__:\n    polluted: ^1.0.0\n");
    expect(({} as Record<string, unknown>)["polluted"]).toBeUndefined();
  });
});

describe("diffCatalogs", () => {
  const base = parseCatalogs(workspace);

  it("reports nothing for the same file", () => {
    expect(diffCatalogs(base, parseCatalogs(workspace))).toEqual([]);
  });

  it("reports a moved range with its catalog and a new entry without a from, sorted", () => {
    const head = parseCatalogs(`catalogs:
  effect-v4:
    effect: ^4.2.0
  effect-v3:
    effect: ^3.22.5
    "@effect/platform": ^0.97.1
catalog:
  zod: ^4.6.7
  valibot: ^1.0.0
`);
    expect(diffCatalogs(base, head)).toEqual([
      { catalog: "", dependency: "valibot", from: undefined, to: "^1.0.0" },
      {
        catalog: "effect-v3",
        dependency: "effect",
        from: "^3.21.3",
        to: "^3.22.5",
      },
      {
        catalog: "effect-v4",
        dependency: "effect",
        from: "^4.1.4",
        to: "^4.2.0",
      },
    ]);
  });
});

describe("planPeerRanges", () => {
  it("puts hand-maintained packages in the changeset and generated clients aside", () => {
    expect(
      planPeerRanges([moved("effect-v3", "effect")], packages, generated),
    ).toEqual([{
      changes: [moved("effect-v3", "effect")],
      changeset: [
        "@bunny.net/api-client-effect",
        "@bunny.net/api-client-effect-runtime",
      ],
      clients: ["@bunny.net/api-client-effect-core"],
    }]);
  });

  it("gives each catalog its own group: no package is told about a range it does not publish", () => {
    const groups = planPeerRanges(
      [moved("effect-v3", "effect"), moved("effect-v4", "effect")],
      packages,
      generated,
    );
    expect(groups).toHaveLength(2);
    for (const group of groups) expect(group.changes).toHaveLength(1);
    const v4 = groups.find((group) =>
      group.changes[0]!.catalog === "effect-v4"
    )!;
    expect(v4.changeset).toEqual(["@bunny.net/api-client-effect-v4-runtime"]);
    expect(v4.clients).toEqual([]);
  });

  it("splits a catalog when its packages publish different ranges of it", () => {
    const groups = planPeerRanges(
      [moved("effect-v3", "@effect/platform"), moved("effect-v3", "effect")],
      packages,
      generated,
    );
    const both = groups.find((group) => group.changes.length === 2)!;
    expect(both.changeset).toEqual(["@bunny.net/api-client-effect-runtime"]);
    const one = groups.find((group) => group.changes.length === 1)!;
    expect(one.changes[0]!.dependency).toBe("effect");
    expect(one.changeset).toEqual(["@bunny.net/api-client-effect"]);
  });

  it("matches the default catalog, by `catalog:` and by `catalog:default`", () => {
    const groups = planPeerRanges(
      [moved("", "zod")],
      [...packages, pkg("other", { zod: "catalog:default" })],
      generated,
    );
    expect(groups[0]!.changeset).toEqual([
      "@bunny.net/api-client-zod-runtime",
      "@bunny.net/other",
    ]);
  });

  it("ignores a peer written as a range, a private package, and a range nobody publishes", () => {
    const groups = planPeerRanges(
      [moved("", "zod"), moved("", "vitest")],
      [
        pkg("literal", { zod: "^4.0.0" }),
        pkg("example", { zod: "catalog:" }, true),
        pkg("api-client-zod-runtime", { zod: "catalog:" }),
      ],
      generated,
    );
    expect(groups).toEqual([{
      changes: [moved("", "zod")],
      changeset: ["@bunny.net/api-client-zod-runtime"],
      clients: [],
    }]);
  });
});

describe("the text it writes", () => {
  const changes = [moved("effect-v3", "effect", "^3.21.3", "^3.22.5")];
  const [group] = planPeerRanges(changes, packages, generated) as [Group];

  it("names the changeset after the change, the same on every run", () => {
    expect(changesetFileName(changes)).toBe(changesetFileName([...changes]));
    expect(changesetFileName(changes)).toMatch(/^peer-ranges-[0-9a-f]{8}\.md$/);
    expect(changesetFileName(changes)).not.toBe(
      changesetFileName([{ ...changes[0]!, to: "^3.23.0" }]),
    );
  });

  it("writes a changeset the changesets CLI reads: a patch per package and the range", () => {
    expect(changesetText(group)).toBe(`---
"@bunny.net/api-client-effect": patch
"@bunny.net/api-client-effect-runtime": patch
---

The peer range of \`effect\` is now \`^3.22.5\`; it was \`^3.21.3\`.
`);
  });

  it("gives each range its own paragraph, wrapped at 80 columns as deno fmt wants it", () => {
    const text = changesetText({
      changes: [
        moved("effect-v3", "@effect/platform", "^0.97.1", ">=0.97.2 <0.98.0"),
        moved("effect-v3", "effect", "^3.21.3", "^3.22.5"),
        { catalog: "effect-v3", dependency: "new", from: undefined, to: "^1" },
      ],
      changeset: ["@bunny.net/api-client-effect-runtime"],
      clients: [],
    });
    const body = text.split("---\n")[2]!;
    expect(body).toBe(`
The peer range of \`@effect/platform\` is now \`>=0.97.2 <0.98.0\`; it was
\`^0.97.1\`.

The peer range of \`effect\` is now \`^3.22.5\`; it was \`^3.21.3\`.

The peer range of \`new\` is \`^1\`.
`);
    for (const line of body.split("\n")) {
      expect(line.length).toBeLessThanOrEqual(80);
    }
  });

  it("says in the summary which ranges moved, which file was added and which clients are left", () => {
    const summary = summaryText([group]);
    expect(summary).toContain(
      "- The peer range of `effect` is now `^3.22.5`; it was `^3.21.3`.",
    );
    expect(summary).toContain(
      `\`.changeset/${changesetFileName(changes)}\` was added`,
    );
    expect(summary).toContain("- `@bunny.net/api-client-effect-core`");
    expect(summary).toContain("when a spec sync comes first");
    expect(summaryText([])).toBe("");
  });
});

describe("run, on a tree", () => {
  const roots: string[] = [];
  afterEach(async () => {
    for (const root of roots.splice(0)) {
      await rm(root, { recursive: true, force: true });
    }
  });

  /** A tree shaped like this repository: two Effect 3 packages (one generated), one Effect 4, one private. */
  const tree = async (head: string) => {
    const root = await mkdtemp(join(tmpdir(), "peer-ranges-"));
    roots.push(root);
    const manifest = async (dir: string, json: unknown) => {
      await mkdir(join(root, "packages", dir), { recursive: true });
      await writeFile(
        join(root, "packages", dir, "package.json"),
        JSON.stringify(json),
      );
    };
    await writeFile(join(root, "pnpm-workspace.yaml"), head);
    await writeFile(join(root, "base.yaml"), workspace);
    await writeFile(
      join(root, "specs.json"),
      JSON.stringify({
        specs: [{
          packages: [{
            package: "packages/client",
            output: "packages/client/src/generated",
          }],
        }],
      }),
    );
    await manifest("runtime", {
      name: "@x/runtime",
      peerDependencies: { effect: "catalog:effect-v3" },
      devDependencies: { zod: "catalog:" },
    });
    await manifest("client", {
      name: "@x/client",
      peerDependencies: { effect: "catalog:effect-v3" },
    });
    await manifest("runtime-v4", {
      name: "@x/runtime-v4",
      peerDependencies: { effect: "catalog:effect-v4" },
    });
    await manifest("example", {
      name: "@x/example",
      private: true,
      peerDependencies: { effect: "catalog:effect-v3" },
    });
    await mkdir(join(root, "packages", "empty"));
    return root;
  };
  const changesets = async (root: string) =>
    (await readdir(join(root, ".changeset")).catch(() => [])).sort();
  const v3Moved = workspace.replace("effect: ^3.21.3", "effect: ^3.22.5");

  it("writes one changeset naming the hand-maintained package only, and lists the generated one", async () => {
    const root = await tree(v3Moved);
    const summary = join(root, "summary.md");
    const result = await run({
      base: join(root, "base.yaml"),
      root,
      summary,
    });
    expect(result.written).toHaveLength(1);
    expect(await changesets(root)).toEqual([
      result.written[0]!.replace(".changeset/", ""),
    ]);
    expect(await readFile(join(root, result.written[0]!), "utf8")).toBe(`---
"@x/runtime": patch
---

The peer range of \`effect\` is now \`^3.22.5\`; it was \`^3.21.3\`.
`);
    const text = await readFile(summary, "utf8");
    expect(text).toContain("- `@x/client`");
    expect(text).not.toContain("@x/example");
    expect(text).not.toContain("@x/runtime-v4");
  });

  it("writes the same single file when run twice", async () => {
    const root = await tree(v3Moved);
    const first = await run({ base: join(root, "base.yaml"), root });
    const second = await run({ base: join(root, "base.yaml"), root });
    expect(second.written).toEqual(first.written);
    expect(await changesets(root)).toHaveLength(1);
  });

  it("writes one changeset per catalog when two move", async () => {
    const root = await tree(
      v3Moved.replace("effect: ^4.1.4", "effect: ^4.1.5"),
    );
    const result = await run({ base: join(root, "base.yaml"), root });
    expect(result.written).toHaveLength(2);
    const texts = await Promise.all(
      result.written.map((path) => readFile(join(root, path), "utf8")),
    );
    const v4 = texts.find((text) => text.includes("@x/runtime-v4"))!;
    expect(v4).toContain("`^4.1.5`");
    expect(v4).not.toContain("^3.22.5");
    expect(v4).not.toContain('"@x/runtime"');
  });

  it("writes nothing, and an empty summary, when no published range moved", async () => {
    // zod moves, and only a devDependency names it.
    const root = await tree(workspace.replace("zod: ^4.6.7", "zod: ^4.7.0"));
    const summary = join(root, "summary.md");
    const result = await run({
      base: join(root, "base.yaml"),
      root,
      summary,
    });
    expect(result).toEqual({ groups: [], written: [] });
    expect(await changesets(root)).toEqual([]);
    expect(await readFile(summary, "utf8")).toBe("");
  });

  it("fails on a workspace file without a catalog, and on a .changeset that is a link", async () => {
    const empty = await tree("packages:\n  - packages/*\n");
    await expect(run({ base: join(empty, "base.yaml"), root: empty })).rejects
      .toThrow(/no catalog found/);

    const linked = await tree(v3Moved);
    await mkdir(join(linked, "elsewhere"));
    await symlink(join(linked, "elsewhere"), join(linked, ".changeset"));
    await expect(run({ base: join(linked, "base.yaml"), root: linked }))
      .rejects.toThrow(/not a directory/);
    expect(await readdir(join(linked, "elsewhere"))).toEqual([]);
  });
});
