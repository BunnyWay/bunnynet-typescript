import { Effect, Schema, Schedule } from "effect";
import * as Schemas from "./schemas.ts";

type SchemaType<S extends Schema.Schema.Any> = Schema.Schema.Type<S>;
export type ClientConfig = {
    baseUrl?: string
    headers?: Record<string, string>
    fetch?: typeof fetch
    auth?: AuthConfig
    interceptors?: Interceptors
    timeoutMs?: number
    retry?: RetryConfig
  };
export type OperationConfig = ClientConfig & {
    baseUrl?: string
  };
export type SecurityScheme = | { type: "http"; scheme: "bearer" | "basic"; description?: string }
  | { type: "apiKey"; in: "header" | "query" | "cookie"; name: string; description?: string }
  | { type: "oauth2"; flows: unknown; description?: string }
  | { type: "openIdConnect"; openIdConnectUrl: string; description?: string };
export type RetryPredicate = (error: unknown) => boolean;
export type RetryConfig = {
    times: number
    delayMs?: number
    while?: RetryPredicate
  };
export type AuthConfig = | { type: "bearer"; token: string }
  | { type: "basic"; username: string; password: string }
  | { type: "apiKey"; in: "header" | "query"; name: string; value: string };
export type RequestContext = {
    url: string
    method: string
    headers: Record<string, string>
    body?: BodyInit
  };
export type RequestInterceptor = (request: RequestContext) => Effect.Effect<RequestContext, unknown, never>;
export type ResponseInterceptor = (response: Response, request: RequestContext) => Effect.Effect<Response, unknown, never>;
export type Interceptors = {
    request?: RequestInterceptor[]
    response?: ResponseInterceptor[]
  };
export type ClientError = | { _tag: "InputError"; error: unknown }
  | { _tag: "RequestError"; error: unknown }
  | { _tag: "ResponseError"; error: unknown }
  | { _tag: "ResponseDecodeError"; status: number; error: unknown }
  | { _tag: "InterceptorError"; stage: "request" | "response"; error: unknown }
  | { _tag: "TimeoutError"; timeoutMs: number };
type ResponseKind = "json" | "text" | "empty" | "binary" | "stream";
type StreamValue = ReadableStream<Uint8Array> | null;
type BinaryValue = ArrayBuffer;
type ResponseEntry = { schema: Schema.Schema.Any; kind: ResponseKind };
type ResponseValue<T extends ResponseEntry> = T["kind"] extends "stream" ? StreamValue : T["kind"] extends "binary" ? BinaryValue : SchemaType<T["schema"]>;
type ResponseSpec = Record<string, ResponseEntry>;
type ResponseUnion<T extends ResponseSpec> = {
    [K in keyof T]: K extends "default"
      ? { status: number; value: ResponseValue<T[K]> }
      : K extends `${infer N extends number}`
        ? { status: N; value: ResponseValue<T[K]> }
        : K extends number
          ? { status: K; value: ResponseValue<T[K]> }
          : { status: number; value: ResponseValue<T[K]> }
  }[keyof T];
export type HttpError<T extends ResponseSpec> = { _tag: "HttpError"; response: ResponseUnion<T> };
type ErrorChannel<T extends ResponseSpec | undefined> = HttpError<Exclude<T, undefined>>;

export const securitySchemes = {
    key: {"type":"apiKey","in":"header","name":"AccessKey"} as SecurityScheme,
    token: {"type":"apiKey","in":"header","name":"Authorization"} as SecurityScheme,
    signature: {"type":"apiKey","in":"query","name":"sig"} as SecurityScheme,
    httpBearer: {"type":"http","scheme":"bearer"} as SecurityScheme
  } as const;

function resolveFetch(custom?: typeof fetch): typeof fetch {
  if (custom) return custom
  if (typeof fetch === "function") return fetch
  throw new Error("fetch is not available in this runtime")
}

function trimSlash(value: string): string {
  return value.replace(/\/+$/, "")
}

function encodeQuery(query?: Record<string, unknown>): string {
  if (!query) return ""
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined) continue
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item === undefined) continue
        params.append(key, String(item))
      }

      continue
    }

    params.append(key, String(value))
  }

  const qs = params.toString()
  return qs ? `?${qs}` : ""
}

function buildUrl(baseUrl: string, path: string, pathParams?: Record<string, unknown>, query?: Record<string, unknown>): string {
  const resolvedPath = path.replace(/\{([^}]+)\}/g, (_match, key) => {
    const raw = pathParams?.[key]
    if (raw === undefined || raw === null) {
      throw new Error(`Missing path param: ${key}`)
    }

    return encodeURIComponent(String(raw))
  })
  const base = trimSlash(baseUrl)
  const url = `${base}${resolvedPath.startsWith("/") ? "" : "/"}${resolvedPath}`
  return `${url}${encodeQuery(query)}`
}

function encodeBasicAuth(username: string, password: string): string {
  const raw = `${username}:${password}`
  const nodeBuffer = (globalThis as { Buffer?: { from(input: string): { toString(encoding: string): string } } }).Buffer
  if (nodeBuffer) {
    return nodeBuffer.from(raw).toString("base64")
  }

  if (typeof btoa === "function") {
    return btoa(raw)
  }

  throw new Error("Basic auth encoding is not available in this runtime")
}

function applyAuth(auth: AuthConfig | undefined, headers: Record<string, string>, query?: Record<string, unknown>): { headers: Record<string, string>; query?: Record<string, unknown> } {
  if (!auth) return { headers, query }

  const nextHeaders: Record<string, string> = { ...headers }

  let nextQuery = query ? { ...query } : undefined
  if (auth.type === "bearer") {
    nextHeaders.authorization = `Bearer ${auth.token}`
  } else if (auth.type === "basic") {
    nextHeaders.authorization = `Basic ${encodeBasicAuth(auth.username, auth.password)}`
  } else if (auth.type === "apiKey") {
    if (auth.in === "header") {
      nextHeaders[auth.name] = auth.value
    } else {
      nextQuery = { ...(nextQuery ?? {}), [auth.name]: auth.value }

    }

  }

  return { headers: nextHeaders, query: nextQuery }
}

function applyRequestInterceptors(request: RequestContext, interceptors?: RequestInterceptor[]): Effect.Effect<RequestContext, ClientError, never> {
  return (interceptors ?? []).reduce<Effect.Effect<RequestContext, ClientError, never>>(
    (effect, interceptor) =>
      effect.pipe(
        Effect.flatMap((current) => interceptor(current)),
        Effect.mapError((error) => ({ _tag: "InterceptorError" as const, stage: "request" as const, error }))
      ),
    Effect.succeed(request)
  )
}

function applyResponseInterceptors(response: Response, request: RequestContext, interceptors?: ResponseInterceptor[]): Effect.Effect<Response, ClientError, never> {
  return (interceptors ?? []).reduce<Effect.Effect<Response, ClientError, never>>(
    (effect, interceptor) =>
      effect.pipe(
        Effect.flatMap((current) => interceptor(current, request)),
        Effect.mapError((error) => ({ _tag: "InterceptorError" as const, stage: "response" as const, error }))
      ),
    Effect.succeed(response)
  )
}

function isRetryableStatus(status: number): boolean {
  return status === 408 || status === 429 || (status >= 500 && status < 600)
}

function defaultRetryPredicate(error: unknown): boolean {
  if (!error || typeof error !== "object") return false
  const tagged = error as { _tag?: string; response?: { status?: number } }

  if (tagged._tag === "RequestError" || tagged._tag === "ResponseError") return true
  if (tagged._tag === "TimeoutError") return true
  if (tagged._tag === "HttpError") {
    const status = tagged.response?.status
    return typeof status === "number" && isRetryableStatus(status)
  }

  return false
}

function applyRetry<A, E, R>(effect: Effect.Effect<A, E, R>, retry?: RetryConfig): Effect.Effect<A, E, R> {
  return retry
    ? effect.pipe(
        Effect.retry({
          times: retry.times,
          while: retry.while ?? defaultRetryPredicate,
          schedule: retry.delayMs ? Schedule.fixed(retry.delayMs) : undefined
        })
      )
    : effect
}

function applyTimeout<A, E, R>(effect: Effect.Effect<A, E, R>, timeoutMs?: number): Effect.Effect<A, E | ClientError, R> {
  return timeoutMs === undefined
    ? effect
    : effect.pipe(
        Effect.timeoutFail({
          duration: timeoutMs,
          onTimeout: () => ({ _tag: "TimeoutError" as const, timeoutMs })
        })
      )
}

function applyResilience<A, E, R>(effect: Effect.Effect<A, E, R>, config: ClientConfig): Effect.Effect<A, E | ClientError, R> {
  return applyRetry(applyTimeout(effect, config.timeoutMs), config.retry)
}

function mergeHeaders(base?: Record<string, string>, extra?: Record<string, string>, contentType?: string, hasBody?: boolean): Record<string, string> {
  const headers: Record<string, string> = { ...(base ?? {}), ...(extra ?? {}) }

  if (hasBody && contentType && !contentType.toLowerCase().includes("multipart/form-data")) {
    headers["content-type"] = contentType
  }

  return headers
}

function encodeFormData(body: unknown): FormData {
  if (typeof FormData === "undefined") {
    throw new Error("FormData is not available in this runtime")
  }

  if (body instanceof FormData) return body
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("multipart/form-data body must be an object")
  }

  const form = new FormData()
  for (const [key, value] of Object.entries(body as Record<string, unknown>)) {
    if (value === undefined) continue
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item === undefined) continue
        if (item === null) {
          form.append(key, "")
          continue
        }

        if (typeof Blob !== "undefined" && item instanceof Blob) {
          form.append(key, item)
          continue
        }

        if (typeof item === "object") {
          form.append(key, JSON.stringify(item))
          continue
        }

        form.append(key, String(item))
      }

      continue
    }

    if (value === null) {
      form.append(key, "")
      continue
    }

    if (typeof Blob !== "undefined" && value instanceof Blob) {
      form.append(key, value)
      continue
    }

    if (typeof value === "object") {
      form.append(key, JSON.stringify(value))
      continue
    }

    form.append(key, String(value))
  }

  return form
}

function encodeBody(body: unknown, contentType?: string): BodyInit | undefined {
  if (body === undefined) return undefined
  const normalized = contentType?.toLowerCase()
  if (normalized && normalized.includes("multipart/form-data")) {
    return encodeFormData(body)
  }

  if (!normalized || normalized.includes("application/json")) {
    return JSON.stringify(body)
  }

  if (normalized.startsWith("text/")) {
    return String(body)
  }

  return JSON.stringify(body)
}

function executeRequest(fetcher: typeof fetch, method: string, url: string, headers: Record<string, string>, body?: BodyInit): Effect.Effect<Response, ClientError, unknown> {
  return Effect.tryPromise({
    try: () => fetcher(url, { method, headers, body }),
    catch: (error) => ({ _tag: "RequestError" as const, error })
  })
}

function decodeInput<S extends Schema.Schema.Any>(schema: S, input: unknown): Effect.Effect<Schema.Schema.Type<S>, ClientError, unknown> {
  return Schema.decodeUnknown(schema)(input).pipe(
    Effect.mapError((error) => ({ _tag: "InputError" as const, error }))
  )
}

function tryParseJson(text: string | undefined): unknown {
  if (text === undefined || text === "") return undefined
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

function decodeResponse<TSuccess extends ResponseSpec, TError extends ResponseSpec | undefined>(response: Response, successSpec: TSuccess, errorSpec?: TError): Effect.Effect<ResponseUnion<TSuccess>, ClientError | ErrorChannel<TError>, unknown> {
  return Effect.tryPromise({
    try: async () => {
      const successEntry =
        (successSpec as Record<string, ResponseEntry>)[response.status] ?? successSpec.default
      const errorEntry =
        errorSpec ? (errorSpec as Record<string, ResponseEntry>)[response.status] ?? errorSpec.default : undefined
      const entry = successEntry ?? errorEntry
      if (!entry) {
        throw new Error(`Unexpected status: ${response.status}`)
      }

      let raw: unknown = undefined
      if (entry.kind === "empty" && !successEntry) {
        // An error declared without content: its body, parsed when it is JSON;
        // dropped below when its schema rejects it.
        raw = tryParseJson(await response.text().catch(() => undefined))
      } else if (entry.kind === "json") {
        raw = await response.json()
      } else if (entry.kind === "text") {
        raw = await response.text()
      } else if (entry.kind === "binary") {
        raw = await response.arrayBuffer()
      } else if (entry.kind === "stream") {
        raw = response.body
      }

      return { status: response.status, schema: entry.schema, raw, isError: !successEntry, kind: entry.kind }

    },
    catch: (error) => ({ _tag: "ResponseError" as const, error })
  }).pipe(
    Effect.flatMap(({ status, schema, raw, isError, kind }) =>
      (kind === "stream" || kind === "binary")
        ? (() => {
            const decoded = { status, value: raw }

            return isError
              ? Effect.fail({ _tag: "HttpError" as const, response: decoded as ResponseUnion<Exclude<TError, undefined>> })
              : Effect.succeed(decoded as ResponseUnion<TSuccess>)
          })()
        : Schema.decodeUnknown(schema)(raw).pipe(
            Effect.map((value) => ({ status, value })),
            Effect.mapError((error) => ({ _tag: "ResponseDecodeError" as const, status, error })),
            (decoding) => kind === "empty" && isError
              ? Effect.orElseSucceed(decoding, () => ({ status, value: undefined }))
              : decoding
          ).pipe(
            Effect.flatMap((decoded) =>
              isError
                ? Effect.fail({ _tag: "HttpError" as const, response: decoded as ResponseUnion<Exclude<TError, undefined>> })
                : Effect.succeed(decoded as ResponseUnion<TSuccess>)
            )
          )
    )
  )
}

export const InheritedResponseStatus204 = Schema.Undefined;
const InheritedSuccessSchemas = {
    "204": { schema: InheritedResponseStatus204, kind: "empty" },
  } as const;

export type InheritedSuccess = ResponseUnion<typeof InheritedSuccessSchemas>;
export type InheritedError = never;
export type InheritedResponse = InheritedSuccess | InheritedError;
export type InheritedFailure = never;

export const PublicResponseStatus204 = Schema.Undefined;
const PublicSuccessSchemas = {
    "204": { schema: PublicResponseStatus204, kind: "empty" },
  } as const;

export type PublicSuccess = ResponseUnion<typeof PublicSuccessSchemas>;
export type PublicError = never;
export type PublicResponse = PublicSuccess | PublicError;
export type PublicFailure = never;

export const OneSchemeResponseStatus204 = Schema.Undefined;
const OneSchemeSuccessSchemas = {
    "204": { schema: OneSchemeResponseStatus204, kind: "empty" },
  } as const;

export type OneSchemeSuccess = ResponseUnion<typeof OneSchemeSuccessSchemas>;
export type OneSchemeError = never;
export type OneSchemeResponse = OneSchemeSuccess | OneSchemeError;
export type OneSchemeFailure = never;

export const TwoAtOnceResponseStatus204 = Schema.Undefined;
const TwoAtOnceSuccessSchemas = {
    "204": { schema: TwoAtOnceResponseStatus204, kind: "empty" },
  } as const;

export type TwoAtOnceSuccess = ResponseUnion<typeof TwoAtOnceSuccessSchemas>;
export type TwoAtOnceError = never;
export type TwoAtOnceResponse = TwoAtOnceSuccess | TwoAtOnceError;
export type TwoAtOnceFailure = never;

export const UndeclaredResponseStatus204 = Schema.Undefined;
const UndeclaredSuccessSchemas = {
    "204": { schema: UndeclaredResponseStatus204, kind: "empty" },
  } as const;

export type UndeclaredSuccess = ResponseUnion<typeof UndeclaredSuccessSchemas>;
export type UndeclaredError = never;
export type UndeclaredResponse = UndeclaredSuccess | UndeclaredError;
export type UndeclaredFailure = never;

export const AnonymousResponseStatus204 = Schema.Undefined;
const AnonymousSuccessSchemas = {
    "204": { schema: AnonymousResponseStatus204, kind: "empty" },
  } as const;

export type AnonymousSuccess = ResponseUnion<typeof AnonymousSuccessSchemas>;
export type AnonymousError = never;
export type AnonymousResponse = AnonymousSuccess | AnonymousError;
export type AnonymousFailure = never;

export const UndeclaredOrKeyResponseStatus204 = Schema.Undefined;
const UndeclaredOrKeySuccessSchemas = {
    "204": { schema: UndeclaredOrKeyResponseStatus204, kind: "empty" },
  } as const;

export type UndeclaredOrKeySuccess = ResponseUnion<typeof UndeclaredOrKeySuccessSchemas>;
export type UndeclaredOrKeyError = never;
export type UndeclaredOrKeyResponse = UndeclaredOrKeySuccess | UndeclaredOrKeyError;
export type UndeclaredOrKeyFailure = never;

export const AnonymousOrKeyResponseStatus204 = Schema.Undefined;
const AnonymousOrKeySuccessSchemas = {
    "204": { schema: AnonymousOrKeyResponseStatus204, kind: "empty" },
  } as const;

export type AnonymousOrKeySuccess = ResponseUnion<typeof AnonymousOrKeySuccessSchemas>;
export type AnonymousOrKeyError = never;
export type AnonymousOrKeyResponse = AnonymousOrKeySuccess | AnonymousOrKeyError;
export type AnonymousOrKeyFailure = never;

export const TwoAtOnceOrHttpBearerResponseStatus204 = Schema.Undefined;
const TwoAtOnceOrHttpBearerSuccessSchemas = {
    "204": { schema: TwoAtOnceOrHttpBearerResponseStatus204, kind: "empty" },
  } as const;

export type TwoAtOnceOrHttpBearerSuccess = ResponseUnion<typeof TwoAtOnceOrHttpBearerSuccessSchemas>;
export type TwoAtOnceOrHttpBearerError = never;
export type TwoAtOnceOrHttpBearerResponse = TwoAtOnceOrHttpBearerSuccess | TwoAtOnceOrHttpBearerError;
export type TwoAtOnceOrHttpBearerFailure = never;

export const KeyOrHttpBearerResponseStatus204 = Schema.Undefined;
const KeyOrHttpBearerSuccessSchemas = {
    "204": { schema: KeyOrHttpBearerResponseStatus204, kind: "empty" },
  } as const;

export type KeyOrHttpBearerSuccess = ResponseUnion<typeof KeyOrHttpBearerSuccessSchemas>;
export type KeyOrHttpBearerError = never;
export type KeyOrHttpBearerResponse = KeyOrHttpBearerSuccess | KeyOrHttpBearerError;
export type KeyOrHttpBearerFailure = never;

export const makeClient = (config: ClientConfig) => {
    const fetcher = resolveFetch(config.fetch)
    return {
      inherited: () =>
        applyResilience(
          Effect.sync(() => undefined).pipe(
            Effect.flatMap(() => {
              const baseHeaders = mergeHeaders(config.headers, undefined)
              const auth = applyAuth(config.auth, baseHeaders, undefined)
              const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/inherited", undefined, auth.query)
              const request: RequestContext = { url, method: "GET", headers: auth.headers }
              return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                Effect.flatMap((prepared) =>
                  executeRequest(
                    fetcher,
                    prepared.method,
                    prepared.url,
                    prepared.headers,
                    prepared.body
                  ).pipe(
                    Effect.flatMap((response) =>
                      applyResponseInterceptors(response, prepared, config.interceptors?.response)
                    )
                  )
                )
              )
            }),
            Effect.flatMap((response) => decodeResponse(response, InheritedSuccessSchemas))
          ),
          config
        ),
      public: () =>
        applyResilience(
          Effect.sync(() => undefined).pipe(
            Effect.flatMap(() => {
              const baseHeaders = mergeHeaders(config.headers, undefined)
              const auth = applyAuth(config.auth, baseHeaders, undefined)
              const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/public", undefined, auth.query)
              const request: RequestContext = { url, method: "GET", headers: auth.headers }
              return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                Effect.flatMap((prepared) =>
                  executeRequest(
                    fetcher,
                    prepared.method,
                    prepared.url,
                    prepared.headers,
                    prepared.body
                  ).pipe(
                    Effect.flatMap((response) =>
                      applyResponseInterceptors(response, prepared, config.interceptors?.response)
                    )
                  )
                )
              )
            }),
            Effect.flatMap((response) => decodeResponse(response, PublicSuccessSchemas))
          ),
          config
        ),
      oneScheme: () =>
        applyResilience(
          Effect.sync(() => undefined).pipe(
            Effect.flatMap(() => {
              const baseHeaders = mergeHeaders(config.headers, undefined)
              const auth = applyAuth(config.auth, baseHeaders, undefined)
              const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/one-scheme", undefined, auth.query)
              const request: RequestContext = { url, method: "GET", headers: auth.headers }
              return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                Effect.flatMap((prepared) =>
                  executeRequest(
                    fetcher,
                    prepared.method,
                    prepared.url,
                    prepared.headers,
                    prepared.body
                  ).pipe(
                    Effect.flatMap((response) =>
                      applyResponseInterceptors(response, prepared, config.interceptors?.response)
                    )
                  )
                )
              )
            }),
            Effect.flatMap((response) => decodeResponse(response, OneSchemeSuccessSchemas))
          ),
          config
        ),
      twoAtOnce: () =>
        applyResilience(
          Effect.sync(() => undefined).pipe(
            Effect.flatMap(() => {
              const baseHeaders = mergeHeaders(config.headers, undefined)
              const auth = applyAuth(config.auth, baseHeaders, undefined)
              const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/two-at-once", undefined, auth.query)
              const request: RequestContext = { url, method: "GET", headers: auth.headers }
              return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                Effect.flatMap((prepared) =>
                  executeRequest(
                    fetcher,
                    prepared.method,
                    prepared.url,
                    prepared.headers,
                    prepared.body
                  ).pipe(
                    Effect.flatMap((response) =>
                      applyResponseInterceptors(response, prepared, config.interceptors?.response)
                    )
                  )
                )
              )
            }),
            Effect.flatMap((response) => decodeResponse(response, TwoAtOnceSuccessSchemas))
          ),
          config
        ),
      undeclared: () =>
        applyResilience(
          Effect.sync(() => undefined).pipe(
            Effect.flatMap(() => {
              const baseHeaders = mergeHeaders(config.headers, undefined)
              const auth = applyAuth(config.auth, baseHeaders, undefined)
              const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/undeclared", undefined, auth.query)
              const request: RequestContext = { url, method: "GET", headers: auth.headers }
              return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                Effect.flatMap((prepared) =>
                  executeRequest(
                    fetcher,
                    prepared.method,
                    prepared.url,
                    prepared.headers,
                    prepared.body
                  ).pipe(
                    Effect.flatMap((response) =>
                      applyResponseInterceptors(response, prepared, config.interceptors?.response)
                    )
                  )
                )
              )
            }),
            Effect.flatMap((response) => decodeResponse(response, UndeclaredSuccessSchemas))
          ),
          config
        ),
      anonymous: () =>
        applyResilience(
          Effect.sync(() => undefined).pipe(
            Effect.flatMap(() => {
              const baseHeaders = mergeHeaders(config.headers, undefined)
              const auth = applyAuth(config.auth, baseHeaders, undefined)
              const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/anonymous", undefined, auth.query)
              const request: RequestContext = { url, method: "GET", headers: auth.headers }
              return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                Effect.flatMap((prepared) =>
                  executeRequest(
                    fetcher,
                    prepared.method,
                    prepared.url,
                    prepared.headers,
                    prepared.body
                  ).pipe(
                    Effect.flatMap((response) =>
                      applyResponseInterceptors(response, prepared, config.interceptors?.response)
                    )
                  )
                )
              )
            }),
            Effect.flatMap((response) => decodeResponse(response, AnonymousSuccessSchemas))
          ),
          config
        ),
      undeclaredOrKey: () =>
        applyResilience(
          Effect.sync(() => undefined).pipe(
            Effect.flatMap(() => {
              const baseHeaders = mergeHeaders(config.headers, undefined)
              const auth = applyAuth(config.auth, baseHeaders, undefined)
              const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/undeclared-or-key", undefined, auth.query)
              const request: RequestContext = { url, method: "GET", headers: auth.headers }
              return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                Effect.flatMap((prepared) =>
                  executeRequest(
                    fetcher,
                    prepared.method,
                    prepared.url,
                    prepared.headers,
                    prepared.body
                  ).pipe(
                    Effect.flatMap((response) =>
                      applyResponseInterceptors(response, prepared, config.interceptors?.response)
                    )
                  )
                )
              )
            }),
            Effect.flatMap((response) => decodeResponse(response, UndeclaredOrKeySuccessSchemas))
          ),
          config
        ),
      anonymousOrKey: () =>
        applyResilience(
          Effect.sync(() => undefined).pipe(
            Effect.flatMap(() => {
              const baseHeaders = mergeHeaders(config.headers, undefined)
              const auth = applyAuth(config.auth, baseHeaders, undefined)
              const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/anonymous-or-key", undefined, auth.query)
              const request: RequestContext = { url, method: "GET", headers: auth.headers }
              return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                Effect.flatMap((prepared) =>
                  executeRequest(
                    fetcher,
                    prepared.method,
                    prepared.url,
                    prepared.headers,
                    prepared.body
                  ).pipe(
                    Effect.flatMap((response) =>
                      applyResponseInterceptors(response, prepared, config.interceptors?.response)
                    )
                  )
                )
              )
            }),
            Effect.flatMap((response) => decodeResponse(response, AnonymousOrKeySuccessSchemas))
          ),
          config
        ),
      twoAtOnceOrHttpBearer: () =>
        applyResilience(
          Effect.sync(() => undefined).pipe(
            Effect.flatMap(() => {
              const baseHeaders = mergeHeaders(config.headers, undefined)
              const auth = applyAuth(config.auth, baseHeaders, undefined)
              const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/two-at-once-or-http-bearer", undefined, auth.query)
              const request: RequestContext = { url, method: "GET", headers: auth.headers }
              return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                Effect.flatMap((prepared) =>
                  executeRequest(
                    fetcher,
                    prepared.method,
                    prepared.url,
                    prepared.headers,
                    prepared.body
                  ).pipe(
                    Effect.flatMap((response) =>
                      applyResponseInterceptors(response, prepared, config.interceptors?.response)
                    )
                  )
                )
              )
            }),
            Effect.flatMap((response) => decodeResponse(response, TwoAtOnceOrHttpBearerSuccessSchemas))
          ),
          config
        ),
      keyOrHttpBearer: () =>
        applyResilience(
          Effect.sync(() => undefined).pipe(
            Effect.flatMap(() => {
              const baseHeaders = mergeHeaders(config.headers, undefined)
              const auth = applyAuth(config.auth, baseHeaders, undefined)
              const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/key-or-http-bearer", undefined, auth.query)
              const request: RequestContext = { url, method: "GET", headers: auth.headers }
              return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                Effect.flatMap((prepared) =>
                  executeRequest(
                    fetcher,
                    prepared.method,
                    prepared.url,
                    prepared.headers,
                    prepared.body
                  ).pipe(
                    Effect.flatMap((response) =>
                      applyResponseInterceptors(response, prepared, config.interceptors?.response)
                    )
                  )
                )
              )
            }),
            Effect.flatMap((response) => decodeResponse(response, KeyOrHttpBearerSuccessSchemas))
          ),
          config
        )
    }
  };
export const makeClients = (config: ClientConfig) => {
    return {
      default: (config: ClientConfig) => {
          const fetcher = resolveFetch(config.fetch)
          return {
              inherited: () =>
                applyResilience(
                  Effect.sync(() => undefined).pipe(
                    Effect.flatMap(() => {
                      const baseHeaders = mergeHeaders(config.headers, undefined)
                      const auth = applyAuth(config.auth, baseHeaders, undefined)
                      const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/inherited", undefined, auth.query)
                      const request: RequestContext = { url, method: "GET", headers: auth.headers }
                      return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                        Effect.flatMap((prepared) =>
                          executeRequest(
                            fetcher,
                            prepared.method,
                            prepared.url,
                            prepared.headers,
                            prepared.body
                          ).pipe(
                            Effect.flatMap((response) =>
                              applyResponseInterceptors(response, prepared, config.interceptors?.response)
                            )
                          )
                        )
                      )
                    }),
                    Effect.flatMap((response) => decodeResponse(response, InheritedSuccessSchemas))
                  ),
                  config
                ),
              public: () =>
                applyResilience(
                  Effect.sync(() => undefined).pipe(
                    Effect.flatMap(() => {
                      const baseHeaders = mergeHeaders(config.headers, undefined)
                      const auth = applyAuth(config.auth, baseHeaders, undefined)
                      const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/public", undefined, auth.query)
                      const request: RequestContext = { url, method: "GET", headers: auth.headers }
                      return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                        Effect.flatMap((prepared) =>
                          executeRequest(
                            fetcher,
                            prepared.method,
                            prepared.url,
                            prepared.headers,
                            prepared.body
                          ).pipe(
                            Effect.flatMap((response) =>
                              applyResponseInterceptors(response, prepared, config.interceptors?.response)
                            )
                          )
                        )
                      )
                    }),
                    Effect.flatMap((response) => decodeResponse(response, PublicSuccessSchemas))
                  ),
                  config
                ),
              oneScheme: () =>
                applyResilience(
                  Effect.sync(() => undefined).pipe(
                    Effect.flatMap(() => {
                      const baseHeaders = mergeHeaders(config.headers, undefined)
                      const auth = applyAuth(config.auth, baseHeaders, undefined)
                      const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/one-scheme", undefined, auth.query)
                      const request: RequestContext = { url, method: "GET", headers: auth.headers }
                      return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                        Effect.flatMap((prepared) =>
                          executeRequest(
                            fetcher,
                            prepared.method,
                            prepared.url,
                            prepared.headers,
                            prepared.body
                          ).pipe(
                            Effect.flatMap((response) =>
                              applyResponseInterceptors(response, prepared, config.interceptors?.response)
                            )
                          )
                        )
                      )
                    }),
                    Effect.flatMap((response) => decodeResponse(response, OneSchemeSuccessSchemas))
                  ),
                  config
                ),
              twoAtOnce: () =>
                applyResilience(
                  Effect.sync(() => undefined).pipe(
                    Effect.flatMap(() => {
                      const baseHeaders = mergeHeaders(config.headers, undefined)
                      const auth = applyAuth(config.auth, baseHeaders, undefined)
                      const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/two-at-once", undefined, auth.query)
                      const request: RequestContext = { url, method: "GET", headers: auth.headers }
                      return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                        Effect.flatMap((prepared) =>
                          executeRequest(
                            fetcher,
                            prepared.method,
                            prepared.url,
                            prepared.headers,
                            prepared.body
                          ).pipe(
                            Effect.flatMap((response) =>
                              applyResponseInterceptors(response, prepared, config.interceptors?.response)
                            )
                          )
                        )
                      )
                    }),
                    Effect.flatMap((response) => decodeResponse(response, TwoAtOnceSuccessSchemas))
                  ),
                  config
                ),
              undeclared: () =>
                applyResilience(
                  Effect.sync(() => undefined).pipe(
                    Effect.flatMap(() => {
                      const baseHeaders = mergeHeaders(config.headers, undefined)
                      const auth = applyAuth(config.auth, baseHeaders, undefined)
                      const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/undeclared", undefined, auth.query)
                      const request: RequestContext = { url, method: "GET", headers: auth.headers }
                      return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                        Effect.flatMap((prepared) =>
                          executeRequest(
                            fetcher,
                            prepared.method,
                            prepared.url,
                            prepared.headers,
                            prepared.body
                          ).pipe(
                            Effect.flatMap((response) =>
                              applyResponseInterceptors(response, prepared, config.interceptors?.response)
                            )
                          )
                        )
                      )
                    }),
                    Effect.flatMap((response) => decodeResponse(response, UndeclaredSuccessSchemas))
                  ),
                  config
                ),
              anonymous: () =>
                applyResilience(
                  Effect.sync(() => undefined).pipe(
                    Effect.flatMap(() => {
                      const baseHeaders = mergeHeaders(config.headers, undefined)
                      const auth = applyAuth(config.auth, baseHeaders, undefined)
                      const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/anonymous", undefined, auth.query)
                      const request: RequestContext = { url, method: "GET", headers: auth.headers }
                      return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                        Effect.flatMap((prepared) =>
                          executeRequest(
                            fetcher,
                            prepared.method,
                            prepared.url,
                            prepared.headers,
                            prepared.body
                          ).pipe(
                            Effect.flatMap((response) =>
                              applyResponseInterceptors(response, prepared, config.interceptors?.response)
                            )
                          )
                        )
                      )
                    }),
                    Effect.flatMap((response) => decodeResponse(response, AnonymousSuccessSchemas))
                  ),
                  config
                ),
              undeclaredOrKey: () =>
                applyResilience(
                  Effect.sync(() => undefined).pipe(
                    Effect.flatMap(() => {
                      const baseHeaders = mergeHeaders(config.headers, undefined)
                      const auth = applyAuth(config.auth, baseHeaders, undefined)
                      const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/undeclared-or-key", undefined, auth.query)
                      const request: RequestContext = { url, method: "GET", headers: auth.headers }
                      return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                        Effect.flatMap((prepared) =>
                          executeRequest(
                            fetcher,
                            prepared.method,
                            prepared.url,
                            prepared.headers,
                            prepared.body
                          ).pipe(
                            Effect.flatMap((response) =>
                              applyResponseInterceptors(response, prepared, config.interceptors?.response)
                            )
                          )
                        )
                      )
                    }),
                    Effect.flatMap((response) => decodeResponse(response, UndeclaredOrKeySuccessSchemas))
                  ),
                  config
                ),
              anonymousOrKey: () =>
                applyResilience(
                  Effect.sync(() => undefined).pipe(
                    Effect.flatMap(() => {
                      const baseHeaders = mergeHeaders(config.headers, undefined)
                      const auth = applyAuth(config.auth, baseHeaders, undefined)
                      const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/anonymous-or-key", undefined, auth.query)
                      const request: RequestContext = { url, method: "GET", headers: auth.headers }
                      return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                        Effect.flatMap((prepared) =>
                          executeRequest(
                            fetcher,
                            prepared.method,
                            prepared.url,
                            prepared.headers,
                            prepared.body
                          ).pipe(
                            Effect.flatMap((response) =>
                              applyResponseInterceptors(response, prepared, config.interceptors?.response)
                            )
                          )
                        )
                      )
                    }),
                    Effect.flatMap((response) => decodeResponse(response, AnonymousOrKeySuccessSchemas))
                  ),
                  config
                ),
              twoAtOnceOrHttpBearer: () =>
                applyResilience(
                  Effect.sync(() => undefined).pipe(
                    Effect.flatMap(() => {
                      const baseHeaders = mergeHeaders(config.headers, undefined)
                      const auth = applyAuth(config.auth, baseHeaders, undefined)
                      const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/two-at-once-or-http-bearer", undefined, auth.query)
                      const request: RequestContext = { url, method: "GET", headers: auth.headers }
                      return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                        Effect.flatMap((prepared) =>
                          executeRequest(
                            fetcher,
                            prepared.method,
                            prepared.url,
                            prepared.headers,
                            prepared.body
                          ).pipe(
                            Effect.flatMap((response) =>
                              applyResponseInterceptors(response, prepared, config.interceptors?.response)
                            )
                          )
                        )
                      )
                    }),
                    Effect.flatMap((response) => decodeResponse(response, TwoAtOnceOrHttpBearerSuccessSchemas))
                  ),
                  config
                ),
              keyOrHttpBearer: () =>
                applyResilience(
                  Effect.sync(() => undefined).pipe(
                    Effect.flatMap(() => {
                      const baseHeaders = mergeHeaders(config.headers, undefined)
                      const auth = applyAuth(config.auth, baseHeaders, undefined)
                      const url = buildUrl((config.baseUrl ?? "https://api.example.com"), "/key-or-http-bearer", undefined, auth.query)
                      const request: RequestContext = { url, method: "GET", headers: auth.headers }
                      return applyRequestInterceptors(request, config.interceptors?.request).pipe(
                        Effect.flatMap((prepared) =>
                          executeRequest(
                            fetcher,
                            prepared.method,
                            prepared.url,
                            prepared.headers,
                            prepared.body
                          ).pipe(
                            Effect.flatMap((response) =>
                              applyResponseInterceptors(response, prepared, config.interceptors?.response)
                            )
                          )
                        )
                      )
                    }),
                    Effect.flatMap((response) => decodeResponse(response, KeyOrHttpBearerSuccessSchemas))
                  ),
                  config
                )
            }
        }
    }
  };
