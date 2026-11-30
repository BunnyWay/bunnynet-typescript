import { Effect, Redacted, Schema } from "effect";
import {
  Headers as HttpHeaders,
  HttpBody,
  HttpClient,
  HttpClientError,
  HttpClientRequest,
  HttpClientResponse,
} from "@effect/platform";
import type { BunnyCredentialsShape, CredentialKind } from "./credentials.ts";
import {
  type BunnyClientError,
  BunnyCredentialsError,
  BunnyDecodeError,
  BunnyInputError,
  BunnyResponseError,
  BunnyUnexpectedStatusError,
} from "./errors.ts";

// ---------------------------------------------------------------------------
// Response typing — shared by every generated client.
// ---------------------------------------------------------------------------

/** How a response body is read before (or instead of) schema decoding. `stream` is read fully, like `binary`. */
export type ResponseKind = "json" | "text" | "empty" | "binary" | "stream";

export interface ResponseEntry {
  readonly schema: Schema.Schema.AnyNoContext;
  readonly kind: ResponseKind;
}

/** Status code (or `"default"`) → how to read + decode that response. */
export type ResponseSpec = Record<string, ResponseEntry>;

export type ResponseValue<T extends ResponseEntry> = T["kind"] extends
  "stream" | "binary" ? ArrayBuffer
  : Schema.Schema.Type<T["schema"]>;

/** The `{ status, value }` union an operation resolves (or fails) with, one member per documented status. */
export type ResponseUnion<T extends ResponseSpec> = {
  [K in keyof T]: K extends "default"
    ? { readonly status: number; readonly value: ResponseValue<T[K]> }
    : K extends `${infer N extends number}`
      ? { readonly status: N; readonly value: ResponseValue<T[K]> }
    : K extends number
      ? { readonly status: K; readonly value: ResponseValue<T[K]> }
    : { readonly status: number; readonly value: ResponseValue<T[K]> };
}[keyof T];

/** The typed failure for an operation's documented error statuses (`never` when the spec documents none). */
export type OperationFailure<E extends ResponseSpec | undefined> = E extends
  ResponseSpec ? BunnyResponseError<ResponseUnion<E>>
  : never;

// ---------------------------------------------------------------------------
// Operation descriptors — what the generator emits per operation.
// ---------------------------------------------------------------------------

export type SecurityScheme =
  | {
    readonly type: "http";
    readonly scheme: "bearer" | "basic";
    readonly description?: string;
  }
  | {
    readonly type: "apiKey";
    readonly in: "header" | "query" | "cookie";
    readonly name: string;
    readonly description?: string;
  }
  | {
    readonly type: "oauth2";
    readonly flows: unknown;
    readonly description?: string;
  }
  | {
    readonly type: "openIdConnect";
    readonly openIdConnectUrl: string;
    readonly description?: string;
  };

export type HttpMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "PATCH"
  | "DELETE"
  | "HEAD"
  | "OPTIONS";

export interface OperationDescriptor<
  S extends ResponseSpec,
  E extends ResponseSpec | undefined = undefined,
> {
  /** Operation id, used in error messages and the tracing span name. */
  readonly name: string;
  readonly method: HttpMethod;
  /** Path template with `{param}` placeholders. */
  readonly path: string;
  /** The spec's server URL for this operation; `ClientOptions.baseUrl` overrides it. */
  readonly baseUrl?: string;
  /**
   * How the credential is sent: the first scheme the operation accepts. Omit
   * for unauthenticated operations.
   */
  readonly security?: SecurityScheme;
  /**
   * Every scheme the operation accepts, in the spec's order, when there are
   * several; the client sends the first that fits the credential it holds.
   */
  readonly securityAlternatives?: ReadonlyArray<SecurityScheme>;
  /** `{ path?, query?, headers?, body? }` schema; omit when the operation takes no input. */
  readonly input?: Schema.Schema.Any;
  /** Request body content type; defaults to JSON. */
  readonly contentType?: string;
  readonly success: S;
  readonly error?: E;
}

/** Per-client options every generated `layer(options)` accepts. */
export interface ClientOptions {
  /** Overrides the spec's server URL — e.g. to point a client at a staging host. */
  readonly baseUrl?: string;
}

/** What a generated service captures once at layer construction. */
export interface ClientContext {
  readonly http: HttpClient.HttpClient;
  readonly credentials: BunnyCredentialsShape;
  readonly options: ClientOptions;
}

// ---------------------------------------------------------------------------
// Request building
// ---------------------------------------------------------------------------

type DecodedInput = {
  readonly path?: Record<string, unknown>;
  readonly query?: Record<string, unknown>;
  readonly headers?: Record<string, unknown>;
  readonly body?: unknown;
};

const trimSlash = (value: string): string => value.replace(/\/+$/, "");

const resolvePath = (
  template: string,
  params: Record<string, unknown> | undefined,
): string =>
  template.replace(/\{([^}]+)\}/g, (_match, key: string) => {
    const raw = params?.[key];
    if (raw === undefined || raw === null) {
      throw new Error(`Missing path param: ${key}`);
    }
    return encodeURIComponent(String(raw));
  });

const toParamPairs = (
  record: Record<string, unknown> | undefined,
): Array<[string, string]> => {
  const pairs: Array<[string, string]> = [];
  for (const [key, value] of Object.entries(record ?? {})) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item !== undefined) pairs.push([key, String(item)]);
      }
      continue;
    }
    pairs.push([key, String(value)]);
  }
  return pairs;
};

const appendFormValue = (form: FormData, key: string, value: unknown): void => {
  if (value === undefined) return;
  if (value === null) {
    form.append(key, "");
  } else if (typeof Blob !== "undefined" && value instanceof Blob) {
    form.append(key, value);
  } else if (typeof value === "object") {
    form.append(key, JSON.stringify(value));
  } else {
    form.append(key, String(value));
  }
};

const encodeFormData = (body: unknown): FormData => {
  if (body instanceof FormData) return body;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("multipart/form-data body must be an object");
  }
  const form = new FormData();
  for (const [key, value] of Object.entries(body as Record<string, unknown>)) {
    if (Array.isArray(value)) {
      for (const item of value) appendFormValue(form, key, item);
    } else {
      appendFormValue(form, key, value);
    }
  }
  return form;
};

const encodeBody = (
  body: unknown,
  contentType: string | undefined,
): HttpBody.HttpBody => {
  const normalized = (contentType ?? "application/json").toLowerCase();
  if (normalized.includes("multipart/form-data")) {
    return HttpBody.formData(encodeFormData(body));
  }
  if (normalized.startsWith("text/")) {
    return HttpBody.text(String(body), contentType);
  }
  if (normalized.includes("application/octet-stream")) {
    if (body instanceof Uint8Array || body instanceof ArrayBuffer) {
      return HttpBody.uint8Array(
        body instanceof ArrayBuffer ? new Uint8Array(body) : body,
        contentType,
      );
    }
    // A string body is the file's text; JSON-encoding it would send quotes.
    if (typeof body === "string") return HttpBody.text(body, contentType);
  }
  // JSON and JSON-flavoured media types (application/merge-patch+json, …).
  return HttpBody.text(JSON.stringify(body), contentType ?? "application/json");
};

/**
 * Whether an `http` scheme is `basic`, compared without case as the header
 * name is: IANA's registry of HTTP authentication schemes spells it `Basic`. The classifier and the write both
 * ask here, so a scheme classified as a key's is written `Basic <base64>`.
 */
const isBasic = (scheme: { readonly scheme: string }): boolean =>
  typeof scheme.scheme === "string" && scheme.scheme.toLowerCase() === "basic";

/**
 * The kind of credential a scheme takes, from its shape and not its name. A
 * token's every shape is the `Authorization` header (compared without case),
 * so a token never travels in a URL or a cookie; any `http` scheme other
 * than `basic` is written `Bearer <value>` and is a token's too. The
 * generators hold the same table (`@bunny.net/openapi-effect/openapi`),
 * which this package cannot import.
 */
export const securityKind = (scheme: SecurityScheme): CredentialKind => {
  switch (scheme.type) {
    case "apiKey":
      // Total, as the generators' copy is: a descriptor a cast or a
      // JavaScript caller built without a name is a key's, not a `TypeError`.
      return scheme.in === "header" && typeof scheme.name === "string" &&
          scheme.name.toLowerCase() === "authorization"
        ? "bearerToken"
        : "accessKey";
    case "http":
      return isBasic(scheme) ? "accessKey" : "bearerToken";
    default:
      return "bearerToken";
  }
};

/** The scheme one call authenticates with, and the secret it sends. */
interface SelectedSecurity {
  readonly scheme: SecurityScheme;
  readonly secret: Redacted.Redacted<string>;
}

/**
 * Which of the operation's schemes this call uses, for the credential the
 * client holds: nothing when the operation takes none, a
 * `BunnyCredentialsError` when the credential cannot be used. The only
 * reader of the descriptor's security fields: the write and every redaction
 * take its result, so they cannot disagree on where the secret is.
 */
const selectSecurity = (
  op: {
    readonly name: string;
    readonly security?: SecurityScheme;
    readonly securityAlternatives?: ReadonlyArray<SecurityScheme>;
  },
  credentials: BunnyCredentialsShape,
): SelectedSecurity | BunnyCredentialsError | undefined => {
  const alternatives = op.securityAlternatives ??
    (op.security ? [op.security] : []);
  const first = alternatives[0];
  // A public operation: the credential is not looked at.
  if (first === undefined) return undefined;
  const ofKind = (kind: CredentialKind): SecurityScheme | undefined =>
    alternatives.find((scheme) => securityKind(scheme) === kind);
  const refused = (
    reason: BunnyCredentialsError["reason"],
    held: ReadonlyArray<CredentialKind>,
  ) =>
    new BunnyCredentialsError({
      operation: op.name,
      reason,
      held,
      accepted: (["accessKey", "bearerToken"] as const).filter((kind) =>
        ofKind(kind) !== undefined
      ),
    });
  // Presence is `!== undefined`: the types allow an explicit `undefined`,
  // and a cast or a JavaScript caller can set both.
  const { accessKey, bearerToken } = credentials;
  if (accessKey !== undefined && bearerToken !== undefined) {
    return refused("both", ["accessKey", "bearerToken"]);
  }
  if (accessKey !== undefined) {
    // With no scheme of its kind the key goes to the first one, as every
    // release so far has sent it. This fallback goes away in the next major.
    return { scheme: ofKind("accessKey") ?? first, secret: accessKey };
  }
  if (bearerToken !== undefined) {
    const scheme = ofKind("bearerToken");
    return scheme === undefined
      ? refused("kind", ["bearerToken"])
      : { scheme, secret: bearerToken };
  }
  return refused("none", []);
};

/**
 * The ONE place the credential is revealed: setting the auth header /
 * query param on the outgoing request.
 */
const applySecurity = (
  request: HttpClientRequest.HttpClientRequest,
  selected: SelectedSecurity | undefined,
): HttpClientRequest.HttpClientRequest => {
  if (!selected) return request;
  const { scheme } = selected;
  const secret = Redacted.value(selected.secret);
  switch (scheme.type) {
    case "apiKey":
      switch (scheme.in) {
        case "query":
          return HttpClientRequest.appendUrlParam(request, scheme.name, secret);
        case "cookie":
          return HttpClientRequest.setHeader(
            request,
            "cookie",
            `${scheme.name}=${encodeURIComponent(secret)}`,
          );
        default:
          return HttpClientRequest.setHeader(request, scheme.name, secret);
      }
    case "http":
      // `basic` takes the credential as `user:password`.
      return isBasic(scheme)
        ? HttpClientRequest.setHeader(
          request,
          "authorization",
          `Basic ${base64(secret)}`,
        )
        : HttpClientRequest.bearerToken(request, secret);
    default:
      // oauth2 / openIdConnect: the credential is an already-issued token.
      return HttpClientRequest.bearerToken(request, secret);
  }
};

const REDACTED = "<redacted>";

/** UTF-8 then base64, with web APIs only (`btoa` alone is Latin-1). */
const base64 = (text: string): string =>
  btoa(
    Array.from(new TextEncoder().encode(text), (b) => String.fromCharCode(b))
      .join(""),
  );

/** The same request with the credential replaced, for errors that carry the request. */
const redactRequest = (
  request: HttpClientRequest.HttpClientRequest,
  scheme: SecurityScheme | undefined,
): HttpClientRequest.HttpClientRequest => {
  if (!scheme) return request;
  if (scheme.type === "apiKey") {
    switch (scheme.in) {
      case "query":
        return HttpClientRequest.setUrlParam(request, scheme.name, REDACTED);
      case "cookie":
        return HttpClientRequest.setHeader(request, "cookie", REDACTED);
      default:
        return HttpClientRequest.setHeader(request, scheme.name, REDACTED);
    }
  }
  return HttpClientRequest.setHeader(request, "authorization", REDACTED);
};

/**
 * `@effect/platform` errors embed the outgoing request. Its own redaction is
 * render-context dependent: `Headers.currentRedactedNames` only applies inside
 * Effect's own logger context, and covers a fixed list (`authorization`,
 * `cookie`, …) rather than Bunny's `AccessKey`, so a plain `JSON.stringify`
 * in user code would still print the key, or the token in `authorization`.
 * Rebuilding the error with the credential scrubbed is the one layer that
 * makes "no rendering can reveal it" true. `scheme` is the one the call was
 * sent with, not the operation's first: the header to scrub is the one the
 * secret went in. The body of a failed response has already been
 * consumed by the time a `ResponseError` is produced here, so the shell
 * response keeps only its status and headers.
 */
const redactHttpClientError =
  (scheme: SecurityScheme | undefined) => <X>(error: X): X => {
    const e: unknown = error;
    if (!HttpClientError.isHttpClientError(e)) return error;
    const request = redactRequest(e.request, scheme);
    if (e._tag === "RequestError") {
      return new HttpClientError.RequestError({
        request,
        reason: e.reason,
        cause: e.cause,
        description: e.description,
      }) as X;
    }
    const headers = new Headers();
    for (const [key, value] of Object.entries(e.response.headers)) {
      headers.set(key, value);
    }
    const status = e.response.status >= 200 && e.response.status <= 599
      ? e.response.status
      : 500;
    return new HttpClientError.ResponseError({
      request,
      response: HttpClientResponse.fromWeb(
        request,
        new Response(null, { status, headers }),
      ),
      reason: e.reason,
      cause: e.cause,
      description: e.description,
    }) as X;
  };

/**
 * Send the request without letting the credential reach the HTTP client's own
 * span. `@effect/platform`'s client opens an `http.client <METHOD>` span per
 * request and records every request header on it, redacting only the names in
 * `Headers.currentRedactedNames` (by default `authorization`, `cookie`,
 * `set-cookie`, `x-api-key`, not Bunny's `AccessKey`), and records `url.full`
 * and `url.query` with no redaction at all. So the credential's header name is
 * added to that list for the duration of the call, `authorization` included:
 * it is on the default list, and a consumer can have emptied that. For a key
 * sent as a query parameter the client span is disabled for the request,
 * which also stops trace-context propagation (`traceparent`) for that
 * request; the `bunny.<op>` span, which never carries the input, remains.
 * This is the one tracing decision the runtime takes; settled 2026-11-12.
 */
const sendWithCredentialRedacted = (
  http: HttpClient.HttpClient,
  scheme: SecurityScheme | undefined,
  request: HttpClientRequest.HttpClientRequest,
): Effect.Effect<
  HttpClientResponse.HttpClientResponse,
  HttpClientError.HttpClientError
> => {
  if (!scheme) return http.execute(request);
  if (scheme.type === "apiKey" && scheme.in === "query") {
    return HttpClient.withTracerDisabledWhen(http, () => true).execute(request);
  }
  const name = scheme.type !== "apiKey"
    ? "authorization"
    : scheme.in === "cookie"
    ? "cookie"
    : scheme.name;
  return Effect.locallyWith(
    http.execute(request),
    HttpHeaders.currentRedactedNames,
    (names) => [...names, name],
  );
};

const buildRequest = <
  S extends ResponseSpec,
  E extends ResponseSpec | undefined,
>(
  ctx: ClientContext,
  op: OperationDescriptor<S, E>,
  decoded: DecodedInput,
  selected: SelectedSecurity | undefined,
): HttpClientRequest.HttpClientRequest => {
  const baseUrl = ctx.options.baseUrl ?? op.baseUrl;
  if (!baseUrl) {
    throw new Error(
      `${op.name}: no baseUrl — the spec has no server URL, pass one in ClientOptions`,
    );
  }
  const path = resolvePath(op.path, decoded.path);
  let request = HttpClientRequest.make(op.method)(
    `${trimSlash(baseUrl)}${path.startsWith("/") ? "" : "/"}${path}`,
  );
  request = HttpClientRequest.appendUrlParams(
    request,
    toParamPairs(decoded.query),
  );
  for (const [key, value] of toParamPairs(decoded.headers)) {
    request = HttpClientRequest.setHeader(request, key, value);
  }
  if (decoded.body !== undefined) {
    request = HttpClientRequest.setBody(
      request,
      encodeBody(decoded.body, op.contentType),
    );
  }
  return applySecurity(request, selected);
};

// ---------------------------------------------------------------------------
// Response reading
// ---------------------------------------------------------------------------

const readRaw = (
  response: HttpClientResponse.HttpClientResponse,
  kind: ResponseKind,
): Effect.Effect<unknown, HttpClientError.ResponseError> => {
  switch (kind) {
    case "json":
      return response.json;
    case "text":
      return response.text;
    case "binary":
    case "stream":
      return response.arrayBuffer;
    case "empty":
      return Effect.void;
  }
};

const tryParseJson = (text: string | undefined): unknown => {
  if (text === undefined || text === "") return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};

/** A body read by its entry's kind and decoded by its schema. */
const decodeBody = (
  operation: string,
  status: number,
  response: HttpClientResponse.HttpClientResponse,
  entry: ResponseEntry,
) =>
  Effect.gen(function* () {
    const raw = yield* readRaw(response, entry.kind);
    if (entry.kind === "binary" || entry.kind === "stream") return raw;
    return yield* Schema.decodeUnknown(entry.schema)(raw).pipe(
      Effect.mapError((cause) =>
        new BunnyDecodeError({ operation, status, cause })
      ),
    );
  });

/**
 * The body of an error status the spec declares without content: the text,
 * parsed when it is JSON, decoded by the status's schema. `undefined` when
 * it cannot be read or the schema rejects it (a client generated with
 * `Schema.Undefined` for that status).
 */
const undeclaredErrorBody = (
  response: HttpClientResponse.HttpClientResponse,
  schema: ResponseEntry["schema"],
): Effect.Effect<unknown> =>
  response.text.pipe(
    Effect.map(tryParseJson),
    Effect.flatMap(Schema.decodeUnknown(schema)),
    Effect.orElseSucceed(() => undefined),
  );

const lookup = (
  spec: ResponseSpec | undefined,
  status: number,
): ResponseEntry | undefined =>
  spec === undefined ? undefined : (spec[String(status)] ?? spec["default"]);

// ---------------------------------------------------------------------------
// The executor
// ---------------------------------------------------------------------------

/**
 * Run one operation: decode the input, build the request, send it through
 * the caller's `HttpClient`, and decode the response by status. Resolves
 * with `{ status, value }` for documented success statuses, fails with a
 * typed `BunnyResponseError` for documented error statuses.
 *
 * The scheme is selected before the generator so that one result is in
 * scope for the request and for the redaction in the `.pipe` below. A
 * credential the operation cannot use fails inside the span, after the
 * input is encoded: an invalid input is reported first.
 */
export const executeOperation = <
  S extends ResponseSpec,
  E extends ResponseSpec | undefined,
>(
  ctx: ClientContext,
  op: OperationDescriptor<S, E>,
  input: unknown,
): Effect.Effect<
  ResponseUnion<S>,
  BunnyClientError | OperationFailure<E>,
  never
> => {
  const selected = selectSecurity(op, ctx.credentials);
  const refusal = selected instanceof BunnyCredentialsError
    ? selected
    : undefined;
  const security = selected instanceof BunnyCredentialsError
    ? undefined
    : selected;
  return Effect.gen(function* () {
    // ENCODE, not decode: callers pass the schema's Type (Date, branded ids, …)
    // and the wire needs the Encoded form (ISO strings, …). Encoding also
    // validates the input against the Type side.
    const decoded: DecodedInput = op.input === undefined
      ? {}
      : yield* Schema.encodeUnknown(
        op.input as Schema.Schema<unknown, DecodedInput>,
      )(input).pipe(
        Effect.mapError((cause) =>
          new BunnyInputError({ operation: op.name, cause })
        ),
      );
    if (refusal !== undefined) return yield* refusal;
    const request = buildRequest(ctx, op, decoded, security);
    const response = yield* sendWithCredentialRedacted(
      ctx.http,
      security?.scheme,
      request,
    );
    const status = response.status;
    const successEntry = lookup(op.success, status);
    const errorEntry = lookup(op.error, status);
    const entry = successEntry ?? errorEntry;
    if (entry === undefined) {
      const text = yield* response.text.pipe(
        Effect.orElseSucceed(() => undefined),
      );
      return yield* new BunnyUnexpectedStatusError({
        operation: op.name,
        status,
        body: tryParseJson(text),
      });
    }
    const value = successEntry === undefined && entry.kind === "empty"
      ? yield* undeclaredErrorBody(response, entry.schema)
      : yield* decodeBody(op.name, status, response, entry);
    const result = { status, value };
    if (successEntry !== undefined) return result as ResponseUnion<S>;
    return yield* new BunnyResponseError({
      operation: op.name,
      response: result,
    }) as OperationFailure<E>;
  }).pipe(
    Effect.mapError(redactHttpClientError(security?.scheme)),
    Effect.scoped,
    Effect.withSpan(`bunny.${op.name}`, {
      attributes: { "http.request.method": op.method, "url.template": op.path },
    }),
  );
};
