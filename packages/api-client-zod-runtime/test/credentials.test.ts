import { inspect } from "node:util";
import { describe, expect, it } from "vitest";
import { z } from "zod";
import {
  type BunnyClientError,
  BunnyCredentialsError,
  BunnyInputError,
  BunnyRequestError,
  BunnyResponseError,
  type ClientContext,
  type ClientOptions,
  createContext,
  executeOperation,
  type OperationDescriptor,
  type ResponseSpec,
  securityKind,
  type SecurityScheme,
} from "../mod.ts";
import {
  type ClientContract,
  clientContract,
  stubFetch,
  type TestTransport,
} from "../src/testing.ts";

const KEY = "secret-key-51c8";
/** Short and not shaped like a JWT. */
const TOKEN = "secret-token-7d2a";

const Zone = z.object({ Id: z.number(), Name: z.string() });
const ApiError = z.object({ ErrorKey: z.string() });

const keyScheme = { type: "apiKey", in: "header", name: "AccessKey" } as const;
/** How Bunny's specs declare the JWT: an `apiKey` in `Authorization`. */
const tokenScheme = {
  type: "apiKey",
  in: "header",
  name: "Authorization",
} as const;
const httpBearer = { type: "http", scheme: "bearer" } as const;

type Op = OperationDescriptor<
  { 200: { schema: typeof Zone; kind: "json" } },
  { 404: { schema: typeof ApiError; kind: "json" } }
>;

/** What every published client carries: `security` and nothing else. */
const keyOnly = {
  name: "getZone",
  method: "GET",
  path: "/pullzone/{id}",
  baseUrl: "https://api.example.test",
  security: keyScheme,
  input: z.object({ path: z.object({ id: z.number() }) }),
  success: { 200: { schema: Zone, kind: "json" } },
  error: { 404: { schema: ApiError, kind: "json" } },
} as const satisfies Op;

const either = {
  ...keyOnly,
  securityAlternatives: [keyScheme, tokenScheme],
} as const satisfies Op;

/** An operation with the one scheme given, as a client generated from another spec has. */
const lone = (security: SecurityScheme) =>
  ({ ...keyOnly, security }) as const satisfies Op;

const open = {
  name: "listRegions",
  method: "GET",
  path: "/region",
  baseUrl: "https://api.example.test",
  success: { 200: { schema: Zone, kind: "json" } },
} as const satisfies OperationDescriptor<
  { 200: { schema: typeof Zone; kind: "json" } }
>;

type Credentials = {
  readonly accessKey?: string;
  readonly bearerToken?: string;
};

const withKey = { accessKey: KEY } as const;
const withToken = { bearerToken: TOKEN } as const;

const outcome = <A>(p: Promise<A>) =>
  p.then((value) => ({ ok: true as const, value }), (error: unknown) => ({
    ok: false as const,
    error,
  }));

/** One call on a fresh stub: the transport, and the error when the call rejected. */
const run = async <S extends ResponseSpec, E extends ResponseSpec | undefined>(
  credentials: Credentials,
  op: OperationDescriptor<S, E>,
  input: unknown = { path: { id: 7 } },
  prepare: (t: TestTransport) => void = (t) =>
    t.reply({ status: 200, body: { Id: 7, Name: "zone" } }),
): Promise<{ readonly t: TestTransport; readonly error: unknown }> => {
  const t = stubFetch();
  prepare(t);
  const result = await outcome(
    executeOperation(
      createContext({ ...credentials, fetch: t.fetch }),
      op,
      input,
    ),
  );
  return { t, error: result.ok ? undefined : result.error };
};

/** Every way an error ends up in a log. */
const renderings = (error: unknown): string =>
  [
    String(error),
    JSON.stringify(error) ?? "",
    (error as { message?: string }).message ?? "",
    (error as { stack?: string }).stack ?? "",
    (error as { url?: string }).url ?? "",
    inspect(error, { depth: 8 }),
  ].join("\n");

const refusal = (error: unknown): BunnyCredentialsError => {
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
  it("reads the kind from the scheme's shape, the header name without case", () => {
    const kinds: ReadonlyArray<[SecurityScheme, string]> = [
      [keyScheme, "accessKey"],
      [tokenScheme, "bearerToken"],
      [{ type: "apiKey", in: "header", name: "AUTHORIZATION" }, "bearerToken"],
      [{ type: "apiKey", in: "query", name: "authorization" }, "accessKey"],
      [{ type: "apiKey", in: "cookie", name: "Authorization" }, "accessKey"],
      [{ type: "apiKey", in: "query", name: "key" }, "accessKey"],
      [{ type: "http", scheme: "basic" }, "accessKey"],
      [httpBearer, "bearerToken"],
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

describe("the credential a call sends", () => {
  it("API key, operation accepting key or JWT: AccessKey, no Authorization", async () => {
    const { t, error } = await run(withKey, either);
    expect(error).toBeUndefined();
    expect(t.requests).toHaveLength(1);
    expect(t.requests[0]!.headers["accesskey"]).toBe(KEY);
    expect(t.requests[0]!.headers["authorization"]).toBeUndefined();
  });

  it("API key, operation accepting the key only: AccessKey, no Authorization", async () => {
    const { t, error } = await run(withKey, keyOnly);
    expect(error).toBeUndefined();
    expect(t.requests).toHaveLength(1);
    expect(t.requests[0]!.headers["accesskey"]).toBe(KEY);
    expect(t.requests[0]!.headers["authorization"]).toBeUndefined();
  });

  it("JWT, operation accepting key or JWT: Authorization with no Bearer prefix, no AccessKey", async () => {
    const { t, error } = await run(withToken, either);
    expect(error).toBeUndefined();
    expect(t.requests).toHaveLength(1);
    expect(t.requests[0]!.headers["authorization"]).toBe(TOKEN);
    expect(t.requests[0]!.headers["accesskey"]).toBeUndefined();
  });

  it("JWT, operation accepting the key only: refused, no request", async () => {
    const { t, error } = await run(withToken, keyOnly);
    const err = refusal(error);
    expect(err._tag).toBe("BunnyCredentialsError");
    expect(err.name).toBe("BunnyCredentialsError");
    expect(err.operation).toBe("getZone");
    expect(err.reason).toBe("kind");
    expect(err.held).toEqual(["bearerToken"]);
    expect(err.accepted).toEqual(["accessKey"]);
    expect(err.message).toBe(
      "getZone: this operation needs an API key (accessKey), not a token (bearerToken)",
    );
    expect(t.requests).toHaveLength(0);
  });

  it("a token goes out with the first scheme of its kind, in the spec's order", async () => {
    const op = {
      ...keyOnly,
      securityAlternatives: [keyScheme, httpBearer, tokenScheme],
    } as const satisfies Op;
    const { t } = await run(withToken, op);
    expect(t.requests[0]!.headers["authorization"]).toBe(`Bearer ${TOKEN}`);
    expect(t.requests[0]!.headers["accesskey"]).toBeUndefined();
  });

  it("a key goes out with the first scheme of its kind when the token's is listed first", async () => {
    const op = {
      ...keyOnly,
      security: tokenScheme,
      securityAlternatives: [tokenScheme, keyScheme],
    } as const satisfies Op;
    const { t } = await run(withKey, op);
    expect(t.requests[0]!.headers["accesskey"]).toBe(KEY);
    expect(t.requests[0]!.headers["authorization"]).toBeUndefined();
  });

  it("accepted names each kind once, the key first, whatever the spec's order", async () => {
    const op = {
      ...keyOnly,
      security: tokenScheme,
      securityAlternatives: [tokenScheme, httpBearer, keyScheme],
    } as const satisfies Op;
    const { error } = await run({ ...withKey, ...withToken }, op);
    expect(refusal(error).accepted).toEqual(["accessKey", "bearerToken"]);
  });

  it("a scheme spelled Basic is written Basic <base64>, as it is classified", async () => {
    const sent = await run(withKey, lone(capitalBasic));
    expect(sent.error).toBeUndefined();
    expect(sent.t.requests[0]!.headers["authorization"]).toBe(
      `Basic ${Buffer.from(KEY, "utf8").toString("base64")}`,
    );
    // A key's scheme, so a token is refused and not sent as `Bearer`.
    const refused = await run(withToken, lone(capitalBasic));
    expect(refusal(refused.error).accepted).toEqual(["accessKey"]);
    expect(refused.t.requests).toHaveLength(0);
  });

  it("a token on an apiKey scheme without a name: refused, not a TypeError", async () => {
    const { t, error } = await run(withToken, lone(nameless));
    const err = refusal(error);
    expect(err.reason).toBe("kind");
    expect(err.accepted).toEqual(["accessKey"]);
    expect(t.requests).toHaveLength(0);
  });

  it("a context built by hand, { options: { accessKey }, fetch }, sends the key", async () => {
    // What a caller could write before `createContext` kept a token: the
    // key is read from the options, so it keeps working.
    const t = stubFetch();
    t.reply({ status: 200, body: { Id: 7, Name: "zone" } });
    const ctx: ClientContext = { options: { accessKey: KEY }, fetch: t.fetch };
    for (const op of [keyOnly, either]) {
      const result = await outcome(
        executeOperation(ctx, op, { path: { id: 7 } }),
      );
      expect(result.ok).toBe(true);
    }
    expect(t.requests).toHaveLength(2);
    for (const request of t.requests) {
      expect(request.headers["accesskey"]).toBe(KEY);
      expect(request.headers["authorization"]).toBeUndefined();
    }
  });

  it("a descriptor with security only still works, for a key and for a token", async () => {
    const key = await run(withKey, keyOnly);
    expect(key.error).toBeUndefined();
    expect(key.t.requests[0]!.headers["accesskey"]).toBe(KEY);
    const token = await run(withToken, lone(tokenScheme));
    expect(token.error).toBeUndefined();
    expect(token.t.requests[0]!.headers["authorization"]).toBe(TOKEN);
  });
});

describe("a client holding both credentials, or none", () => {
  it("both fields: refused, no request, and createContext does not throw", async () => {
    const { t, error } = await run({ ...withKey, ...withToken }, either);
    const err = refusal(error);
    expect(err.operation).toBe("getZone");
    expect(err.reason).toBe("both");
    expect(err.held).toEqual(["accessKey", "bearerToken"]);
    expect(err.accepted).toEqual(["accessKey", "bearerToken"]);
    expect(err.message).toBe(
      "getZone: the client holds both an API key and a token — pass accessKey or bearerToken, not both",
    );
    expect(t.requests).toHaveLength(0);
  });

  it("neither field: refused, no request", async () => {
    const { t, error } = await run({}, either);
    const err = refusal(error);
    expect(err.reason).toBe("none");
    expect(err.held).toEqual([]);
    expect(err.accepted).toEqual(["accessKey", "bearerToken"]);
    expect(err.message).toBe(
      "getZone: this operation needs an API key (accessKey) or a token (bearerToken) and the client holds no credential",
    );
    expect(t.requests).toHaveLength(0);
  });

  it("neither field, on a published client's descriptor: BunnyCredentialsError where a plain Error was thrown", async () => {
    const { t, error } = await run({}, keyOnly);
    const err = refusal(error);
    expect(err.reason).toBe("none");
    expect(err.accepted).toEqual(["accessKey"]);
    expect(err.message).toBe(
      "getZone: this operation needs an API key (accessKey) and the client holds no credential",
    );
    expect(t.requests).toHaveLength(0);
  });

  it("an explicit undefined is an absent field, for either one", async () => {
    const key = await run({ accessKey: KEY, bearerToken: undefined }, either);
    expect(key.error).toBeUndefined();
    expect(key.t.requests[0]!.headers["accesskey"]).toBe(KEY);
    expect(key.t.requests[0]!.headers["authorization"]).toBeUndefined();
    const token = await run(
      { accessKey: undefined, bearerToken: TOKEN },
      either,
    );
    expect(token.error).toBeUndefined();
    expect(token.t.requests[0]!.headers["authorization"]).toBe(TOKEN);
    expect(token.t.requests[0]!.headers["accesskey"]).toBeUndefined();
    const none = await run(
      { accessKey: undefined, bearerToken: undefined },
      either,
    );
    expect(refusal(none.error).reason).toBe("none");
  });

  it.each<[string, Credentials]>([
    ["no credential", {}],
    ["a key", withKey],
    ["a token", withToken],
    ["both", { ...withKey, ...withToken }],
  ])(
    "an operation without alternatives: one request, no credential (client with %s)",
    async (_name, credentials) => {
      const { t, error } = await run(credentials, open, undefined);
      expect(error).toBeUndefined();
      expect(t.requests).toHaveLength(1);
      expect(t.requests[0]!.headers["accesskey"]).toBeUndefined();
      expect(t.requests[0]!.headers["authorization"]).toBeUndefined();
      expect(t.requests[0]!.url).toBe("https://api.example.test/region");
    },
  );

  it("an empty list of alternatives is an operation without alternatives", async () => {
    const op = { ...keyOnly, securityAlternatives: [] } as const satisfies Op;
    const { t, error } = await run({}, op);
    expect(error).toBeUndefined();
    expect(t.requests).toHaveLength(1);
    expect(t.requests[0]!.headers["accesskey"]).toBeUndefined();
  });

  it("an invalid input wins over a refused credential", async () => {
    for (const credentials of [{}, withToken, { ...withKey, ...withToken }]) {
      const { t, error } = await run(credentials, keyOnly, {
        path: { id: "nope" },
      });
      expect(error).toBeInstanceOf(BunnyInputError);
      expect(t.requests).toHaveLength(0);
    }
  });
});

describe("the accessKey fallback to a scheme of the other kind", () => {
  it.each<[string, SecurityScheme, string]>([
    ["a lone http bearer scheme", httpBearer, `Bearer ${KEY}`],
    ["a lone apiKey in Authorization", tokenScheme, KEY],
  ])(
    "%s: the key is sent in Authorization, and no error rendering carries it",
    async (_name, scheme, sent) => {
      const op = lone(scheme);
      const ok = await run(withKey, op);
      expect(ok.error).toBeUndefined();
      expect(ok.t.requests[0]!.headers["authorization"]).toBe(sent);
      expect(ok.t.requests[0]!.headers["accesskey"]).toBeUndefined();

      const transport = await run(
        withKey,
        op,
        undefined,
        (t) => t.failTransport(),
      );
      expect(transport.error).toBeInstanceOf(BunnyRequestError);
      expect(renderings(transport.error)).not.toContain(KEY);

      const response = await run(
        withKey,
        op,
        undefined,
        (t) => t.reply({ status: 404, body: { ErrorKey: "not_found" } }),
      );
      expect(response.error).toBeInstanceOf(BunnyResponseError);
      expect(renderings(response.error)).not.toContain(KEY);
    },
  );
});

describe("no rendering carries the credential", () => {
  const kinds: ReadonlyArray<[string, Credentials, string]> = [
    ["accessKey", withKey, KEY],
    ["bearerToken", withToken, TOKEN],
  ];

  it.each(kinds)(
    "%s: the transport error and its URL",
    async (_kind, credentials, secret) => {
      const { error } = await run(
        credentials,
        either,
        undefined,
        (t) => t.failTransport(),
      );
      expect(error).toBeInstanceOf(BunnyRequestError);
      expect((error as BunnyRequestError).url).toBe(
        "https://api.example.test/pullzone/7",
      );
      expect(renderings(error)).not.toContain(secret);
    },
  );

  it.each(kinds)(
    "%s: the response error",
    async (_kind, credentials, secret) => {
      const { error } = await run(
        credentials,
        either,
        undefined,
        (t) => t.reply({ status: 404, body: { ErrorKey: "not_found" } }),
      );
      expect(error).toBeInstanceOf(BunnyResponseError);
      expect(renderings(error)).not.toContain(secret);
    },
  );

  it("accessKey: the URL is redacted by the scheme that was sent, not the first listed", async () => {
    const queryKey = { type: "apiKey", in: "query", name: "key" } as const;
    const op = {
      ...keyOnly,
      security: tokenScheme,
      securityAlternatives: [tokenScheme, queryKey],
    } as const satisfies Op;
    const sent = await run(withKey, op);
    expect(sent.t.requests[0]!.url).toBe(
      `https://api.example.test/pullzone/7?key=${KEY}`,
    );
    const { error } = await run(
      withKey,
      op,
      undefined,
      (t) => t.failTransport(),
    );
    expect((error as BunnyRequestError).url).toBe(
      "https://api.example.test/pullzone/7?key=%3Credacted%3E",
    );
    expect(renderings(error)).not.toContain(KEY);
  });

  it("bearerToken: a query scheme listed first does not put the token in the URL", async () => {
    const queryKey = { type: "apiKey", in: "query", name: "key" } as const;
    const op = {
      ...keyOnly,
      security: queryKey,
      securityAlternatives: [queryKey, tokenScheme],
    } as const satisfies Op;
    const sent = await run(withToken, op);
    expect(sent.t.requests[0]!.url).toBe("https://api.example.test/pullzone/7");
    expect(sent.t.requests[0]!.headers["authorization"]).toBe(TOKEN);
    const { error } = await run(
      withToken,
      op,
      undefined,
      (t) => t.failTransport(),
    );
    expect((error as BunnyRequestError).url).toBe(
      "https://api.example.test/pullzone/7",
    );
    expect(renderings(error)).not.toContain(TOKEN);
  });

  it("the refusals carry neither secret", async () => {
    const refusals = [
      await run({ ...withKey, ...withToken }, either),
      await run(withToken, keyOnly),
      await run({}, either),
    ];
    for (const { error } of refusals) {
      const rendered = renderings(refusal(error));
      expect(rendered).not.toContain(KEY);
      expect(rendered).not.toContain(TOKEN);
    }
  });
});

describe("BunnyCredentialsError in BunnyClientError", () => {
  it("is a member an exhaustive match on _tag must handle", () => {
    const label = (error: BunnyClientError): string => {
      switch (error._tag) {
        case "BunnyInputError":
        case "BunnyDecodeError":
        case "BunnyUnexpectedStatusError":
        case "BunnyRequestError":
          return "other";
        case "BunnyCredentialsError":
          return `${error.reason}: ${error.held.join("+")}`;
        default:
          return error satisfies never;
      }
    };
    const error = new BunnyCredentialsError({
      operation: "getZone",
      reason: "kind",
      held: ["bearerToken"],
      accepted: ["accessKey"],
    });
    expect(label(error)).toBe("kind: bearerToken");
    expect(error).toBeInstanceOf(Error);
  });
});

// ---------------------------------------------------------------------------
// The options a generated client writes, and the /testing contract over them.
// ---------------------------------------------------------------------------

/** The options the generator writes inline for a client whose spec has a scheme a token fits. */
type KeyOrTokenOptions =
  & ClientOptions
  & (
    | { readonly accessKey: string; readonly bearerToken?: never }
    | { readonly bearerToken: string; readonly accessKey?: never }
  );

/** The options of a client whose spec has key schemes only. */
type KeyOptions = ClientOptions & { readonly accessKey: string };

interface TestClient {
  readonly either: (
    input: { path: { id: number } },
  ) => Promise<{ status: number; value: unknown }>;
  readonly keyOnly: (
    input: { path: { id: number } },
  ) => Promise<{ status: number; value: unknown }>;
}

const createTestClient = (options: KeyOrTokenOptions): TestClient => {
  const ctx = createContext(options);
  return {
    either: (input) => executeOperation(ctx, either, input),
    keyOnly: (input) => executeOperation(ctx, keyOnly, input),
  };
};

const createKeyClient = (options: KeyOptions): TestClient =>
  createTestClient(options);

describe("the generated options type", () => {
  it("takes one credential, never both", () => {
    const { fetch } = stubFetch();
    // The controls: each credential alone compiles.
    createTestClient({ accessKey: KEY, fetch });
    createTestClient({ bearerToken: TOKEN, fetch });
    createKeyClient({ accessKey: KEY, fetch });
    // @ts-expect-error both fields at once
    createTestClient({ accessKey: KEY, bearerToken: TOKEN, fetch });
    // @ts-expect-error a client without a token scheme takes no token
    createKeyClient({ accessKey: KEY, bearerToken: TOKEN, fetch });
    // What the types cannot stop the runtime refuses; createContext takes it.
    expect(() => createContext({ accessKey: KEY, bearerToken: TOKEN, fetch }))
      .not.toThrow();
  });

  it("fits the contract's create, and token.create only when it takes a token", () => {
    const operation: ClientContract<TestClient>["operation"] = {
      call: (client) => client.either({ path: { id: 7 } }),
      method: "GET",
      url: "https://api.example.test/pullzone/7",
      success: { status: 200, body: { Id: 7, Name: "zone" } },
    };
    // The control: one create serves both members.
    const both: ClientContract<TestClient> = {
      create: createTestClient,
      operation,
      token: { create: createTestClient },
    };
    const keyClient: ClientContract<TestClient> = {
      create: createKeyClient,
      operation,
      // @ts-expect-error a create that requires accessKey cannot be built with a token
      token: { create: createKeyClient },
    };
    expect(both.token).toBeDefined();
    expect(keyClient.token).toBeDefined();
  });
});

describe("clientContract with a token", () => {
  const contract: ClientContract<TestClient> = {
    create: createTestClient,
    operation: {
      call: (client) => client.either({ path: { id: 7 } }),
      method: "GET",
      url: "https://api.example.test/pullzone/7",
      success: { status: 200, body: { Id: 7, Name: "zone" } },
      error: { status: 404, body: { ErrorKey: "not_found" } },
    },
    token: {
      create: createTestClient,
      accepted: (client) => client.either({ path: { id: 7 } }),
      refused: (client) => client.keyOnly({ path: { id: 7 } }),
    },
  };
  const cases = clientContract(contract);

  it("adds the two token cases, per transport, under their fixed names", () => {
    const names = cases.map((c) => c.name).filter((n) => n.includes("token:"));
    expect(names).toEqual([
      "[stub] token: sent in Authorization, no AccessKey",
      "[stub] token: refused before any request",
      "[fetch] token: sent in Authorization, no AccessKey",
      "[fetch] token: refused before any request",
    ]);
  });

  it("runs neither without the member, and only the one named", () => {
    const { token: _token, ...keyOnlyContract } = contract;
    expect(
      clientContract(keyOnlyContract, "stub").filter((c) =>
        c.name.startsWith("token:")
      ),
    ).toEqual([]);
    const accepted = clientContract({
      ...contract,
      token: { create: createTestClient, accepted: contract.token!.accepted },
    }, "stub");
    expect(
      accepted.map((c) => c.name).filter((n) => n.startsWith("token:")),
    ).toEqual(["token: sent in Authorization, no AccessKey"]);
  });

  for (const c of cases) it(c.name, c.run);

  it("the accepted case fails on an operation that takes the key only", async () => {
    const wrong = clientContract({
      ...contract,
      token: { create: createTestClient, accepted: contract.token!.refused },
    }, "stub").find((c) => c.name.startsWith("token: sent"))!;
    await expect(wrong.run()).rejects.toThrow("expected one request");
  });

  it("the refused case fails on an operation that takes a token", async () => {
    const wrong = clientContract({
      ...contract,
      token: { create: createTestClient, refused: contract.token!.accepted },
    }, "stub").find((c) => c.name.startsWith("token: refused"))!;
    await expect(wrong.run()).rejects.toThrow(
      "expected BunnyCredentialsError",
    );
  });
});
