import { describe, expect, it } from "vitest";
import {
  componentOrder,
  inferResponseKind,
  inlineNonSchemaRefs,
  mergePatch,
  normalizeOpenApi,
  type OpenApiSpec,
  partitionResponses,
  pickContent,
  resolveSecurity,
  resolveSecuritySchemeName,
  responseMapKey,
  securityKind,
} from "../src/openapi.ts";

describe("normalizeOpenApi", () => {
  it("normalizes operations and warnings", () => {
    const spec: OpenApiSpec = {
      openapi: "3.0.1",
      paths: {
        "/items/{id}": {
          get: {
            operationId: "getItem",
            parameters: [
              { name: "id", in: "path", schema: { type: "string" } },
              { name: "trace", in: "cookie", schema: { type: "string" } },
              { name: "verbose", in: "query", schema: { type: "boolean" } },
            ],
            responses: {
              "200": {
                description: "OK",
                content: {
                  "application/json": {
                    schema: { type: "string" },
                  },
                },
              },
              "400": {
                description: "Bad",
                content: {
                  "text/plain": {
                    schema: { type: "string" },
                  },
                },
              },
            },
          },
          post: {
            operationId: "getItem",
            requestBody: {
              content: {
                "text/plain": {
                  schema: { type: "string" },
                },
              },
            },
            responses: {},
          },
          delete: {
            parameters: [{
              name: "id",
              in: "path",
              schema: { type: "string" },
            }],
            responses: {
              "204": { description: "No Content" },
            },
          },
        },
      },
    };

    const result = normalizeOpenApi(spec);

    expect(result.operations).toHaveLength(3);
    expect(result.operations[0].id).toBe("getItem");
    expect(result.operations[1].id).toBe("getItem2");
    expect(result.operations[2].id).toBe("deleteItemsId");

    const getOp = result.operations[0];
    expect(getOp.params.path[0].required).toBe(true);
    expect(getOp.params.query[0].required).toBe(false);

    expect(
      result.warnings.some((warning) => warning.includes("cookie parameters")),
    ).toBe(true);
    expect(
      result.warnings.some((warning) =>
        warning.includes("request content type")
      ),
    ).toBe(true);
    expect(
      result.warnings.some((warning) => warning.includes("has no responses")),
    ).toBe(true);
  });

  it("accepts OpenAPI 3.1", () => {
    const spec: OpenApiSpec = { openapi: "3.1.0", paths: {} };
    const result = normalizeOpenApi(spec);
    expect(result.operations).toEqual([]);
  });

  it("rejects unsupported OpenAPI versions", () => {
    const spec: OpenApiSpec = { openapi: "2.0" };
    expect(() => normalizeOpenApi(spec)).toThrow("Unsupported OpenAPI version");
  });

  it("omits a header parameter that is the operation's apiKey credential", () => {
    const spec: OpenApiSpec = {
      openapi: "3.0.1",
      security: [{ Key: [] }],
      components: {
        securitySchemes: {
          Key: { type: "apiKey", in: "header", name: "AccessKey" },
        },
      },
      paths: {
        "/files": {
          get: {
            operationId: "listFiles",
            parameters: [
              {
                name: "accesskey",
                in: "header",
                required: true,
                schema: { type: "string" },
              },
              { name: "Checksum", in: "header", schema: { type: "string" } },
            ],
            responses: { "200": { description: "OK" } },
          },
          post: {
            operationId: "noAuth",
            security: [],
            parameters: [
              {
                name: "AccessKey",
                in: "header",
                required: true,
                schema: { type: "string" },
              },
            ],
            responses: { "200": { description: "OK" } },
          },
        },
      },
    };
    const result = normalizeOpenApi(spec);
    const [listFiles, noAuth] = result.operations;
    expect(listFiles!.params.header.map((p) => p.name)).toEqual(["Checksum"]);
    expect(result.warnings).toContainEqual(
      expect.stringContaining("header accesskey is the Key credential"),
    );
    // An operation that opts out of security keeps the header as plain input.
    expect(noAuth!.params.header.map((p) => p.name)).toEqual(["AccessKey"]);
  });
});

describe("pickContent", () => {
  it("prefers the entry that carries a schema over a bare application/json", () => {
    const schema = { type: "array" };
    expect(
      pickContent({ "*/*": { schema }, "application/json": {} }),
    ).toEqual({ contentType: "*/*", schema });
    expect(
      pickContent({ "*/*": { schema }, "application/json": { schema } }),
    ).toEqual({ contentType: "application/json", schema });
    expect(pickContent({ "text/plain": {}, "application/json": {} }))
      .toEqual({ contentType: "application/json", schema: undefined });
    expect(pickContent({})).toBeUndefined();
  });

  it("does not depend on key order: a +json media range never beats application/json", () => {
    const schema = { type: "object" };
    // specs/<name>.json is stored with sorted keys, so the range comes first.
    const sorted = {
      "application/*+json": { schema },
      "application/json": { schema },
      "text/json": { schema },
    };
    expect(pickContent(sorted)).toEqual({
      contentType: "application/json",
      schema,
    });
    expect(
      pickContent({
        "application/*+json": { schema },
        "application/vnd.api+json": { schema },
      }),
    ).toEqual({ contentType: "application/vnd.api+json", schema });
    expect(pickContent({ "application/json; charset=utf-8": { schema } }))
      .toEqual({ contentType: "application/json; charset=utf-8", schema });
  });
});

describe("mergePatch", () => {
  it("merges objects recursively, deletes on null and replaces anything else", () => {
    const spec = {
      openapi: "3.0.0",
      paths: { "/a": { get: { responses: { "200": { description: "x" } } } } },
      servers: [{ url: "https://old" }],
      tags: ["keep"],
    };
    const patched = mergePatch(spec, {
      paths: {
        "/a": {
          get: {
            responses: {
              "200": {
                content: {
                  "application/octet-stream": {
                    schema: { type: "string", format: "binary" },
                  },
                },
              },
            },
          },
        },
      },
      servers: [{ url: "https://new" }],
      tags: null,
    }) as Record<string, unknown>;
    expect(patched).toEqual({
      openapi: "3.0.0",
      paths: {
        "/a": {
          get: {
            responses: {
              "200": {
                description: "x",
                content: {
                  "application/octet-stream": {
                    schema: { type: "string", format: "binary" },
                  },
                },
              },
            },
          },
        },
      },
      servers: [{ url: "https://new" }],
    });
    // The input is not mutated.
    expect(spec.tags).toEqual(["keep"]);
    expect(mergePatch(undefined, { a: 1 })).toEqual({ a: 1 });
    expect(mergePatch({ a: 1 }, 2)).toBe(2);
  });
});

describe("inlineNonSchemaRefs", () => {
  it("inlines shared parameters, responses and bodies but keeps component schema references", () => {
    const spec = {
      openapi: "3.0.0",
      paths: {
        "/a/{id}": {
          get: {
            parameters: [{ $ref: "#/components/parameters/Id" }],
            responses: { "404": { $ref: "#/components/responses/NotFound" } },
          },
        },
      },
      components: {
        parameters: {
          Id: { name: "id", in: "path", schema: { type: "string" } },
        },
        responses: {
          NotFound: {
            description: "gone",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Problem" },
              },
            },
          },
        },
        schemas: { Problem: { type: "object" } },
      },
    } as unknown as OpenApiSpec;
    const normalized = normalizeOpenApi(spec);
    expect(normalized.operations[0]?.params.path).toEqual([
      { name: "id", required: true, schema: { type: "string" } },
    ]);
    expect(normalized.operations[0]?.responses[0]?.schema).toEqual({
      $ref: "#/components/schemas/Problem",
    });
    // The input is not mutated.
    expect(spec.paths?.["/a/{id}"]?.get?.parameters?.[0]).toEqual({
      $ref: "#/components/parameters/Id",
    });
    expect(() =>
      inlineNonSchemaRefs({ a: { $ref: "#/components/parameters/Missing" } })
    ).toThrow(/Unresolvable/);
  });
});

describe("componentOrder", () => {
  it("orders components dependencies-first and reports cycle members", () => {
    const { order, cyclic } = componentOrder({
      Zebra: { properties: { a: { $ref: "#/components/schemas/Apple" } } },
      Apple: { type: "string" },
      Node: {
        properties: {
          kids: { items: { $ref: "#/components/schemas/Node" } },
        },
      },
      Folder: { properties: { e: { $ref: "#/components/schemas/Entry" } } },
      Entry: { properties: { f: { $ref: "#/components/schemas/Folder" } } },
    });
    expect(order.indexOf("Apple")).toBeLessThan(order.indexOf("Zebra"));
    expect(order).toHaveLength(5);
    expect([...cyclic].sort()).toEqual(["Entry", "Folder", "Node"]);
  });
});

describe("partitionResponses and responseMapKey", () => {
  it("keeps every non-2xx status an error, even without a documented success", () => {
    const r = (status: string) => ({ status });
    expect(partitionResponses([r("200"), r("404"), r("default")])).toEqual({
      success: [r("200")],
      error: [r("404"), r("default")],
    });
    expect(partitionResponses([r("404")])).toEqual({
      success: [],
      error: [r("404")],
    });
    expect(responseMapKey("204")).toBe("204");
    expect(responseMapKey("2XX")).toBe("default");
    expect(responseMapKey("default")).toBe("default");
  });

  it("warns when an operation documents no success response", () => {
    const normalized = normalizeOpenApi({
      openapi: "3.0.0",
      paths: {
        "/pdf": {
          get: {
            operationId: "pdf",
            responses: { "404": { description: "" } },
          },
        },
      },
    });
    expect(normalized.warnings).toEqual([
      "Operation pdf documents no success response; a 2xx reply fails as an unexpected status until a spec patch adds one.",
    ]);
  });
});

describe("resolveSecuritySchemeName", () => {
  it("prefers the operation's requirement, falls back to the global one, and treats [] as public", () => {
    const spec = {
      securitySchemes: {
        AccessKey: {
          type: "apiKey" as const,
          in: "header" as const,
          name: "AccessKey",
        },
      },
      globalSecurity: [{ AccessKey: [] }],
    };
    expect(resolveSecuritySchemeName(spec, {})).toBe("AccessKey");
    expect(resolveSecuritySchemeName(spec, { security: [] })).toBeUndefined();
    expect(resolveSecuritySchemeName(spec, { security: [{ Other: [] }] }))
      .toBeUndefined();
  });
});

describe("resolveSecurity", () => {
  const components = {
    securitySchemes: {
      key: { type: "apiKey", in: "header", name: "AccessKey" },
      token: { type: "apiKey", in: "header", name: "Authorization" },
      signature: { type: "apiKey", in: "query", name: "sig" },
    },
  } as const;
  const root: Pick<OpenApiSpec, "components" | "security"> = {
    components,
    security: [{ key: [] }, { token: [] }],
  };

  it("keeps an alternative that names one declared scheme, without its scopes", () => {
    expect(resolveSecurity({ components }, { security: [{ key: ["User"] }] }))
      .toEqual({ names: ["key"], warnings: [] });
  });

  it("leaves out two schemes at once, with a warning", () => {
    expect(
      resolveSecurity({ components }, {
        security: [{ key: [], signature: [] }, { token: [] }],
      }),
    ).toEqual({
      names: ["token"],
      warnings: [
        "security alternative { key, signature } asks for 2 schemes at once, and a client holds one credential; it is left out.",
      ],
    });
  });

  it("leaves out a scheme the spec does not declare, with a warning", () => {
    expect(
      resolveSecurity({ components }, {
        security: [{ missing: [] }, { key: [] }],
      }),
    ).toEqual({
      names: ["key"],
      warnings: [
        "security alternative { missing } names a scheme the spec does not declare; it is left out.",
      ],
    });
    // A name every object inherits is not a declared scheme.
    expect(
      resolveSecurity({ components }, { security: [{ toString: [] }] }).names,
    ).toEqual([]);
  });

  it("leaves out the empty alternative silently", () => {
    expect(resolveSecurity({ components }, { security: [{}, { key: [] }] }))
      .toEqual({ names: ["key"], warnings: [] });
    expect(resolveSecurity({ components }, { security: [{}] }))
      .toEqual({ names: [], warnings: [] });
  });

  it("inherits the root requirement, in the spec's order", () => {
    expect(resolveSecurity(root, {})).toEqual({
      names: ["key", "token"],
      warnings: [],
    });
    expect(resolveSecurity(root, { security: [{ token: [] }, { key: [] }] }))
      .toEqual({ names: ["token", "key"], warnings: [] });
  });

  it("reads `security: []` as public, over the root requirement", () => {
    expect(resolveSecurity(root, { security: [] })).toEqual({
      names: [],
      warnings: [],
    });
    expect(resolveSecurity({ components }, {})).toEqual({
      names: [],
      warnings: [],
    });
  });

  it("says the operation is generated without security when everything is left out", () => {
    expect(
      resolveSecurity({ components }, {
        security: [{ key: [], signature: [] }, { missing: [] }],
      }),
    ).toEqual({
      names: [],
      warnings: [
        "security alternative { key, signature } asks for 2 schemes at once, and a client holds one credential; it is left out, which leaves none: the operation is generated without `security`.",
        "security alternative { missing } names a scheme the spec does not declare; it is left out, which leaves none: the operation is generated without `security`.",
      ],
    });
  });

  it("lists a scheme named by two alternatives once", () => {
    expect(
      resolveSecurity({ components }, {
        security: [{ key: ["User"] }, { key: ["Admin"] }],
      }).names,
    ).toEqual(["key"]);
  });

  it("assumes nothing about the shape of a raw document", () => {
    expect(resolveSecurity({}, {})).toEqual({ names: [], warnings: [] });
    expect(resolveSecurity({ components: "x", security: "key" }, {}))
      .toEqual({ names: [], warnings: [] });
    expect(resolveSecurity({ components }, { security: ["key"] })).toEqual({
      names: [],
      warnings: [
        "has a security alternative that is not an object; it is left out, which leaves none: the operation is generated without `security`.",
      ],
    });
  });

  it("is stored on the normalized operation, and its warnings name the operation", () => {
    const result = normalizeOpenApi({
      openapi: "3.0.1",
      ...root,
      paths: {
        "/a": {
          get: {
            operationId: "inherits",
            responses: { "204": { description: "ok" } },
          },
          post: {
            operationId: "leftOut",
            security: [{ key: [], signature: [] }],
            responses: { "204": { description: "ok" } },
          },
        },
      },
    });
    expect(result.operations.map((op) => op.securityNames)).toEqual([
      ["key", "token"],
      [],
    ]);
    expect(result.warnings).toEqual([
      "Operation leftOut security alternative { key, signature } asks for 2 schemes at once, and a client holds one credential; it is left out, which leaves none: the operation is generated without `security`.",
    ]);
  });

  it("does not feed apiKeyHeaders: the header of a left-out scheme stays out of the input", () => {
    const result = normalizeOpenApi({
      openapi: "3.0.1",
      components: {
        securitySchemes: {
          key: { type: "apiKey", in: "header", name: "AccessKey" },
          second: { type: "apiKey", in: "header", name: "X-Second" },
          token: { type: "apiKey", in: "header", name: "Authorization" },
        },
      },
      paths: {
        "/a": {
          get: {
            operationId: "listA",
            security: [{ key: [], second: [] }, { token: [] }],
            parameters: [
              { name: "AccessKey", in: "header", schema: { type: "string" } },
              { name: "x-second", in: "header", schema: { type: "string" } },
              { name: "Checksum", in: "header", schema: { type: "string" } },
            ],
            responses: { "204": { description: "ok" } },
          },
        },
      },
    });
    const [listA] = result.operations;
    expect(listA!.securityNames).toEqual(["token"]);
    expect(listA!.params.header.map((p) => p.name)).toEqual(["Checksum"]);
  });
});

describe("securityKind", () => {
  it("classifies a scheme by its shape", () => {
    const kinds = [
      securityKind({ type: "apiKey", in: "header", name: "AccessKey" }),
      securityKind({ type: "apiKey", in: "header", name: "authorization" }),
      securityKind({ type: "apiKey", in: "header", name: "AUTHORIZATION" }),
      securityKind({ type: "apiKey", in: "query", name: "Authorization" }),
      securityKind({ type: "apiKey", in: "cookie", name: "Authorization" }),
      securityKind({ type: "http", scheme: "basic" }),
      securityKind({ type: "http", scheme: "bearer" }),
      securityKind({ type: "oauth2", flows: {} }),
      securityKind({ type: "openIdConnect", openIdConnectUrl: "https://x" }),
    ];
    expect(kinds).toEqual([
      "accessKey",
      "bearerToken",
      "bearerToken",
      "accessKey",
      "accessKey",
      "accessKey",
      "bearerToken",
      "bearerToken",
      "bearerToken",
    ]);
  });
});

describe("inferResponseKind", () => {
  it("reads a format: binary body as bytes whatever its media type", () => {
    expect(
      inferResponseKind("application/pdf", {
        type: "string",
        format: "binary",
      }),
    ).toBe("binary");
    expect(
      inferResponseKind("application/json", {
        type: "string",
        format: "binary",
      }),
    ).toBe("binary");
    expect(inferResponseKind("application/json", { type: "object" })).toBe(
      "json",
    );
    expect(inferResponseKind(undefined, { type: "string", format: "binary" }))
      .toBe("empty");
  });
});
