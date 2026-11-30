import { describe, expect, it } from "vitest";
import {
  Cause,
  Context,
  Effect,
  Exit,
  Layer,
  Redacted,
  Result,
  Schema,
  Tracer,
} from "effect";
import { HttpClient, HttpClientError, HttpClientResponse } from "effect/http";
import {
  BunnyCredentials,
  BunnyCredentialsError,
  type BunnyCredentialsShape,
  BunnyInputError,
  type ClientContext,
  executeOperation,
  type OperationDescriptor,
  securityKind,
  type SecurityScheme,
} from "../mod.ts";
import {
  serviceContract,
  stubHttpClient,
  type TestTransport,
} from "../src/testing.ts";

/**
 * Which alternative a credential is sent with, and when it is refused. The
 * renderings and the spans are pinned in `effect4.semantics.test.ts`.
 */
const KEY = "stub-secret-key-7b3e";
/** Not shaped like a JWT, so nothing can treat it as one. */
const TOKEN = "stub-token-5c2d";

const keyScheme = { type: "apiKey", in: "header", name: "AccessKey" } as const;
const tokenScheme = {
  type: "apiKey",
  in: "header",
  name: "Authorization",
} as const;

const Zone = Schema.Struct({ Id: Schema.Int, Name: Schema.String });
type ZoneOp = OperationDescriptor<
  { 200: { schema: typeof Zone; kind: "json" } }
>;
const publicOp = {
  name: "getZone",
  method: "GET",
  path: "/zones/{id}",
  baseUrl: "https://api.example.test",
  input: Schema.Struct({ path: Schema.Struct({ id: Schema.Int }) }),
  success: { 200: { schema: Zone, kind: "json" } },
} as const satisfies ZoneOp;
/** Takes the key or a token, as the generator emits it. */
const keyOrToken = {
  ...publicOp,
  security: keyScheme,
  securityAlternatives: [keyScheme, tokenScheme],
} as const satisfies ZoneOp;
/** Takes the key only: `security` alone, as every published client has it. */
const keyOnly = { ...publicOp, security: keyScheme } as const satisfies ZoneOp;
const withScheme = (security: SecurityScheme): ZoneOp => ({
  ...publicOp,
  security,
});

const key: BunnyCredentialsShape = { accessKey: Redacted.make(KEY) };
const token: BunnyCredentialsShape = { bearerToken: Redacted.make(TOKEN) };
// What the types forbid and a cast or a JavaScript caller still builds.
const both = {
  accessKey: Redacted.make(KEY),
  bearerToken: Redacted.make(TOKEN),
} as unknown as BunnyCredentialsShape;
const neither = {} as unknown as BunnyCredentialsShape;

const input = { path: { id: 1 } };

/** Runs `op` over a stub; resolves with the result and what the transport saw. */
const send = async (
  op: ZoneOp,
  credentials: BunnyCredentialsShape,
  options: {
    readonly input?: unknown;
    readonly prepare?: (t: TestTransport) => void;
  } = {},
) => {
  const t = stubHttpClient();
  t.reply({ status: 200, body: { Id: 1, Name: "z" } });
  options.prepare?.(t);
  const http = await Effect.runPromise(
    Effect.provide(HttpClient.HttpClient, t.layer),
  );
  const ctx: ClientContext = { http, credentials, options: {} };
  const result = await Effect.runPromise(
    Effect.result(executeOperation(ctx, op, options.input ?? input)),
  );
  return { result, requests: t.requests };
};

const failureOf = (result: Result.Result<unknown, unknown>): unknown => {
  if (!Result.isFailure(result)) throw new Error("expected a failure");
  return result.failure;
};

const refusalOf = (
  result: Result.Result<unknown, unknown>,
): BunnyCredentialsError => {
  const error = failureOf(result);
  if (!(error instanceof BunnyCredentialsError)) {
    throw new Error(`expected a BunnyCredentialsError, got ${String(error)}`);
  }
  return error;
};

// Two shapes the type does not spell and a spec, a cast or a JavaScript
// caller still hands over.
const nameless = { type: "apiKey", in: "header" } as unknown as SecurityScheme;
const capitalBasic = {
  type: "http",
  scheme: "Basic",
} as unknown as SecurityScheme;

describe("securityKind", () => {
  it("reads the kind from the scheme's shape, the Authorization header without case", () => {
    const table: ReadonlyArray<[SecurityScheme, string]> = [
      [{ type: "apiKey", in: "header", name: "Authorization" }, "bearerToken"],
      [{ type: "apiKey", in: "header", name: "authorization" }, "bearerToken"],
      [{ type: "apiKey", in: "header", name: "AUTHORIZATION" }, "bearerToken"],
      [{ type: "http", scheme: "bearer" }, "bearerToken"],
      [{ type: "oauth2", flows: {} }, "bearerToken"],
      [
        { type: "openIdConnect", openIdConnectUrl: "https://id.example.test" },
        "bearerToken",
      ],
      [{ type: "apiKey", in: "header", name: "AccessKey" }, "accessKey"],
      // A token never travels in a URL or a cookie, whatever the name.
      [{ type: "apiKey", in: "query", name: "Authorization" }, "accessKey"],
      [{ type: "apiKey", in: "cookie", name: "authorization" }, "accessKey"],
      [{ type: "http", scheme: "basic" }, "accessKey"],
    ];
    for (const [scheme, kind] of table) {
      expect(securityKind(scheme), JSON.stringify(scheme)).toBe(kind);
    }
  });

  it("an apiKey scheme without a name is the key's, not a TypeError", () => {
    expect(securityKind(nameless)).toBe("accessKey");
  });

  it("the http scheme name is compared without case: Basic is basic", () => {
    expect(securityKind(capitalBasic)).toBe("accessKey");
    expect(
      securityKind(
        { type: "http", scheme: "BEARER" } as unknown as SecurityScheme,
      ),
    ).toBe("bearerToken");
  });
});

describe("the alternative a credential is sent with", () => {
  it("an API key on an operation that accepts the key or a token: AccessKey", async () => {
    const { result, requests } = await send(keyOrToken, key);
    expect(Result.isSuccess(result)).toBe(true);
    expect(requests).toHaveLength(1);
    expect(requests[0]!.headers["accesskey"]).toBe(KEY);
    expect(requests[0]!.headers["authorization"]).toBeUndefined();
  });

  it("an API key on an operation that accepts the key only: AccessKey", async () => {
    const { result, requests } = await send(keyOnly, key);
    expect(Result.isSuccess(result)).toBe(true);
    expect(requests).toHaveLength(1);
    expect(requests[0]!.headers["accesskey"]).toBe(KEY);
    expect(requests[0]!.headers["authorization"]).toBeUndefined();
  });

  it("a token on an operation that accepts the key or a token: Authorization, with no prefix", async () => {
    const { result, requests } = await send(keyOrToken, token);
    expect(Result.isSuccess(result)).toBe(true);
    expect(requests).toHaveLength(1);
    expect(requests[0]!.headers["authorization"]).toBe(TOKEN);
    expect(requests[0]!.headers["accesskey"]).toBeUndefined();
  });

  it("a token on an operation that accepts the key only: refused, no request", async () => {
    const { result, requests } = await send(keyOnly, token);
    const error = refusalOf(result);
    expect(error._tag).toBe("BunnyCredentialsError");
    expect(error.operation).toBe("getZone");
    expect(error.reason).toBe("kind");
    expect(error.held).toEqual(["bearerToken"]);
    expect(error.accepted).toEqual(["accessKey"]);
    expect(requests).toHaveLength(0);
  });

  it("a token takes the first alternative of its kind, in the spec's order", async () => {
    const op: ZoneOp = {
      ...publicOp,
      security: keyScheme,
      securityAlternatives: [
        keyScheme,
        { type: "http", scheme: "bearer" },
        tokenScheme,
      ],
    };
    const { requests } = await send(op, token);
    expect(requests[0]!.headers["authorization"]).toBe(`Bearer ${TOKEN}`);
  });

  it("a key takes the first alternative of its kind, even when a token's comes first", async () => {
    const op: ZoneOp = {
      ...publicOp,
      security: tokenScheme,
      securityAlternatives: [tokenScheme, keyScheme],
    };
    const { requests } = await send(op, key);
    expect(requests[0]!.headers["accesskey"]).toBe(KEY);
    expect(requests[0]!.headers["authorization"]).toBeUndefined();
  });

  it("securityAlternatives: [] beside a security sends nothing", async () => {
    const op: ZoneOp = { ...keyOnly, securityAlternatives: [] };
    for (const credentials of [key, token]) {
      const { result, requests } = await send(op, credentials);
      expect(Result.isSuccess(result)).toBe(true);
      expect(requests).toHaveLength(1);
      expect(requests[0]!.headers["accesskey"]).toBeUndefined();
      expect(requests[0]!.headers["authorization"]).toBeUndefined();
    }
  });

  it("accepted names each kind once, the key first, whatever the spec's order", async () => {
    const op: ZoneOp = {
      ...publicOp,
      security: tokenScheme,
      securityAlternatives: [
        tokenScheme,
        { type: "http", scheme: "bearer" },
        keyScheme,
      ],
    };
    const { result } = await send(op, both);
    expect(refusalOf(result).accepted).toEqual(["accessKey", "bearerToken"]);
  });

  it("a scheme spelled Basic is written Basic <base64>, as it is classified", async () => {
    const { result, requests } = await send(withScheme(capitalBasic), key);
    expect(Result.isSuccess(result)).toBe(true);
    expect(requests[0]!.headers["authorization"]).toBe(
      `Basic ${Buffer.from(KEY, "utf8").toString("base64")}`,
    );
    // A key's scheme, so a token is refused and not sent as `Bearer`.
    const refused = await send(withScheme(capitalBasic), token);
    expect(refusalOf(refused.result).accepted).toEqual(["accessKey"]);
    expect(refused.requests).toHaveLength(0);
  });

  it("a token on an apiKey scheme without a name: refused as a typed failure, nothing thrown", async () => {
    // The selection runs before `Effect.gen`: a throw there would leave
    // `executeOperation` itself, outside the error channel and the span.
    const { result, requests } = await send(withScheme(nameless), token);
    const error = refusalOf(result);
    expect(error.reason).toBe("kind");
    expect(error.accepted).toEqual(["accessKey"]);
    expect(requests).toHaveLength(0);
  });

  it("a descriptor with security only takes a token when its scheme is a token's", async () => {
    const { requests } = await send(withScheme(tokenScheme), token);
    expect(requests).toHaveLength(1);
    expect(requests[0]!.headers["authorization"]).toBe(TOKEN);
  });
});

describe("a client holding both credentials, or none", () => {
  it("both fields: refused, no request", async () => {
    const { result, requests } = await send(keyOrToken, both);
    const error = refusalOf(result);
    expect(error.reason).toBe("both");
    expect(error.held).toEqual(["accessKey", "bearerToken"]);
    expect(error.accepted).toEqual(["accessKey", "bearerToken"]);
    expect(requests).toHaveLength(0);
  });

  it("neither field: refused, no request", async () => {
    for (
      const credentials of [
        neither,
        { accessKey: undefined, bearerToken: undefined },
      ]
    ) {
      const { result, requests } = await send(
        keyOnly,
        credentials as unknown as BunnyCredentialsShape,
      );
      const error = refusalOf(result);
      expect(error.reason).toBe("none");
      expect(error.held).toEqual([]);
      expect(error.accepted).toEqual(["accessKey"]);
      expect(requests).toHaveLength(0);
    }
  });

  it("{ accessKey, bearerToken: undefined } is a key: presence is not the property being there", async () => {
    // Compiles without a cast: `?: never` admits an explicit `undefined`.
    const credentials: BunnyCredentialsShape = {
      accessKey: Redacted.make(KEY),
      bearerToken: undefined,
    };
    const { result, requests } = await send(keyOrToken, credentials);
    expect(Result.isSuccess(result)).toBe(true);
    expect(requests[0]!.headers["accesskey"]).toBe(KEY);
    expect(requests[0]!.headers["authorization"]).toBeUndefined();
  });

  it("an operation without alternatives sends one request and no credential, whatever the client holds", async () => {
    for (const credentials of [neither, both, key, token]) {
      const { result, requests } = await send(publicOp, credentials);
      expect(Result.isSuccess(result)).toBe(true);
      expect(requests).toHaveLength(1);
      expect(requests[0]!.headers["accesskey"]).toBeUndefined();
      expect(requests[0]!.headers["authorization"]).toBeUndefined();
      expect(requests[0]!.url).toBe("https://api.example.test/zones/1");
    }
  });
});

/** A client whose every request fails with a `StatusCodeError`, as a filtering `HttpClient` does. */
const failingStatus = Layer.succeed(
  HttpClient.HttpClient,
  HttpClient.make((request) =>
    Effect.fail(
      new HttpClientError.HttpClientError({
        reason: new HttpClientError.StatusCodeError({
          request,
          response: HttpClientResponse.fromWeb(
            request,
            new Response(null, { status: 503 }),
          ),
        }),
      }),
    )
  ),
);

/** `error.request.headers.authorization` on the transport error and on the response error. */
const authorizationOnErrors = async (
  op: ZoneOp,
  credentials: BunnyCredentialsShape,
): Promise<ReadonlyArray<string | undefined>> => {
  const t = stubHttpClient();
  t.failTransport();
  const out: Array<string | undefined> = [];
  for (
    const [layer, tag] of [
      [t.layer, "TransportError"],
      [failingStatus, "StatusCodeError"],
    ] as const
  ) {
    const http = await Effect.runPromise(
      Effect.provide(HttpClient.HttpClient, layer),
    );
    const error = failureOf(
      await Effect.runPromise(
        Effect.result(
          executeOperation({ http, credentials, options: {} }, op, input),
        ),
      ),
    );
    if (!HttpClientError.isHttpClientError(error)) {
      throw new Error(`expected an HttpClientError, got ${String(error)}`);
    }
    expect(error.reason._tag).toBe(tag);
    out.push(error.request.headers["authorization"]);
  }
  return out;
};

describe("the accessKey fallback to the first alternative", () => {
  it("a lone http bearer scheme: the key goes out as Bearer, and is redacted on both errors", async () => {
    const op = withScheme({ type: "http", scheme: "bearer" });
    const { requests } = await send(op, key);
    expect(requests).toHaveLength(1);
    expect(requests[0]!.headers["authorization"]).toBe(`Bearer ${KEY}`);
    expect(await authorizationOnErrors(op, key)).toEqual([
      "<redacted>",
      "<redacted>",
    ]);
  });

  it("a lone apiKey scheme in Authorization: the key goes out bare, and is redacted on both errors", async () => {
    const op = withScheme(tokenScheme);
    const { requests } = await send(op, key);
    expect(requests).toHaveLength(1);
    expect(requests[0]!.headers["authorization"]).toBe(KEY);
    expect(await authorizationOnErrors(op, key)).toEqual([
      "<redacted>",
      "<redacted>",
    ]);
  });
});

describe("a token on the errors that carry the request", () => {
  // The scheme redacted must be the one sent. Redacting the first
  // alternative instead leaves the token on this field, and no rendering of
  // an Effect 4 error shows it.
  it("error.request.headers.authorization is <redacted> on the transport error and on the response error", async () => {
    expect(await authorizationOnErrors(keyOrToken, token)).toEqual([
      "<redacted>",
      "<redacted>",
    ]);
  });
});

describe("the refusal", () => {
  it("is a Fail exit, and its span is recorded", async () => {
    const ended: Array<{ name: string; exit: Exit.Exit<unknown, unknown> }> =
      [];
    const tracer = Tracer.make({
      span(options) {
        return {
          _tag: "Span",
          name: options.name,
          spanId: "span",
          traceId: "trace",
          parent: options.parent,
          annotations: options.annotations,
          status: { _tag: "Started", startTime: options.startTime },
          attributes: new Map(),
          links: options.links,
          sampled: options.sampled,
          kind: options.kind,
          end(_endTime, exit) {
            ended.push({ name: options.name, exit });
          },
          attribute() {},
          event() {},
          addLinks() {},
        } satisfies Tracer.Span;
      },
    });
    const t = stubHttpClient();
    const http = await Effect.runPromise(
      Effect.provide(HttpClient.HttpClient, t.layer),
    );
    const exit = await Effect.runPromiseExit(
      executeOperation(
        { http, credentials: token, options: {} },
        keyOnly,
        input,
      )
        .pipe(Effect.withTracer(tracer)),
    );
    if (!Exit.isFailure(exit)) throw new Error("expected a failure");
    // A typed failure, not a defect: `Effect.catchTag` reaches it.
    expect(Cause.hasFails(exit.cause)).toBe(true);
    expect(Cause.hasDies(exit.cause)).toBe(false);
    expect(Cause.squash(exit.cause)).toBeInstanceOf(BunnyCredentialsError);
    expect(t.requests).toHaveLength(0);
    // Only our span: the HTTP client never ran.
    expect(ended.map((span) => span.name)).toEqual(["bunny.getZone"]);
    const spanExit = ended[0]!.exit;
    if (!Exit.isFailure(spanExit)) throw new Error("expected a failed span");
    expect(Cause.squash(spanExit.cause)).toBeInstanceOf(BunnyCredentialsError);
  });

  it("Effect.catchTag narrows it", async () => {
    const t = stubHttpClient();
    const http = await Effect.runPromise(
      Effect.provide(HttpClient.HttpClient, t.layer),
    );
    const reason = await Effect.runPromise(
      executeOperation(
        { http, credentials: token, options: {} },
        keyOnly,
        input,
      )
        .pipe(
          Effect.as("sent"),
          Effect.catchTag(
            "BunnyCredentialsError",
            (error) => Effect.succeed(error.reason),
          ),
        ),
    );
    expect(reason).toBe("kind");
  });

  it("an invalid input wins over a refused credential", async () => {
    for (const credentials of [token, both, neither]) {
      const { result, requests } = await send(keyOnly, credentials, {
        input: { path: { id: "nope" } },
      });
      expect(failureOf(result)).toBeInstanceOf(BunnyInputError);
      expect(requests).toHaveLength(0);
    }
  });

  it("its message names the operation and the reason in words, never a secret", async () => {
    const messages = await Promise.all(
      ([[keyOnly, token], [keyOrToken, both], [keyOnly, neither]] as const)
        .map(async ([op, credentials]) =>
          refusalOf((await send(op, credentials)).result).message
        ),
    );
    expect(messages).toEqual([
      "getZone: wrong kind of credential — the client holds a token and the operation accepts an API key only",
      "getZone: two credentials — the client holds an API key and a token, and authenticates with one",
      "getZone: no credential — the operation needs an API key and the client holds none",
    ]);
    for (const message of messages) {
      expect(message).not.toContain(KEY);
      expect(message).not.toContain(TOKEN);
    }
  });
});

describe("the credentials type", () => {
  it("holds exactly one credential", () => {
    const accessKey = Redacted.make(KEY);
    const bearerToken = Redacted.make(TOKEN);
    // The control: each credential alone compiles.
    const onlyKey: BunnyCredentialsShape = { accessKey };
    const onlyToken: BunnyCredentialsShape = { bearerToken };
    // @ts-expect-error both fields at once fit neither member of the union
    const two: BunnyCredentialsShape = { accessKey, bearerToken };
    // @ts-expect-error a credential is required
    const none: BunnyCredentialsShape = {};
    expect([onlyKey, onlyToken, two, none]).toHaveLength(4);
  });
});

describe("the token cases of the /testing contract", () => {
  // A service the size of a generated one: two operations over `executeOperation`.
  type Call = Effect.Effect<
    { readonly status: number; readonly value: unknown },
    unknown
  >;
  class Zones extends Context.Service<Zones, {
    readonly open: Call;
    readonly closed: Call;
  }>()("test/Zones") {
    static readonly layer = (options: ClientContext["options"]) =>
      Layer.effect(
        Zones,
        Effect.gen(function* () {
          const ctx: ClientContext = {
            http: yield* HttpClient.HttpClient,
            credentials: yield* BunnyCredentials,
            options,
          };
          return {
            open: executeOperation(ctx, keyOrToken, input),
            closed: executeOperation(ctx, keyOnly, input),
          };
        }),
      );
    static readonly Default = Zones.layer({});
  }
  const call = (name: "open" | "closed") =>
    Effect.flatMap(Zones, (zones) => zones[name]);
  const contract = (
    token: { accepted?: "open" | "closed"; refused?: "open" | "closed" },
  ) =>
    serviceContract({
      service: Zones,
      operation: {
        call: call("open"),
        method: "GET",
        url: "https://api.example.test/zones/1",
        success: { status: 200, body: { Id: 1, Name: "z" } },
      },
      token: {
        ...(token.accepted && { accepted: call(token.accepted) }),
        ...(token.refused && { refused: call(token.refused) }),
      },
    });
  const tokenCases = (cases: ReturnType<typeof contract>) =>
    cases.filter((c) => c.name.includes("token: "));

  it("are named as every runtime names them, and absent unless the contract names them", () => {
    expect(tokenCases(contract({})).map((c) => c.name)).toEqual([]);
    expect(
      tokenCases(contract({ accepted: "open", refused: "closed" }))
        .map((c) => c.name),
    ).toEqual([
      "[stub] token: sent in Authorization, no AccessKey",
      "[stub] token: refused before any request",
      "[fetch] token: sent in Authorization, no AccessKey",
      "[fetch] token: refused before any request",
    ]);
  });

  it("pass on an operation that takes a token and on one that refuses it", async () => {
    for (
      const c of tokenCases(contract({ accepted: "open", refused: "closed" }))
    ) {
      await c.run();
    }
  });

  it("fail when the operation named does the opposite", async () => {
    for (
      const c of tokenCases(contract({ accepted: "closed", refused: "open" }))
    ) {
      await expect(c.run(), c.name).rejects.toThrow();
    }
  });
});
