import { Effect, Redacted, Schema } from "effect";
import {
  Headers as HttpHeaders,
  HttpBody,
  type HttpClient,
  HttpClientError,
  HttpClientRequest,
  HttpClientResponse,
  UrlParams,
} from "effect/http";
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

/**
 * Any schema with no decoding and no encoding services: `Codec` is covariant
 * in its type parameters, so every concrete schema is assignable here, and
 * the `never` services pin every operation to `R = never`, whatever schema the
 * generator emits (`Schema.Top` would widen the services to `unknown`).
 */
export type ServiceFreeCodec = Schema.Codec<unknown, unknown, never, never>;

export interface ResponseEntry {
  readonly schema: ServiceFreeCodec;
  readonly kind: ResponseKind;
}

/** Status code (or `"default"`) → how to read + decode that response. */
export type ResponseSpec = Record<string, ResponseEntry>;

export type ResponseValue<T extends ResponseEntry> = T["kind"] extends
  "stream" | "binary" ? ArrayBuffer
  : T["schema"]["Type"];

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
  /** How the credential is sent: the first scheme the operation accepts. Omit for unauthenticated operations. */
  readonly security?: SecurityScheme;
  /** Every scheme the operation accepts, in the spec's order, when there are several; the one that fits the credential is sent. */
  readonly securityAlternatives?: ReadonlyArray<SecurityScheme>;
  /** `{ path?, query?, headers?, body? }` schema; omit when the operation takes no input. Its encoded side is checked against `DecodedInput`. */
  readonly input?: Schema.Codec<unknown, DecodedInput, never, never>;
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

/** The encoded form of an operation's input: what the generated input schema must encode to. */
export type DecodedInput = {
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

/** The scheme to authenticate with and the secret it carries. */
interface SelectedSecurity {
  readonly scheme: SecurityScheme;
  readonly secret: Redacted.Redacted<string>;
}

/**
 * Which of the operation's alternatives the credential is sent with:
 * nothing for an operation without one, a `BunnyCredentialsError` when no
 * alternative fits. The only reader of the descriptor's two security
 * fields: the write and every redaction take its result, so none of them
 * can look at a scheme other than the one sent.
 */
const selectSecurity = <
  S extends ResponseSpec,
  E extends ResponseSpec | undefined,
>(
  op: OperationDescriptor<S, E>,
  credentials: BunnyCredentialsShape,
): SelectedSecurity | BunnyCredentialsError | undefined => {
  const alternatives = op.securityAlternatives ??
    (op.security ? [op.security] : []);
  const first = alternatives[0];
  // A public operation: the credential is not looked at.
  if (first === undefined) return undefined;
  // `!== undefined`, not `in`: the types forbid holding both, but they admit
  // an explicit `undefined`, and a cast or a JavaScript caller builds anything.
  const { accessKey, bearerToken } = credentials;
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
  if (accessKey !== undefined && bearerToken !== undefined) {
    return refused("both", ["accessKey", "bearerToken"]);
  }
  if (bearerToken !== undefined) {
    const scheme = ofKind("bearerToken");
    return scheme === undefined
      ? refused("kind", ["bearerToken"])
      : { scheme, secret: bearerToken };
  }
  if (accessKey === undefined) return refused("none", []);
  // With no scheme of its kind the key goes out with the first alternative,
  // as every 1.x runtime sent it; the next major refuses instead.
  return { scheme: ofKind("accessKey") ?? first, secret: accessKey };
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
          // Passed as the `Redacted` itself: Effect 4 sends it unwrapped and
          // keeps it redacted in inspection, errors and the client's span.
          return HttpClientRequest.appendUrlParam(
            request,
            scheme.name,
            selected.secret,
          );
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

/** The failed response with its body gone: only the status and headers survive, on a fresh `Response` shell. */
const shellResponse = (
  request: HttpClientRequest.HttpClientRequest,
  response: HttpClientResponse.HttpClientResponse,
): HttpClientResponse.HttpClientResponse => {
  const headers = new Headers();
  for (const [key, value] of Object.entries(response.headers)) {
    headers.set(key, value);
  }
  const status = response.status >= 200 && response.status <= 599
    ? response.status
    : 500;
  return HttpClientResponse.fromWeb(
    request,
    new Response(null, { status, headers }),
  );
};

/**
 * `effect/http` errors embed the outgoing request on their `reason`. Effect's
 * own redaction is render-context dependent (`UrlParams.CurrentRedactedNames`
 * and the header redaction only apply inside Effect's own logger context, and
 * cover a fixed list rather than Bunny's `AccessKey`), so a plain
 * `JSON.stringify` in user code would still print the key. Rebuilding the
 * error around a reason that carries the scrubbed request is the one layer
 * that makes "no rendering can reveal it" true. `request` and `response` on
 * the `HttpClientError` wrapper are getters over the reason, so rebuilding the
 * reason is enough. The body of a failed response has already been consumed
 * by the time a response reason is produced here, so the shell response keeps
 * only its status and headers.
 */
const redactHttpClientError =
  (scheme: SecurityScheme | undefined) => <X>(error: X): X => {
    const e: unknown = error;
    if (!HttpClientError.isHttpClientError(e)) return error;
    const reason = e.reason;
    const request = redactRequest(reason.request, scheme);
    const common = {
      request,
      cause: reason.cause,
      ...(reason.description === undefined
        ? {}
        : { description: reason.description }),
    };
    const rebuilt: HttpClientError.HttpClientErrorReason = (() => {
      switch (reason._tag) {
        case "TransportError":
          return new HttpClientError.TransportError(common);
        case "EncodeError":
          return new HttpClientError.EncodeError(common);
        case "InvalidUrlError":
          return new HttpClientError.InvalidUrlError(common);
        case "StatusCodeError":
          return new HttpClientError.StatusCodeError({
            ...common,
            response: shellResponse(request, reason.response),
          });
        case "DecodeError":
          return new HttpClientError.DecodeError({
            ...common,
            response: shellResponse(request, reason.response),
          });
        case "EmptyBodyError":
          return new HttpClientError.EmptyBodyError({
            ...common,
            response: shellResponse(request, reason.response),
          });
      }
    })();
    return new HttpClientError.HttpClientError({ reason: rebuilt }) as X;
  };

/**
 * The names the credential travels under, added to Effect's own redaction
 * lists for the duration of the call: the HTTP client's span records request
 * headers only when a consumer opts in (`TracerHeaderFilter`) and URL
 * parameters always, and its default lists know `authorization` and `cookie`
 * but not Bunny's `AccessKey`. `authorization` is added all the same for the
 * schemes that write it, since a consumer can replace the default list.
 * Defence in depth beside the `Redacted` value itself; the `bunny.<op>` span
 * never carries the input.
 */
const withCredentialRedacted = <A, E, R>(
  scheme: SecurityScheme | undefined,
  effect: Effect.Effect<A, E, R>,
): Effect.Effect<A, E, R> => {
  if (!scheme) return effect;
  const name = scheme.type !== "apiKey"
    ? "authorization"
    : scheme.in === "cookie"
    ? "cookie"
    : scheme.name;
  const ref = scheme.type === "apiKey" && scheme.in === "query"
    ? UrlParams.CurrentRedactedNames
    : HttpHeaders.CurrentRedactedNames;
  return Effect.flatMap(
    ref,
    (names) => Effect.provideService(ref, [...names, name])(effect),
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
): Effect.Effect<unknown, HttpClientError.HttpClientError> => {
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
    return yield* Schema.decodeUnknownEffect(entry.schema)(raw).pipe(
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
  schema: ServiceFreeCodec,
): Effect.Effect<unknown> =>
  response.text.pipe(
    Effect.map(tryParseJson),
    Effect.flatMap(Schema.decodeUnknownEffect(schema)),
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
 * typed `BunnyResponseError` for documented error statuses, and with a
 * `BunnyCredentialsError`, before any request, when the credential fits none
 * of the schemes the operation accepts.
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
  // Selected once, out here, so the generator and the `.pipe` below read the
  // same scheme: the one written on the request is the one redacted.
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
      : yield* Schema.encodeUnknownEffect(op.input)(input).pipe(
        Effect.mapError((cause) =>
          new BunnyInputError({ operation: op.name, cause })
        ),
      );
    // After the input, so an invalid input wins over the refusal.
    if (refusal !== undefined) return yield* refusal;
    const request = buildRequest(ctx, op, decoded, security);
    const response = yield* withCredentialRedacted(
      security?.scheme,
      ctx.http.execute(request),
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
    // Kept for symmetry with the Effect 3 runtime: in Effect 4 `execute` adds
    // no `Scope` to `R`, so this is a no-op on the requirements.
    Effect.scoped,
    Effect.withSpan(`bunny.${op.name}`, {
      attributes: { "http.request.method": op.method, "url.template": op.path },
    }),
  );
};
