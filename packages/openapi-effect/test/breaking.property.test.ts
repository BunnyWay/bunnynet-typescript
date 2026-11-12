import { describe, expect, it } from "vitest";
import fc from "fast-check";
import { diffOpenApi } from "../src/breaking.ts";
import { type Json, path } from "./helpers/json.ts";

const ident = fc.stringMatching(/^[a-z][a-zA-Z0-9]{0,8}$/);
const scalar = fc.constantFrom({ type: "string" }, { type: "integer" }, {
  type: "number",
}, { type: "boolean" });

/** An object schema with a few properties, some required. */
const objectSchema = fc
  .dictionary(ident, scalar, { minKeys: 1, maxKeys: 5 })
  .chain((properties) =>
    fc.subarray(Object.keys(properties)).map((required) => ({
      type: "object",
      properties,
      required,
    }))
  );

/** A spec with N operations, each with a JSON request body and a JSON 200 body (both inline schemas). */
const spec = fc
  .array(
    fc.record({
      path: ident.map((p) => `/${p}`),
      method: fc.constantFrom("get", "post", "put", "delete"),
      request: objectSchema,
      response: objectSchema,
    }),
    { minLength: 1, maxLength: 6 },
  )
  .map((ops): Json => {
    const paths: Json = {};
    for (const op of ops) {
      const item = (paths[op.path] ??= {}) as Json;
      item[op.method] = {
        operationId: `${op.method}${op.path.slice(1)}`,
        requestBody: {
          content: { "application/json": { schema: op.request } },
        },
        responses: {
          "200": { content: { "application/json": { schema: op.response } } },
        },
      };
    }
    return { openapi: "3.0.3", info: { title: "t", version: "1.0.0" }, paths };
  });

const operations = (s: Json): Array<[string, string]> =>
  Object.entries(s["paths"] as Json).flatMap(([p, item]) =>
    Object.keys(item as Json).map((m): [string, string] => [p, m])
  );

const requestProps = (s: Json, p: string, m: string) =>
  path(
    s,
    "paths",
    p,
    m,
    "requestBody",
    "content",
    "application/json",
    "schema",
    "properties",
  );
const responseProps = (s: Json, p: string, m: string) =>
  path(
    s,
    "paths",
    p,
    m,
    "responses",
    "200",
    "content",
    "application/json",
    "schema",
    "properties",
  );

describe("diffOpenApi (property)", () => {
  it("a document never breaks against itself", () => {
    fc.assert(
      fc.property(spec, (s) => {
        expect(diffOpenApi(s, s).breaking).toEqual([]);
      }),
    );
  });

  it("purely additive edits never break: a new operation, a new optional request property, a new response property", () => {
    fc.assert(
      fc.property(spec, ident, (s, name) => {
        const next = structuredClone(s);
        (next["paths"] as Json)[`/${name}New`] = {
          get: { responses: { "200": { description: "ok" } } },
        };
        for (const [p, m] of operations(s)) {
          requestProps(next, p, m)[`${name}Opt`] = { type: "string" };
          responseProps(next, p, m)[`${name}Out`] = { type: "string" };
        }
        const diff = diffOpenApi(s, next);
        expect(diff.breaking).toEqual([]);
        expect(diff.changes).toContainEqual({
          kind: "added",
          location: `GET /${name}New`,
          detail: `new operation \`get${name[0]!.toUpperCase()}${
            name.slice(1)
          }New\``,
        });
      }),
    );
  });

  it("removing any one operation is reported as exactly that removal", () => {
    fc.assert(
      fc.property(
        spec.chain((s) =>
          fc.constantFrom(...operations(s)).map((victim) => ({ s, victim }))
        ),
        ({ s, victim: [p, m] }) => {
          const next = structuredClone(s);
          delete path(next, "paths", p)[m];
          expect(diffOpenApi(s, next).breaking).toEqual([
            {
              rule: "operation-removed",
              location: `${m.toUpperCase()} ${p}`,
              detail: "operation gone",
            },
          ]);
        },
      ),
    );
  });

  it("removing a response property always breaks, and the finding points at it", () => {
    fc.assert(
      fc.property(
        spec.chain((s) =>
          fc.constantFrom(...operations(s)).map((target) => ({ s, target }))
        ),
        ({ s, target: [p, m] }) => {
          const next = structuredClone(s);
          const props = responseProps(next, p, m);
          const [name] = Object.keys(props);
          delete props[name!];
          const findings = diffOpenApi(s, next).breaking;
          expect(
            findings.some((f) =>
              f.rule === "property-removed" && f.location.endsWith(`.${name}`)
            ),
          ).toBe(true);
        },
      ),
    );
  });
});
