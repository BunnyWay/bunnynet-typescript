import { describe, expect, it } from "vitest";
import {
  Cause,
  Effect,
  Either,
  Exit,
  Layer,
  Redacted,
  Schema,
  Tracer,
} from "effect";
import {
  Headers as HttpHeaders,
  HttpClient,
  HttpClientError,
  HttpClientResponse,
} from "@effect/platform";
import {
  BunnyCredentialsError,
  type BunnyCredentialsShape,
  type ClientContext,
  executeOperation,
  type OperationDescriptor,
  type SecurityScheme,
} from "../mod.ts";
import { stubHttpClient } from "../src/testing.ts";

/**
 * The credential never reaches a rendering of a failure, for a transport
 * failure and for a response failure alike, and every operation opens its
 * `bunny.<op>` span with the method and the path template. These pin the
 * `ResponseError` branch of `redactHttpClientError` and the span, which the
 * contract cases do not reach. Each runs once per kind of credential, on an
 * operation that accepts both, and looks for both secrets: the header to
 * scrub is the one the secret went in, not the operation's first scheme.
 */
const KEY = "stub-secret-key-7b3e";
/** Not shaped like a JWT: nothing here may pass by recognising one. */
const TOKEN = "stub-token-c41d";
const SECRETS = [KEY, TOKEN];

const keyScheme = { type: "apiKey", in: "header", name: "AccessKey" } as const;
const tokenScheme = {
  type: "apiKey",
  in: "header",
  name: "Authorization",
} as const;

const Zone = Schema.Struct({ Id: Schema.Number, Name: Schema.String });
const getZone = {
  name: "getZone",
  method: "GET",
  path: "/zones/{id}",
  baseUrl: "https://api.example.test",
  security: keyScheme,
  securityAlternatives: [keyScheme, tokenScheme],
  input: Schema.Struct({ path: Schema.Struct({ id: Schema.Number }) }),
  success: { 200: { schema: Zone, kind: "json" } },
  error: { 404: { schema: Schema.Undefined, kind: "empty" } },
} as const satisfies OperationDescriptor<
  { 200: { schema: typeof Zone; kind: "json" } },
  { 404: { schema: typeof Schema.Undefined; kind: "empty" } }
>;

const withKey: BunnyCredentialsShape = { accessKey: Redacted.make(KEY) };
const withToken: BunnyCredentialsShape = { bearerToken: Redacted.make(TOKEN) };
/** One entry per kind: the credential, its secret, and the header it goes in. */
const kinds = [
  { kind: "accessKey", credentials: withKey, secret: KEY, header: "accesskey" },
  {
    kind: "bearerToken",
    credentials: withToken,
    secret: TOKEN,
    header: "authorization",
  },
] as const;

const ctxWith = (
  http: HttpClient.HttpClient,
  credentials: BunnyCredentialsShape = withKey,
): ClientContext => ({ http, credentials, options: {} });
const clientOf = (layer: Layer.Layer<HttpClient.HttpClient>) =>
  Effect.runPromise(Effect.provide(HttpClient.HttpClient, layer));

const renderings = (error: unknown, exit: Exit.Exit<unknown, unknown>) => {
  const e = error as { message?: string; stack?: string };
  return [
    String(error),
    JSON.stringify(error) ?? "",
    e.message ?? "",
    e.stack ?? "",
    Exit.isFailure(exit) ? Cause.pretty(exit.cause) : "",
  ];
};

const expectNoSecret = (text: string): void => {
  for (const secret of SECRETS) expect(text.split(secret).length - 1).toBe(0);
};

interface RecordedSpan {
  readonly name: string;
  readonly attributes: Map<string, unknown>;
  exit?: Exit.Exit<unknown, unknown>;
}

/** A tracer that keeps every span opened under it, with its attributes and how it ended. */
const recordingTracer = () => {
  const spans: RecordedSpan[] = [];
  const tracer = Tracer.make({
    span(name, parent, context, links, startTime, kind) {
      const attributes = new Map<string, unknown>();
      const recorded: RecordedSpan = { name, attributes };
      spans.push(recorded);
      return {
        _tag: "Span",
        name,
        spanId: `span-${spans.length}`,
        traceId: "trace",
        parent,
        context,
        status: { _tag: "Started", startTime },
        attributes,
        links,
        sampled: true,
        kind,
        end(_endTime, exit) {
          recorded.exit = exit;
        },
        attribute(key, value) {
          attributes.set(key, value);
        },
        event() {},
        addLinks() {},
      } satisfies Tracer.Span;
    },
    context: (f) => f(),
  });
  return { tracer, spans };
};

const expectNoSecretInSpans = (spans: ReadonlyArray<RecordedSpan>): void => {
  for (const { name, attributes } of spans) {
    for (const [key, value] of attributes) {
      expectNoSecret(
        `${name} ${key} ${String(value)} ${JSON.stringify(value) ?? ""}`,
      );
    }
  }
};

describe("redaction of HttpClientError", () => {
  for (const { kind, credentials, secret, header } of kinds) {
    it(`${kind}: a transport failure carries the request with the credential scrubbed, in every rendering`, async () => {
      const t = stubHttpClient();
      t.failTransport();
      const effect = executeOperation(
        ctxWith(await clientOf(t.layer), credentials),
        getZone,
        { path: { id: 1 } },
      );
      const exit = await Effect.runPromiseExit(effect);
      const result = await Effect.runPromise(Effect.either(effect));
      expect(Either.isLeft(result)).toBe(true);
      const err = (result as Either.Left<unknown, never>).left;
      expect(HttpClientError.isHttpClientError(err)).toBe(true);
      const e = err as HttpClientError.HttpClientError;
      expect(e._tag).toBe("RequestError");
      // Positive control: the secret went out in this header.
      expect(t.requests[0]!.headers[header]).toBe(secret);
      // The field itself: on its own, no rendering proves it is scrubbed.
      expect(e.request.headers[header]).toBe("<redacted>");
      for (const text of renderings(e, exit)) expectNoSecret(text);
    });

    it(`${kind}: a response failure keeps the status and headers, drops the body, and scrubs the request`, async () => {
      const sent: Array<string | undefined> = [];
      const layer = Layer.succeed(
        HttpClient.HttpClient,
        HttpClient.make((request) => {
          sent.push(request.headers[header]);
          return Effect.fail(
            new HttpClientError.ResponseError({
              request,
              response: HttpClientResponse.fromWeb(
                request,
                new Response(`body mentions ${secret}`, {
                  status: 503,
                  headers: { "retry-after": "1" },
                }),
              ),
              reason: "StatusCode",
            }),
          );
        }),
      );
      const effect = executeOperation(
        ctxWith(await clientOf(layer), credentials),
        getZone,
        { path: { id: 1 } },
      );
      const exit = await Effect.runPromiseExit(effect);
      const result = await Effect.runPromise(Effect.either(effect));
      const e = (result as Either.Left<unknown, never>)
        .left as HttpClientError.ResponseError;
      expect(e._tag).toBe("ResponseError");
      expect(e.response.status).toBe(503);
      expect(e.response.headers["retry-after"]).toBe("1");
      expect(sent[0]).toBe(secret);
      expect(e.request.headers[header]).toBe("<redacted>");
      expect(await Effect.runPromise(e.response.text)).toBe("");
      for (const text of renderings(e, exit)) expectNoSecret(text);
    });

    it(`${kind}: opens one span per operation, named after the operation, with the method and the path template, carrying no credential`, async () => {
      const { tracer, spans } = recordingTracer();
      const t = stubHttpClient();
      t.reply({ status: 200, body: { Id: 1, Name: "z" } });
      await Effect.runPromise(
        executeOperation(
          ctxWith(await clientOf(t.layer), credentials),
          getZone,
          { path: { id: 1 } },
        ).pipe(Effect.withTracer(tracer)),
      );
      expect(t.requests[0]!.headers[header]).toBe(secret);
      const span = spans.find((s) => s.name === "bunny.getZone");
      expect(span).toBeDefined();
      expect(span!.attributes.get("http.request.method")).toBe("GET");
      expect(span!.attributes.get("url.template")).toBe("/zones/{id}");
      // The client span did record the header, so this is about redaction.
      expect(
        spans.some((s) => s.attributes.has(`http.request.header.${header}`)),
      ).toBe(true);
      expectNoSecretInSpans(spans);
    });
  }

  it("no span, ours or the HTTP client's, carries the credential, for a header, a cookie and a query scheme", async () => {
    const { tracer, spans: seen } = recordingTracer();
    const schemes = [
      { type: "apiKey", in: "header", name: "AccessKey" },
      { type: "apiKey", in: "cookie", name: "session" },
      { type: "apiKey", in: "query", name: "api_key" },
    ] as const;
    for (const security of schemes) {
      seen.length = 0;
      const t = stubHttpClient();
      t.reply({ status: 200, body: { Id: 1, Name: "z" } });
      await Effect.runPromise(
        executeOperation(
          ctxWith(await clientOf(t.layer)),
          { ...getZone, security, securityAlternatives: undefined },
          { path: { id: 1 } },
        ).pipe(Effect.withTracer(tracer)),
      );
      // Positive control: the key was sent on the wire.
      const sent = t.requests[0]!;
      const onTheWire = security.in === "query"
        ? sent.url
        : sent.headers[security.in === "cookie" ? "cookie" : "accesskey"] ?? "";
      expect(onTheWire).toContain(encodeURIComponent(KEY));
      if (security.in !== "query") {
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
      expect(seen.some((span) => span.name === "bunny.getZone")).toBe(true);
      expectNoSecretInSpans(seen);
    }
  });

  it("no span carries the credential when the default redacted names are emptied", async () => {
    // `authorization` is on the HTTP client's default list, which a consumer
    // can replace; the send wrapper must not rely on it, nor on the
    // descriptor's first scheme.
    const cases: ReadonlyArray<{
      readonly security: SecurityScheme;
      readonly securityAlternatives?: ReadonlyArray<SecurityScheme>;
      readonly credentials: BunnyCredentialsShape;
      /** The header the credential goes in; `authorization` unless named. */
      readonly header?: string;
      readonly sent: string;
    }> = [
      {
        security: { type: "http", scheme: "bearer" },
        credentials: withToken,
        sent: `Bearer ${TOKEN}`,
      },
      {
        security: { type: "http", scheme: "bearer" },
        credentials: withKey,
        sent: `Bearer ${KEY}`,
      },
      {
        security: { type: "http", scheme: "basic" },
        credentials: withKey,
        sent: `Basic ${Buffer.from(KEY, "utf8").toString("base64")}`,
      },
      {
        security: { type: "oauth2", flows: {} },
        credentials: withToken,
        sent: `Bearer ${TOKEN}`,
      },
      { security: tokenScheme, credentials: withToken, sent: TOKEN },
      // Two alternatives, the credential fitting the second: the wrapper
      // must redact the scheme that was sent, not the descriptor's first.
      {
        security: keyScheme,
        securityAlternatives: [keyScheme, tokenScheme],
        credentials: withToken,
        sent: TOKEN,
      },
      {
        security: tokenScheme,
        securityAlternatives: [tokenScheme, keyScheme],
        credentials: withKey,
        header: "accesskey",
        sent: KEY,
      },
    ];
    for (
      const {
        security,
        securityAlternatives,
        credentials,
        header = "authorization",
        sent,
      } of cases
    ) {
      const { tracer, spans } = recordingTracer();
      const t = stubHttpClient();
      t.reply({ status: 200, body: { Id: 1, Name: "z" } });
      await Effect.runPromise(
        executeOperation(
          ctxWith(await clientOf(t.layer), credentials),
          { ...getZone, security, securityAlternatives },
          { path: { id: 1 } },
        ).pipe(
          Effect.withTracer(tracer),
          Effect.locally(HttpHeaders.currentRedactedNames, []),
        ),
      );
      expect(t.requests[0]!.headers[header]).toBe(sent);
      expect(
        spans.some((s) => s.attributes.has(`http.request.header.${header}`)),
        `${header} recorded on a span`,
      ).toBe(true);
      for (const { name, attributes } of spans) {
        for (const [key, value] of attributes) {
          const text = `${name} ${key} ${String(value)} ${
            JSON.stringify(value) ?? ""
          }`;
          expectNoSecret(text);
          expect(text).not.toContain(sent);
        }
      }
    }
  });
});

describe("a refused credential", () => {
  it("is a Fail exit inside the operation's span, and no HTTP span is opened", async () => {
    const { tracer, spans } = recordingTracer();
    const t = stubHttpClient();
    const exit = await Effect.runPromiseExit(
      executeOperation(
        ctxWith(await clientOf(t.layer), withToken),
        { ...getZone, securityAlternatives: undefined },
        { path: { id: 1 } },
      ).pipe(Effect.withTracer(tracer)),
    );
    expect(Exit.isFailure(exit)).toBe(true);
    const cause = (exit as Exit.Failure<unknown, unknown>).cause;
    expect(Cause.isFailType(cause)).toBe(true);
    const error = (cause as Cause.Fail<unknown>).error;
    expect(error).toBeInstanceOf(BunnyCredentialsError);
    expect(t.requests).toHaveLength(0);
    expect(spans.map((s) => s.name)).toEqual(["bunny.getZone"]);
    const ended = spans[0]!.exit;
    expect(ended).toBeDefined();
    expect(Exit.isFailure(ended!)).toBe(true);
    expect(
      Cause.failureOption((ended as Exit.Failure<unknown, unknown>).cause),
    ).toMatchObject({ _tag: "Some", value: error });
    expectNoSecretInSpans(spans);
  });

  it("carries neither secret in any rendering when the client holds both", async () => {
    // @ts-expect-error both fields at once, as a cast or a JavaScript caller can build
    const withBoth: BunnyCredentialsShape = {
      accessKey: Redacted.make(KEY),
      bearerToken: Redacted.make(TOKEN),
    };
    const { tracer, spans } = recordingTracer();
    const t = stubHttpClient();
    const effect = executeOperation(
      ctxWith(await clientOf(t.layer), withBoth),
      getZone,
      { path: { id: 1 } },
    ).pipe(Effect.withTracer(tracer));
    const exit = await Effect.runPromiseExit(effect);
    const result = await Effect.runPromise(Effect.either(effect));
    const error = (result as Either.Left<unknown, never>).left;
    expect(error).toBeInstanceOf(BunnyCredentialsError);
    expect((error as BunnyCredentialsError).reason).toBe("both");
    expect(t.requests).toHaveLength(0);
    for (const text of renderings(error, exit)) expectNoSecret(text);
    expect(JSON.stringify({ ...(error as BunnyCredentialsError) })).toBe(
      JSON.stringify({
        operation: "getZone",
        reason: "both",
        held: ["accessKey", "bearerToken"],
        accepted: ["accessKey", "bearerToken"],
        _tag: "BunnyCredentialsError",
      }),
    );
    expectNoSecretInSpans(spans);
  });
});
