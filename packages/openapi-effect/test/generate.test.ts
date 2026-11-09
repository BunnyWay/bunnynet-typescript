import { describe, expect, it } from "vitest";
import { generateFromOpenApi } from "../src/index.ts";
import { fixturePath as fixture } from "./helpers/fixtures.ts";

const fixturePath = fixture("simple");
const complexFixturePath = fixture("complex");

describe("generateFromOpenApi", () => {
  it("generates schema and client outputs", async () => {
    const result = await generateFromOpenApi(fixturePath);

    expect(result.schemas).toContain("export const User = Schema.Struct");
    expect(result.schemas).toContain("export type User");
    expect(result.client).toContain("export const makeClient");
    expect(result.client).toContain("getUser");
    expect(result.client).toContain("auth?: AuthConfig");
    expect(result.client).toContain("timeoutMs?: number");
    expect(result.client).toContain("retry?: RetryConfig");
    expect(result.client).toContain("export type HttpError");
    expect(result.warnings).toEqual([]);
  });

  it("handles complex schemas and clients", async () => {
    const result = await generateFromOpenApi(complexFixturePath);

    expect(result.schemas).toContain("Schema.Union");
    expect(result.schemas).toContain("Schema.NullOr");
    expect(result.schemas).toContain("Schema.Literal");
    expect(result.schemas).toContain("Schema.Array");
    expect(result.schemas).toContain("Schema.Record({ key: Schema.String");
    expect(result.client).toContain("listPets");
    expect(result.client).toContain("searchUsers");
    expect(result.client).toContain("updateUser");
    expect(result.client).toContain("getHealth");
    expect(
      result.warnings.some((warning) =>
        warning.includes("only JSON, multipart/form-data and binary")
      ),
    ).toBe(true);
  });
});
