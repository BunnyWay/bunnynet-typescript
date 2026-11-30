/**
 * Test helpers for Bunny Effect API clients, published as
 * `@bunny.net/api-client-effect-runtime/testing`.
 *
 * - `stubHttpClient()` — an in-memory `HttpClient` layer that records every
 *   request and answers with a canned reply.
 * - `fetchHttpClient()` — a real `node:http` server plus `FetchHttpClient`,
 *   for exercising the same code over an actual socket.
 * - `serviceContract(contract)` — the behaviours every generated service
 *   must honour, over both transports, as framework-agnostic cases
 *   (`{ name, run }`) you hand to `it(...)` in any test runner.
 *
 * Nothing here depends on a test framework; failures throw `AssertionError`s
 * from `node:assert`.
 */
import assert from "node:assert/strict";
import { Effect, Either, Layer } from "effect";
import {
  FetchHttpClient,
  HttpClient,
  HttpClientError,
  HttpClientResponse,
  UrlParams,
} from "@effect/platform";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { BunnyCredentials } from "./credentials.ts";
import {
  BunnyCredentialsError,
  BunnyResponseError,
  BunnyUnexpectedStatusError,
} from "./errors.ts";
import type { ClientOptions } from "./operation.ts";

// ---------------------------------------------------------------------------
// Transports
// ---------------------------------------------------------------------------

export interface RecordedRequest {
  readonly method: string;
  /** Absolute URL including the query string. */
  readonly url: string;
  /** Header names lower-cased. */
  readonly headers: Record<string, string>;
}

export interface Reply {
  readonly status: number;
  /** JSON-encoded when an object; sent verbatim when a string; nothing when undefined. */
  readonly body?: unknown;
  readonly headers?: Record<string, string>;
}

export interface TestTransport {
  readonly layer: Layer.Layer<HttpClient.HttpClient>;
  readonly requests: RecordedRequest[];
  /** Queue the reply (or a function of the request) for every following request. Defaults to 200 with no body. */
  reply(next: Reply | ((request: RecordedRequest) => Reply)): void;
  /** Make every further request fail at the transport level (connection refused / socket error). */
  failTransport(): void;
  /** Base URL to point the service at; undefined for the stub (which accepts any host). */
  readonly baseUrl?: string;
  close(): Promise<void>;
}

/** The canned reply as status + wire body + headers (content-type set from the body's kind). */
const render = (
  reply: Reply,
): {
  status: number;
  text: string | undefined;
  headers: Record<string, string>;
} => {
  const { text, contentType } = reply.body === undefined
    ? { text: undefined, contentType: undefined }
    : typeof reply.body === "string"
    ? { text: reply.body, contentType: "text/plain" }
    : { text: JSON.stringify(reply.body), contentType: "application/json" };
  return {
    status: reply.status,
    text,
    headers: {
      ...(contentType && { "content-type": contentType }),
      ...reply.headers,
    },
  };
};

const lowerHeaders = (
  headers: Record<string, string | string[] | undefined>,
): Record<string, string> => {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(headers)) {
    if (v !== undefined) {
      out[k.toLowerCase()] = Array.isArray(v) ? v.join(", ") : v;
    }
  }
  return out;
};

/** The reply queue shared by both transports: `reply(...)` sets it, `next(request)` reads it. */
const replyQueue = () => {
  let next: (request: RecordedRequest) => Reply = () => ({ status: 200 });
  return {
    next: (request: RecordedRequest) => render(next(request)),
    reply: (r: Reply | ((request: RecordedRequest) => Reply)) => {
      next = typeof r === "function" ? r : () => r;
    },
  };
};

/** An `HttpClient` that never touches the network. */
export const stubHttpClient = (): TestTransport => {
  const requests: RecordedRequest[] = [];
  const queue = replyQueue();
  let fail = false;
  const client = HttpClient.make((request) =>
    Effect.suspend(() => {
      const url = UrlParams.makeUrl(
        request.url,
        request.urlParams,
        request.hash,
      );
      const recorded: RecordedRequest = {
        method: request.method,
        url: Either.isRight(url) ? url.right.toString() : request.url,
        headers: lowerHeaders(request.headers),
      };
      requests.push(recorded);
      if (fail) {
        return Effect.fail(
          new HttpClientError.RequestError({
            request,
            reason: "Transport",
            cause: new Error("stub: connection refused"),
          }),
        );
      }
      const { status, text, headers } = queue.next(recorded);
      return Effect.succeed(
        HttpClientResponse.fromWeb(
          request,
          new Response(text, { status, headers }),
        ),
      );
    })
  );
  return {
    layer: Layer.succeed(HttpClient.HttpClient, client),
    requests,
    reply: queue.reply,
    failTransport: () => {
      fail = true;
    },
    close: () => Promise.resolve(),
  };
};

/** A loopback `node:http` server driven through `@effect/platform`'s `FetchHttpClient`. */
export const fetchHttpClient = async (): Promise<TestTransport> => {
  const requests: RecordedRequest[] = [];
  const queue = replyQueue();
  let closed = false;
  const shutdown = (): Promise<void> => {
    if (closed) return Promise.resolve();
    closed = true;
    return new Promise<void>((resolve) => {
      server.closeAllConnections?.();
      server.close(() => resolve());
    });
  };
  const server: Server = createServer((req, res) => {
    const recorded: RecordedRequest = {
      method: req.method ?? "GET",
      url: `http://${req.headers.host}${req.url ?? "/"}`,
      headers: lowerHeaders(req.headers),
    };
    req.resume();
    req.on("end", () => {
      requests.push(recorded);
      const { status, text, headers } = queue.next(recorded);
      res.writeHead(status, headers);
      res.end(text);
    });
  });
  await new Promise<void>((resolve) =>
    server.listen(0, "127.0.0.1", () => resolve())
  );
  const { port } = server.address() as AddressInfo;
  return {
    layer: FetchHttpClient.layer,
    requests,
    reply: queue.reply,
    // Stop listening, so every further connection is refused: the one
    // transport failure that behaves the same under Node, Deno and Bun.
    failTransport: () => {
      void shutdown();
    },
    baseUrl: `http://127.0.0.1:${port}`,
    close: shutdown,
  };
};

export type Transport = "stub" | "fetch";

export const makeTransport = (transport: Transport): Promise<TestTransport> =>
  transport === "stub" ? Promise.resolve(stubHttpClient()) : fetchHttpClient();

// ---------------------------------------------------------------------------
// The service contract
// ---------------------------------------------------------------------------

/** The static side every generated `<Name>` service class has. */
export interface ServiceClass<Id> {
  readonly Default: Layer.Layer<
    Id,
    never,
    HttpClient.HttpClient | BunnyCredentials
  >;
  readonly layer: (
    options: ClientOptions,
  ) => Layer.Layer<Id, never, HttpClient.HttpClient | BunnyCredentials>;
}

export interface ServiceContract<Id> {
  readonly service: ServiceClass<Id>;
  /** One representative read operation, with the request the spec documents for it. */
  readonly operation: {
    /** The call, e.g. `Effect.flatMap(BunnyCore, (core) => core.pullZonePublicIndex({ path: { id: 7 } }))`. */
    readonly call: Effect.Effect<
      { readonly status: number; readonly value: unknown },
      unknown,
      Id
    >;
    readonly method:
      | "GET"
      | "POST"
      | "PUT"
      | "PATCH"
      | "DELETE"
      | "HEAD"
      | "OPTIONS";
    /** The documented absolute URL, query string included. */
    readonly url: string;
    /** The spec's server URL when it carries a path (e.g. `https://host/api/mc`); defaults to the URL's origin. */
    readonly server?: string;
    /** The spec's API-key header name; Bunny's APIs all use `AccessKey`. */
    readonly authHeader?: string;
    readonly success: {
      readonly status: number;
      readonly body?: unknown;
      readonly value?: unknown;
    };
    /** A documented error status, when the operation has one. */
    readonly error?: { readonly status: number; readonly body?: unknown };
  };
  /**
   * A call whose operation declares `status` as an error without content
   * (any operation of the service, the representative one included), for
   * the case that such a status still carries the API's body.
   */
  readonly emptyError?: {
    readonly call: Effect.Effect<unknown, unknown, Id>;
    readonly status: number;
  };
  /**
   * Calls made by a client holding a JWT instead of the API key. Name
   * `accepted` when the spec declares a scheme a token fits, and `refused`
   * when an operation takes the API key only; a member left out is a case
   * not run.
   */
  readonly token?: {
    /** A call whose operation accepts a token: it goes out in `Authorization`, with no API-key header. */
    readonly accepted?: ServiceContract<Id>["operation"]["call"];
    /** A call whose operation takes the API key only: it fails with `BunnyCredentialsError` and nothing is sent. */
    readonly refused?: ServiceContract<Id>["operation"]["call"];
  };
}

export interface ContractCase {
  readonly name: string;
  readonly run: () => Promise<void>;
}

const KEY = "contract-secret-key-9f1c";
/** Not shaped like a JWT, so that nothing can pass by recognising one. */
const TOKEN = "contract-token-4d2a";

/** JSON with object keys sorted at every depth: equality of decoded values must not depend on property order. */
const canonicalJson = (value: unknown): string =>
  JSON.stringify(
    value,
    (_key, v: unknown) =>
      v !== null && typeof v === "object" && !Array.isArray(v)
        ? Object.fromEntries(
          Object.entries(v as Record<string, unknown>).sort(([a], [b]) =>
            a < b ? -1 : a > b ? 1 : 0
          ),
        )
        : v,
  );

const assertSameJson = (
  actual: unknown,
  expected: unknown,
  what: string,
): void => {
  const a = canonicalJson(actual);
  const e = canonicalJson(expected);
  assert.equal(a, e, `${what}: expected ${e}, got ${a}`);
};

const sortedQuery = (url: URL): Array<[string, string]> =>
  [...url.searchParams.entries()].sort(([a, b], [c, d]) =>
    a.localeCompare(c) || b.localeCompare(d)
  );

const assertRedacted = (error: unknown): void => {
  const rendered = [
    String(error),
    JSON.stringify(error) ?? "",
    (error as { message?: string })?.message ?? "",
    (error as { stack?: string })?.stack ?? "",
  ].join("\n");
  for (const secret of [KEY, TOKEN]) {
    assert.ok(
      !rendered.includes(secret),
      "the credential leaked into an error's rendering",
    );
  }
};

const trimSlash = (path: string): string => path.replace(/\/+$/, "");

/**
 * Build the contract cases for one service: over both transports when
 * `transport` is omitted (case names are prefixed `[stub]` / `[fetch]`), or
 * over one. Every case sets up its own transport, so cases are independent
 * and can run in any order.
 */
export const serviceContract = <Id>(
  contract: ServiceContract<Id>,
  transport?: Transport,
): ContractCase[] => {
  if (transport === undefined) {
    return (["stub", "fetch"] as const).flatMap((t) =>
      serviceContract(contract, t).map((c) => ({
        ...c,
        name: `[${t}] ${c.name}`,
      }))
    );
  }
  const { service, operation: op } = contract;
  const authHeader = (op.authHeader ?? "AccessKey").toLowerCase();
  const documented = new URL(op.url);
  const serverPath = trimSlash(
    new URL(op.server ?? documented.origin).pathname,
  );
  if (!documented.pathname.startsWith(serverPath)) {
    throw new Error(
      `operation.url ${op.url} does not start with server ${op.server}`,
    );
  }
  /** The operation's own path, i.e. the documented path minus the server's path. */
  const operationPath = documented.pathname.slice(serverPath.length);

  const withTransport = async <A>(
    body: (t: TestTransport) => Promise<A>,
  ): Promise<A> => {
    const t = await makeTransport(transport);
    try {
      return await body(t);
    } finally {
      await t.close();
    }
  };

  const call = (t: TestTransport, options?: ClientOptions) =>
    callOf(op.call, t, options);

  const callOf = <A>(
    effect: Effect.Effect<A, unknown, Id>,
    t: TestTransport,
    options?: ClientOptions,
    credentials: Layer.Layer<BunnyCredentials> = BunnyCredentials.layer(KEY),
  ) =>
    Effect.runPromise(
      Effect.either(effect).pipe(
        // The stub accepts any host, so it can exercise the `Default` layer (documented server) itself.
        Effect.provide(
          Layer.provide(
            options !== undefined || t.baseUrl !== undefined
              ? service.layer({ baseUrl: t.baseUrl, ...options })
              : service.Default,
            Layer.merge(t.layer, credentials),
          ),
        ),
      ),
    );

  const expectedUrl = (t: TestTransport): URL => {
    if (!t.baseUrl) return documented;
    const u = new URL(t.baseUrl);
    u.pathname = operationPath;
    u.search = documented.search;
    return u;
  };

  return [
    {
      name:
        "sends the documented method, path and query, authenticating with the API-key header only",
      run: () =>
        withTransport(async (t) => {
          t.reply({ status: op.success.status, body: op.success.body });
          await call(t);
          assert.equal(
            t.requests.length,
            1,
            `expected one request, saw ${t.requests.length}`,
          );
          const req = t.requests[0]!;
          const actual = new URL(req.url);
          const expected = expectedUrl(t);
          assert.equal(req.method, op.method, "method");
          assert.equal(actual.host, expected.host, "host");
          assert.equal(actual.pathname, expected.pathname, "path");
          assertSameJson(sortedQuery(actual), sortedQuery(expected), "query");
          assert.equal(
            req.headers[authHeader],
            KEY,
            `${authHeader} header must carry the key`,
          );
          assert.equal(
            req.headers["authorization"],
            undefined,
            "no Authorization header is sent for an API key",
          );
        }),
    },
    {
      name: "decodes a documented success body into { status, value }",
      run: () =>
        withTransport(async (t) => {
          t.reply({ status: op.success.status, body: op.success.body });
          const result = await call(t);
          assert.ok(
            Either.isRight(result),
            `expected Right, got ${JSON.stringify(result)}`,
          );
          assert.equal(result.right.status, op.success.status, "status");
          assertSameJson(
            result.right.value,
            op.success.value ?? op.success.body,
            "decoded value",
          );
        }),
    },
    // Only when the contract names one: a case that returns early would
    // show as green without having run.
    ...(op.error === undefined ? [] : [{
      name:
        "fails with a typed BunnyResponseError on a documented error status",
      run: () =>
        withTransport(async (t) => {
          const error = op.error!;
          t.reply({ status: error.status, body: error.body });
          const result = await call(t);
          assert.ok(Either.isLeft(result), "expected Left");
          const err = result.left;
          assert.ok(
            err instanceof BunnyResponseError,
            `expected BunnyResponseError, got ${String(err)}`,
          );
          assert.equal(
            err.response.status,
            error.status,
            "error carries the status",
          );
          assertRedacted(err);
        }),
    }]),
    // Only when the contract names one, as for `error`.
    ...(contract.emptyError === undefined ? [] : [{
      name:
        "carries the body of an error status declared without content in value",
      run: () =>
        withTransport(async (t) => {
          const { call: emptyCall, status } = contract.emptyError!;
          const body = { Message: "Database is down for maintenance." };
          t.reply({ status, body });
          const result = await callOf(emptyCall, t);
          assert.ok(Either.isLeft(result), "expected Left");
          const err = result.left;
          assert.ok(
            err instanceof BunnyResponseError,
            `expected BunnyResponseError, got ${String(err)}`,
          );
          assert.equal(err.response.status, status, "error carries the status");
          assertSameJson(err.response.value, body, "error value");
          assertRedacted(err);
        }),
    }]),
    {
      name: "fails with BunnyUnexpectedStatusError on an undocumented status",
      run: () =>
        withTransport(async (t) => {
          t.reply({ status: 418, body: "short and stout" });
          const result = await call(t);
          assert.ok(Either.isLeft(result), "expected Left");
          const err = result.left;
          assert.ok(
            err instanceof BunnyUnexpectedStatusError,
            `expected BunnyUnexpectedStatusError, got ${String(err)}`,
          );
          assert.equal(err.status, 418, "error carries the status");
          assertRedacted(err);
        }),
    },
    {
      name:
        "surfaces a transport failure as an HttpClientError without revealing the credential",
      run: () =>
        withTransport(async (t) => {
          t.failTransport();
          const result = await call(t);
          assert.ok(Either.isLeft(result), "expected Left");
          const err = result.left;
          assert.ok(
            HttpClientError.isHttpClientError(err),
            `expected HttpClientError, got ${String(err)}`,
          );
          assertRedacted(err);
        }),
    },
    // Only when the contract names them, as for `error`.
    ...(contract.token?.accepted === undefined ? [] : [{
      name: "token: sent in Authorization, no AccessKey",
      run: () =>
        withTransport(async (t) => {
          const result = await callOf(
            contract.token!.accepted!,
            t,
            undefined,
            BunnyCredentials.bearer(TOKEN),
          );
          assert.equal(
            t.requests.length,
            1,
            `expected one request, saw ${t.requests.length}`,
          );
          const req = t.requests[0]!;
          assert.equal(
            req.headers["authorization"],
            TOKEN,
            "authorization header must carry the token, with no prefix",
          );
          assert.equal(
            req.headers[authHeader],
            undefined,
            `no ${authHeader} header is sent for a token`,
          );
          if (Either.isLeft(result)) assertRedacted(result.left);
        }),
    }]),
    ...(contract.token?.refused === undefined ? [] : [{
      name: "token: refused before any request",
      run: () =>
        withTransport(async (t) => {
          const result = await callOf(
            contract.token!.refused!,
            t,
            undefined,
            BunnyCredentials.bearer(TOKEN),
          );
          assert.ok(Either.isLeft(result), "expected Left");
          const err = result.left;
          assert.ok(
            err instanceof BunnyCredentialsError,
            `expected BunnyCredentialsError, got ${String(err)}`,
          );
          assert.equal(err.reason, "kind", "reason");
          assert.deepEqual(err.held, ["bearerToken"], "held");
          assert.ok(
            !err.accepted.includes("bearerToken"),
            "the operation must not accept a token",
          );
          assert.equal(
            t.requests.length,
            0,
            `expected no request, saw ${t.requests.length}`,
          );
          assertRedacted(err);
        }),
    }]),
    {
      name:
        "ClientOptions.baseUrl replaces the documented server, keeping the path",
      run: () =>
        withTransport(async (t) => {
          const baseUrl = t.baseUrl
            ? `${t.baseUrl}/override/`
            : "https://override.test/api/";
          t.reply({ status: op.success.status, body: op.success.body });
          await call(t, { baseUrl });
          const actual = new URL(t.requests[0]!.url);
          assert.equal(
            actual.pathname,
            `${trimSlash(new URL(baseUrl).pathname)}${operationPath}`,
            "path",
          );
          assert.equal(
            actual.host,
            new URL(baseUrl).host,
            "host follows the override",
          );
        }),
    },
  ];
};
