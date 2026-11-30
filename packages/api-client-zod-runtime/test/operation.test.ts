import { describe, expect, it } from "vitest";
import { z } from "zod";
import {
  BunnyCredentialsError,
  BunnyDecodeError,
  BunnyInputError,
  BunnyRequestError,
  BunnyResponseError,
  BunnyUnexpectedStatusError,
  type ClientContext,
  createContext,
  executeOperation,
  type OperationDescriptor,
  type ResponseSpec,
} from "../mod.ts";

type Seen = { url: string; init: RequestInit };

/** Records the outgoing request and answers with a canned Response. */
const stubFetch = (reply: (seen: Seen) => Response | Promise<Response>) => {
  const seen: Seen[] = [];
  const fetchImpl: typeof fetch = (input, init = {}) => {
    const s = { url: String(input), init };
    seen.push(s);
    return Promise.resolve(reply(s));
  };
  return { fetch: fetchImpl, seen };
};

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

const header = (init: RequestInit, name: string) =>
  new Headers(init.headers).get(name) ?? undefined;

const Zone = z.object({ Id: z.number(), Name: z.string() });
const ApiError = z.object({ ErrorKey: z.string() });

const getZone = {
  name: "getZone",
  method: "GET",
  path: "/pullzone/{id}",
  baseUrl: "https://api.example.test",
  security: { type: "apiKey", in: "header", name: "AccessKey" },
  input: z.object({
    path: z.object({ id: z.number() }),
    query: z.object({ tags: z.array(z.string()).optional() }).optional(),
  }),
  success: { 200: { schema: Zone, kind: "json" } },
  error: { 404: { schema: ApiError, kind: "json" } },
} as const satisfies OperationDescriptor<
  { 200: { schema: typeof Zone; kind: "json" } },
  { 404: { schema: typeof ApiError; kind: "json" } }
>;

const ctxWith = (
  fetchImpl: typeof fetch,
  options: Omit<ClientContext["options"], "fetch" | "accessKey"> = {},
): ClientContext =>
  createContext({ accessKey: "secret-key", fetch: fetchImpl, ...options });

const outcome = <A>(p: Promise<A>) =>
  p.then((value) => ({ ok: true as const, value }), (error: unknown) => ({
    ok: false as const,
    error,
  }));

describe("executeOperation", () => {
  it("builds the URL from path + query params, sets the API key header, decodes the success body", async () => {
    const { fetch, seen } = stubFetch(() => json(200, { Id: 7, Name: "zone" }));
    const result = await executeOperation(ctxWith(fetch), getZone, {
      path: { id: 7 },
      query: { tags: ["a", "b"] },
    });
    expect(result).toEqual({ status: 200, value: { Id: 7, Name: "zone" } });
    expect(seen).toHaveLength(1);
    expect(seen[0]!.init.method).toBe("GET");
    expect(seen[0]!.url).toBe(
      "https://api.example.test/pullzone/7?tags=a&tags=b",
    );
    expect(header(seen[0]!.init, "accesskey")).toBe("secret-key");
  });

  it("ClientOptions.baseUrl overrides the spec's server URL", async () => {
    const { fetch, seen } = stubFetch(() => json(200, { Id: 1, Name: "x" }));
    await executeOperation(
      ctxWith(fetch, { baseUrl: "https://staging.example.test/api/" }),
      getZone,
      { path: { id: 1 } },
    );
    expect(seen[0]!.url).toBe("https://staging.example.test/api/pullzone/1");
  });

  it("rejects with a typed BunnyResponseError for a documented error status", async () => {
    const { fetch } = stubFetch(() =>
      json(404, { ErrorKey: "pullzone.not_found" })
    );
    const result = await outcome(
      executeOperation(ctxWith(fetch), getZone, { path: { id: 404 } }),
    );
    expect(result.ok).toBe(false);
    const error = (result as { error: unknown }).error;
    expect(error).toBeInstanceOf(BunnyResponseError);
    expect((error as BunnyResponseError).response).toEqual({
      status: 404,
      value: { ErrorKey: "pullzone.not_found" },
    });
    expect((error as BunnyResponseError).message).toBe("getZone: HTTP 404");
  });

  it("rejects with BunnyUnexpectedStatusError for an undocumented status, carrying the parsed body", async () => {
    const { fetch } = stubFetch(() => json(503, { Message: "down" }));
    const result = await outcome(
      executeOperation(ctxWith(fetch), getZone, { path: { id: 1 } }),
    );
    const error = (result as { error: unknown }).error;
    expect(error).toBeInstanceOf(BunnyUnexpectedStatusError);
    expect((error as BunnyUnexpectedStatusError).status).toBe(503);
    expect((error as BunnyUnexpectedStatusError).body).toEqual({
      Message: "down",
    });
  });

  it("rejects with BunnyDecodeError when a documented status carries a body the schema rejects (spec drift)", async () => {
    const { fetch } = stubFetch(() =>
      json(200, { Id: "not-a-number", Name: "x" })
    );
    const result = await outcome(
      executeOperation(ctxWith(fetch), getZone, { path: { id: 1 } }),
    );
    const error = (result as { error: unknown }).error;
    expect(error).toBeInstanceOf(BunnyDecodeError);
    expect((error as BunnyDecodeError).status).toBe(200);
    expect((error as BunnyDecodeError).cause).toBeInstanceOf(z.ZodError);
  });

  it("rejects with BunnyInputError before sending anything when the input is invalid", async () => {
    const { fetch, seen } = stubFetch(() => json(200, {}));
    const result = await outcome(
      executeOperation(ctxWith(fetch), getZone, { path: { id: "nope" } }),
    );
    expect((result as { error: unknown }).error).toBeInstanceOf(
      BunnyInputError,
    );
    expect(seen).toHaveLength(0);
  });

  it("rejects with BunnyRequestError when fetch itself fails, without the credential in the message", async () => {
    const { fetch } = stubFetch(() => {
      throw new TypeError("fetch failed");
    });
    const result = await outcome(
      executeOperation(ctxWith(fetch), getZone, { path: { id: 1 } }),
    );
    const error = (result as { error: unknown }).error;
    expect(error).toBeInstanceOf(BunnyRequestError);
    expect((error as BunnyRequestError).message).toBe(
      "getZone: GET https://api.example.test/pullzone/1 failed — fetch failed",
    );
    expect(JSON.stringify(error)).not.toContain("secret-key");
  });

  it("redacts an API key that travels in the query from the request error", async () => {
    const { fetch } = stubFetch(() => {
      throw new TypeError("fetch failed");
    });
    const op = {
      ...getZone,
      security: { type: "apiKey", in: "query", name: "key" },
    } as const;
    const result = await outcome(
      executeOperation(ctxWith(fetch), op, { path: { id: 1 } }),
    );
    const error = (result as { error: unknown }).error as BunnyRequestError;
    expect(error.url).toBe(
      "https://api.example.test/pullzone/1?key=%3Credacted%3E",
    );
    expect(error.message).not.toContain("secret-key");
  });

  it("sends a JSON body with the right content type and reads an empty response", async () => {
    const { fetch, seen } = stubFetch(() =>
      new Response(null, { status: 204 })
    );
    const createZone = {
      name: "createZone",
      method: "POST",
      path: "/pullzone",
      baseUrl: "https://api.example.test",
      input: z.object({ body: z.object({ Name: z.string() }) }),
      contentType: "application/json",
      success: { 204: { schema: z.undefined(), kind: "empty" } },
    } as const satisfies OperationDescriptor<
      { 204: { schema: z.ZodUndefined; kind: "empty" } }
    >;
    const result = await executeOperation(ctxWith(fetch), createZone, {
      body: { Name: "n" },
    });
    expect(result).toEqual({ status: 204, value: undefined });
    expect(header(seen[0]!.init, "content-type")).toBe("application/json");
    expect(seen[0]!.init.body).toBe('{"Name":"n"}');
  });

  it("encodes Date inputs through a codec and decodes them back on the way out", async () => {
    const DateTime = z.codec(z.string(), z.date(), {
      decode: (s) => new Date(s),
      encode: (d) => d.toISOString(),
    });
    const { fetch, seen } = stubFetch(() =>
      json(200, { at: "2026-01-01T00:00:00.000Z" })
    );
    const op = {
      name: "stats",
      method: "GET",
      path: "/stats",
      baseUrl: "https://api.example.test",
      input: z.object({ query: z.object({ from: DateTime }) }),
      success: {
        200: { schema: z.object({ at: DateTime }), kind: "json" },
      },
    } as const satisfies OperationDescriptor<
      { 200: { schema: z.ZodObject<{ at: typeof DateTime }>; kind: "json" } }
    >;
    const result = await executeOperation(ctxWith(fetch), op, {
      query: { from: new Date("2026-02-03T04:05:06.000Z") },
    });
    expect(seen[0]!.url).toBe(
      "https://api.example.test/stats?from=2026-02-03T04%3A05%3A06.000Z",
    );
    expect(result.value.at).toBeInstanceOf(Date);
    expect(result.value.at.toISOString()).toBe("2026-01-01T00:00:00.000Z");
  });

  it("encodes a basic credential as base64 user:password and a cookie key as a Cookie header", async () => {
    const { fetch, seen } = stubFetch(() => json(200, { Id: 1, Name: "x" }));
    const basic = {
      ...getZone,
      security: { type: "http", scheme: "basic" },
    } as const;
    const cookie = {
      ...getZone,
      security: { type: "apiKey", in: "cookie", name: "session" },
    } as const;
    const ctx = createContext({ accessKey: "user:pässword", fetch });
    await executeOperation(ctx, basic, { path: { id: 1 } });
    await executeOperation(ctx, cookie, { path: { id: 1 } });
    expect(header(seen[0]!.init, "authorization")).toBe(
      `Basic ${Buffer.from("user:pässword", "utf8").toString("base64")}`,
    );
    expect(header(seen[1]!.init, "cookie")).toBe(
      "session=user%3Ap%C3%A4ssword",
    );
    expect(header(seen[1]!.init, "session")).toBeUndefined();
  });

  it("sends an octet-stream body as bytes, or as the text itself for a string, never as JSON", async () => {
    const { fetch, seen } = stubFetch(() =>
      new Response(null, { status: 201 })
    );
    const upload = {
      name: "upload",
      method: "PUT",
      path: "/files/{name}",
      baseUrl: "https://api.example.test",
      contentType: "application/octet-stream",
      input: z.object({
        path: z.object({ name: z.string() }),
        body: z.union([z.instanceof(Uint8Array), z.string()]),
      }),
      success: { 201: { schema: z.undefined(), kind: "empty" } },
      error: {},
    } as const satisfies OperationDescriptor<
      { 201: { schema: z.ZodUndefined; kind: "empty" } },
      Record<never, never>
    >;
    const ctx = ctxWith(fetch);
    await executeOperation(ctx, upload, {
      path: { name: "a" },
      body: new Uint8Array([1, 2, 3]),
    });
    await executeOperation(ctx, upload, {
      path: { name: "b" },
      body: 'line 1\nline "2"',
    });
    expect(Array.from(new Uint8Array(seen[0]!.init.body as ArrayBuffer)))
      .toEqual([1, 2, 3]);
    expect(seen[1]!.init.body).toBe('line 1\nline "2"');
    expect(header(seen[1]!.init, "content-type")).toBe(
      "application/octet-stream",
    );
  });

  it("rejects with BunnyCredentialsError when an authenticated operation is called without a credential", async () => {
    const { fetch, seen } = stubFetch(() => json(200, {}));
    const ctx = createContext({ fetch });
    const result = await outcome(
      executeOperation(ctx, getZone, { path: { id: 1 } }),
    );
    const error = (result as { error: unknown }).error;
    expect(error).toBeInstanceOf(BunnyCredentialsError);
    expect((error as BunnyCredentialsError).reason).toBe("none");
    expect(String(error)).toContain("needs an API key");
    expect(seen).toHaveLength(0);
  });
});

/**
 * An error status the spec declares without content. A generated client
 * types it `z.unknown()`; one generated before that carries `z.undefined()`.
 */
describe("an error status declared without content", () => {
  const withEmptyErrors = <S extends z.ZodType>(schema: S) => ({
    ...getZone,
    success: {
      200: { schema: Zone, kind: "json" },
      204: { schema: z.undefined(), kind: "empty" },
    },
    error: {
      404: { schema: ApiError, kind: "json" },
      500: { schema, kind: "empty" },
    },
  } as const);
  const current = withEmptyErrors(z.unknown());
  const old = withEmptyErrors(z.undefined());

  const failure = async <
    S extends ResponseSpec,
    E extends ResponseSpec | undefined,
  >(
    op: OperationDescriptor<S, E>,
    reply: Response,
  ) => {
    const { fetch } = stubFetch(() => reply);
    const result = await outcome(
      executeOperation(ctxWith(fetch), op, { path: { id: 1 } }),
    );
    return (result as { error: unknown }).error;
  };

  it("carries a JSON body, parsed, in value", async () => {
    const error = await failure(
      current,
      json(500, { Message: "Database is down for maintenance." }),
    );
    expect(error).toBeInstanceOf(BunnyResponseError);
    expect((error as BunnyResponseError).response).toEqual({
      status: 500,
      value: { Message: "Database is down for maintenance." },
    });
  });

  it("carries undefined when the body is empty", async () => {
    const error = await failure(current, new Response(null, { status: 500 }));
    expect((error as BunnyResponseError).response).toEqual({
      status: 500,
      value: undefined,
    });
  });

  it("carries a body that is not JSON as its text", async () => {
    const error = await failure(
      current,
      new Response("upstream timeout", {
        status: 500,
        headers: { "content-type": "text/plain" },
      }),
    );
    expect((error as BunnyResponseError).response).toEqual({
      status: 500,
      value: "upstream timeout",
    });
  });

  it("drops the body, not the error, on a client typed z.undefined()", async () => {
    const error = await failure(old, json(500, { Message: "down" }));
    expect(error).toBeInstanceOf(BunnyResponseError);
    expect((error as BunnyResponseError).response).toEqual({
      status: 500,
      value: undefined,
    });
  });

  it("carries undefined for an empty body on a client typed z.undefined()", async () => {
    const error = await failure(old, new Response(null, { status: 500 }));
    expect((error as BunnyResponseError).response).toEqual({
      status: 500,
      value: undefined,
    });
  });

  it("leaves a typed error status that fails its schema a BunnyDecodeError", async () => {
    const error = await failure(current, json(404, { ErrorKey: 7 }));
    expect(error).toBeInstanceOf(BunnyDecodeError);
    expect((error as BunnyDecodeError).status).toBe(404);
  });

  it("leaves a success declared without content undefined", async () => {
    const { fetch } = stubFetch(() => new Response(null, { status: 204 }));
    const result = await executeOperation(ctxWith(fetch), current, {
      path: { id: 1 },
    });
    expect(result).toEqual({ status: 204, value: undefined });
  });
});
