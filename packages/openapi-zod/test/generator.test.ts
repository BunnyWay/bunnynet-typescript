import { describe, expect, it } from "vitest";
import type { OpenApiSpec } from "@bunny.net/openapi-effect/openapi";
import { generateFromSpec } from "../src/generator.ts";

const spec = (
  schemas: NonNullable<OpenApiSpec["components"]>["schemas"],
  paths: OpenApiSpec["paths"] = {},
  rest: Partial<OpenApiSpec> = {},
): OpenApiSpec => ({
  openapi: "3.0.0",
  info: { title: "t", version: "1" },
  components: { schemas },
  paths,
  ...rest,
});

describe("generateFromSpec (zod)", () => {
  it("maps primitives, enums, nullability and optionality to Zod", () => {
    const result = generateFromSpec(spec({
      Zone: {
        type: "object",
        required: ["Id"],
        properties: {
          Id: { type: "integer" },
          Name: { type: "string", nullable: true },
          Tier: { type: "string", enum: ["free", "pro"] },
          Type: { type: "integer", enum: [0, 1] },
          Tags: { type: "array", items: { type: "string" } },
        },
      },
    }));
    expect(result.schemas).toContain("export const Zone = z.looseObject({");
    expect(result.schemas).toContain("Id: z.int()");
    expect(result.schemas).toContain("Name: z.string().nullable().optional()");
    expect(result.schemas).toContain(
      'Tier: z.literal(["free", "pro"]).optional()',
    );
    expect(result.schemas).toContain("Type: z.literal([0, 1]).optional()");
    expect(result.schemas).toContain("Tags: z.array(z.string()).optional()");
    expect(result.schemas).toContain("export type Zone = z.infer<typeof Zone>");
    expect(result.warnings).toEqual([]);
  });

  it("strips unknown keys only when the spec forbids them, and records when there are no properties", () => {
    const result = generateFromSpec(spec({
      Closed: {
        type: "object",
        additionalProperties: false,
        properties: { a: { type: "string" } },
      },
      Counts: { type: "object", additionalProperties: { type: "integer" } },
      Mixed: {
        type: "object",
        properties: { a: { type: "string" } },
        additionalProperties: { type: "integer" },
      },
    }));
    expect(result.schemas).toContain("export const Closed = z.object({");
    expect(result.schemas).toContain(
      "export const Counts = z.record(z.string(), z.int())",
    );
    expect(result.schemas).toContain("}).catchall(z.int())");
  });

  it("maps known formats, exports the DateTime codec once, and warns on unknown formats", () => {
    const result = generateFromSpec(spec({
      UserId: { type: "string", format: "uuid" },
      CreatedAt: { type: "string", format: "date-time" },
      Custom: { type: "string", format: "email" },
    }));
    expect(result.schemas).toContain("export const UserId = z.uuid()");
    expect(result.schemas).toContain("export const CreatedAt = DateTime");
    expect(result.schemas).toContain("export const Custom = z.string()");
    expect(result.schemas.match(/export const DateTime = z\.codec/g))
      .toHaveLength(1);
    expect(result.warnings).toContain("Unsupported schema format: email");
  });

  it("maps a binary string to Uint8Array in the schema and in the explicit type", () => {
    const spec: OpenApiSpec = {
      openapi: "3.0.0",
      paths: {},
      components: {
        schemas: {
          Blob: {
            type: "object",
            properties: { data: { type: "string", format: "binary" } },
          },
        },
      },
    };
    const { schemas, warnings } = generateFromSpec(spec);
    expect(schemas).toContain("data: z.instanceof(Uint8Array).optional()");
    expect(warnings).toEqual([]);
  });

  it("declares components dependencies-first so references need no z.lazy", () => {
    const result = generateFromSpec(spec({
      Alpha: {
        type: "object",
        properties: { b: { $ref: "#/components/schemas/Beta" } },
      },
      Beta: { type: "object", properties: { x: { type: "string" } } },
    }));
    expect(result.schemas.indexOf("export const Beta")).toBeLessThan(
      result.schemas.indexOf("export const Alpha"),
    );
    expect(result.schemas).toContain("b: Beta.optional()");
    expect(result.schemas).not.toContain("z.lazy");
  });

  it("gives members of a reference cycle an explicit type and lazy references", () => {
    const result = generateFromSpec(spec({
      Node: {
        type: "object",
        required: ["name"],
        properties: {
          name: { type: "string" },
          children: {
            type: "array",
            items: { $ref: "#/components/schemas/Node" },
          },
        },
      },
    }));
    expect(result.schemas).toContain(
      "export type Node = { name: string; children?: Array<Node>; [key: string]: unknown }",
    );
    expect(result.schemas).toContain("export const Node: z.ZodType<Node> =");
    expect(result.schemas).toContain(
      "children: z.array(z.lazy(() => Node)).optional()",
    );
  });

  it("emits create<Name> requiring the API key and baseUrl as the spec dictates", () => {
    const paths: OpenApiSpec["paths"] = {
      "/zones/{id}": {
        get: {
          operationId: "getZone",
          parameters: [{ name: "id", in: "path", schema: { type: "integer" } }],
          responses: {
            "200": {
              description: "ok",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Zone" },
                },
              },
            },
            "404": { description: "missing" },
          },
        },
      },
    };
    const Zone = { type: "object", properties: { Id: { type: "integer" } } };

    const bare = generateFromSpec(spec({ Zone }, paths), {
      client: { name: "Zones" },
    });
    expect(bare.client).toContain(
      "export const createZones = (options: ClientOptions & { readonly baseUrl: string }): Zones =>",
    );
    expect(bare.client).toContain("export interface Zones {");
    expect(bare.client).toContain(
      "readonly getZone: (input: GetZoneInput) => Promise<GetZoneSuccess>",
    );
    expect(bare.client).toContain(
      "getZone: (input) => executeOperation(ctx, getZoneOperation, input)",
    );
    expect(bare.client).toContain(
      "export type GetZoneFailure = OperationFailure<typeof GetZoneErrorSchemas>",
    );
    expect(bare.client).toContain("GetZoneResponseStatus200 = Schemas.Zone");
    expect(bare.client).not.toContain("security:");

    const secured = generateFromSpec(
      spec({ Zone }, paths, {
        servers: [{ url: "https://api.example.test" }],
        security: [{ AccessKey: [] }],
        components: {
          schemas: { Zone },
          securitySchemes: {
            AccessKey: { type: "apiKey", in: "header", name: "AccessKey" },
          },
        },
      }),
      { client: { name: "Zones", runtime: "../runtime.ts" } },
    );
    expect(secured.client).toContain('from "../runtime.ts"');
    expect(secured.client).toContain(
      "export const createZones = (options: ClientOptions & { readonly accessKey: string }): Zones =>",
    );
    expect(secured.client).toContain('security: securitySchemes["AccessKey"]');
    expect(secured.client).toContain('baseUrl: "https://api.example.test"');
    expect(secured.client).not.toContain("securityAlternatives");
    expect(secured.client).toContain("over `fetch` with the API key. Pass");
  });

  it("emits every alternative, and offers bearerToken when a token fits one", () => {
    const ping = {
      "/ping": {
        get: { operationId: "ping", responses: { "204": { description: "" } } },
      },
    };
    const securitySchemes = {
      AccessKey: { type: "apiKey", in: "header", name: "AccessKey" },
      bearer: { type: "apiKey", in: "header", name: "Authorization" },
    } as const;
    const union =
      "({ readonly accessKey: string; readonly bearerToken?: never } | { readonly bearerToken: string; readonly accessKey?: never })";

    const both = generateFromSpec(
      spec({}, ping, {
        servers: [{ url: "https://api.example.test" }],
        security: [{ AccessKey: ["User"] }, { bearer: [] }],
        components: { securitySchemes },
      }),
      { client: { name: "Api" } },
    );
    expect(both.client).toContain(
      [
        '    security: securitySchemes["AccessKey"],',
        '    securityAlternatives: [securitySchemes["AccessKey"], securitySchemes["bearer"]],',
      ].join("\n"),
    );
    expect(both.client).toContain(
      `export const createApi = (options: ClientOptions & ${union}): Api =>`,
    );
    expect(both.client).toContain(
      "over `fetch` with the API key or a bearer token. Pass",
    );

    // Without a server URL, `baseUrl` stays required beside the union.
    const noServer = generateFromSpec(
      spec({}, ping, {
        security: [{ AccessKey: [] }, { bearer: [] }],
        components: { securitySchemes },
      }),
      { client: { name: "Api" } },
    );
    expect(noServer.client).toContain(
      `(options: ClientOptions & { readonly baseUrl: string } & ${union})`,
    );

    // A lone scheme a token fits is enough for the union.
    const tokenOnly = generateFromSpec(
      spec({}, ping, {
        servers: [{ url: "https://api.example.test" }],
        security: [{ oauth: [] }],
        components: {
          securitySchemes: { oauth: { type: "http", scheme: "bearer" } },
        },
      }),
      { client: { name: "Api" } },
    );
    expect(tokenOnly.client).toContain(`ClientOptions & ${union}`);
    expect(tokenOnly.client).not.toContain("securityAlternatives");

    // A token scheme that is declared but that no operation accepts is not.
    const unused = generateFromSpec(
      spec({}, ping, {
        servers: [{ url: "https://api.example.test" }],
        security: [{ AccessKey: [] }],
        components: { securitySchemes },
      }),
      { client: { name: "Api" } },
    );
    expect(unused.client).toContain(
      "(options: ClientOptions & { readonly accessKey: string }): Api =>",
    );
    expect(unused.client).not.toContain("bearerToken");
    expect(unused.client).toContain("over `fetch` with the API key. Pass");
  });

  it("keeps a documented 404 an error when the operation documents no success", () => {
    const result = generateFromSpec(spec({}, {
      "/invoice.pdf": {
        get: {
          operationId: "invoicePdf",
          responses: { "404": { description: "no such invoice" } },
        },
      },
    }));
    expect(result.client).toContain(
      "const InvoicePdfSuccessSchemas = {} as const;",
    );
    expect(result.client).toMatch(
      /const InvoicePdfErrorSchemas = \{\n\s+"404": \{ schema: InvoicePdfResponseStatus404, kind: "empty" \},\n\s*\} as const;/,
    );
    expect(result.warnings).toContain(
      "Operation invoicePdf documents no success response; a 2xx reply fails as an unexpected status until a spec patch adds one.",
    );
  });

  it("types an error declared without content z.unknown() and a success one z.undefined()", () => {
    const { client } = generateFromSpec(spec({}, {
      "/things/{id}": {
        put: {
          operationId: "putThing",
          parameters: [{
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          }],
          responses: {
            "204": { description: "stored" },
            "400": {
              description: "invalid",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: { Message: { type: "string" } },
                  },
                },
              },
            },
            "409": { description: "conflict" },
            default: { description: "anything else" },
          },
        },
      },
    }));
    expect(client).toContain(
      "export const PutThingResponseStatus409 = z.unknown();",
    );
    expect(client).toContain(
      "export const PutThingResponseDefault = z.unknown();",
    );
    expect(client).toContain(
      "export const PutThingResponseStatus204 = z.undefined();",
    );
    expect(client).toMatch(
      /"409": \{ schema: PutThingResponseStatus409, kind: "empty" \}/,
    );
  });

  it("moves a component named DateTime aside so the prelude codec keeps its name", () => {
    const result = generateFromSpec(spec({
      DateTime: { type: "object", properties: { tz: { type: "string" } } },
    }));
    expect(result.schemas).toContain("export const DateTime = z.codec(");
    expect(result.schemas).toContain(
      "export const DateTime2 = z.looseObject({",
    );
  });
});
