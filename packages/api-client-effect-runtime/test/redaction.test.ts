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
  HttpClient,
  HttpClientError,
  HttpClientResponse,
} from "@effect/platform";
import {
  type ClientContext,
  executeOperation,
  type OperationDescriptor,
} from "../mod.ts";
import { stubHttpClient } from "../src/testing.ts";

/**
 * The credential never reaches a rendering of a failure, for a transport
 * failure and for a response failure alike, and every operation opens its
 * `bunny.<op>` span with the method and the path template. These pin the
 * `ResponseError` branch of `redactHttpClientError` and the span, which the
 * contract cases do not reach.
 */
const KEY = "stub-secret-key-7b3e";
const Zone = Schema.Struct({ Id: Schema.Number, Name: Schema.String });
const getZone = {
  name: "getZone",
  method: "GET",
  path: "/zones/{id}",
  baseUrl: "https://api.example.test",
  security: { type: "apiKey", in: "header", name: "AccessKey" },
  input: Schema.Struct({ path: Schema.Struct({ id: Schema.Number }) }),
  success: { 200: { schema: Zone, kind: "json" } },
  error: { 404: { schema: Schema.Undefined, kind: "empty" } },
} as const satisfies OperationDescriptor<
  { 200: { schema: typeof Zone; kind: "json" } },
  { 404: { schema: typeof Schema.Undefined; kind: "empty" } }
>;

const ctxWith = (http: HttpClient.HttpClient): ClientContext => ({
  http,
  credentials: { accessKey: Redacted.make(KEY) },
  options: {},
});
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

describe("redaction of HttpClientError", () => {
  it("a transport failure carries the request with the credential scrubbed, in every rendering", async () => {
    const t = stubHttpClient();
    t.failTransport();
    const effect = executeOperation(
      ctxWith(await clientOf(t.layer)),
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
    expect(e.request.headers["accesskey"]).toBe("<redacted>");
    for (const text of renderings(e, exit)) {
      expect(text.split(KEY).length - 1).toBe(0);
    }
  });

  it("a response failure keeps the status and headers, drops the body, and scrubs the request", async () => {
    const layer = Layer.succeed(
      HttpClient.HttpClient,
      HttpClient.make((request) =>
        Effect.fail(
          new HttpClientError.ResponseError({
            request,
            response: HttpClientResponse.fromWeb(
              request,
              new Response(`body mentions ${KEY}`, {
                status: 503,
                headers: { "retry-after": "1" },
              }),
            ),
            reason: "StatusCode",
          }),
        )
      ),
    );
    const effect = executeOperation(ctxWith(await clientOf(layer)), getZone, {
      path: { id: 1 },
    });
    const exit = await Effect.runPromiseExit(effect);
    const result = await Effect.runPromise(Effect.either(effect));
    const e = (result as Either.Left<unknown, never>)
      .left as HttpClientError.ResponseError;
    expect(e._tag).toBe("ResponseError");
    expect(e.response.status).toBe(503);
    expect(e.response.headers["retry-after"]).toBe("1");
    expect(e.request.headers["accesskey"]).toBe("<redacted>");
    expect(await Effect.runPromise(e.response.text)).toBe("");
    for (const text of renderings(e, exit)) {
      expect(text.split(KEY).length - 1).toBe(0);
    }
  });

  it("opens one span per operation, named after the operation, with the method and the path template, carrying no credential", async () => {
    const spans: Array<{ name: string; attributes: Map<string, unknown> }> = [];
    const tracer = Tracer.make({
      span(name, parent, context, links, startTime, kind) {
        const attributes = new Map<string, unknown>();
        spans.push({ name, attributes });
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
          end() {},
          attribute(key, value) {
            attributes.set(key, value);
          },
          event() {},
          addLinks() {},
        } satisfies Tracer.Span;
      },
      context: (f) => f(),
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
    for (const [, value] of span!.attributes) {
      expect(String(value)).not.toContain(KEY);
    }
  });

  it("no span, ours or the HTTP client's, carries the credential, for a header, a cookie and a query scheme", async () => {
    const seen: Array<{ name: string; attributes: Map<string, unknown> }> = [];
    const tracer = Tracer.make({
      span(name, parent, context, links, startTime, kind) {
        const attributes = new Map<string, unknown>();
        seen.push({ name, attributes });
        return {
          _tag: "Span",
          name,
          spanId: `span-${seen.length}`,
          traceId: "trace",
          parent,
          context,
          status: { _tag: "Started", startTime },
          attributes,
          links,
          sampled: true,
          kind,
          end() {},
          attribute(key, value) {
            attributes.set(key, value);
          },
          event() {},
          addLinks() {},
        } satisfies Tracer.Span;
      },
      context: (f) => f(),
    });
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
          { ...getZone, security },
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
      for (const { name, attributes } of seen) {
        for (const [key, value] of attributes) {
          expect(
            `${name} ${key} ${String(value)} ${JSON.stringify(value) ?? ""}`,
          ).not.toContain(KEY);
        }
      }
    }
  });
});
