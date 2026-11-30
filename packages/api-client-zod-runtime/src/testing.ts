/**
 * Test helpers for Bunny Zod API clients, published as
 * `@bunny.net/api-client-zod-runtime/testing`.
 *
 * - `stubFetch()` — an in-memory `fetch` that records every request and
 *   answers with a canned reply.
 * - `serverFetch()` — a real `node:http` server behind the global `fetch`,
 *   for exercising the same code over an actual socket.
 * - `clientContract(contract)` — the behaviours every generated client must
 *   honour, over both transports, as framework-agnostic cases
 *   (`{ name, run }`) you hand to `it(...)` in any test runner.
 *
 * Nothing here depends on a test framework; failures throw `AssertionError`s
 * from `node:assert`.
 */
import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import {
  BunnyCredentialsError,
  BunnyRequestError,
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
  readonly fetch: typeof fetch;
  readonly requests: RecordedRequest[];
  /** Queue the reply (or a function of the request) for every following request. Defaults to 200 with no body. */
  reply(next: Reply | ((request: RecordedRequest) => Reply)): void;
  /** Make every further request fail at the transport level (connection refused / socket error). */
  failTransport(): void;
  /** Base URL to point the client at; undefined for the stub (which accepts any host). */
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
  headers: Headers | Record<string, string | string[] | undefined>,
): Record<string, string> => {
  const out: Record<string, string> = {};
  if (headers instanceof Headers) {
    headers.forEach((value, key) => {
      out[key.toLowerCase()] = value;
    });
    return out;
  }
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

/** A `fetch` that never touches the network. */
export const stubFetch = (): TestTransport => {
  const requests: RecordedRequest[] = [];
  const queue = replyQueue();
  let fail = false;
  const fetchImpl: typeof fetch = (input, init) => {
    const request = new Request(input, init);
    const recorded: RecordedRequest = {
      method: request.method,
      url: request.url,
      headers: lowerHeaders(request.headers),
    };
    requests.push(recorded);
    if (fail) {
      return Promise.reject(new TypeError("stub: connection refused"));
    }
    const { status, text, headers } = queue.next(recorded);
    return Promise.resolve(new Response(text, { status, headers }));
  };
  return {
    fetch: fetchImpl,
    requests,
    reply: queue.reply,
    failTransport: () => {
      fail = true;
    },
    close: () => Promise.resolve(),
  };
};

/** A loopback `node:http` server reached through the global `fetch`. */
export const serverFetch = async (): Promise<TestTransport> => {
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
    fetch: (input, init) => globalThis.fetch(input, init),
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
  transport === "stub" ? Promise.resolve(stubFetch()) : serverFetch();

// ---------------------------------------------------------------------------
// The client contract
// ---------------------------------------------------------------------------

export interface ClientContract<C> {
  /** The generated `create<Name>` function. */
  readonly create: (options: ClientOptions & { accessKey: string }) => C;
  /** One representative read operation, with the request the spec documents for it. */
  readonly operation: {
    /** The call, e.g. `(core) => core.pullZonePublicIndex({ path: { id: 7 } })`. */
    readonly call: (
      client: C,
    ) => Promise<{ readonly status: number; readonly value: unknown }>;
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
   * (any operation of the client, the representative one included), for
   * the case that such a status still carries the API's body.
   */
  readonly emptyError?: {
    readonly call: (client: C) => Promise<unknown>;
    readonly status: number;
  };
  /**
   * The same client built with a token instead of the API key. Name
   * `accepted` when the spec declares a scheme a token fits, and `refused`
   * when the client's options take a token and one of its operations does
   * not: an omitted member is a case not run.
   */
  readonly token?: {
    /** The generated `create<Name>` function, which must accept `bearerToken`. */
    readonly create: (
      options: Omit<ClientOptions, "accessKey"> & { bearerToken: string },
    ) => C;
    /** A call to an operation that accepts a token. */
    readonly accepted?: (
      client: C,
    ) => Promise<{ readonly status: number; readonly value: unknown }>;
    /** A call to an operation that accepts the API key only. */
    readonly refused?: (
      client: C,
    ) => Promise<{ readonly status: number; readonly value: unknown }>;
  };
}

export interface ContractCase {
  readonly name: string;
  readonly run: () => Promise<void>;
}

const KEY = "contract-secret-key-9f1c";
/** Short and not shaped like a JWT, so no scanner takes it for a real one. */
const TOKEN = "contract-secret-token-4b7e";

type Outcome<A = { status: number; value: unknown }> =
  | { readonly ok: true; readonly value: A }
  | { readonly ok: false; readonly error: unknown };

const assertSameJson = (
  actual: unknown,
  expected: unknown,
  what: string,
): void => {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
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

const assertFailed = <A>(outcome: Outcome<A>): unknown => {
  assert.ok(!outcome.ok, "expected the call to reject");
  return outcome.error;
};

const trimSlash = (path: string): string => path.replace(/\/+$/, "");

/**
 * Build the contract cases for one client: over both transports when
 * `transport` is omitted (case names are prefixed `[stub]` / `[fetch]`), or
 * over one. Every case sets up its own transport, so cases are independent
 * and can run in any order.
 */
export const clientContract = <C>(
  contract: ClientContract<C>,
  transport?: Transport,
): ContractCase[] => {
  if (transport === undefined) {
    return (["stub", "fetch"] as const).flatMap((t) =>
      clientContract(contract, t).map((c) => ({
        ...c,
        name: `[${t}] ${c.name}`,
      }))
    );
  }
  const { create, operation: op } = contract;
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

  type Options = Omit<ClientOptions, "accessKey">;

  const call = (t: TestTransport, options?: Options): Promise<Outcome> =>
    callOf(op.call, t, options);

  /** Everything a client is built with but its credential. */
  const optionsFor = (t: TestTransport, options?: Options): Options => ({
    fetch: t.fetch,
    // The stub accepts any host, so it exercises the documented server itself.
    ...(t.baseUrl !== undefined && { baseUrl: t.baseUrl }),
    ...options,
  });

  const attempt = async <A>(run: () => Promise<A>): Promise<Outcome<A>> => {
    try {
      return { ok: true, value: await run() };
    } catch (error) {
      return { ok: false, error };
    }
  };

  const callOf = <A>(
    operation: (client: C) => Promise<A>,
    t: TestTransport,
    options?: Options,
  ): Promise<Outcome<A>> => {
    const client = create({ accessKey: KEY, ...optionsFor(t, options) });
    return attempt(() => operation(client));
  };

  const token = contract.token;
  const tokenCallOf = <A>(
    createWithToken: NonNullable<typeof token>["create"],
    operation: (client: C) => Promise<A>,
    t: TestTransport,
  ): Promise<Outcome<A>> => {
    const client = createWithToken({ bearerToken: TOKEN, ...optionsFor(t) });
    return attempt(() => operation(client));
  };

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
    // Only when the contract names them, as for `error` below.
    ...(token?.accepted === undefined ? [] : [{
      name: "token: sent in Authorization, no AccessKey",
      run: () =>
        withTransport(async (t) => {
          await tokenCallOf(token.create, token.accepted!, t);
          assert.equal(
            t.requests.length,
            1,
            `expected one request, saw ${t.requests.length}`,
          );
          const req = t.requests[0]!;
          assert.equal(
            req.headers["authorization"],
            TOKEN,
            "authorization header must carry the token, bare",
          );
          assert.equal(
            req.headers[authHeader],
            undefined,
            `no ${authHeader} header is sent for a token`,
          );
        }),
    }]),
    ...(token?.refused === undefined ? [] : [{
      name: "token: refused before any request",
      run: () =>
        withTransport(async (t) => {
          const err = assertFailed(
            await tokenCallOf(token.create, token.refused!, t),
          );
          assert.ok(
            err instanceof BunnyCredentialsError,
            `expected BunnyCredentialsError, got ${String(err)}`,
          );
          assert.equal(err.reason, "kind", "reason");
          assertSameJson(err.held, ["bearerToken"], "held");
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
      name: "decodes a documented success body into { status, value }",
      run: () =>
        withTransport(async (t) => {
          t.reply({ status: op.success.status, body: op.success.body });
          const outcome = await call(t);
          assert.ok(
            outcome.ok,
            `expected success, got ${
              String((outcome as { error?: unknown }).error)
            }`,
          );
          assert.equal(outcome.value.status, op.success.status, "status");
          assertSameJson(
            outcome.value.value,
            op.success.value ?? op.success.body,
            "decoded value",
          );
        }),
    },
    // Only when the contract names one: a case that returns early would
    // show as green without having run.
    ...(op.error === undefined ? [] : [{
      name:
        "rejects with a typed BunnyResponseError on a documented error status",
      run: () =>
        withTransport(async (t) => {
          const error = op.error!;
          t.reply({ status: error.status, body: error.body });
          const err = assertFailed(await call(t));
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
          const err = assertFailed(await callOf(emptyCall, t));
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
      name: "rejects with BunnyUnexpectedStatusError on an undocumented status",
      run: () =>
        withTransport(async (t) => {
          t.reply({ status: 418, body: "short and stout" });
          const err = assertFailed(await call(t));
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
        "surfaces a transport failure as a BunnyRequestError without revealing the credential",
      run: () =>
        withTransport(async (t) => {
          t.failTransport();
          const err = assertFailed(await call(t));
          assert.ok(
            err instanceof BunnyRequestError,
            `expected BunnyRequestError, got ${String(err)}`,
          );
          assertRedacted(err);
        }),
    },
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
