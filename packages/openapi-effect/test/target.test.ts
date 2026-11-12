import { describe, expect, it } from "vitest";
import { generateFromOpenApi } from "../src/index.ts";
import { fixturePath } from "./helpers/fixtures.ts";

describe("--target effect-v4", () => {
  it("emits services only: the legacy makeClient mode is rejected", async () => {
    await expect(generateFromOpenApi(fixturePath("simple"), {
      target: "effect-v4",
    })).rejects.toThrow(/effect-v4 emits Effect services only/);
  });

  it("imports HttpClient from effect/http and the Effect 4 runtime, and declares the service with Context.Service", async () => {
    const result = await generateFromOpenApi(fixturePath("simple"), {
      target: "effect-v4",
      service: { name: "Fixture" },
    });
    expect(result.client).toContain('from "effect/http"');
    expect(result.client).toContain(
      'from "@bunny.net/api-client-effect-v4-runtime"',
    );
    expect(result.client).toContain(
      'extends Context.Service<Fixture, FixtureService>()("Fixture")',
    );
    expect(result.client).not.toContain("@effect/platform");
    expect(result.schemas).not.toContain("Schema.int()");
  });

  // The implicit and the explicit default share one code path, so this pins
  // only the name. The byte-for-byte proof of the default is the unmodified v3
  // snapshots and the regeneration of the four v3 clients from their snapshots
  // to zero differing lines.
  it("the default target is effect-v3", async () => {
    const [implicit, explicit] = await Promise.all([
      generateFromOpenApi(fixturePath("complex"), { service: { name: "F" } }),
      generateFromOpenApi(fixturePath("complex"), {
        service: { name: "F" },
        target: "effect-v3",
      }),
    ]);
    expect(explicit.schemas).toBe(implicit.schemas);
    expect(explicit.client).toBe(implicit.client);
    expect(implicit.client).toContain('from "@effect/platform"');
  });
});
