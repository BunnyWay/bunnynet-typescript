import { readdir, readFile } from "node:fs/promises";
import { expect, test } from "vitest";

/**
 * A spec patch is written against the upstream document of one day. The daily
 * sync compares the unpatched documents, so it cannot see a patch that went
 * stale: a merge patch replaces an array whole, and an enum patched to
 * `[0, 1, 2, 3]` would erase a 4 upstream adds later while the changelog
 * announces it. Each test pins what its patch assumes about the snapshot and
 * fails in the sync PR that moves it; revisit or delete the patch part then.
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
  expect(patch.components.securitySchemes).toBeUndefined();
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
 * The two patches below replace the root `security` whole, to add the JWT
 * alternative the maintainer decided on 2026-11-30 that the API accepts
 * wherever it accepts the key. Each test pins what the patch replaces and what
 * it relies on: the upstream root requirement is still the key alone (a second
 * alternative upstream would be erased), and no operation has a requirement of
 * its own that leaves the token out, which the root cannot reach. Nothing here
 * counts operations: the sync runs this file before it opens its pull request,
 * and upstream adding or removing an operation must not turn it red.
 */
const HTTP_METHODS = [
  "get",
  "put",
  "post",
  "delete",
  "patch",
  "head",
  "options",
];

type Requirement = ReadonlyArray<Record<string, unknown>>;
type SpecDocument = {
  paths: Record<string, Record<string, { security?: Requirement }>>;
};

/** The operations whose own requirement has no `bearer` alternative. */
const withoutToken = (document: SpecDocument): string[] =>
  Object.entries(document.paths).flatMap(([path, item]) =>
    HTTP_METHODS.filter((method) => {
      const own = item[method]?.security;
      // `security: []` makes an operation public: no credential to add.
      return own !== undefined && own.length > 0 &&
        !own.some((alternative) => "bearer" in alternative);
    }).map((method) => `${method.toUpperCase()} ${path}`)
  );

const BEARER = {
  type: "apiKey",
  in: "header",
  name: "Authorization",
  description: "Bearer token authorization header",
};

test("core: the root security is still the key alone upstream, and every requirement an operation states itself takes the token", async () => {
  const snapshot = await read("specs/core.json");
  const patch = await read("specs/patches/core.json");
  expect(snapshot.security).toEqual([{ AccessKey: [] }]);
  expect(patch.security).toEqual([{ AccessKey: [] }, { bearer: [] }]);
  // The scheme the patch names is the spec's own, declared as the patches of
  // the two specs without one declare it.
  expect(snapshot.components.securitySchemes.bearer).toEqual(BEARER);
  expect(withoutToken(snapshot)).toEqual([]);
});

test.each([
  ["magic-containers", "AccessKey"],
])(
  "%s: the root security is still the key alone upstream, no bearer scheme, and no operation states a requirement without the token",
  async (name, scheme) => {
    const snapshot = await read(`specs/${name}.json`);
    const patch = await read(`specs/patches/${name}.json`);
    expect(snapshot.security).toEqual([{ [scheme]: [] }]);
    expect(Object.keys(snapshot.components.securitySchemes)).toEqual([scheme]);
    expect(patch.security).toEqual([{ [scheme]: [] }, { bearer: [] }]);
    expect(patch.components.securitySchemes).toEqual({ bearer: BEARER });
    expect(withoutToken(snapshot)).toEqual([]);
  },
);
