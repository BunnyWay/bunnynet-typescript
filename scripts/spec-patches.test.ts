import { readdir, readFile } from "node:fs/promises";
import { expect, test } from "vitest";
import { mergePatch } from "../packages/openapi-effect/openapi.ts";

/**
 * A spec patch is written against the upstream document of one day. The daily
 * sync compares the unpatched documents, so it cannot see a patch that went
 * stale: a merge patch replaces an array whole, and an enum patched to
 * `[0, 1, 2, 3]` would erase a 4 upstream adds later while the changelog
 * announces it. Each test pins what its patch assumes about the snapshot. The
 * sync runs this file before it opens its pull request, so a sync that moves a
 * pinned value fails its job and opens none: revisit or delete the patch part,
 * then run the sync again.
 */
// deno-lint-ignore no-explicit-any
const read = async (path: string): Promise<any> =>
  JSON.parse(await readFile(new URL(`../${path}`, import.meta.url), "utf8"));

test("core: ExecutionPhase is still 0, 1, 2 upstream, so the patched enum loses nothing", async () => {
  const snapshot = await read("specs/core.json");
  const patch = await read("specs/patches/core.json");
  expect(snapshot.components.schemas.ExecutionPhase.enum).toEqual([0, 1, 2]);
  expect(patch.components.schemas.ExecutionPhase.enum).toEqual([0, 1, 2, 3]);
});

test("compute: the variable upsert still documents a body on its 204 upstream", async () => {
  const snapshot = await read("specs/compute.json");
  const patch = await read("specs/patches/compute.json");
  const path = "/compute/script/{id}/variables";
  expect(Object.keys(snapshot.paths[path].put.responses["204"].content))
    .toEqual(["application/json"]);
  expect(patch.paths[path].put.responses["204"].content).toBeNull();
});

test("every patch file is passed by every codegen task of its spec", async () => {
  const registry = await read("specs.json");
  const scripts = (await read("package.json")).scripts;
  const dir = new URL("../specs/patches/", import.meta.url);
  const names = (await readdir(dir)).map((file) => file.replace(".json", ""));
  expect(names.length).toBeGreaterThan(0);
  for (const name of names) {
    // deno-lint-ignore no-explicit-any
    const entry = registry.specs.find((spec: any) => spec.name === name);
    expect(entry, `specs/patches/${name}.json has no registry entry`)
      .toBeDefined();
    for (const { codegenTask } of entry.packages) {
      expect(scripts[codegenTask], codegenTask)
        .toContain(`--patch specs/patches/${name}.json`);
    }
  }
});

test("storage: no patch adds a token; the zone password is its only credential", async () => {
  // Edge Storage does not take a JWT (the maintainer, 2026-11-30). A patch
  // adding the alternative here would make the clients send one to
  // storage.bunnycdn.com.
  const patch = await read("specs/patches/storage.json");
  expect(patch.security).toBeUndefined();
  // `?.` because the patch has no `components` once its dates part is deleted.
  expect(patch.components?.securitySchemes).toBeUndefined();
});

test("storage: the two listing dates are still spelled datetime upstream, and there is no third", async () => {
  const snapshot = await read("specs/storage.json");
  const patch = await read("specs/patches/storage.json");
  const properties = snapshot.components.schemas.StorageObject.properties;
  expect(properties.DateCreated.format).toBe("datetime");
  expect(properties.LastChanged.format).toBe("datetime");
  // A third field with the misspelling would stay a string beside two dates.
  expect(JSON.stringify(snapshot).match(/"format":"datetime"/g)).toHaveLength(
    2,
  );
  expect(patch.components.schemas.StorageObject.properties).toEqual({
    DateCreated: { format: "date-time" },
    LastChanged: { format: "date-time" },
  });
});

/**
 * The magic-containers patch adds the JWT alternative the maintainer decided
 * on 2026-11-30 that the API accepts wherever it accepts the key. Core had the
 * same patch on its root requirement until upstream declared the alternative
 * itself (synced 2026-12-28). A merge patch replaces an array whole, so the
 * test pins every requirement the patch replaces: the root, and the one each
 * operation states. It names no operation and counts none, but it does fail
 * when upstream adds one that states a requirement, since the patch has not
 * replaced it and its client would refuse a token: add the operation to the
 * patch, then run the sync again. One added without a requirement inherits
 * the patched root and passes.
 */
const HTTP_METHODS = [
  "get",
  "put",
  "post",
  "delete",
  "patch",
  "head",
  "options",
  "trace",
];

type Requirement = ReadonlyArray<Record<string, unknown>>;
type SpecDocument = {
  paths: Record<string, Record<string, { security?: Requirement }>>;
};

/** Every operation that states a requirement of its own, as `GET /path`. */
const ownRequirements = (document: SpecDocument): Map<string, Requirement> =>
  new Map(
    Object.entries(document.paths).flatMap(([path, item]) =>
      HTTP_METHODS.flatMap((method) => {
        const own = item[method]?.security;
        return own === undefined
          ? []
          : [[`${method.toUpperCase()} ${path}`, own] as const];
      })
    ),
  );

/**
 * Takes no credential: `security: []`, or the empty alternative alone. With
 * another alternative beside it the generators still emit that one.
 */
const isPublic = (requirement: Requirement): boolean =>
  requirement.every((alternative) => Object.keys(alternative).length === 0);

const BEARER = {
  type: "apiKey",
  in: "header",
  name: "Authorization",
  description: "Bearer token authorization header",
};

test("core: the three listings with two shapes still declare one of them upstream", async () => {
  // GET /pullzone, /storagezone and /videolibrary answer a plain array when
  // `page` is unset or 0 and a page object above 0 (measured on the live API,
  // 2026-11-30). The patch declares both and replaces each schema whole; the
  // day upstream does, this fails the sync job before it opens a pull request,
  // and the patch part and this test go.
  const snapshot = await read("specs/core.json");
  const patch = await read("specs/patches/core.json");
  const schemaOf = (document: typeof snapshot, path: string) =>
    document.paths[path].get.responses["200"].content["application/json"]
      .schema;
  const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` });

  expect(schemaOf(snapshot, "/pullzone")).toEqual({
    type: "array",
    items: ref("PullZoneModel"),
  });
  expect(schemaOf(snapshot, "/storagezone")).toEqual({
    type: "array",
    items: ref("StorageZoneModel"),
  });
  expect(schemaOf(snapshot, "/videolibrary")).toEqual(
    ref("PaginationListModelOfVideoLibraryModel"),
  );
  for (
    const [path, model] of [
      ["/pullzone", "PullZoneModel"],
      ["/storagezone", "StorageZoneModel"],
      ["/videolibrary", "VideoLibraryModel"],
    ]
  ) {
    expect(schemaOf(patch, path).oneOf, path).toEqual([
      { type: "array", items: ref(model) },
      ref(`PaginationListModelOf${model}`),
    ]);
  }

  // Upstream has neither of the two page schemas the patch adds; one appearing
  // there would be overwritten by the patch's copy.
  const schemas = snapshot.components.schemas;
  expect(schemas.PaginationListModelOfPullZoneModel).toBeUndefined();
  expect(schemas.PaginationListModelOfStorageZoneModel).toBeUndefined();
  // They are copies of this one, with the item type changed.
  expect(schemas.PaginationListModelOfDnsZoneModel.properties.Items).toEqual({
    type: "array",
    nullable: true,
    items: ref("DnsZoneModel"),
  });

  // The patch requires `Items` on upstream's own video library page, which
  // requires nothing, so that a caller can tell a page from an array. That
  // schema has one user; a second upstream would inherit the requirement
  // without anyone deciding it.
  expect(schemas.PaginationListModelOfVideoLibraryModel.required)
    .toBeUndefined();
  expect(
    JSON.stringify(snapshot).split(
      '"#/components/schemas/PaginationListModelOfVideoLibraryModel"',
    ).length - 1,
  ).toBe(1);
  for (
    const name of [
      "PaginationListModelOfPullZoneModel",
      "PaginationListModelOfStorageZoneModel",
      "PaginationListModelOfVideoLibraryModel",
    ]
  ) {
    expect(patch.components.schemas[name].required, name).toEqual(["Items"]);
  }
});

test("magic-containers: upstream still names the key alone, at the root and on every operation, and the patch adds the token to each", async () => {
  const snapshot = await read("specs/magic-containers.json");
  const patch = await read("specs/patches/magic-containers.json");
  expect(snapshot.security).toEqual([{ AccessKey: [] }]);
  expect(patch.security).toEqual([{ AccessKey: [] }, { bearer: [] }]);
  // No scheme of that name upstream, and the one the patch declares is the
  // core spec's own.
  expect(snapshot.components.securitySchemes.bearer).toBeUndefined();
  expect(patch.components.securitySchemes).toEqual({ bearer: BEARER });
  expect((await read("specs/core.json")).components.securitySchemes.bearer)
    .toEqual(BEARER);

  // What the patch must hold: upstream's own alternatives, then the token,
  // for every operation that states a requirement and is not public. Compared
  // whole, so each of these fails it: an operation upstream adds with a
  // requirement, one it removes (the patch would otherwise create a path
  // holding nothing but a requirement), an alternative it adds or drops, the
  // token it declares itself.
  const expected = Object.fromEntries(
    [...ownRequirements(snapshot)]
      .filter(([, requirement]) => !isPublic(requirement))
      .map(([operation, requirement]) => [
        operation,
        [...requirement, { bearer: [] }],
      ]),
  );
  expect(Object.fromEntries(ownRequirements(patch))).toEqual(expected);
  // And upstream's alternatives are the two the patch was written against,
  // both an API key in the `AccessKey` header.
  for (const [operation, requirement] of ownRequirements(snapshot)) {
    if (isPublic(requirement)) continue;
    expect(requirement, operation).toEqual([
      { "Scoped API Key": [] },
      { AccessKey: [] },
    ]);
  }
});

test("core, compute and magic-containers: the scoped key and the account key are still an API key in the AccessKey header", async () => {
  // No patch here: what is pinned is where a key goes. Upstream lists
  // `Scoped API Key` first on most operations of these specs (since the sync
  // of 2026-12-28 for core and magic-containers), and a runtime sends the key
  // as the first scheme of its kind says. That scheme moved to another header,
  // or to the query string, would regenerate into clients that put every
  // account key there, with nothing else turning red. A sync that moves it
  // fails its job here and is read by a person first.
  for (const name of ["core", "compute", "magic-containers"]) {
    const schemes = (await read(`specs/${name}.json`)).components
      .securitySchemes;
    for (const scheme of ["Scoped API Key", "AccessKey"]) {
      const { type, in: location, name: header } = schemes[scheme];
      expect({ type, in: location, name: header }, `${name}: ${scheme}`)
        .toEqual({ type: "apiKey", in: "header", name: "AccessKey" });
    }
  }
});

test("database: every operation has an operationId", async () => {
  // The generators name an operation without an `operationId` from its
  // method and path, with no warning, and this spec's names are all
  // upstream's own. A sync that brings an operation without one fails its job
  // here, before it opens a pull request: the id is added upstream, or by a
  // patch (which the codegen tasks must then pass), and the sync is run
  // again. Read as the generators read it, with the patch when there is one.
  // Database alone: Edge Storage's operations have never had one.
  const snapshot = await read("specs/database.json");
  const patch = await read("specs/patches/database.json").catch(() => ({}));
  const document = mergePatch(snapshot, patch) as typeof snapshot;
  const missing = Object.entries<Record<string, { operationId?: string }>>(
    document.paths,
  ).flatMap(([path, item]) =>
    HTTP_METHODS.filter((method) =>
      item[method] !== undefined && !item[method].operationId
    ).map((method) => `${method.toUpperCase()} ${path}`)
  );
  expect(missing).toEqual([]);
});

test("the database clients are private, or the runtimes are at the floor", async () => {
  // Database lists its JWT scheme first, so a runtime that does not read
  // `securityAlternatives` sends an API key in `Authorization`. The clients'
  // peer range on their runtime is the barrier, and it is written from the
  // workspace's version when a package is packed. The three packages were
  // private until the runtimes that read the field existed (2026-11-30); this
  // fails if they are ever publishable against an older one, a downgrade or a
  // revert of the runtimes included.
  const FLOOR: ReadonlyArray<readonly [string, number, number]> = [
    ["effect", 1, 3],
    ["effect-v4", 1, 3],
    ["zod", 1, 2],
  ];
  for (const [flavour, major, minor] of FLOOR) {
    const client = await read(
      `packages/api-client-${flavour}-database/package.json`,
    );
    const runtime = await read(
      `packages/api-client-${flavour}-runtime/package.json`,
    );
    const [runtimeMajor, runtimeMinor] = String(runtime.version).split(".")
      .map(Number);
    const atFloor = runtimeMajor! > major ||
      (runtimeMajor === major && runtimeMinor! >= minor);
    // The range is derived from the workspace only while the specifier says
    // so: a literal range written here would be packed as it stands.
    expect(client.peerDependencies[runtime.name], client.name).toBe(
      "workspace:^",
    );
    expect(
      client.private === true || atFloor,
      `${client.name} is publishable against ${runtime.name} ${runtime.version}, below ${major}.${minor}.0`,
    ).toBe(true);
  }
});
