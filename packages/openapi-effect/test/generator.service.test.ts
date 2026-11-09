import { describe, expect, it } from "vitest";
import { generateFromOpenApi, generateFromSpec } from "../src/index.ts";
import type { OpenApiSpec } from "../src/openapi.ts";
import { fixturePath as fixture } from "./helpers/fixtures.ts";

const fixturePath = fixture("simple");

describe("generateFromSpec — service mode", () => {
  it("emits a Context.Tag service over HttpClient instead of makeClient", async () => {
    const result = await generateFromOpenApi(fixturePath, {
      service: { name: "PetApi", tagId: "@acme/PetApi" },
    });
    expect(result.client).toContain(
      'import { HttpClient } from "@effect/platform"',
    );
    expect(result.client).toContain(
      'from "@bunny.net/api-client-effect-runtime"',
    );
    expect(result.client).toContain(
      'export class PetApi extends Context.Tag("@acme/PetApi")<PetApi, PetApiService>()',
    );
    expect(result.client).toContain("export interface PetApiService");
    expect(result.client).toContain(
      "getUser: (input) => executeOperation(ctx, getUserOperation, input)",
    );
    expect(result.client).toContain(
      "export type GetUserFailure = OperationFailure<typeof GetUserErrorSchemas>",
    );
    // No generated transport: fetch, retry, interceptors are the caller's HttpClient concern.
    expect(result.client).not.toContain("makeClient");
    expect(result.client).not.toContain("resolveFetch");
    expect(result.client).not.toContain("applyRetry");
    expect(result.warnings).toEqual([]);
  });

  it("requires baseUrl (and emits no Default layer) when the spec has no server URL", async () => {
    const result = await generateFromOpenApi(fixturePath, {
      service: { name: "PetApi" },
    });
    expect(result.client).toContain(
      "options: ClientOptions & { readonly baseUrl: string }",
    );
    expect(result.client).not.toContain("static readonly Default");
  });

  it("emits Default + optional baseUrl when every operation has a server URL, and resolves global security", () => {
    const spec: OpenApiSpec = {
      openapi: "3.0.0",
      info: { title: "t", version: "1" },
      servers: [{ url: "https://api.example.test" }],
      security: [{ AccessKey: [] }],
      components: {
        schemas: {},
        securitySchemes: {
          AccessKey: { type: "apiKey", in: "header", name: "AccessKey" },
        },
      },
      paths: {
        "/ping": {
          get: {
            operationId: "ping",
            responses: { "200": { description: "ok" } },
          },
        },
        "/public": {
          get: {
            operationId: "open",
            security: [],
            responses: { "200": { description: "ok" } },
          },
        },
      },
    };
    const result = generateFromSpec(spec, {
      service: { name: "Api", runtime: "../runtime.ts" },
    });
    expect(result.client).toContain('from "../runtime.ts"');
    expect(result.client).toContain(
      "static readonly Default: Layer.Layer<Api, never, HttpClient.HttpClient | BunnyCredentials> = Api.layer()",
    );
    expect(result.client).toContain("options: ClientOptions = {}");
    expect(result.client).toContain('baseUrl: "https://api.example.test"');
    // ping inherits the global requirement; open opts out with `security: []`.
    expect(result.client).toMatch(
      /const pingOperation[\s\S]*?security: securitySchemes\["AccessKey"\]/,
    );
    expect(result.client).not.toMatch(/const openOperation[\s\S]*?security:/);
    expect(result.client).toContain(
      "ping: () => executeOperation(ctx, pingOperation, undefined)",
    );
  });

  it("leaves the legacy makeClient output untouched when no service option is given", async () => {
    const result = await generateFromOpenApi(fixturePath);
    expect(result.client).toContain("export const makeClient");
    expect(result.client).not.toContain("@effect/platform");
  });
});
