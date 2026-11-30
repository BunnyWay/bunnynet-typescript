import { describe, expect, it } from "vitest";
import { Context, Effect, Either, Layer, Redacted, Schema } from "effect";
import {
  HttpClient,
  HttpClientError,
  HttpClientResponse,
} from "@effect/platform";
import {
  BunnyCredentials,
  BunnyCredentialsError,
  type BunnyCredentialsShape,
  BunnyInputError,
  type ClientContext,
  type ClientOptions,
  executeOperation,
  type OperationDescriptor,
  securityKind,
  type SecurityScheme,
} from "../mod.ts";
import {
  type ServiceContract,
  serviceContract,
  stubHttpClient,
  type TestTransport,
} from "../src/testing.ts";

/**
 * Which scheme a call authenticates with, for the credential the client
 * holds: the selection table, the refusals, and the API key's fallback to an
 * operation's first scheme.
 */
const KEY = "stub-secret-key-7b3e";
/** Not shaped like a JWT: nothing here may pass by recognising one. */
const TOKEN = "stub-token-c41d";

const keyScheme = { type: "apiKey", in: "header", name: "AccessKey" } as const;
/** Bunny's `bearer`: an `apiKey` in `Authorization`, sent with no prefix. */
const tokenScheme = {
  type: "apiKey",
  in: "header",
  name: "Authorization",
} as const;

const Zone = Schema.Struct({ Id: Schema.Number, Name: Schema.String });
type ZoneSpec = { 200: { schema: typeof Zone; kind: "json" } };
const base = {
  name: "getZone",
  method: "GET",
  path: "/zones/{id}",
  baseUrl: "https://api.example.test",
  input: Schema.Struct({ path: Schema.Struct({ id: Schema.Number }) }),
  success: { 200: { schema: Zone, kind: "json" } },
} as const satisfies OperationDescriptor<ZoneSpec>;

const publicOp: OperationDescriptor<ZoneSpec> = base;
/** What every published client emits: `security` alone. */
const keyOnly: OperationDescriptor<ZoneSpec> = { ...base, security: keyScheme };
const keyOrToken: OperationDescriptor<ZoneSpec> = {
  ...base,
  security: keyScheme,
  securityAlternatives: [keyScheme, tokenScheme],
};

const withKey: BunnyCredentialsShape = { accessKey: Redacted.make(KEY) };
const withToken: BunnyCredentialsShape = { bearerToken: Redacted.make(TOKEN) };
// The two shapes the type refuses and a cast or a JavaScript caller can
// still build. Each directive is also the type test: it fails the lint run
// if the line under it starts to compile.
// @ts-expect-error both fields at once
const withBoth: BunnyCredentialsShape = {
  accessKey: Redacted.make(KEY),
  bearerToken: Redacted.make(TOKEN),
};
// @ts-expect-error neither field
const withNeither: BunnyCredentialsShape = {};
// The compiling controls: one field, and the other explicitly undefined.
const withKeyAndUndefinedToken: BunnyCredentialsShape = {
  accessKey: Redacted.make(KEY),
  bearerToken: undefined,
};

const send = async (
  op: OperationDescriptor<ZoneSpec>,
  credentials: BunnyCredentialsShape,
  input: unknown = { path: { id: 1 } },
) => {
  const t: TestTransport = stubHttpClient();
  t.reply({ status: 200, body: { Id: 1, Name: "z" } });
  const http = await Effect.runPromise(
    Effect.provide(HttpClient.HttpClient, t.layer),
  );
  const ctx: ClientContext = { http, credentials, options: {} };
  const result = await Effect.runPromise(
    Effect.either(executeOperation(ctx, op, input)),
  );
  return { result, requests: t.requests };
};

const refusalOf = (result: Either.Either<unknown, unknown>) => {
  expect(Either.isLeft(result)).toBe(true);
  const error = (result as Either.Left<unknown, never>).left;
  expect(error).toBeInstanceOf(BunnyCredentialsError);
  return error as BunnyCredentialsError;
};

// Two shapes the type does not spell and a spec, a cast or a JavaScript
// caller still hands over.
const nameless = { type: "apiKey", in: "header" } as unknown as SecurityScheme;
const capitalBasic = {
  type: "http",
  scheme: "Basic",
} as unknown as SecurityScheme;

describe("securityKind", () => {
  it("reads the kind from the scheme's shape, the Authorization header compared without case", () => {
    const kinds: Array<[SecurityScheme, "accessKey" | "bearerToken"]> = [
      [keyScheme, "accessKey"],
      [tokenScheme, "bearerToken"],
      [{ type: "apiKey", in: "header", name: "AUTHORIZATION" }, "bearerToken"],
      [{ type: "apiKey", in: "query", name: "authorization" }, "accessKey"],
      [{ type: "apiKey", in: "cookie", name: "authorization" }, "accessKey"],
      [{ type: "http", scheme: "basic" }, "accessKey"],
      [{ type: "http", scheme: "bearer" }, "bearerToken"],
      [{ type: "oauth2", flows: {} }, "bearerToken"],
      [
        { type: "openIdConnect", openIdConnectUrl: "https://id.example.test" },
        "bearerToken",
      ],
    ];
    for (const [scheme, kind] of kinds) {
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

describe("the scheme a call authenticates with", () => {
  it("an API key on an operation that accepts a key or a token: AccessKey", async () => {
    const { result, requests } = await send(keyOrToken, withKey);
    expect(Either.isRight(result)).toBe(true);
    expect(requests).toHaveLength(1);
    expect(requests[0]!.headers["accesskey"]).toBe(KEY);
    expect(requests[0]!.headers["authorization"]).toBeUndefined();
  });

  it("an API key on an operation that accepts the key only: AccessKey", async () => {
    const { result, requests } = await send(keyOnly, withKey);
    expect(Either.isRight(result)).toBe(true);
    expect(requests).toHaveLength(1);
    expect(requests[0]!.headers["accesskey"]).toBe(KEY);
    expect(requests[0]!.headers["authorization"]).toBeUndefined();
  });

  it("a token on an operation that accepts a key or a token: Authorization, with no prefix and no AccessKey", async () => {
    const { result, requests } = await send(keyOrToken, withToken);
    expect(Either.isRight(result)).toBe(true);
    expect(requests).toHaveLength(1);
    expect(requests[0]!.headers["authorization"]).toBe(TOKEN);
    expect(requests[0]!.headers["accesskey"]).toBeUndefined();
  });

  it("a token on an operation that accepts the key only: refused, no request", async () => {
    const { result, requests } = await send(keyOnly, withToken);
    const error = refusalOf(result);
    expect({ ...error }).toMatchObject({
      _tag: "BunnyCredentialsError",
      operation: "getZone",
      reason: "kind",
      held: ["bearerToken"],
      accepted: ["accessKey"],
    });
    expect(requests).toHaveLength(0);
  });

  it("a token takes the first scheme of its kind, in the spec's order", async () => {
    const op: OperationDescriptor<ZoneSpec> = {
      ...base,
      security: keyScheme,
      securityAlternatives: [
        keyScheme,
        { type: "http", scheme: "bearer" },
        tokenScheme,
      ],
    };
    const { requests } = await send(op, withToken);
    expect(requests[0]!.headers["authorization"]).toBe(`Bearer ${TOKEN}`);
  });

  it("an API key takes the first scheme of its kind, even when a token scheme comes first", async () => {
    const op: OperationDescriptor<ZoneSpec> = {
      ...base,
      security: tokenScheme,
      securityAlternatives: [tokenScheme, keyScheme],
    };
    const { requests } = await send(op, withKey);
    expect(requests[0]!.headers["accesskey"]).toBe(KEY);
    expect(requests[0]!.headers["authorization"]).toBeUndefined();
  });

  it("securityAlternatives: [] beside a security sends nothing", async () => {
    const op: OperationDescriptor<ZoneSpec> = {
      ...keyOnly,
      securityAlternatives: [],
    };
    for (const credentials of [withKey, withToken]) {
      const { result, requests } = await send(op, credentials);
      expect(Either.isRight(result)).toBe(true);
      expect(requests).toHaveLength(1);
      expect(requests[0]!.headers["accesskey"]).toBeUndefined();
      expect(requests[0]!.headers["authorization"]).toBeUndefined();
    }
  });

  it("accepted names each kind once, the key first, whatever the spec's order", async () => {
    const op: OperationDescriptor<ZoneSpec> = {
      ...base,
      security: tokenScheme,
      securityAlternatives: [
        tokenScheme,
        { type: "http", scheme: "bearer" },
        keyScheme,
      ],
    };
    const { result } = await send(op, withBoth);
    expect(refusalOf(result).accepted).toEqual(["accessKey", "bearerToken"]);
  });

  it("a scheme spelled Basic is written Basic <base64>, as it is classified", async () => {
    const op: OperationDescriptor<ZoneSpec> = {
      ...base,
      security: capitalBasic,
    };
    const { result, requests } = await send(op, withKey);
    expect(Either.isRight(result)).toBe(true);
    expect(requests[0]!.headers["authorization"]).toBe(
      `Basic ${Buffer.from(KEY, "utf8").toString("base64")}`,
    );
    // A key's scheme, so a token is refused and not sent as `Bearer`.
    const refused = await send(op, withToken);
    expect(refusalOf(refused.result).accepted).toEqual(["accessKey"]);
    expect(refused.requests).toHaveLength(0);
  });

  it("a token on an apiKey scheme without a name: refused as a typed failure, nothing thrown", async () => {
    // The selection runs before `Effect.gen`: a throw there would leave
    // `executeOperation` itself, outside the error channel and the span.
    const { result, requests } = await send(
      { ...base, security: nameless },
      withToken,
    );
    const error = refusalOf(result);
    expect(error.reason).toBe("kind");
    expect(error.accepted).toEqual(["accessKey"]);
    expect(requests).toHaveLength(0);
  });

  it("both fields set: refused, no request", async () => {
    const { result, requests } = await send(keyOrToken, withBoth);
    const error = refusalOf(result);
    expect(error.reason).toBe("both");
    expect(error.held).toEqual(["accessKey", "bearerToken"]);
    expect(error.accepted).toEqual(["accessKey", "bearerToken"]);
    expect(requests).toHaveLength(0);
  });

  it("neither field set: refused, no request", async () => {
    const { result, requests } = await send(keyOnly, withNeither);
    const error = refusalOf(result);
    expect(error.reason).toBe("none");
    expect(error.held).toEqual([]);
    expect(error.accepted).toEqual(["accessKey"]);
    expect(requests).toHaveLength(0);
  });

  it("an accessKey beside an explicitly undefined bearerToken is an API key", async () => {
    const { result, requests } = await send(
      keyOrToken,
      withKeyAndUndefinedToken,
    );
    expect(Either.isRight(result)).toBe(true);
    expect(requests[0]!.headers["accesskey"]).toBe(KEY);
    expect(requests[0]!.headers["authorization"]).toBeUndefined();
  });

  it("a client without a credential calls an operation without alternatives: one request, no credential", async () => {
    for (const credentials of [withNeither, withBoth, withKey, withToken]) {
      const { result, requests } = await send(publicOp, credentials);
      expect(Either.isRight(result)).toBe(true);
      expect(requests).toHaveLength(1);
      expect(requests[0]!.headers["accesskey"]).toBeUndefined();
      expect(requests[0]!.headers["authorization"]).toBeUndefined();
      expect(requests[0]!.url).toBe("https://api.example.test/zones/1");
    }
  });

  it("a descriptor with security only, as every published client has, still sends the key", async () => {
    expect("securityAlternatives" in keyOnly).toBe(false);
    const { result, requests } = await send(keyOnly, withKey);
    expect(result).toEqual(
      Either.right({ status: 200, value: { Id: 1, Name: "z" } }),
    );
    expect(requests[0]!.headers["accesskey"]).toBe(KEY);
  });

  it("an invalid input wins over a refused credential", async () => {
    const { result, requests } = await send(keyOnly, withToken, {
      path: { id: "nope" },
    });
    expect(Either.isLeft(result)).toBe(true);
    expect((result as Either.Left<unknown, never>).left).toBeInstanceOf(
      BunnyInputError,
    );
    expect(requests).toHaveLength(0);
  });
});

/**
 * With no scheme of its kind, an API key goes to the operation's first
 * scheme, as every release before the token did. Kept until the next major.
 */
describe("the API key's fallback to a lone token scheme", () => {
  const lone = [
    {
      what: "an http bearer scheme",
      scheme: { type: "http", scheme: "bearer" },
      sent: `Bearer ${KEY}`,
    },
    {
      what: "an apiKey in Authorization",
      scheme: tokenScheme,
      sent: KEY,
    },
  ] as const;

  for (const { what, scheme, sent } of lone) {
    const op: OperationDescriptor<ZoneSpec> = { ...base, security: scheme };

    it(`${what}: the key is sent in Authorization`, async () => {
      const { result, requests } = await send(op, withKey);
      expect(Either.isRight(result)).toBe(true);
      expect(requests).toHaveLength(1);
      expect(requests[0]!.headers["authorization"]).toBe(sent);
      expect(requests[0]!.headers["accesskey"]).toBeUndefined();
    });

    it(`${what}: error.request.headers.authorization is <redacted> on the transport error and on the response error`, async () => {
      const t = stubHttpClient();
      t.failTransport();
      const failing = await Effect.runPromise(
        Effect.provide(HttpClient.HttpClient, t.layer),
      );
      const responding = HttpClient.make((request) =>
        Effect.fail(
          new HttpClientError.ResponseError({
            request,
            response: HttpClientResponse.fromWeb(
              request,
              new Response(null, { status: 503 }),
            ),
            reason: "StatusCode",
          }),
        )
      );
      for (
        const [http, tag] of [
          [failing, "RequestError"],
          [responding, "ResponseError"],
        ] as const
      ) {
        const result = await Effect.runPromise(
          Effect.either(
            executeOperation(
              { http, credentials: withKey, options: {} },
              op,
              { path: { id: 1 } },
            ),
          ),
        );
        const error = (result as Either.Left<unknown, never>).left;
        expect(HttpClientError.isHttpClientError(error)).toBe(true);
        const e = error as HttpClientError.HttpClientError;
        expect(e._tag).toBe(tag);
        expect(e.request.headers["authorization"]).toBe("<redacted>");
        expect(JSON.stringify(e)).not.toContain(KEY);
      }
      // Positive control: the transport did see the key.
      expect(t.requests[0]!.headers["authorization"]).toBe(sent);
    });
  }
});

/** The `/testing` contract's token cases, run against a service built here. */
describe("serviceContract token cases", () => {
  class Zones extends Context.Tag("test/Zones")<
    Zones,
    {
      readonly keyOrToken: Effect.Effect<
        { readonly status: number; readonly value: unknown },
        unknown
      >;
      readonly keyOnly: Effect.Effect<
        { readonly status: number; readonly value: unknown },
        unknown
      >;
    }
  >() {}
  const layer = (options: ClientOptions) =>
    Layer.effect(
      Zones,
      Effect.gen(function* () {
        const ctx: ClientContext = {
          http: yield* HttpClient.HttpClient,
          credentials: yield* BunnyCredentials,
          options,
        };
        const input = { path: { id: 1 } };
        return {
          keyOrToken: executeOperation(ctx, keyOrToken, input),
          keyOnly: executeOperation(ctx, keyOnly, input),
        };
      }),
    );
  const accepted = Effect.flatMap(Zones, (zones) => zones.keyOrToken);
  const refused = Effect.flatMap(Zones, (zones) => zones.keyOnly);
  const contract = (
    token: ServiceContract<Zones>["token"],
  ): ServiceContract<Zones> => ({
    service: { Default: layer({}), layer },
    operation: {
      call: accepted,
      method: "GET",
      url: "https://api.example.test/zones/1",
      success: { status: 200, body: { Id: 1, Name: "z" } },
    },
    token,
  });
  const named = (token: ServiceContract<Zones>["token"], name: string) =>
    serviceContract(contract(token)).filter((c) => c.name.endsWith(name));

  for (const c of serviceContract(contract({ accepted, refused }))) {
    it(c.name, c.run);
  }

  it("adds each token case only when the contract names it", () => {
    const names = (token: ServiceContract<Zones>["token"]) =>
      serviceContract(contract(token), "stub").map((c) => c.name).filter((
        name,
      ) => name.startsWith("token: "));
    expect(names(undefined)).toEqual([]);
    expect(names({ accepted })).toEqual([
      "token: sent in Authorization, no AccessKey",
    ]);
    expect(names({ refused })).toEqual(["token: refused before any request"]);
  });

  it("the accepted case fails on an operation that refuses the token, and the refused case on one that accepts it", async () => {
    const swapped = [
      ...named({ accepted: refused }, "no AccessKey"),
      ...named({ refused: accepted }, "before any request"),
    ];
    expect(swapped).toHaveLength(4);
    for (const c of swapped) await expect(c.run()).rejects.toThrow();
  });
});
