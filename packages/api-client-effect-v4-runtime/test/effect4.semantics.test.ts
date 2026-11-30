import process from "node:process";
import { inspect } from "node:util";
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
  SchemaTransformation,
  Tracer,
} from "effect";
import {
  Headers as HttpHeaders,
  HttpClient,
  HttpClientError,
  HttpClientResponse,
} from "effect/http";
import {
  BunnyCredentials,
  BunnyCredentialsError,
  type BunnyCredentialsShape,
  BunnyDecodeError,
  type ClientContext,
  executeOperation,
  type OperationDescriptor,
  type ServiceFreeCodec,
} from "../mod.ts";
import { fetchHttpClient, stubHttpClient } from "../src/testing.ts";

/**
 * The Effect 4 semantics the port relies on, each pinned by a test:
 * credential redaction under the single-class `HttpClientError`, the
 * `R = never` of every operation, the decoded types of the constructors the
 * generator emits, the decode-error message, binary bodies over a socket,
 * `Config.Redacted`, and the span every operation opens.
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
const unsecured = {
  name: "getZone",
  method: "GET",
  path: "/zones/{id}",
  baseUrl: "https://api.example.test",
  input: Schema.Struct({ path: Schema.Struct({ id: Schema.Int }) }),
  success: { 200: { schema: Zone, kind: "json" } },
  error: { 404: { schema: Schema.Undefined, kind: "empty" } },
} as const satisfies OperationDescriptor<
  { 200: { schema: typeof Zone; kind: "json" } },
  { 404: { schema: typeof Schema.Undefined; kind: "empty" } }
>;
/** Takes the key or a token, as an operation of the core API does. */
const getZone = {
  ...unsecured,
  security: keyScheme,
  securityAlternatives: [keyScheme, tokenScheme],
} as const satisfies OperationDescriptor<
  { 200: { schema: typeof Zone; kind: "json" } },
  { 404: { schema: typeof Schema.Undefined; kind: "empty" } }
>;

const ctxWith = (
  http: HttpClient.HttpClient,
  credentials: BunnyCredentialsShape = { accessKey: Redacted.make(KEY) },
): ClientContext => ({ http, credentials, options: {} });

/** One entry per kind of credential: what the client holds, and the header `getZone` sends it in. */
const kinds = [
  {
    kind: "accessKey",
    secret: KEY,
    credentials: { accessKey: Redacted.make(KEY) },
    header: "accesskey",
  },
  {
    kind: "bearerToken",
    secret: TOKEN,
    credentials: { bearerToken: Redacted.make(TOKEN) },
    header: "authorization",
  },
] as const satisfies ReadonlyArray<
  {
    kind: string;
    secret: string;
    credentials: BunnyCredentialsShape;
    header: string;
  }
>;

const clientOf = (layer: Layer.Layer<HttpClient.HttpClient>) =>
  Effect.runPromise(Effect.provide(HttpClient.HttpClient, layer));

interface SeenSpan {
  readonly name: string;
  readonly attributes: Map<string, unknown>;
}

/** A tracer that keeps every span it opens, with the attributes set on it. */
const recordingTracer = () => {
  const seen: SeenSpan[] = [];
  const tracer = Tracer.make({
    span(options) {
      const attributes = new Map<string, unknown>();
      seen.push({ name: options.name, attributes });
      return {
        _tag: "Span",
        name: options.name,
        spanId: `span-${seen.length}`,
        traceId: "trace",
        parent: options.parent,
        annotations: options.annotations,
        status: { _tag: "Started", startTime: options.startTime },
        attributes,
        links: options.links,
        sampled: options.sampled,
        kind: options.kind,
        end() {},
        attribute(key, value) {
          attributes.set(key, value);
        },
        event() {},
        addLinks() {},
      } satisfies Tracer.Span;
    },
  });
  return { tracer, seen };
};

const expectNoSpanCarries = (
  seen: ReadonlyArray<SeenSpan>,
  secret: string,
): void => {
  for (const { name, attributes } of seen) {
    for (const [key, value] of attributes) {
      expect(
        `${name} ${key} ${String(value)} ${JSON.stringify(value) ?? ""}`,
      ).not.toContain(secret);
    }
  }
};

/** Every rendering a consumer or a logger could produce for a failure. */
const renderings = (error: unknown, exit: Exit.Exit<unknown, unknown>) => {
  const e = error as {
    message?: string;
    stack?: string;
    reason?: unknown;
    request?: unknown;
  };
  return [
    String(error),
    JSON.stringify(error) ?? "",
    JSON.stringify(e.reason) ?? "",
    e.message ?? "",
    e.stack ?? "",
    inspect(error, { depth: 8 }),
    String(e.request),
    JSON.stringify(e.request) ?? "",
    inspect(e.request, { depth: 8 }),
    Exit.isFailure(exit) ? Cause.pretty(exit.cause) : "",
  ];
};

describe("redaction under Effect 4's HttpClientError", () => {
  it.each(kinds)(
    "a transport failure carries the request with the credential scrubbed, in every rendering ($kind)",
    async ({ secret, credentials, header }) => {
      const t = stubHttpClient();
      t.failTransport();
      const effect = executeOperation(
        ctxWith(await clientOf(t.layer), credentials),
        getZone,
        { path: { id: 1 } },
      );
      const exit = await Effect.runPromiseExit(effect);
      const result = await Effect.runPromise(Effect.result(effect));
      expect(Result.isFailure(result)).toBe(true);
      const error = (result as Result.Failure<unknown, unknown>).failure;
      expect(HttpClientError.isHttpClientError(error)).toBe(true);
      const err = error as HttpClientError.HttpClientError;
      expect(err.reason._tag).toBe("TransportError");
      // Positive control: the secret was on the request the transport saw.
      expect(t.requests[0]!.headers[header]).toBe(secret);
      // The field itself: on Effect 4 no rendering shows a header left in
      // place, so the renderings below cannot stand in for this.
      expect(err.request.headers[header]).toBe("<redacted>");
      for (const text of renderings(err, exit)) {
        expect(text.split(secret).length - 1).toBe(0);
      }
    },
  );

  it.each(kinds)(
    "a response-reason failure keeps the status and headers, drops the body, and scrubs the request ($kind)",
    async ({ secret, credentials, header }) => {
      const sent: Array<string | undefined> = [];
      const layer = responseFailure(secret, sent, header);
      const effect = executeOperation(
        ctxWith(await clientOf(layer), credentials),
        getZone,
        { path: { id: 1 } },
      );
      const exit = await Effect.runPromiseExit(effect);
      const result = await Effect.runPromise(Effect.result(effect));
      const err = (result as Result.Failure<unknown, unknown>)
        .failure as HttpClientError.HttpClientError;
      expect(err.reason._tag).toBe("StatusCodeError");
      expect(err.response?.status).toBe(503);
      expect(err.response?.headers["retry-after"]).toBe("1");
      expect(sent[0]).toBe(secret);
      expect(err.request.headers[header]).toBe("<redacted>");
      const body = await Effect.runPromise(err.response!.text);
      expect(body).toBe("");
      for (const text of renderings(err, exit)) {
        expect(text.split(secret).length - 1).toBe(0);
      }
    },
  );

  it("the refusal of a client holding both credentials carries neither, in every rendering", async () => {
    const t = stubHttpClient();
    const both = {
      accessKey: Redacted.make(KEY),
      bearerToken: Redacted.make(TOKEN),
    } as unknown as BunnyCredentialsShape;
    const effect = executeOperation(
      ctxWith(await clientOf(t.layer), both),
      getZone,
      { path: { id: 1 } },
    );
    const exit = await Effect.runPromiseExit(effect);
    const result = await Effect.runPromise(Effect.result(effect));
    const err = (result as Result.Failure<unknown, unknown>).failure;
    expect(err).toBeInstanceOf(BunnyCredentialsError);
    expect((err as BunnyCredentialsError).reason).toBe("both");
    expect(t.requests).toHaveLength(0);
    for (const text of renderings(err, exit)) {
      expect(text).not.toContain(KEY);
      expect(text).not.toContain(TOKEN);
    }
  });
});

/** A client whose every request fails with a `StatusCodeError` whose body mentions the secret; `sent` records the header it saw. */
const responseFailure = (
  secret: string,
  sent: Array<string | undefined>,
  header: string,
) =>
  Layer.succeed(
    HttpClient.HttpClient,
    HttpClient.make((request) => {
      sent.push(request.headers[header]);
      return Effect.fail(
        new HttpClientError.HttpClientError({
          reason: new HttpClientError.StatusCodeError({
            request,
            response: HttpClientResponse.fromWeb(
              request,
              new Response(`body mentions ${secret}`, {
                status: 503,
                headers: { "retry-after": "1" },
              }),
            ),
          }),
        }),
      );
    }),
  );

describe("the executor's requirements", () => {
  it("a schema that needs a decoding or an encoding service is not a ServiceFreeCodec", () => {
    class Dep extends Context.Service<Dep, { readonly n: number }>()("Dep") {}
    type NeedsDecodingService = Schema.Codec<number, string, Dep, never>;
    type NeedsEncodingService = Schema.Codec<number, string, never, Dep>;
    // @ts-expect-error DecodingServices ≠ never does not fit the pin
    const bad1: ServiceFreeCodec = null as unknown as NeedsDecodingService;
    // @ts-expect-error EncodingServices ≠ never does not fit the pin
    const bad2: ServiceFreeCodec = null as unknown as NeedsEncodingService;
    const good: ServiceFreeCodec = Zone;
    expect([bad1, bad2, good, Dep].length).toBe(4);
  });

  it("every operation is Effect<_, _, never> without a cast", async () => {
    const t = stubHttpClient();
    t.reply({ status: 200, body: { Id: 1, Name: "z" } });
    const typed: Effect.Effect<unknown, unknown, never> = executeOperation(
      ctxWith(await clientOf(t.layer)),
      getZone,
      { path: { id: 1 } },
    );
    expect(await Effect.runPromise(typed)).toEqual({
      status: 200,
      value: { Id: 1, Name: "z" },
    });
  });

  it("a documented status with a body the schema rejects is a BunnyDecodeError whose message names the operation, the status and the issue", async () => {
    const t = stubHttpClient();
    t.reply({ status: 200, body: { Id: "not-a-number", Name: "z" } });
    const result = await Effect.runPromise(Effect.result(
      executeOperation(ctxWith(await clientOf(t.layer)), getZone, {
        path: { id: 1 },
      }),
    ));
    const err = (result as Result.Failure<unknown, unknown>).failure;
    expect(err).toBeInstanceOf(BunnyDecodeError);
    const message = (err as BunnyDecodeError).message;
    expect(message).toMatch(
      /^getZone: HTTP 200 body does not match the spec — /,
    );
    expect(message).toContain("Id");
    expect(message.length).toBeGreaterThan(
      "getZone: HTTP 200 body does not match the spec — ".length + 10,
    );
  });

  it("a binary response read over a socket is read fully, and the transport serves the next request", async () => {
    const t = await fetchHttpClient();
    try {
      const download = {
        name: "download",
        method: "GET",
        path: "/files/{name}",
        baseUrl: t.baseUrl!,
        input: Schema.Struct({ path: Schema.Struct({ name: Schema.String }) }),
        success: { 200: { schema: Schema.Undefined, kind: "binary" } },
      } as const satisfies OperationDescriptor<
        { 200: { schema: typeof Schema.Undefined; kind: "binary" } }
      >;
      const payload = "binary-bytes-of-a-file";
      t.reply({ status: 200, body: payload });
      const ctx = ctxWith(await clientOf(t.layer));
      const first = await Effect.runPromise(
        executeOperation(ctx, download, { path: { name: "a" } }),
      );
      expect(new TextDecoder().decode(first.value)).toBe(payload);
      const second = await Effect.runPromise(
        executeOperation(ctx, download, { path: { name: "b" } }),
      );
      expect(second.value.byteLength).toBe(payload.length);
      expect(t.requests.map((r) => new URL(r.url).pathname)).toEqual([
        "/files/a",
        "/files/b",
      ]);
    } finally {
      await t.close();
    }
  });

  it("opens one span per operation, named after the operation, with the method and the path template", async () => {
    const spans: Array<{ name: string; attributes: Map<string, unknown> }> = [];
    const tracer = Tracer.make({
      span(options) {
        const attributes = new Map<string, unknown>();
        spans.push({ name: options.name, attributes });
        const span: Tracer.Span = {
          _tag: "Span",
          name: options.name,
          spanId: `span-${spans.length}`,
          traceId: "trace",
          parent: options.parent,
          annotations: options.annotations,
          status: { _tag: "Started", startTime: options.startTime },
          attributes,
          links: options.links,
          sampled: options.sampled,
          kind: options.kind,
          end() {},
          attribute(key, value) {
            attributes.set(key, value);
          },
          event() {},
          addLinks() {},
        };
        return span;
      },
    });
    const t = stubHttpClient();
    t.reply({ status: 200, body: { Id: 1, Name: "z" } });
    await Effect.runPromise(
      executeOperation(ctxWith(await clientOf(t.layer)), getZone, {
        path: { id: 1 },
      }).pipe(Effect.withTracer(tracer)),
    );
    const span = spans.find((s) => s.name === "bunny.getZone");
    expect(span).toBeDefined();
    expect(span!.attributes.get("http.request.method")).toBe("GET");
    expect(span!.attributes.get("url.template")).toBe("/zones/{id}");
  });

  it("no span, ours or the HTTP client's, carries the credential, for a header, a cookie and a query scheme, with header capture off and on", async () => {
    const { tracer, seen } = recordingTracer();
    const schemes = [
      { type: "apiKey", in: "header", name: "AccessKey" },
      { type: "apiKey", in: "cookie", name: "session" },
      { type: "apiKey", in: "query", name: "api_key" },
    ] as const;
    for (const captureHeaders of [false, true]) {
      for (const security of schemes) {
        seen.length = 0;
        const t = stubHttpClient();
        t.reply({ status: 200, body: { Id: 1, Name: "z" } });
        await Effect.runPromise(
          executeOperation(
            ctxWith(await clientOf(t.layer)),
            { ...unsecured, security },
            { path: { id: 1 } },
          ).pipe(
            Effect.withTracer(tracer),
            Effect.provideService(
              HttpClient.TracerHeaderFilter,
              () => captureHeaders,
            ),
          ),
        );
        // Positive control: the key was sent on the wire.
        const sent = t.requests[0]!;
        const onTheWire = security.in === "query"
          ? sent.url
          : sent.headers[security.in === "cookie" ? "cookie" : "accesskey"] ??
            "";
        expect(onTheWire).toContain(encodeURIComponent(KEY));
        expect(seen.length).toBeGreaterThanOrEqual(2);
        if (captureHeaders && security.in !== "query") {
          // The client span did record the header, so the assertion below is
          // about redaction, not about the attribute being absent.
          const attribute = `http.request.header.${
            security.in === "cookie" ? "cookie" : "accesskey"
          }`;
          expect(
            seen.some((span) => span.attributes.has(attribute)),
            `${attribute} recorded on a span`,
          ).toBe(true);
        }
        expectNoSpanCarries(seen, KEY);
      }
    }
  });

  it("no span, ours or the HTTP client's, carries the token, for each scheme a token fits, with header capture off and on", async () => {
    const { tracer, seen } = recordingTracer();
    const schemes = [
      tokenScheme,
      { type: "http", scheme: "bearer" },
      { type: "oauth2", flows: {} },
    ] as const;
    for (const captureHeaders of [false, true]) {
      for (const scheme of schemes) {
        seen.length = 0;
        const t = stubHttpClient();
        t.reply({ status: 200, body: { Id: 1, Name: "z" } });
        await Effect.runPromise(
          executeOperation(
            ctxWith(await clientOf(t.layer), {
              bearerToken: Redacted.make(TOKEN),
            }),
            {
              ...unsecured,
              security: keyScheme,
              securityAlternatives: [keyScheme, scheme],
            },
            { path: { id: 1 } },
          ).pipe(
            Effect.withTracer(tracer),
            Effect.provideService(
              HttpClient.TracerHeaderFilter,
              () => captureHeaders,
            ),
          ),
        );
        // Positive control: the token was sent on the wire.
        expect(t.requests[0]!.headers["authorization"]).toContain(TOKEN);
        expect(seen.length).toBeGreaterThanOrEqual(2);
        if (captureHeaders) {
          expect(
            seen.some((span) =>
              span.attributes.has("http.request.header.authorization")
            ),
            "authorization recorded on a span",
          ).toBe(true);
        }
        expectNoSpanCarries(seen, TOKEN);
      }
    }
  });

  // A consumer can replace the HTTP client's default redacted names, so the
  // send wrapper adds `authorization` itself and must not rely on them.
  it.each(
    [
      {
        name: "an http bearer scheme",
        scheme: { type: "http", scheme: "bearer" },
      },
      { name: "an oauth2 scheme", scheme: { type: "oauth2", flows: {} } },
      { name: "an apiKey scheme in Authorization", scheme: tokenScheme },
    ] as const,
  )(
    "$name with the default redacted names emptied: the secret is not in the span",
    async ({ scheme }) => {
      const { tracer, seen } = recordingTracer();
      // The token, then the key through the fallback to the first alternative.
      for (const { secret, credentials } of kinds) {
        seen.length = 0;
        const t = stubHttpClient();
        t.reply({ status: 200, body: { Id: 1, Name: "z" } });
        await Effect.runPromise(
          executeOperation(
            ctxWith(await clientOf(t.layer), credentials),
            { ...unsecured, security: scheme },
            { path: { id: 1 } },
          ).pipe(
            Effect.withTracer(tracer),
            Effect.provideService(HttpClient.TracerHeaderFilter, () => true),
            Effect.provideService(HttpHeaders.CurrentRedactedNames, []),
          ),
        );
        expect(t.requests[0]!.headers["authorization"]).toContain(secret);
        expect(
          seen.some((span) =>
            span.attributes.has("http.request.header.authorization")
          ),
          "authorization recorded on a span",
        ).toBe(true);
        expectNoSpanCarries(seen, secret);
      }
    },
  );

  // Two alternatives, the credential fitting the second: the names added
  // for the call must be the sent scheme's, not the descriptor's first.
  it.each(
    [
      {
        name: "a token on [key, token]",
        alternatives: [keyScheme, tokenScheme],
        credentials: { bearerToken: Redacted.make(TOKEN) },
        header: "authorization",
        secret: TOKEN,
      },
      {
        name: "a key on [token, key]",
        alternatives: [tokenScheme, keyScheme],
        credentials: { accessKey: Redacted.make(KEY) },
        header: "accesskey",
        secret: KEY,
      },
    ] as const,
  )(
    "$name with the default redacted names emptied: the secret is not in the span",
    async ({ alternatives, credentials, header, secret }) => {
      const { tracer, seen } = recordingTracer();
      const t = stubHttpClient();
      t.reply({ status: 200, body: { Id: 1, Name: "z" } });
      await Effect.runPromise(
        executeOperation(
          ctxWith(await clientOf(t.layer), credentials),
          {
            ...unsecured,
            security: alternatives[0],
            securityAlternatives: alternatives,
          },
          { path: { id: 1 } },
        ).pipe(
          Effect.withTracer(tracer),
          Effect.provideService(HttpClient.TracerHeaderFilter, () => true),
          Effect.provideService(HttpHeaders.CurrentRedactedNames, []),
        ),
      );
      // Positive controls: the secret went out in that header, and the
      // client's span recorded the header.
      expect(t.requests[0]!.headers[header]).toBe(secret);
      expect(
        seen.some((span) =>
          span.attributes.has(`http.request.header.${header}`)
        ),
        `${header} recorded on a span`,
      ).toBe(true);
      expectNoSpanCarries(seen, secret);
    },
  );
});

describe("the constructors the generator emits for Effect 4", () => {
  const decode = <S extends ServiceFreeCodec>(
    schema: S,
  ): (u: unknown) => S["Type"] => Schema.decodeUnknownSync(schema);
  const encode = <S extends ServiceFreeCodec>(
    schema: S,
  ): (u: unknown) => S["Encoded"] => Schema.encodeUnknownSync(schema);

  it("Literals, positional Record, StructWithRest, Tuple, TupleWithRest, Uint8Array, isUUID, Int, optional", () => {
    const tier = Schema.Literals(["free", "pro"]);
    expect(decode(tier)("pro")).toBe("pro");
    expect(() => decode(tier)("max")).toThrow();

    const counts = Schema.Record(Schema.String, Schema.Int);
    expect(decode(counts)({ a: 1 })).toEqual({ a: 1 });
    expect(() => decode(counts)({ a: 1.5 })).toThrow();

    const withRest = Schema.StructWithRest(
      Schema.Struct({ a: Schema.String }),
      [
        Schema.Record(Schema.String, Schema.Unknown),
      ],
    );
    expect(decode(withRest)({ a: "x", extra: 1 })).toEqual({
      a: "x",
      extra: 1,
    });

    const pair = Schema.Tuple([Schema.String, Schema.Int]);
    expect(decode(pair)(["a", 1])).toEqual(["a", 1]);
    expect(() => decode(pair)(["a"])).toThrow();
    const headed = Schema.TupleWithRest(Schema.Tuple([Schema.String]), [
      Schema.Int,
    ]);
    expect(decode(headed)(["a", 1, 2])).toEqual(["a", 1, 2]);

    expect(decode(Schema.Uint8Array)(new Uint8Array([1]))).toEqual(
      new Uint8Array([1]),
    );
    expect(() => decode(Schema.Uint8Array)("01")).toThrow();

    const uuid = Schema.String.check(Schema.isUUID());
    expect(decode(uuid)("123e4567-e89b-12d3-a456-426614174000")).toBe(
      "123e4567-e89b-12d3-a456-426614174000",
    );
    expect(() => decode(uuid)("nope")).toThrow();

    expect(decode(Schema.Int)(3)).toBe(3);
    expect(() => decode(Schema.Int)(3.5)).toThrow();

    const opt = Schema.Struct({ a: Schema.optional(Schema.String) });
    expect(decode(opt)({})).toEqual({});
    expect(decode(opt)({ a: undefined })).toEqual({ a: undefined });
    const _optType: { readonly a?: string | undefined } = decode(opt)({});
    void _optType;
  });

  it("DateFromString decodes ISO, date-only and offset-less timestamps, rejects garbage, and encodes back to ISO", () => {
    const d = decode(Schema.DateFromString);
    expect(d("2026-11-12T06:09:00.000Z").toISOString()).toBe(
      "2026-11-12T06:09:00.000Z",
    );
    expect(d("2026-11-12").toISOString()).toBe("2026-11-12T00:00:00.000Z");
    // Without an offset it is local time: this is the plain constructor, which
    // the generator keeps for `format: date` only.
    expect(d("2026-11-12T06:09:00").getTime()).toBe(
      new Date("2026-11-12T06:09:00").getTime(),
    );
    expect(() => d("not a date")).toThrow();
    expect(encode(Schema.DateFromString)(new Date("2026-11-12T06:09:00.000Z")))
      .toBe("2026-11-12T06:09:00.000Z");
  });

  it("the emitted DateTimeZ spelling reads an offset-less timestamp as UTC, rejects garbage and an invalid Date", () => {
    // The spelling `openapi-effect` emits for `date-time` on Effect 4, copied
    // here to pin what the constructors do; the generated codec itself is
    // tested in the compute clients' `dates.test.ts`.
    const DateTimeZ = Schema.String.pipe(
      Schema.decodeTo(
        Schema.Date,
        SchemaTransformation.transform({
          decode: (value) =>
            new Date(
              /^\d{4}-\d{2}-\d{2}[Tt]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/
                  .test(value)
                ? `${value}Z`
                : value,
            ),
          encode: (date) => date.toISOString(),
        }),
      ),
    );
    // A zone that is not UTC, or plain `new Date` would pass too. It only
    // moves the clock in a forked worker, hence the precondition; `TZ` is
    // deleted when it was unset, since assigning `undefined` reads as UTC.
    const saved = process.env["TZ"];
    process.env["TZ"] = "America/New_York";
    try {
      expect(new Date("2026-11-12T06:09:00").getTime()).not.toBe(
        new Date("2026-11-12T06:09:00Z").getTime(),
      );
      const d = decode(DateTimeZ);
      expect(d("2026-11-12T06:09:00").toISOString()).toBe(
        "2026-11-12T06:09:00.000Z",
      );
      expect(d("2026-11-12T06:09:00+02:00").toISOString()).toBe(
        "2026-11-12T04:09:00.000Z",
      );
      expect(() => d("not a date")).toThrow();
      expect(() => encode(DateTimeZ)(new Date("nope"))).toThrow();
      expect(encode(DateTimeZ)(new Date("2026-11-12T06:09:00.000Z"))).toBe(
        "2026-11-12T06:09:00.000Z",
      );
    } finally {
      if (saved === undefined) delete process.env["TZ"];
      else process.env["TZ"] = saved;
    }
  });
});

describe("BunnyCredentials.fromEnv", () => {
  it("keeps the key Redacted end to end", async () => {
    process.env["BUNNYNET_TEST_KEY"] = KEY;
    try {
      const credentials = await Effect.runPromise(
        BunnyCredentials.pipe(
          Effect.provide(BunnyCredentials.fromEnv("BUNNYNET_TEST_KEY")),
        ),
      );
      const { accessKey } = credentials;
      if (accessKey === undefined) throw new Error("expected an API key");
      expect(Redacted.isRedacted(accessKey)).toBe(true);
      expect(Redacted.value(accessKey)).toBe(KEY);
      expect(credentials.bearerToken).toBeUndefined();
      expect(String(credentials.accessKey)).not.toContain(KEY);
      expect(JSON.stringify(credentials)).not.toContain(KEY);
    } finally {
      delete process.env["BUNNYNET_TEST_KEY"];
    }
  });
});
