#!/usr/bin/env node
/**
 * Post-build: rewrite relative `.ts` specifiers to `.js` inside emitted
 * `.d.ts` files.
 *
 * Sources import siblings with explicit `.ts` extensions so they run
 * unmodified under Deno. TypeScript's `rewriteRelativeImportExtensions`
 * rewrites those to `.js` in the emitted JavaScript but leaves them
 * untouched in declaration files. tsc consumers resolve a `.ts` import
 * in a `.d.ts` by falling back to `.d.ts`, so Node users never notice —
 * Deno resolves the literal path, finds no `.ts` in the published
 * package, and the whole type surface collapses to `unknown`.
 *
 * Runs under `node` (type stripping) and `deno run -A`.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import process from "node:process";

const SPECIFIER = /((?:from|import)\s*\(?\s*["'])(\.{1,2}\/[^"']+?)\.ts(["'])/g;

const walk = async (dir: string, out: string[] = []): Promise<string[]> => {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path, out);
    else if (entry.name.endsWith(".d.ts")) out.push(path);
  }
  return out;
};

const main = async (): Promise<void> => {
  const roots = process.argv.slice(2);
  if (roots.length === 0) {
    console.error("usage: fix-dts-extensions.ts <dist-dir>...");
    process.exit(2);
  }
  let touched = 0;
  for (const root of roots) {
    for (const file of await walk(root)) {
      const before = await readFile(file, "utf8");
      const after = before.replace(SPECIFIER, "$1$2.js$3");
      if (after !== before) {
        await writeFile(file, after, "utf8");
        touched++;
      }
    }
  }
  console.log(`fix-dts-extensions: rewrote ${touched} declaration file(s)`);
};

main().catch((error) => {
  console.error(String(error));
  process.exit(1);
});
