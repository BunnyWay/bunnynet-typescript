#!/usr/bin/env node
/**
 * Stage the generator's service-mode snapshots into the compile-gate members
 * so they can be type-checked against the Effect major they target.
 *
 *   packages/openapi-effect/test/__snapshots__/<fixture>.service.{schemas,client}[.<target>].snap.ts
 *     → examples/codegen-gate-<target>/src/<fixture>/{schemas,client}.ts
 *
 * A snapshot cannot be type-checked where it sits: a bare `effect` import
 * resolves from the importing file's directory (the generator package holds
 * Effect 3), the runtime import resolves to nothing there, and every client
 * snapshot imports `./schemas.ts`, whose sibling is named
 * `<fixture>.service.schemas.snap.ts`. Copied into a member that depends on
 * the right `effect` and runtime, all three resolve. The `effect-v3`
 * snapshots carry no target segment in their name.
 *
 * Exits non-zero unless exactly FIXTURES × 2 files were staged per target, so
 * a glob that matches nothing or only some files fails here by name rather
 * than through tsc's "no inputs" error. Runs under `node` and `deno run -A`.
 */
import { copyFile, mkdir, rm } from "node:fs/promises";
import { join, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const snapshots = join(
  root,
  "packages",
  "openapi-effect",
  "test",
  "__snapshots__",
);
// The fixtures `packages/openapi-effect/test/codegen.snapshot.test.ts` iterates;
// a fixture added there without an entry here gets snapshots but no gate.
const FIXTURES = ["simple", "complex", "cyclic", "security"] as const;
const TARGETS = ["effect-v3", "effect-v4"] as const;
const FILES = ["schemas", "client"] as const;

const snapshotName = (
  fixture: string,
  file: string,
  target: (typeof TARGETS)[number],
): string =>
  target === "effect-v3"
    ? `${fixture}.service.${file}.snap.ts`
    : `${fixture}.service.${file}.${target}.snap.ts`;

const main = async (): Promise<void> => {
  for (const target of TARGETS) {
    const out = join(root, "examples", `codegen-gate-${target}`, "src");
    await rm(out, { recursive: true, force: true });
    let staged = 0;
    for (const fixture of FIXTURES) {
      await mkdir(join(out, fixture), { recursive: true });
      for (const file of FILES) {
        const source = join(snapshots, snapshotName(fixture, file, target));
        await copyFile(source, join(out, fixture, `${file}.ts`));
        staged += 1;
      }
    }
    const expected = FIXTURES.length * FILES.length;
    if (staged !== expected) {
      throw new Error(
        `${target}: staged ${staged} files, expected ${expected}`,
      );
    }
    console.log(`staged ${staged} snapshot files for ${target}`);
  }
};

main().catch((error) => {
  console.error(String(error));
  process.exit(1);
});
