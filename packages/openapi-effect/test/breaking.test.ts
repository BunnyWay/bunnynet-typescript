import { describe, expect, it } from "vitest";
import { diffOpenApi, formatSpecDiff } from "../src/breaking.ts";
import { type Json, path } from "./helpers/json.ts";

/** Minimal spec with one GET + one POST; `spec(patch)` hands a fresh clone to `patch` before returning it. */
const base: Json = {
  openapi: "3.0.3",
  info: { title: "t", version: "1.0.0" },
  paths: {
    "/zones/{id}": {
      get: {
        operationId: "getZone",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
          {
            name: "verbose",
            in: "query",
            required: false,
            schema: { type: "boolean" },
          },
        ],
        responses: {
          "200": {
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Zone" },
              },
            },
          },
          "404": {
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
        },
      },
      post: {
        operationId: "updateZone",
        parameters: [{
          name: "id",
          in: "path",
          required: true,
          schema: { type: "integer" },
        }],
        requestBody: {
          required: false,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ZoneUpdate" },
            },
          },
        },
        responses: { "204": { description: "ok" } },
      },
    },
  },
  components: {
    schemas: {
      Zone: {
        type: "object",
        required: ["Id", "Name"],
        properties: {
          Id: { type: "integer", format: "int64" },
          Name: { type: "string" },
          Tier: { type: "string", enum: ["free", "pro"] },
          Tags: { type: "array", items: { type: "string" } },
        },
      },
      ZoneUpdate: {
        type: "object",
        properties: {
          Name: { type: "string", nullable: true },
          Tier: { type: "string", enum: ["free", "pro"] },
          Region: { type: "string" },
        },
      },
      Error: { type: "object", properties: { Message: { type: "string" } } },
    },
  },
};

const spec = (patch: (s: Json) => void = () => {}): Json => {
  const copy = structuredClone(base);
  patch(copy);
  return copy;
};

const schemas = (s: Json) => path(s, "components", "schemas");
const zone = (s: Json) => path(s, "components", "schemas", "Zone");
const zoneProps = (s: Json) => path(zone(s), "properties");
const zoneUpdate = (s: Json) => path(s, "components", "schemas", "ZoneUpdate");
const zoneUpdateProps = (s: Json) => path(zoneUpdate(s), "properties");
const getOp = (s: Json) => path(s, "paths", "/zones/{id}", "get");
const getParams = (s: Json) => getOp(s)["parameters"] as Json[];
const getResponses = (s: Json) => path(getOp(s), "responses");
const postOp = (s: Json) => path(s, "paths", "/zones/{id}", "post");
const postBody = (s: Json) => path(postOp(s), "requestBody");

const rules = (oldSpec: Json, newSpec: Json) =>
  diffOpenApi(oldSpec, newSpec).breaking.map((b) => b.rule);

describe("diffOpenApi — nothing breaking", () => {
  it("identical specs produce no findings", () => {
    expect(diffOpenApi(spec(), spec())).toEqual({
      breaking: [],
      changes: [],
    });
  });

  it("additions are reported but not breaking", () => {
    const next = spec((s) => {
      path(s, "paths")["/zones"] = {
        get: {
          operationId: "listZones",
          responses: { "200": { description: "ok" } },
        },
      };
      schemas(s)["Extra"] = { type: "string" };
      zoneProps(s)["CreatedAt"] = { type: "string", format: "date-time" };
      zoneUpdateProps(s)["Comment"] = { type: "string" }; // optional input property
    });
    const diff = diffOpenApi(spec(), next);
    expect(diff.breaking).toEqual([]);
    expect(diff.changes).toEqual([
      {
        kind: "added",
        location: "Zone.CreatedAt",
        detail: "optional property, string (date-time)",
      },
      {
        kind: "added",
        location: "ZoneUpdate.Comment",
        detail: "optional property, string",
      },
      {
        kind: "added",
        location: "GET /zones",
        detail: "new operation `listZones`",
      },
      { kind: "added", location: "Extra", detail: "new schema" },
    ]);
  });

  it("input required → optional and output optional → required are fine", () => {
    const old = spec((s) => {
      zoneUpdate(s)["required"] = ["Name"];
    });
    const next = spec((s) => {
      zone(s)["required"] = ["Id", "Name", "Tier"];
    });
    expect(rules(old, next)).toEqual([]);
  });

  it("removing an error status is not breaking", () => {
    const next = spec((s) => {
      delete getResponses(s)["404"];
    });
    expect(rules(spec(), next)).toEqual([]);
  });
});

describe("diffOpenApi — operations", () => {
  it("operation-removed", () => {
    const next = spec((s) => {
      delete path(s, "paths", "/zones/{id}")["post"];
    });
    expect(diffOpenApi(spec(), next).breaking).toEqual([
      {
        rule: "operation-removed",
        location: "POST /zones/{id}",
        detail: "operation gone",
      },
    ]);
  });

  it("operation-id-changed (and the inferred-id fallback)", () => {
    const renamed = spec((s) => {
      getOp(s)["operationId"] = "fetchZone";
    });
    expect(rules(spec(), renamed)).toEqual(["operation-id-changed"]);
    const inferred = spec((s) => {
      delete getOp(s)["operationId"];
    });
    expect(diffOpenApi(spec(), inferred).breaking[0]?.detail).toBe(
      "getZone → getZonesId (generated method renamed)",
    );
  });

  it("parameter-removed", () => {
    const next = spec((s) => {
      getOp(s)["parameters"] = [getParams(s)[0]];
    });
    expect(diffOpenApi(spec(), next).breaking).toEqual([
      {
        rule: "parameter-removed",
        location: "GET /zones/{id} › query parameter verbose",
        detail: "callers passing it will fail to type-check",
      },
    ]);
  });

  it("parameter-required-added: new required parameter and optional → required", () => {
    const next = spec((s) => {
      getParams(s)[1]!["required"] = true;
      getParams(s).push({
        name: "X-Trace",
        in: "header",
        required: true,
        schema: { type: "string" },
      });
    });
    expect(diffOpenApi(spec(), next).breaking.map((b) => [b.rule, b.detail]))
      .toEqual([
        ["parameter-required-added", "optional → required"],
        ["parameter-required-added", "new required parameter"],
      ]);
  });

  it("request-body-required-added", () => {
    const next = spec((s) => {
      postBody(s)["required"] = true;
    });
    expect(rules(spec(), next)).toEqual(["request-body-required-added"]);
  });

  it("request-content-type-removed", () => {
    const next = spec((s) => {
      postBody(s)["content"] = {
        "application/xml": { schema: { type: "string" } },
      };
    });
    expect(rules(spec(), next)).toEqual(["request-content-type-removed"]);
  });

  it("response-removed and response-body-removed", () => {
    const gone = spec((s) => {
      delete getResponses(s)["200"];
    });
    expect(rules(spec(), gone)).toEqual(["response-removed"]);
    const bodyless = spec((s) => {
      getResponses(s)["200"] = { description: "ok" };
    });
    expect(rules(spec(), bodyless)).toEqual(["response-body-removed"]);
  });
});

describe("diffOpenApi — schemas", () => {
  it("schema-removed", () => {
    const next = spec((s) => {
      delete schemas(s)["Error"];
      delete getResponses(s)["404"];
    });
    expect(diffOpenApi(spec(), next).breaking).toEqual([
      {
        rule: "schema-removed",
        location: "#/components/schemas/Error",
        detail: "exported schema gone",
      },
    ]);
  });

  it("type-changed, reported once per shared schema", () => {
    const next = spec((s) => {
      zoneProps(s)["Id"] = { type: "string" };
    });
    expect(diffOpenApi(spec(), next).breaking).toEqual([
      {
        rule: "type-changed",
        location: "GET /zones/{id} › response 200 › Zone.Id",
        detail: "integer → string",
      },
    ]);
  });

  it("format-changed", () => {
    const next = spec((s) => {
      zoneProps(s)["Id"] = { type: "integer", format: "int32" };
    });
    expect(rules(spec(), next)).toEqual(["format-changed"]);
  });

  it("nullable-added on output, nullable-removed on input (3.0 and 3.1 spellings)", () => {
    const out = spec((s) => {
      zoneProps(s)["Name"] = { type: ["string", "null"] };
    });
    expect(rules(spec(), out)).toEqual(["nullable-added"]);
    const inp = spec((s) => {
      zoneUpdateProps(s)["Name"] = { type: "string" };
    });
    expect(rules(spec(), inp)).toEqual(["nullable-removed"]);
  });

  it("enum-value-removed on input, enum-value-added on output, enum-narrowed on input", () => {
    const inputLost = spec((s) => {
      zoneUpdateProps(s)["Tier"] = { type: "string", enum: ["pro"] };
    });
    expect(rules(spec(), inputLost)).toEqual(["enum-value-removed"]);
    const outputGained = spec((s) => {
      zoneProps(s)["Tier"] = {
        type: "string",
        enum: ["free", "pro", "enterprise"],
      };
    });
    expect(rules(spec(), outputGained)).toEqual(["enum-value-added"]);
    const narrowed = spec((s) => {
      zoneUpdateProps(s)["Region"] = { type: "string", enum: ["eu", "us"] };
    });
    expect(rules(spec(), narrowed)).toEqual(["enum-narrowed"]);
  });

  it("property-removed in either direction", () => {
    const next = spec((s) => {
      delete zoneProps(s)["Tags"];
      delete zoneUpdateProps(s)["Region"];
    });
    expect(diffOpenApi(spec(), next).breaking.map((b) => b.location)).toEqual([
      "GET /zones/{id} › response 200 › Zone.Tags",
      "POST /zones/{id} › request body › ZoneUpdate.Region",
    ]);
  });

  it("required-property-added and property-now-required on input", () => {
    const next = spec((s) => {
      zoneUpdateProps(s)["Owner"] = { type: "string" };
      zoneUpdate(s)["required"] = ["Name", "Owner"];
    });
    expect(rules(spec(), next)).toEqual([
      "property-now-required",
      "required-property-added",
    ]);
  });

  it("property-now-optional on output", () => {
    const next = spec((s) => {
      zone(s)["required"] = ["Id"];
    });
    expect(rules(spec(), next)).toEqual(["property-now-optional"]);
  });

  it("array items are compared", () => {
    const next = spec((s) => {
      zoneProps(s)["Tags"] = { type: "array", items: { type: "integer" } };
    });
    expect(diffOpenApi(spec(), next).breaking[0]?.location).toBe(
      "GET /zones/{id} › response 200 › Zone.Tags[]",
    );
  });

  it("a single-member composition is its member", () => {
    const withOrigin = (kind: string) => (s: Json) => {
      schemas(s)["Origin"] = { type: kind };
    };
    const direct = spec((s) => {
      withOrigin("string")(s);
      zoneProps(s)["Origin"] = { $ref: "#/components/schemas/Origin" };
    });
    const wrapped = spec((s) => {
      withOrigin("string")(s);
      zoneProps(s)["Origin"] = {
        oneOf: [{ $ref: "#/components/schemas/Origin" }],
      };
    });
    expect(rules(direct, wrapped)).toEqual([]);
    expect(rules(wrapped, direct)).toEqual([]);
    // The wrapper is transparent, so a change behind it still reports.
    const wrappedInt = spec((s) => {
      withOrigin("integer")(s);
      zoneProps(s)["Origin"] = {
        oneOf: [{ $ref: "#/components/schemas/Origin" }],
      };
    });
    expect(rules(direct, wrappedInt)).toEqual(["type-changed"]);
  });

  it("composition-changed", () => {
    const old = spec((s) => {
      zoneProps(s)["Origin"] = {
        oneOf: [{ type: "string" }, { type: "integer" }],
      };
    });
    const next = spec((s) => {
      zoneProps(s)["Origin"] = { oneOf: [{ type: "string" }] };
    });
    expect(rules(old, next)).toEqual(["composition-changed"]);
  });

  it("a schema used as both input and output is checked under both rule sets", () => {
    const useZoneAsBody = (s: Json) => {
      postBody(s)["content"] = {
        "application/json": { schema: { $ref: "#/components/schemas/Zone" } },
      };
    };
    const old = spec(useZoneAsBody);
    const next = spec((s) => {
      useZoneAsBody(s);
      zone(s)["required"] = ["Id", "Name", "Tier"]; // output: fine; input: Tier now required
    });
    expect(diffOpenApi(old, next).breaking).toEqual([
      {
        rule: "property-now-required",
        location: "POST /zones/{id} › request body › Zone.Tier",
        detail: "optional → required",
      },
    ]);
  });
});

describe("formatSpecDiff", () => {
  it("renders a markdown table and additions", () => {
    const next = spec((s) => {
      delete path(s, "paths", "/zones/{id}")["post"];
      path(s, "paths")["/zones"] = { get: { responses: {} } };
    });
    const text = formatSpecDiff(diffOpenApi(spec(), next));
    expect(text).toContain("1 breaking change(s):");
    expect(text).toContain(
      "| `operation-removed` | `POST /zones/{id}` | operation gone |",
    );
    expect(text).toContain("### Added");
    expect(text).toContain("- `GET /zones`: new operation `getZones`");
    expect(formatSpecDiff({ breaking: [], changes: [] })).toBe(
      "No breaking changes.",
    );
  });

  it("renders one section per kind, in a fixed order", () => {
    const text = formatSpecDiff({
      breaking: [],
      changes: [
        { kind: "docs", location: "Zone", detail: "description updated" },
        { kind: "changed", location: "servers", detail: "a → b" },
        { kind: "added", location: "Extra", detail: "new schema" },
      ],
    });
    expect(text).toBe(
      [
        "No breaking changes.",
        "",
        "### Added",
        "",
        "- `Extra`: new schema",
        "",
        "### Changed",
        "",
        "- `servers`: a → b",
        "",
        "### Documentation",
        "",
        "- `Zone`: description updated",
      ].join("\n"),
    );
  });
});

describe("diffOpenApi — non-breaking changes are described", () => {
  const changes = (oldSpec: Json, newSpec: Json) =>
    diffOpenApi(oldSpec, newSpec).changes;

  it("a new optional parameter, a new error response, a removed error response", () => {
    const next = spec((s) => {
      getParams(s).push({
        name: "page",
        in: "query",
        required: false,
        schema: { type: "integer" },
      });
      getResponses(s)["429"] = { description: "slow down" };
      delete getResponses(s)["404"];
    });
    expect(changes(spec(), next)).toEqual([
      {
        kind: "added",
        location: "GET /zones/{id} › query parameter page",
        detail: "optional parameter, integer",
      },
      {
        kind: "removed",
        location: "GET /zones/{id} › response 404",
        detail: "error status gone",
      },
      {
        kind: "added",
        location: "GET /zones/{id} › response 429",
        detail: "new response",
      },
    ]);
    expect(diffOpenApi(spec(), next).breaking).toEqual([]);
  });

  it("enum and nullability relaxations are changes, not findings", () => {
    const next = spec((s) => {
      zoneUpdateProps(s)["Tier"] = {
        type: "string",
        enum: ["free", "pro", "max"],
      }; // input gains a value
      zoneProps(s)["Tier"] = { type: "string", enum: ["pro"] }; // output loses one
      zoneUpdateProps(s)["Region"] = { type: "string", nullable: true }; // input may be null
    });
    const diff = diffOpenApi(spec(), next);
    expect(diff.breaking).toEqual([]);
    expect(diff.changes).toEqual([
      {
        kind: "changed",
        location: "Zone.Tier",
        detail: 'no longer returns "free"',
      },
      {
        kind: "changed",
        location: "ZoneUpdate.Tier",
        detail: 'now also accepts "max"',
      },
      {
        kind: "changed",
        location: "ZoneUpdate.Region",
        detail: "may now be null",
      },
    ]);
  });

  it("description changes are collected per operation and per schema", () => {
    const next = spec((s) => {
      getOp(s)["description"] = "Fetches a zone.";
      path(getResponses(s), "404")["description"] = "No such zone.";
      getParams(s)[1]!["description"] = "More fields.";
      zone(s)["description"] = "A zone.";
      path(zoneProps(s), "Name")["description"] = "Display name.";
    });
    const diff = diffOpenApi(spec(), next);
    expect(diff.breaking).toEqual([]);
    expect(diff.changes).toEqual([
      {
        kind: "docs",
        location: "GET /zones/{id}",
        detail: "description, query parameter `verbose`, response 404 updated",
      },
      {
        kind: "docs",
        location: "Zone",
        detail: "description, property `Name` updated",
      },
    ]);
  });

  it("a shared schema reached as input and as output reports a new property once", () => {
    const shared = spec((s) => {
      path(postBody(s), "content", "application/json")["schema"] = {
        $ref: "#/components/schemas/Zone",
      };
    });
    const next = structuredClone(shared);
    zoneProps(next)["CreatedAt"] = { type: "string" };
    expect(changes(shared, next)).toEqual([
      {
        kind: "added",
        location: "Zone.CreatedAt",
        detail: "optional property, string",
      },
    ]);
  });

  it("servers and deprecation are changes", () => {
    const old = spec((s) => {
      s["servers"] = [{ url: "https://api.example.com" }];
    });
    const next = spec((s) => {
      s["servers"] = [{ url: "https://api.example.com/v2" }];
      getOp(s)["deprecated"] = true;
    });
    expect(changes(old, next)).toEqual([
      {
        kind: "changed",
        location: "servers",
        detail: "https://api.example.com → https://api.example.com/v2",
      },
      {
        kind: "changed",
        location: "GET /zones/{id}",
        detail: "`getZone` is deprecated",
      },
    ]);
  });
});
