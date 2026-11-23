import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { Effect, Either } from "effect";
import { describe, expect, it } from "vitest";
import { generateFromSpec, type GenerateOptions } from "../src/index.ts";
import type { OpenApiSpec } from "../src/openapi.ts";

describe("generateFromSpec", () => {
  it("warns on unsupported allOf refs", () => {
    const spec: OpenApiSpec = {
      openapi: "3.0.0",
      components: {
        schemas: {
          Foo: {
            allOf: [{ $ref: "#/components/schemas/Bar" }],
          },
          Bar: {
            type: "object",
            properties: {
              id: { type: "string" },
            },
          },
        },
      },
      paths: {},
    };

    const result = generateFromSpec(spec);

    expect(result.schemas).toContain("export const Foo = Schema.Unknown");
    expect(result.warnings.some((warning) => warning.includes("allOf"))).toBe(
      true,
    );
  });

  describe("the DateTimeZ codec", () => {
    const withDate = (extra: Partial<OpenApiSpec> = {}): OpenApiSpec => ({
      openapi: "3.0.0",
      components: {
        schemas: { CreatedAt: { type: "string", format: "date-time" } },
      },
      paths: {},
      ...extra,
    });
    const declarations = (code: string) =>
      code.match(/export const DateTimeZ = /g)?.length ?? 0;

    it("is declared once, before its first use, on both targets", () => {
      const v3 = generateFromSpec(withDate());
      expect(declarations(v3.schemas)).toBe(1);
      expect(v3.schemas).toContain("Schema.ValidDateFromSelf");
      expect(v3.schemas.indexOf("export const DateTimeZ")).toBeLessThan(
        v3.schemas.indexOf("export const CreatedAt"),
      );
      expect(v3.schemas).toContain('import { Schema } from "effect";');

      const v4 = generateFromSpec(withDate(), {
        target: "effect-v4",
        service: { name: "Api", tagId: "test/Api" },
      });
      expect(declarations(v4.schemas)).toBe(1);
      expect(v4.schemas).toContain(
        'import { Schema, SchemaTransformation } from "effect";',
      );
    });

    it("is declared when the only date is a parameter, and named through Schemas in the client", () => {
      const result = generateFromSpec({
        openapi: "3.0.0",
        paths: {
          "/events": {
            get: {
              operationId: "listEvents",
              parameters: [{
                name: "since",
                in: "query",
                schema: { type: "string", format: "date-time" },
              }],
              responses: { "204": { description: "none" } },
            },
          },
        },
      });
      expect(declarations(result.schemas)).toBe(1);
      expect(result.client).toContain("Schemas.DateTimeZ");
      expect(result.client).not.toMatch(/[^.]DateTimeZ/);
    });

    it("is absent, with its import, from a spec without dates", () => {
      const spec: OpenApiSpec = {
        openapi: "3.0.0",
        components: { schemas: { Name: { type: "string" } } },
        paths: {},
      };
      expect(generateFromSpec(spec).schemas).not.toContain("DateTimeZ");
      const v4 = generateFromSpec(spec, {
        target: "effect-v4",
        service: { name: "Api", tagId: "test/Api" },
      });
      expect(v4.schemas).not.toContain("DateTimeZ");
      expect(v4.schemas).not.toContain("SchemaTransformation");
    });

    it("is absent when formatMap overrides date-time", () => {
      const result = generateFromSpec(withDate(), {
        formatMap: { "date-time": "Schema.DateFromString" },
      });
      expect(result.schemas).toContain(
        "export const CreatedAt = Schema.DateFromString",
      );
      expect(result.schemas).not.toContain("DateTimeZ");
    });

    it("is declared when formatMap maps another format to it", () => {
      const result = generateFromSpec({
        openapi: "3.0.0",
        components: {
          schemas: { Stamp: { type: "string", format: "timestamp" } },
        },
        paths: {},
      }, { formatMap: { timestamp: "DateTimeZ" } });
      expect(declarations(result.schemas)).toBe(1);
      expect(result.schemas).toContain("export const Stamp = DateTimeZ");
    });

    it("leaves format: date on the plain date schema", () => {
      const result = generateFromSpec({
        openapi: "3.0.0",
        components: { schemas: { Day: { type: "string", format: "date" } } },
        paths: {},
      });
      expect(result.schemas).toContain("export const Day = Schema.Date");
      expect(result.schemas).not.toContain("DateTimeZ");
    });

    it("keeps its names: a component called like them moves aside, dates or not", () => {
      const spec: OpenApiSpec = {
        openapi: "3.0.0",
        components: {
          schemas: {
            DateTimeZ: { type: "object", properties: {} },
            SchemaTransformation: { type: "object", properties: {} },
          },
        },
        paths: {},
      };
      const v3 = generateFromSpec(spec);
      expect(v3.schemas).toContain("export const DateTimeZ2 = ");
      expect(v3.schemas).not.toContain("export const DateTimeZ = ");
      expect(v3.schemas).toContain("export const SchemaTransformation = ");
      const v4 = generateFromSpec(spec, {
        target: "effect-v4",
        service: { name: "Api", tagId: "test/Api" },
      });
      expect(v4.schemas).toContain("export const DateTimeZ2 = ");
      expect(v4.schemas).toContain("export const SchemaTransformation2 = ");
    });
  });

  it("maps known formats and warns on unknown formats", () => {
    const spec: OpenApiSpec = {
      openapi: "3.0.0",
      components: {
        schemas: {
          UserId: { type: "string", format: "uuid" },
          CreatedAt: { type: "string", format: "date-time" },
          Custom: { type: "string", format: "email" },
        },
      },
      paths: {},
    };

    const result = generateFromSpec(spec);

    expect(result.schemas).toContain("export const UserId = Schema.UUID");
    expect(result.schemas).toContain("export const CreatedAt = DateTimeZ");
    expect(result.schemas).toContain("export const Custom = Schema.String");
    expect(
      result.warnings.some((warning) =>
        warning.includes("Unsupported schema format")
      ),
    ).toBe(
      true,
    );
  });

  it("uses custom format map overrides", () => {
    const spec: OpenApiSpec = {
      openapi: "3.0.0",
      components: {
        schemas: {
          UserId: { type: "string", format: "uuid" },
        },
      },
      paths: {},
    };

    const result = generateFromSpec(spec, {
      formatMap: { uuid: "Schema.String" },
      warnOnUnknownFormat: false,
    });

    expect(result.schemas).toContain("export const UserId = Schema.String");
  });

  it("supports OpenAPI 3.1 type arrays and const", () => {
    const spec: OpenApiSpec = {
      openapi: "3.1.0",
      components: {
        schemas: {
          NullableString: { type: ["string", "null"] },
          StringOrInt: { type: ["string", "integer"] },
          ConstStatus: { const: "active" },
        },
      },
      paths: {},
    };

    const result = generateFromSpec(spec);

    expect(result.schemas).toContain(
      "export const NullableString = Schema.NullOr(Schema.String)",
    );
    expect(result.schemas).toContain(
      "export const StringOrInt = Schema.Union(Schema.String, Schema.Number.pipe(Schema.int()))",
    );
    expect(result.schemas).toContain(
      'export const ConstStatus = Schema.Literal("active")',
    );
  });

  it("supports prefixItems and tuple items", () => {
    const spec: OpenApiSpec = {
      openapi: "3.1.0",
      components: {
        schemas: {
          TupleRest: {
            type: "array",
            prefixItems: [{ type: "string" }, { type: "integer" }],
            items: { type: "boolean" },
          },
          TupleFixed: {
            type: "array",
            prefixItems: [{ type: "string" }],
            items: false,
          },
          TupleItemsArray: {
            type: "array",
            items: [{ type: "string" }, { type: "integer" }],
          },
        },
      },
      paths: {},
    };

    const result = generateFromSpec(spec);

    expect(result.schemas).toContain(
      "export const TupleRest = Schema.Tuple([Schema.String, Schema.Number.pipe(Schema.int())], Schema.Boolean)",
    );
    expect(result.schemas).toContain(
      "export const TupleFixed = Schema.Tuple(Schema.String)",
    );
    expect(result.schemas).toContain(
      "export const TupleItemsArray = Schema.Tuple(Schema.String, Schema.Number.pipe(Schema.int()))",
    );
    expect(
      result.warnings.some((warning) => warning.includes("Tuple array items")),
    ).toBe(true);
  });

  it("approximates conditional and unevaluatedProperties schemas", () => {
    const spec: OpenApiSpec = {
      openapi: "3.1.0",
      components: {
        schemas: {
          Conditional: {
            if: { type: "string" },
            then: { type: "string" },
            else: { type: "integer" },
          },
          Unevaluated: {
            type: "object",
            unevaluatedProperties: { type: "string" },
          },
        },
      },
      paths: {},
    };

    const result = generateFromSpec(spec);

    expect(result.schemas).toContain(
      "export const Conditional = Schema.Union(Schema.String, Schema.Number.pipe(Schema.int()))",
    );
    expect(result.schemas).toContain(
      "export const Unevaluated = Schema.Record({ key: Schema.String, value: Schema.String })",
    );
    expect(
      result.warnings.some((warning) =>
        warning.includes("Conditional schemas")
      ),
    ).toBe(true);
    expect(
      result.warnings.some((warning) =>
        warning.includes("unevaluatedProperties")
      ),
    ).toBe(true);
  });

  it("supports patternProperties, propertyNames, and string content metadata", () => {
    const spec: OpenApiSpec = {
      openapi: "3.1.0",
      components: {
        schemas: {
          TaggedObject: {
            type: "object",
            properties: {
              id: { type: "string" },
            },
            propertyNames: { type: "string", format: "uuid" },
            patternProperties: {
              "^x-": { type: "string" },
              "^y-": { type: "integer" },
            },
            additionalProperties: false,
          },
          EncodedPayload: {
            type: "string",
            contentEncoding: "base64",
            contentMediaType: "image/png",
          },
        },
      },
      paths: {},
    };

    const result = generateFromSpec(spec);

    expect(result.schemas).toContain(
      "export const TaggedObject = Schema.Struct",
    );
    expect(result.schemas).toContain(
      "Schema.Record({ key: Schema.UUID, value: Schema.Union(Schema.String, Schema.Number.pipe(Schema.int())) })",
    );
    expect(result.schemas).toContain(
      "export const EncodedPayload = Schema.String",
    );
    expect(
      result.warnings.some((warning) => warning.includes("patternProperties")),
    ).toBe(true);
    expect(result.warnings.some((warning) => warning.includes("propertyNames")))
      .toBe(true);
    expect(
      result.warnings.some((warning) => warning.includes("contentEncoding")),
    ).toBe(true);
    expect(
      result.warnings.some((warning) => warning.includes("contentMediaType")),
    ).toBe(true);
  });

  it("derives error types from response schema maps", () => {
    const spec: OpenApiSpec = {
      openapi: "3.0.0",
      components: {
        schemas: {
          User: { type: "string" },
          Error: { type: "string" },
        },
      },
      paths: {
        "/users/{id}": {
          get: {
            operationId: "getUser",
            parameters: [{
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            }],
            responses: {
              "200": {
                description: "OK",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/User" },
                  },
                },
              },
              "404": {
                description: "Not Found",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/Error" },
                  },
                },
              },
            },
          },
        },
      },
    };

    const result = generateFromSpec(spec);

    expect(result.client).toContain(
      "export type GetUserSuccess = ResponseUnion<typeof GetUserSuccessSchemas>",
    );
    expect(result.client).toContain(
      "export type GetUserError = ResponseUnion<typeof GetUserErrorSchemas>",
    );
    expect(result.client).toContain(
      "export type GetUserFailure = HttpError<typeof GetUserErrorSchemas>",
    );
  });

  it("supports multipart form data and streaming responses", () => {
    const spec: OpenApiSpec = {
      openapi: "3.0.0",
      paths: {
        "/upload": {
          post: {
            operationId: "uploadFile",
            requestBody: {
              required: true,
              content: {
                "multipart/form-data": {
                  schema: {
                    type: "object",
                    properties: {
                      file: { type: "string" },
                      tags: { type: "array", items: { type: "string" } },
                    },
                  },
                },
              },
            },
            responses: {
              "200": {
                description: "OK",
                content: {
                  "text/event-stream": {
                    schema: { type: "string" },
                  },
                },
              },
            },
          },
        },
      },
    };

    const result = generateFromSpec(spec);

    expect(result.client).toContain("encodeFormData");
    expect(result.client).toContain("response.arrayBuffer()");
    expect(result.client).toContain("response.body");
    expect(result.client).toContain(
      '"json" | "text" | "empty" | "binary" | "stream"',
    );
    expect(result.warnings).toEqual([]);
  });

  it("generates makeClients for tag-based grouping", () => {
    const spec: OpenApiSpec = {
      openapi: "3.0.0",
      paths: {
        "/users": {
          get: {
            operationId: "listUsers",
            tags: ["Users"],
            responses: { "200": { description: "OK" } },
          },
          post: {
            operationId: "createUser",
            tags: ["Users"],
            responses: { "201": { description: "Created" } },
          },
        },
        "/posts": {
          get: {
            operationId: "listPosts",
            tags: ["Posts"],
            responses: { "200": { description: "OK" } },
          },
        },
        "/health": {
          get: {
            operationId: "healthCheck",
            responses: { "200": { description: "OK" } },
          },
        },
      },
    };

    const result = generateFromSpec(spec);

    expect(result.client).toContain("export const makeClients");
    expect(result.client).toContain("users:");
    expect(result.client).toContain("posts:");
    expect(result.client).toContain("default:");
    expect(result.client).toContain("listUsers");
    expect(result.client).toContain("createUser");
    expect(result.client).toContain("listPosts");
    expect(result.client).toContain("healthCheck");
    expect(result.client).toContain("export const makeClient");
  });

  it("uses the spec server URL as default, with caller baseUrl taking precedence", () => {
    // Every operation carries a server URL → baseUrl becomes an optional
    // override on ClientConfig, and the caller's baseUrl wins over the
    // spec default (config.baseUrl ?? "<specUrl>").
    const spec: OpenApiSpec = {
      openapi: "3.0.0",
      paths: {
        "/users": {
          get: {
            operationId: "listUsers",
            tags: ["Users"],
            servers: [{ url: "https://api.example.com/v2" }],
            responses: { "200": { description: "OK" } },
          },
        },
        "/posts": {
          get: {
            operationId: "listPosts",
            tags: ["Posts"],
            servers: [{ url: "https://api.example.com/v2" }],
            responses: { "200": { description: "OK" } },
          },
        },
      },
    };

    const result = generateFromSpec(spec);

    // Caller baseUrl wins; spec URL is the fallback default.
    expect(result.client).toContain(
      '(config.baseUrl ?? "https://api.example.com/v2")',
    );
    // baseUrl is optional when every op has a spec server URL.
    expect(result.client).toContain("baseUrl?: string");
    expect(result.client).toContain("export type OperationConfig");
  });

  it("keeps baseUrl required when not every operation has a server URL", () => {
    const spec: OpenApiSpec = {
      openapi: "3.0.0",
      paths: {
        "/users": {
          get: {
            operationId: "listUsers",
            tags: ["Users"],
            servers: [{ url: "https://api.example.com/v2" }],
            responses: { "200": { description: "OK" } },
          },
        },
        "/posts": {
          get: {
            operationId: "listPosts",
            tags: ["Posts"],
            responses: { "200": { description: "OK" } },
          },
        },
      },
    };

    const result = generateFromSpec(spec);

    // Mixed case: baseUrl stays required, and the per-op expression
    // falls back to the bare config.baseUrl (no spec-URL default emitted).
    expect(result.client).toContain("baseUrl: string");
    expect(result.client).not.toContain(
      'config.baseUrl ?? "https://api.example.com/v2"',
    );
  });

  it("exports SecurityScheme type and securitySchemes", () => {
    const spec: OpenApiSpec = {
      openapi: "3.0.0",
      components: {
        securitySchemes: {
          bearerAuth: {
            type: "http",
            scheme: "bearer",
          },
          apiKey: {
            type: "apiKey",
            in: "header",
            name: "X-API-Key",
          },
        },
      },
      paths: {
        "/users": {
          get: {
            operationId: "listUsers",
            responses: { "200": { description: "OK" } },
          },
        },
      },
    };

    const result = generateFromSpec(spec);

    expect(result.client).toContain("export type SecurityScheme");
    expect(result.client).toContain("export const securitySchemes");
    expect(result.client).toContain("bearerAuth");
    expect(result.client).toContain("apiKey");
  });

  it("declares components dependencies-first and references them plainly", () => {
    const result = generateFromSpec({
      openapi: "3.0.0",
      components: {
        schemas: {
          Alpha: {
            type: "object",
            properties: { b: { $ref: "#/components/schemas/Beta" } },
          },
          Beta: { type: "object", properties: { x: { type: "string" } } },
        },
      },
      paths: {
        "/a": {
          get: {
            operationId: "getAlpha",
            responses: {
              "200": {
                description: "",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/Alpha" },
                  },
                },
              },
            },
          },
        },
      },
    });
    expect(result.schemas.indexOf("export const Beta")).toBeLessThan(
      result.schemas.indexOf("export const Alpha"),
    );
    expect(result.schemas).toContain("b: Schema.optional(Beta)");
    expect(result.schemas).not.toContain("Schema.suspend");
    expect(result.client).toContain(
      "export const GetAlphaResponseStatus200 = Schemas.Alpha;",
    );
  });

  it("gives members of a reference cycle explicit Type and Encoded aliases and a lazy reference", () => {
    const result = generateFromSpec({
      openapi: "3.0.0",
      components: {
        schemas: {
          Node: {
            type: "object",
            required: ["name"],
            properties: {
              name: { type: "string" },
              at: { type: "string", format: "date-time" },
              children: {
                type: "array",
                items: { $ref: "#/components/schemas/Node" },
              },
            },
          },
        },
      },
      paths: {},
    });
    expect(result.schemas).toContain(
      "export type Node = { readonly name: string; readonly at?: Date | undefined; readonly children?: ReadonlyArray<Node> | undefined; readonly [x: string]: unknown };",
    );
    expect(result.schemas).toContain(
      "export type NodeEncoded = { readonly name: string; readonly at?: string | undefined; readonly children?: ReadonlyArray<NodeEncoded> | undefined; readonly [x: string]: unknown };",
    );
    expect(result.schemas).toContain(
      "export const Node: Schema.Schema<Node, NodeEncoded> = Schema.Struct({",
    );
    expect(result.schemas).toContain(
      "children: Schema.optional(Schema.Array(Schema.suspend((): Schema.Schema<Node, NodeEncoded> => Node)))",
    );
    expect(result.warnings).toEqual([]);
  });

  it("keeps a documented 404 an error when the operation documents no success", () => {
    const result = generateFromSpec({
      openapi: "3.0.0",
      paths: {
        "/invoice.pdf": {
          get: {
            operationId: "invoicePdf",
            responses: { "404": { description: "no such invoice" } },
          },
        },
      },
    });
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
});

/**
 * One operation with a typed error, an error and a `default` declared
 * without content, and a success declared without content.
 */
const withEmptyStatuses: OpenApiSpec = {
  openapi: "3.0.0",
  paths: {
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
  },
};

describe("a status declared without content", () => {
  const modes: ReadonlyArray<GenerateOptions | undefined> = [
    undefined,
    { service: { name: "Things" } },
    { service: { name: "Things" }, target: "effect-v4" },
  ];
  for (const options of modes) {
    const mode = options === undefined
      ? "legacy"
      : `service, ${options.target ?? "effect"}`;

    it(`types an error one Unknown and a success one Undefined (${mode})`, () => {
      const { client } = generateFromSpec(withEmptyStatuses, options);
      expect(client).toContain(
        "export const PutThingResponseStatus409 = Schema.Unknown;",
      );
      expect(client).toContain(
        "export const PutThingResponseDefault = Schema.Unknown;",
      );
      expect(client).toContain(
        "export const PutThingResponseStatus204 = Schema.Undefined;",
      );
      expect(client).toMatch(
        /"409": \{ schema: PutThingResponseStatus409, kind: "empty" \}/,
      );
    });
  }

  it("carries an error body through the legacy client, and drops none of the error", async () => {
    const { client, schemas } = generateFromSpec(withEmptyStatuses);
    const dir = await mkdtemp(join(import.meta.dirname, ".legacy-"));
    try {
      await writeFile(join(dir, "client.ts"), client);
      await writeFile(join(dir, "schemas.ts"), schemas);
      const { makeClient } = await import(join(dir, "client.ts"));
      const answering = (reply: () => Response) =>
        makeClient({
          baseUrl: "https://api.example.test",
          fetch: () => Promise.resolve(reply()),
        }).putThing({ path: { id: "a" } }) as Effect.Effect<unknown, unknown>;
      const failure = async (reply: () => Response) =>
        (await Effect.runPromise(
          Effect.either(answering(reply)),
        ) as Either.Left<
          unknown,
          unknown
        >).left;

      expect(
        await failure(() =>
          new Response(JSON.stringify({ Message: "taken" }), {
            status: 409,
            headers: { "content-type": "application/json" },
          })
        ),
      ).toEqual({
        _tag: "HttpError",
        response: { status: 409, value: { Message: "taken" } },
      });
      expect(
        await failure(() => new Response("upstream timeout", { status: 409 })),
      ).toEqual({
        _tag: "HttpError",
        response: { status: 409, value: "upstream timeout" },
      });
      expect(await failure(() => new Response(null, { status: 409 })))
        .toEqual({
          _tag: "HttpError",
          response: { status: 409, value: undefined },
        });
      expect(
        await Effect.runPromise(
          answering(() => new Response(null, { status: 204 })),
        ),
      ).toEqual({ status: 204, value: undefined });
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });
});
