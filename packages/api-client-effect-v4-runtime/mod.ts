/**
 * @bunny.net/api-client-effect-v4-runtime
 *
 * The shared runtime every generated Bunny.net Effect 4 client depends on:
 *
 * - `BunnyCredentials` — the service that carries one credential, the
 *   API key or a JWT (a `Redacted` string). Provide it with
 *   `BunnyCredentials.layer(key)`, `BunnyCredentials.fromEnv()` or
 *   `BunnyCredentials.bearer(jwt)`.
 * - The error taxonomy — tagged errors on the Effect error channel
 *   (`BunnyInputError`, `BunnyCredentialsError`, `BunnyResponseError`,
 *   `BunnyDecodeError`, `BunnyUnexpectedStatusError`); transport failures
 *   surface as Effect's own `HttpClientError` from `effect/http`.
 * - `executeOperation` — runs one generated operation descriptor
 *   against the `HttpClient` from context. Generated clients never
 *   touch `fetch`: whichever `HttpClient` layer the caller provides
 *   (`FetchHttpClient.layer`, `NodeHttpClient.layer`, a test stub) is
 *   what sends the request, and retry / timeout / tracing are the
 *   caller's `HttpClient` combinators, not generated code.
 */
export * from "./src/credentials.ts";
export * from "./src/errors.ts";
export * from "./src/operation.ts";
