/**
 * @bunny.net/api-client-zod-runtime
 *
 * The shared runtime every generated Bunny.net Zod client depends on:
 *
 * - The error taxonomy — `BunnyInputError`, `BunnyResponseError`,
 *   `BunnyDecodeError`, `BunnyUnexpectedStatusError` and
 *   `BunnyRequestError` (transport), and `BunnyCredentialsError` when the
 *   client's credential (the API key or a token) does not fit the
 *   operation. Every operation rejects with one of them; narrow with
 *   `instanceof` or on `_tag`. A client built without the base URL an
 *   operation needs is a programming error and throws a plain `Error` at
 *   the call instead.
 * - `executeOperation` — runs one generated operation descriptor through
 *   the client's `fetch`: encodes the input with its Zod schema, sends the
 *   request with the scheme the credential fits, decodes the response by
 *   status. Pass your own `fetch` in
 *   `ClientOptions` for retries, timeouts, tracing or tests.
 */
export * from "./src/errors.ts";
export * from "./src/operation.ts";
