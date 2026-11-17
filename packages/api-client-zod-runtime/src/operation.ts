import { z } from "zod";
import {
  BunnyDecodeError,
  BunnyInputError,
  BunnyRequestError,
  BunnyResponseError,
  BunnyUnexpectedStatusError,
} from "./errors.ts";

// ---------------------------------------------------------------------------
// Response typing — shared by every generated client.
// ---------------------------------------------------------------------------

/** How a response body is read before (or instead of) schema decoding. `stream` is read fully, like `binary`. */
export type ResponseKind = "json" | "text" | "empty" | "binary" | "stream";

export interface ResponseEntry {
  readonly schema: z.ZodType;
  readonly kind: ResponseKind;
}

/** Status code (or `"default"`) → how to read + decode that response. */
export type ResponseSpec = Record<string, ResponseEntry>;

export type ResponseValue<T extends ResponseEntry> = T["kind"] extends
  "stream" | "binary" ? ArrayBuffer
  : z.output<T["schema"]>;

/** The `{ status, value }` union an operation resolves (or rejects) with, one member per documented status. */
export type ResponseUnion<T extends ResponseSpec> = {
  [K in keyof T]: K extends "default"
    ? { readonly status: number; readonly value: ResponseValue<T[K]> }
    : K extends `${infer N extends number}`
      ? { readonly status: N; readonly value: ResponseValue<T[K]> }
    : K extends number
      ? { readonly status: K; readonly value: ResponseValue<T[K]> }
    : { readonly status: number; readonly value: ResponseValue<T[K]> };
}[keyof T];

/** The typed rejection for an operation's documented error statuses (`never` when the spec documents none). */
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
  /** Operation id, used in error messages. */
  readonly name: string;
  readonly method: HttpMethod;
  /** Path template with `{param}` placeholders. */
  readonly path: string;
  /** The spec's server URL for this operation; `ClientOptions.baseUrl` overrides it. */
  readonly baseUrl?: string;
  /** How the credential is sent. Omit for unauthenticated operations. */
  readonly security?: SecurityScheme;
  /** `{ path?, query?, headers?, body? }` schema; omit when the operation takes no input. */
  readonly input?: z.ZodType;
  /** Request body content type; defaults to JSON. */
  readonly contentType?: string;
  readonly success: S;
  readonly error?: E;
}

/** What every generated `create<Name>(options)` accepts. */
export interface ClientOptions {
  /** The API key. Generated clients require it when their spec declares a security scheme. */
  readonly accessKey?: string;
  /** Overrides the spec's server URL — e.g. to point a client at a staging host. */
  readonly baseUrl?: string;
  /** The `fetch` to send requests with; defaults to the global one. */
  readonly fetch?: typeof fetch;
  /** Headers added to every request (the operation's own headers win). */
  readonly headers?: Record<string, string>;
}

/** What a generated client captures once at creation. */
export interface ClientContext {
  readonly options: ClientOptions;
  readonly fetch: typeof fetch;
}

export const createContext = (options: ClientOptions): ClientContext => ({
  options,
  // Bound at call time so a browser's `window.fetch` keeps its receiver.
  fetch: options.fetch ?? ((input, init) => globalThis.fetch(input, init)),
});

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

/** The wire body plus the content-type header to send with it (none for multipart: `fetch` adds the boundary). */
const encodeBody = (
  body: unknown,
  contentType: string | undefined,
): { readonly body: BodyInit; readonly contentType?: string } => {
  const normalized = (contentType ?? "application/json").toLowerCase();
  if (normalized.includes("multipart/form-data")) {
    return { body: encodeFormData(body) };
  }
  if (normalized.startsWith("text/")) {
    return { body: String(body), contentType };
  }
  if (normalized.includes("application/octet-stream")) {
    if (body instanceof Uint8Array || body instanceof ArrayBuffer) {
      // A plain ArrayBuffer is what every runtime accepts as BodyInit.
      const bytes = body instanceof ArrayBuffer ? body : (body.buffer.slice(
        body.byteOffset,
        body.byteOffset + body.byteLength,
      ) as ArrayBuffer);
      return { body: bytes, contentType };
    }
    // A string body is the file's text; JSON-encoding it would send quotes.
    if (typeof body === "string") return { body, contentType };
  }
  // JSON and JSON-flavoured media types (application/merge-patch+json, …).
  return {
    body: JSON.stringify(body),
    contentType: contentType ?? "application/json",
  };
};

const REDACTED = "<redacted>";

/** UTF-8 then base64, with web APIs only (`btoa` alone is Latin-1). */
const base64 = (text: string): string =>
  btoa(
    Array.from(new TextEncoder().encode(text), (b) => String.fromCharCode(b))
      .join(""),
  );

/**
 * The ONE place the credential is read: setting the auth header / query
 * param on the outgoing request.
 */
const applySecurity = (
  op: OperationDescriptor<ResponseSpec, ResponseSpec | undefined>,
  options: ClientOptions,
  url: URL,
  headers: Headers,
): void => {
  const scheme = op.security;
  if (!scheme) return;
  const secret = options.accessKey;
  if (secret === undefined) {
    throw new Error(
      `${op.name}: this operation needs an API key — pass accessKey when creating the client`,
    );
  }
  switch (scheme.type) {
    case "apiKey":
      if (scheme.in === "query") url.searchParams.append(scheme.name, secret);
      else if (scheme.in === "cookie") {
        headers.set("cookie", `${scheme.name}=${encodeURIComponent(secret)}`);
      } else headers.set(scheme.name, secret);
      return;
    case "http":
      // `basic` takes the credential as `user:password`.
      headers.set(
        "authorization",
        scheme.scheme === "basic"
          ? `Basic ${base64(secret)}`
          : `Bearer ${secret}`,
      );
      return;
    default:
      // oauth2 / openIdConnect: the credential is an already-issued token.
      headers.set("authorization", `Bearer ${secret}`);
  }
};

/** The URL as it may appear in an error: the credential replaced when it travels in the query. */
const redactUrl = (url: URL, scheme: SecurityScheme | undefined): string => {
  if (scheme?.type === "apiKey" && scheme.in === "query") {
    const copy = new URL(url);
    copy.searchParams.set(scheme.name, REDACTED);
    return copy.toString();
  }
  return url.toString();
};

const buildRequest = (
  ctx: ClientContext,
  op: OperationDescriptor<ResponseSpec, ResponseSpec | undefined>,
  decoded: DecodedInput,
): { readonly url: URL; readonly init: RequestInit } => {
  const baseUrl = ctx.options.baseUrl ?? op.baseUrl;
  if (!baseUrl) {
    throw new Error(
      `${op.name}: no baseUrl — the spec has no server URL, pass one in ClientOptions`,
    );
  }
  const path = resolvePath(op.path, decoded.path);
  const url = new URL(
    `${trimSlash(baseUrl)}${path.startsWith("/") ? "" : "/"}${path}`,
  );
  for (const [key, value] of toParamPairs(decoded.query)) {
    url.searchParams.append(key, value);
  }
  const headers = new Headers(ctx.options.headers);
  for (const [key, value] of toParamPairs(decoded.headers)) {
    headers.set(key, value);
  }
  let body: BodyInit | undefined;
  if (decoded.body !== undefined) {
    const encoded = encodeBody(decoded.body, op.contentType);
    body = encoded.body;
    if (encoded.contentType) headers.set("content-type", encoded.contentType);
  }
  applySecurity(op, ctx.options, url, headers);
  return { url, init: { method: op.method, headers, body } };
};

// ---------------------------------------------------------------------------
// Response reading
// ---------------------------------------------------------------------------

const readRaw = (response: Response, kind: ResponseKind): Promise<unknown> => {
  switch (kind) {
    case "json":
      return response.json();
    case "text":
      return response.text();
    case "binary":
    case "stream":
      return response.arrayBuffer();
    case "empty":
      return Promise.resolve(undefined);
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

/**
 * The body of an error status the spec declares without content: the text,
 * parsed when it is JSON, decoded by the status's schema. `undefined` when
 * it cannot be read or the schema rejects it (a client generated with
 * `z.undefined()` for that status).
 */
const undeclaredErrorBody = async (
  response: Response,
  schema: ResponseEntry["schema"],
): Promise<unknown> => {
  const text = await response.text().catch(() => undefined);
  const parsed = z.safeDecode(schema, tryParseJson(text));
  return parsed.success ? parsed.data : undefined;
};

const lookup = (
  spec: ResponseSpec | undefined,
  status: number,
): ResponseEntry | undefined =>
  spec === undefined ? undefined : (spec[String(status)] ?? spec["default"]);

// ---------------------------------------------------------------------------
// The executor
// ---------------------------------------------------------------------------

/**
 * Run one operation: encode the input, build the request, send it through
 * the client's `fetch`, and decode the response by status. Resolves with
 * `{ status, value }` for documented success statuses, rejects with a typed
 * `BunnyResponseError` for documented error statuses and with a
 * `BunnyClientError` for everything else.
 */
export const executeOperation = async <
  S extends ResponseSpec,
  E extends ResponseSpec | undefined,
>(
  ctx: ClientContext,
  op: OperationDescriptor<S, E>,
  input: unknown,
): Promise<ResponseUnion<S>> => {
  // ENCODE, not decode: callers pass the schema's output type (Date, …) and
  // the wire needs the input form (ISO strings, …). Encoding also validates.
  let decoded: DecodedInput = {};
  if (op.input !== undefined) {
    const encoded = z.safeEncode(op.input, input);
    if (!encoded.success) {
      throw new BunnyInputError({ operation: op.name, cause: encoded.error });
    }
    decoded = encoded.data as DecodedInput;
  }
  const { url, init } = buildRequest(ctx, op, decoded);
  const fail = (cause: unknown) =>
    new BunnyRequestError({
      operation: op.name,
      method: op.method,
      url: redactUrl(url, op.security),
      cause,
    });
  let response: Response;
  try {
    response = await ctx.fetch(url, init);
  } catch (cause) {
    throw fail(cause);
  }
  const status = response.status;
  const successEntry = lookup(op.success, status);
  const errorEntry = lookup(op.error, status);
  const entry = successEntry ?? errorEntry;
  if (entry === undefined) {
    const text = await response.text().catch(() => undefined);
    throw new BunnyUnexpectedStatusError({
      operation: op.name,
      status,
      body: tryParseJson(text),
    });
  }
  if (successEntry === undefined && entry.kind === "empty") {
    const value = await undeclaredErrorBody(response, entry.schema);
    throw new BunnyResponseError({
      operation: op.name,
      response: { status, value },
    });
  }
  let raw: unknown;
  try {
    raw = await readRaw(response, entry.kind);
  } catch (cause) {
    throw fail(cause);
  }
  let value: unknown;
  if (entry.kind === "binary" || entry.kind === "stream") {
    value = raw;
  } else {
    const parsed = z.safeDecode(entry.schema, raw);
    if (!parsed.success) {
      throw new BunnyDecodeError({
        operation: op.name,
        status,
        cause: parsed.error,
      });
    }
    value = parsed.data;
  }
  const result = { status, value };
  if (successEntry !== undefined) return result as ResponseUnion<S>;
  throw new BunnyResponseError({ operation: op.name, response: result });
};
