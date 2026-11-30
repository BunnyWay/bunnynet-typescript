#!/usr/bin/env node
/**
 * Stage the PUBLISHABLE form of every package into the consumer example.
 *
 *   pnpm pack packages/<name>  →  examples/deno-consumer/node_modules/@bunny.net/<name>/
 *                                 (examples/deno-consumer-effect-v4/ for the Effect 4 packages)
 *
 * The example then imports `@bunny.net/*` through the real tarball
 * contents (honouring `files`, `exports`, emitted .js + .d.ts), which is
 * what npm users on Node, Bun and Deno get. Workspace symlinks are NOT a
 * faithful substitute: Deno resolves them to paths outside node_modules
 * and stops looking up sibling .d.ts files, so a broken type surface
 * passes silently.
 *
 * Runs under `node` (type stripping) and `deno run -A`.
 */
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const packagesDir = join(root, "packages");

/**
 * Which example a package is staged into. One `node_modules` cannot hold
 * both Effect majors, so the Effect 4 packages go to their own consumer. The
 * list is explicit: `api-client-effect-v4-*` matches every
 * `api-client-effect-*` glob, so a prefix would not tell the flavours apart.
 */
const EFFECT_V4_PACKAGES = new Set([
  "@bunny.net/api-client-effect-v4-runtime",
  "@bunny.net/api-client-effect-v4-core",
  "@bunny.net/api-client-effect-v4-compute",
  "@bunny.net/api-client-effect-v4-magic-containers",
  "@bunny.net/api-client-effect-v4-storage",
  "@bunny.net/api-client-effect-v4-database",
  "@bunny.net/api-client-effect-v4",
]);
const consumerFor = (name: string): string =>
  join(
    root,
    "examples",
    EFFECT_V4_PACKAGES.has(name) ? "deno-consumer-effect-v4" : "deno-consumer",
    "node_modules",
  );

const main = async (): Promise<void> => {
  const tmp = await mkdtemp(join(tmpdir(), "bunnynet-stage-"));
  const names = (await readdir(packagesDir, { withFileTypes: true }))
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  for (const dir of names) {
    const pkgDir = join(packagesDir, dir);
    const manifest = JSON.parse(
      await readFile(join(pkgDir, "package.json"), "utf8"),
    ) as {
      name: string;
    };
    const tarball = execFileSync("pnpm", ["pack", "--pack-destination", tmp], {
      cwd: pkgDir,
      encoding: "utf8",
    })
      .trim()
      .split("\n")
      .at(-1)!;
    const target = join(
      consumerFor(manifest.name),
      ...manifest.name.split("/"),
    );
    await rm(target, { recursive: true, force: true });
    await mkdir(target, { recursive: true });
    // npm tarballs wrap everything in a top-level `package/` directory.
    execFileSync("tar", [
      "-xzf",
      tarball,
      "-C",
      target,
      "--strip-components=1",
    ]);
    console.log(`staged ${manifest.name} ← ${tarball}`);
  }
  await rm(tmp, { recursive: true, force: true });
};

main().catch((error) => {
  console.error(String(error));
  process.exit(1);
});
