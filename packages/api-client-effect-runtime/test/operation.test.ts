import { describe, expect, it } from "vitest";
import { Effect, Either, Layer, Redacted, Schema } from "effect";
import {
  HttpClient,
  HttpClientRequest,
  HttpClientResponse,
} from "@effect/platform";
import {
  type BunnyClientError,
  BunnyCredentials,
  BunnyCredentialsError,
  type BunnyCredentialsShape,
  BunnyDecodeError,
  BunnyInputError,
  BunnyResponseError,
  BunnyUnexpectedStatusError,
  type ClientContext,
  executeOperation,
  type OperationDescriptor,
  type ResponseSpec,
} from "../mod.ts";

/** Records the outgoing request and answers with a canned Response. */
const stubHttp = (
  reply: (req: HttpClientRequest.HttpClientRequest) => Response,
) => {
  const seen: HttpClientRequest.HttpClientRequest[] = [];
  const client = HttpClient.make((request) =>
    Effect.sync(() => {
      seen.push(request);
      return HttpClientResponse.fromWeb(request, reply(request));
    })
  );
  return { client, seen };
};

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

const Zone = Schema.Struct({ Id: Schema.Number, Name: Schema.String });
const ApiError = Schema.Struct({ ErrorKey: Schema.String });

const getZone = {
  name: "getZone",
  method: "GET",
  path: "/pullzone/{id}",
  baseUrl: "https://api.example.test",
  security: { type: "apiKey", in: "header", name: "AccessKey" },
  input: Schema.Struct({
    path: Schema.Struct({ id: Schema.Number }),
    query: Schema.optional(
      Schema.Struct({ tags: Schema.optional(Schema.Array(Schema.String)) }),
    ),
  }),
  success: { 200: { schema: Zone, kind: "json" } },
  error: { 404: { schema: ApiError, kind: "json" } },
} as const satisfies OperationDescriptor<
  { 200: { schema: typeof Zone; kind: "json" } },
  { 404: { schema: typeof ApiError; kind: "json" } }
>;

const ctxWith = (
  http: HttpClient.HttpClient,
  options: ClientContext["options"] = {},
): ClientContext => ({
  http,
  credentials: { accessKey: Redacted.make("secret-key") },
  options,
});

/** The secret a credential holds, whichever kind it is. */
const reveal = (credentials: BunnyCredentialsShape): string =>
  Redacted.value(credentials.accessKey ?? credentials.bearerToken);

const run = <A, E>(effect: Effect.Effect<A, E, never>) =>
  Effect.runPromise(Effect.either(effect));

describe("executeOperation", () => {
  it("builds the URL from path + query params, sets the API key header, decodes the success body", async () => {
    const { client, seen } = stubHttp(() => json(200, { Id: 7, Name: "zone" }));
    const result = await run(
      executeOperation(ctxWith(client), getZone, {
        path: { id: 7 },
        query: { tags: ["a", "b"] },
      }),
    );
    expect(result).toEqual(
      Either.right({ status: 200, value: { Id: 7, Name: "zone" } }),
    );
    expect(seen).toHaveLength(1);
    expect(seen[0].method).toBe("GET");
    expect(seen[0].url).toBe("https://api.example.test/pullzone/7");
    expect(seen[0].urlParams).toEqual([["tags", "a"], ["tags", "b"]]);
    expect(seen[0].headers["accesskey"]).toBe("secret-key");
  });

  it("ClientOptions.baseUrl overrides the spec's server URL", async () => {
    const { client, seen } = stubHttp(() => json(200, { Id: 1, Name: "x" }));
    await run(
      executeOperation(
        ctxWith(client, { baseUrl: "https://staging.example.test/api/" }),
        getZone,
        {
          path: { id: 1 },
        },
      ),
    );
    expect(seen[0].url).toBe("https://staging.example.test/api/pullzone/1");
  });

  it("fails with a typed BunnyResponseError for a documented error status", async () => {
    const { client } = stubHttp(() =>
      json(404, { ErrorKey: "pullzone.not_found" })
    );
    const result = await run(
      executeOperation(ctxWith(client), getZone, { path: { id: 404 } }),
    );
    expect(Either.isLeft(result)).toBe(true);
    const error = (result as Either.Left<unknown, never>).left;
    expect(error).toBeInstanceOf(BunnyResponseError);
    expect((error as BunnyResponseError).response).toEqual({
      status: 404,
      value: { ErrorKey: "pullzone.not_found" },
    });
  });

  it("fails with BunnyUnexpectedStatusError for an undocumented status, carrying the parsed body", async () => {
    const { client } = stubHttp(() => json(503, { Message: "down" }));
    const result = await run(
      executeOperation(ctxWith(client), getZone, { path: { id: 1 } }),
    );
    const error = (result as Either.Left<unknown, never>).left;
    expect(error).toBeInstanceOf(BunnyUnexpectedStatusError);
    expect((error as BunnyUnexpectedStatusError).status).toBe(503);
    expect((error as BunnyUnexpectedStatusError).body).toEqual({
      Message: "down",
    });
  });

  it("fails with BunnyDecodeError when a documented status carries a body the schema rejects (spec drift)", async () => {
    const { client } = stubHttp(() =>
      json(200, { Id: "not-a-number", Name: "x" })
    );
    const result = await run(
      executeOperation(ctxWith(client), getZone, { path: { id: 1 } }),
    );
    const error = (result as Either.Left<unknown, never>).left;
    expect(error).toBeInstanceOf(BunnyDecodeError);
    expect((error as BunnyDecodeError).status).toBe(200);
  });

  it("fails with BunnyInputError before sending anything when the input is invalid", async () => {
    const { client, seen } = stubHttp(() => json(200, {}));
    const result = await run(
      executeOperation(ctxWith(client), getZone, { path: { id: "nope" } }),
    );
    expect((result as Either.Left<unknown, never>).left).toBeInstanceOf(
      BunnyInputError,
    );
    expect(seen).toHaveLength(0);
  });

  it("sends a JSON body with the right content type and reads an empty response", async () => {
    const { client, seen } = stubHttp(() =>
      new Response(null, { status: 204 })
    );
    const createZone = {
      name: "createZone",
      method: "POST",
      path: "/pullzone",
      baseUrl: "https://api.example.test",
      input: Schema.Struct({ body: Schema.Struct({ Name: Schema.String }) }),
      contentType: "application/json",
      success: { 204: { schema: Schema.Undefined, kind: "empty" } },
    } as const satisfies OperationDescriptor<
      { 204: { schema: typeof Schema.Undefined; kind: "empty" } }
    >;
    const result = await run(
      executeOperation(ctxWith(client), createZone, { body: { Name: "n" } }),
    );
    expect(result).toEqual(Either.right({ status: 204, value: undefined }));
    expect(seen[0].headers["content-type"]).toBe("application/json");
    const body = seen[0].body;
    expect(body._tag).toBe("Uint8Array");
    expect(new TextDecoder().decode((body as { body: Uint8Array }).body)).toBe(
      '{"Name":"n"}',
    );
  });

  it("encodes a basic credential as base64 user:password and a cookie key as a Cookie header", async () => {
    const { client, seen } = stubHttp(() => json(200, { Id: 1, Name: "x" }));
    const basic = {
      ...getZone,
      security: { type: "http", scheme: "basic" },
    } as const;
    const cookie = {
      ...getZone,
      security: { type: "apiKey", in: "cookie", name: "session" },
    } as const;
    const ctx: ClientContext = {
      ...ctxWith(client),
      credentials: { accessKey: Redacted.make("user:pässword") },
    };
    await run(executeOperation(ctx, basic, { path: { id: 1 } }));
    await run(executeOperation(ctx, cookie, { path: { id: 1 } }));
    expect(seen[0]!.headers["authorization"]).toBe(
      `Basic ${Buffer.from("user:pässword", "utf8").toString("base64")}`,
    );
    expect(seen[1]!.headers["cookie"]).toBe("session=user%3Ap%C3%A4ssword");
    expect(seen[1]!.headers["session"]).toBeUndefined();
  });

  it("sends an octet-stream body as bytes, or as the text itself for a string, never as JSON", async () => {
    const { client, seen } = stubHttp(() =>
      new Response(null, { status: 201 })
    );
    const upload = {
      name: "upload",
      method: "PUT",
      path: "/files/{name}",
      baseUrl: "https://api.example.test",
      contentType: "application/octet-stream",
      input: Schema.Struct({
        path: Schema.Struct({ name: Schema.String }),
        body: Schema.Union(Schema.Uint8ArrayFromSelf, Schema.String),
      }),
      success: { 201: { schema: Schema.Undefined, kind: "empty" } },
      error: {},
    } as const satisfies OperationDescriptor<
      { 201: { schema: typeof Schema.Undefined; kind: "empty" } },
      Record<never, never>
    >;
    const ctx = ctxWith(client);
    await run(executeOperation(ctx, upload, {
      path: { name: "a" },
      body: new Uint8Array([1, 2, 3]),
    }));
    await run(executeOperation(ctx, upload, {
      path: { name: "b" },
      body: 'line 1\nline "2"',
    }));
    const bodyOf = (i: number) => seen[i]!.body;
    expect(bodyOf(0)._tag).toBe("Uint8Array");
    expect(
      Array.from((bodyOf(0) as { body: Uint8Array }).body),
    ).toEqual([1, 2, 3]);
    const text = bodyOf(1) as { body: Uint8Array; contentType: string };
    expect(new TextDecoder().decode(text.body)).toBe('line 1\nline "2"');
    expect(text.contentType).toBe("application/octet-stream");
  });

  it("never reveals the credential through stringification of the context", () => {
    const ctx = ctxWith(stubHttp(() => json(200, {})).client);
    expect(JSON.stringify(ctx.credentials)).not.toContain("secret-key");
    expect(String(ctx.credentials.accessKey)).not.toContain("secret-key");
  });
});

describe("BunnyClientError", () => {
  it("is matched exhaustively by _tag, BunnyCredentialsError included", () => {
    const tagOf = (error: BunnyClientError): string => {
      switch (error._tag) {
        case "BunnyInputError":
        case "BunnyCredentialsError":
        case "BunnyDecodeError":
        case "BunnyUnexpectedStatusError":
        case "RequestError":
        case "ResponseError":
          return error._tag;
        default: {
          // A member added to the union stops this from compiling.
          const unhandled: never = error;
          return unhandled;
        }
      }
    };
    const refused = new BunnyCredentialsError({
      operation: "getZone",
      reason: "kind",
      held: ["bearerToken"],
      accepted: ["accessKey"],
    });
    expect(tagOf(refused)).toBe("BunnyCredentialsError");
  });

  it("BunnyCredentialsError names the operation and the reason in words", () => {
    const messageOf = (
      reason: BunnyCredentialsError["reason"],
      held: BunnyCredentialsError["held"],
    ) =>
      new BunnyCredentialsError({
        operation: "getZone",
        reason,
        held,
        accepted: ["accessKey"],
      }).message;
    expect(messageOf("kind", ["bearerToken"])).toBe(
      "getZone: wrong kind of credential — the client holds a token and the operation accepts an API key only",
    );
    expect(messageOf("none", [])).toBe(
      "getZone: no credential — the operation needs an API key and the client holds none",
    );
    expect(messageOf("both", ["accessKey", "bearerToken"])).toBe(
      "getZone: two credentials — the client holds an API key and a token, and authenticates with one",
    );
  });
});

/**
 * An error status the spec declares without content. A generated client
 * types it `Schema.Unknown`; one generated before that carries
 * `Schema.Undefined`.
 */
describe("an error status declared without content", () => {
  const withEmptyErrors = <S extends Schema.Schema.AnyNoContext>(
    schema: S,
  ) => ({
    ...getZone,
    success: {
      200: { schema: Zone, kind: "json" },
      204: { schema: Schema.Undefined, kind: "empty" },
    },
    error: {
      404: { schema: ApiError, kind: "json" },
      500: { schema, kind: "empty" },
    },
  } as const);
  const current = withEmptyErrors(Schema.Unknown);
  const old = withEmptyErrors(Schema.Undefined);

  const failure = async <
    S extends ResponseSpec,
    E extends ResponseSpec | undefined,
  >(
    op: OperationDescriptor<S, E>,
    reply: Response,
  ) => {
    const { client } = stubHttp(() => reply);
    const result = await run(
      executeOperation(ctxWith(client), op, { path: { id: 1 } }),
    );
    return (result as Either.Left<unknown, never>).left;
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

  it("drops the body, not the error, on a client typed Schema.Undefined", async () => {
    const error = await failure(old, json(500, { Message: "down" }));
    expect(error).toBeInstanceOf(BunnyResponseError);
    expect((error as BunnyResponseError).response).toEqual({
      status: 500,
      value: undefined,
    });
  });

  it("carries undefined for an empty body on a client typed Schema.Undefined", async () => {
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
    const { client } = stubHttp(() => new Response(null, { status: 204 }));
    const result = await run(
      executeOperation(ctxWith(client), current, { path: { id: 1 } }),
    );
    expect(result).toEqual(Either.right({ status: 204, value: undefined }));
  });
});

describe("BunnyCredentials", () => {
  it("layer() wraps a raw string in Redacted; fromEnv() reads configuration", async () => {
    const fromLayer = await Effect.runPromise(
      Effect.map(BunnyCredentials, reveal).pipe(
        Effect.provide(BunnyCredentials.layer("abc")),
      ),
    );
    expect(fromLayer).toBe("abc");
    process.env["BUNNYNET_TEST_KEY"] = "from-env";
    const fromEnv = await Effect.runPromise(
      Effect.map(BunnyCredentials, reveal).pipe(
        Effect.provide(BunnyCredentials.fromEnv("BUNNYNET_TEST_KEY")),
      ),
    );
    expect(fromEnv).toBe("from-env");
    delete process.env["BUNNYNET_TEST_KEY"];
    void Layer;
  });

  it("layer() and fromEnv() hold an accessKey, bearer() a bearerToken, each as given or wrapped", async () => {
    const held = (layer: Layer.Layer<BunnyCredentials>) =>
      Effect.runPromise(BunnyCredentials.pipe(Effect.provide(layer)));
    const key = await held(BunnyCredentials.layer("abc"));
    expect(key.bearerToken).toBeUndefined();
    expect(reveal(key)).toBe("abc");
    const token = await held(BunnyCredentials.bearer("tok"));
    expect(token.accessKey).toBeUndefined();
    expect(Redacted.isRedacted(token.bearerToken)).toBe(true);
    expect(reveal(token)).toBe("tok");
    const wrapped = Redacted.make("tok-2");
    expect((await held(BunnyCredentials.bearer(wrapped))).bearerToken).toBe(
      wrapped,
    );
    expect(JSON.stringify(token)).not.toContain("tok");
  });

  it("two credentials layers merged resolve to the later one", async () => {
    const merged = Layer.merge(
      BunnyCredentials.layer("abc"),
      BunnyCredentials.bearer("tok"),
    );
    const held = await Effect.runPromise(
      BunnyCredentials.pipe(Effect.provide(merged)),
    );
    expect(held.accessKey).toBeUndefined();
    expect(reveal(held)).toBe("tok");
  });
});

describe("BunnyCredentials.fromEnv() without a name", () => {
  const read = () =>
    Effect.runPromise(
      Effect.map(BunnyCredentials, reveal).pipe(
        Effect.provide(BunnyCredentials.fromEnv()),
      ),
    );
  const saved = {
    current: process.env["BUNNYNET_API_KEY"],
    legacy: process.env["BUNNY_API_KEY"],
  };
  const restore = () => {
    for (
      const [name, value] of [
        ["BUNNYNET_API_KEY", saved.current],
        ["BUNNY_API_KEY", saved.legacy],
      ] as const
    ) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  };

  it("reads BUNNYNET_API_KEY first", async () => {
    try {
      process.env["BUNNYNET_API_KEY"] = "current";
      process.env["BUNNY_API_KEY"] = "legacy";
      expect(await read()).toBe("current");
    } finally {
      restore();
    }
  });

  it("falls back to the deprecated BUNNY_API_KEY", async () => {
    try {
      delete process.env["BUNNYNET_API_KEY"];
      process.env["BUNNY_API_KEY"] = "legacy";
      expect(await read()).toBe("legacy");
    } finally {
      restore();
    }
  });

  it("fails when neither is set", async () => {
    try {
      delete process.env["BUNNYNET_API_KEY"];
      delete process.env["BUNNY_API_KEY"];
      await expect(read()).rejects.toThrow();
    } finally {
      restore();
    }
  });
});
