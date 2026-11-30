import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { generateFromOpenApi } from "../src/generator.ts";

/**
 * Regression snapshots of the Zod generator's output on the fixture specs
 * shared with openapi-effect. A change here is either a deliberate codegen
 * change (review the diff, then `pnpm test:snapshot -u`) or an accident.
 */
const fixture = (name: string) =>
  fileURLToPath(
    new URL(`../../openapi-effect/fixtures/${name}.json`, import.meta.url),
  );
const snap = (file: string) =>
  fileURLToPath(new URL(`./__snapshots__/${file}`, import.meta.url));

describe("codegen snapshots (zod)", () => {
  for (const name of ["simple", "complex", "cyclic", "security"]) {
    it(name, async () => {
      const result = await generateFromOpenApi(fixture(name), {
        client: { name: "Fixture" },
      });
      await expect(result.schemas).toMatchFileSnapshot(
        snap(`${name}.schemas.snap.ts`),
      );
      await expect(result.client).toMatchFileSnapshot(
        snap(`${name}.client.snap.ts`),
      );
      await expect(result.warnings.join("\n")).toMatchFileSnapshot(
        snap(`${name}.warnings.snap.txt`),
      );
    });
  }
});
