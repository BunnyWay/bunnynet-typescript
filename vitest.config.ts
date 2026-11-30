import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/**
 * Workspace packages resolve to their TypeScript sources under test, so
 * `pnpm test` needs no prior build. The mapping is the one `deno.json`
 * already holds for the Deno run; longest specifier first so the
 * `/testing` subpath wins over its package. Published consumers (and the
 * examples/ smoke) go through package.json `exports` → dist/ instead.
 */
const denoJson = JSON.parse(
  readFileSync(new URL("./deno.json", import.meta.url), "utf8"),
) as {
  imports: Record<string, string>;
};
const alias = Object.entries(denoJson.imports)
  .filter(([specifier]) => specifier.startsWith("@bunny.net/"))
  .sort(([a], [b]) => b.length - a.length)
  .map(([find, target]) => ({
    find,
    replacement: fileURLToPath(new URL(target, import.meta.url)),
  }));

const files = ["packages/*/test/**/*.test.ts", "scripts/*.test.ts"];

/**
 * Three projects, selected by file suffix (see docs/testing.md):
 *   unit      *.test.ts       — incl. *.property.test.ts (fast-check)
 *   contract  *.contract.test.ts
 *   snapshot  *.snapshot.test.ts
 */
export default defineConfig({
  resolve: { alias },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          include: files,
          exclude: [
            "**/node_modules/**",
            "**/*.contract.test.ts",
            "**/*.snapshot.test.ts",
          ],
        },
      },
      {
        extends: true,
        test: {
          name: "contract",
          include: files.map((f) => f.replace(".test.ts", ".contract.test.ts")),
        },
      },
      {
        extends: true,
        test: {
          name: "snapshot",
          include: files.map((f) => f.replace(".test.ts", ".snapshot.test.ts")),
        },
      },
    ],
    coverage: {
      provider: "v8",
      include: ["packages/*/src/**/*.ts", "scripts/*.ts"],
      exclude: [
        "**/generated/**",
        "**/*.test.ts",
        "scripts/specs.ts",
        "scripts/stage-gates.ts",
        "scripts/stage-consumer.ts",
        "scripts/fix-dts-extensions.ts",
        "scripts/live-auth.ts",
      ],
      reporter: ["text-summary", "lcov"],
    },
  },
});
