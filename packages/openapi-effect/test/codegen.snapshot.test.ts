import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { generateFromOpenApi } from "../src/index.ts";
import { fixturePath } from "./helpers/fixtures.ts";

/**
 * Regression snapshots of the generator's output. A change here is either a
 * deliberate codegen change (review the diff, then `pnpm test:snapshot -u`)
 * or an accidental one.
 */
const snap = (file: string) =>
  fileURLToPath(new URL(`./__snapshots__/${file}`, import.meta.url));

describe("codegen snapshots", () => {
  for (const name of ["simple", "complex", "cyclic", "security"]) {
    it(`${name}: legacy makeClient mode`, async () => {
      const result = await generateFromOpenApi(fixturePath(name));
      await expect(result.schemas).toMatchFileSnapshot(
        snap(`${name}.legacy.schemas.snap.ts`),
      );
      await expect(result.client).toMatchFileSnapshot(
        snap(`${name}.legacy.client.snap.ts`),
      );
      await expect(result.warnings.join("\n")).toMatchFileSnapshot(
        snap(`${name}.legacy.warnings.snap.txt`),
      );
    });

    it(`${name}: Effect service mode`, async () => {
      const result = await generateFromOpenApi(fixturePath(name), {
        service: { name: "Fixture", tagId: "@test/fixture/Fixture" },
      });
      await expect(result.schemas).toMatchFileSnapshot(
        snap(`${name}.service.schemas.snap.ts`),
      );
      await expect(result.client).toMatchFileSnapshot(
        snap(`${name}.service.client.snap.ts`),
      );
    });

    it(`${name}: Effect 4 service mode`, async () => {
      const result = await generateFromOpenApi(fixturePath(name), {
        target: "effect-v4",
        service: { name: "Fixture", tagId: "@test/fixture/Fixture" },
      });
      await expect(result.schemas).toMatchFileSnapshot(
        snap(`${name}.service.schemas.effect-v4.snap.ts`),
      );
      await expect(result.client).toMatchFileSnapshot(
        snap(`${name}.service.client.effect-v4.snap.ts`),
      );
    });
  }
});
