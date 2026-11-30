import { describe, expect, it } from "vitest";
import { securityKind as frontEnd } from "../packages/openapi-effect/openapi.ts";
import { securityKind as effect3 } from "../packages/api-client-effect-runtime/src/operation.ts";
import { securityKind as effect4 } from "../packages/api-client-effect-v4-runtime/src/operation.ts";
import { securityKind as zod } from "../packages/api-client-zod-runtime/src/operation.ts";

/**
 * Which kind of credential a security scheme takes is decided in four places:
 * the generators' front end, which writes a Zod client's options from it, and
 * each runtime, which picks the alternative to send from it and cannot import
 * a generator. If they disagree, a client's type refuses a token its runtime
 * would send, or admits one refused on every call. This is the one table all
 * four are held to.
 */
const SHAPES: ReadonlyArray<readonly [string, unknown, string]> = [
  [
    "apiKey in the AccessKey header",
    { type: "apiKey", in: "header", name: "AccessKey" },
    "accessKey",
  ],
  [
    "apiKey in the Authorization header",
    { type: "apiKey", in: "header", name: "Authorization" },
    "bearerToken",
  ],
  [
    "apiKey in the authorization header, lower case",
    { type: "apiKey", in: "header", name: "authorization" },
    "bearerToken",
  ],
  [
    "apiKey in a query parameter named authorization",
    { type: "apiKey", in: "query", name: "authorization" },
    "accessKey",
  ],
  [
    "apiKey in a cookie",
    { type: "apiKey", in: "cookie", name: "session" },
    "accessKey",
  ],
  ["http bearer", { type: "http", scheme: "bearer" }, "bearerToken"],
  ["http basic", { type: "http", scheme: "basic" }, "accessKey"],
  ["http Basic, as the IANA registry spells it", {
    type: "http",
    scheme: "Basic",
  }, "accessKey"],
  // Invalid, and what an upstream document nobody validated can hold.
  ["apiKey in a header, without a name", {
    type: "apiKey",
    in: "header",
  }, "accessKey"],
  // Not in the runtimes' type, and written as `Bearer <value>` by all three.
  ["http digest", { type: "http", scheme: "digest" }, "bearerToken"],
  ["oauth2", { type: "oauth2", flows: {} }, "bearerToken"],
  [
    "openIdConnect",
    { type: "openIdConnect", openIdConnectUrl: "https://example.test" },
    "bearerToken",
  ],
];

// Each classifier takes its own package's scheme type; the table is held as
// data so that one row can be a shape none of those types spells.
const CLASSIFIERS: ReadonlyArray<
  readonly [string, (scheme: never) => string]
> = [
  ["openapi-effect front end", frontEnd],
  ["Effect 3 runtime", effect3],
  ["Effect 4 runtime", effect4],
  ["Zod runtime", zod],
];

describe.each(CLASSIFIERS)("securityKind, %s", (_, classify) => {
  it.each(SHAPES)("%s", (_, scheme, kind) => {
    expect(classify(scheme as never)).toBe(kind);
  });
});
