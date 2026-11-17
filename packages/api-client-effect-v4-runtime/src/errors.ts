import { Data, type Schema } from "effect";
import type { HttpClientError } from "effect/http";

/** The caller's input did not satisfy the operation's input schema. */
export class BunnyInputError extends Data.TaggedError("BunnyInputError")<{
  readonly operation: string;
  readonly cause: Schema.SchemaError;
}> {
  override get message(): string {
    return `${this.operation}: invalid input — ${this.cause.message}`;
  }
}

/**
 * The API answered with a status the spec documents as an error. `response`
 * is `{ status, value }` with `value` decoded by that status's schema, so
 * the error channel is as typed as the success channel. For a status the
 * spec declares without content, `value` is the body the API sent anyway,
 * parsed when it is JSON, or `undefined` when there is none or the schema
 * rejects it.
 *
 * `value` is the API's body as sent, not redacted, and can echo the
 * request's input: log it with care. `message` names the operation and the
 * status, never the body.
 */
export class BunnyResponseError<
  R = { readonly status: number; readonly value: unknown },
> extends Data.TaggedError("BunnyResponseError")<{
  readonly operation: string;
  readonly response: R;
}> {
  override get message(): string {
    const status = (this.response as { status?: number }).status;
    return `${this.operation}: HTTP ${status ?? "?"}`;
  }
}

/**
 * The API answered with a documented status but a body the schema rejects.
 * This is the spec-drift signal: the fix belongs in a `patches.ts` next to
 * the surface's barrel, not in the caller.
 */
export class BunnyDecodeError extends Data.TaggedError("BunnyDecodeError")<{
  readonly operation: string;
  readonly status: number;
  readonly cause: Schema.SchemaError;
}> {
  override get message(): string {
    return `${this.operation}: HTTP ${this.status} body does not match the spec — ${this.cause.message}`;
  }
}

/** The API answered with a status the spec does not document at all. `body` is the raw payload (JSON-parsed when possible). */
export class BunnyUnexpectedStatusError
  extends Data.TaggedError("BunnyUnexpectedStatusError")<{
    readonly operation: string;
    readonly status: number;
    readonly body: unknown;
  }> {
  override get message(): string {
    return `${this.operation}: unexpected HTTP ${this.status}`;
  }
}

/**
 * Everything an operation can fail with besides its own typed
 * `BunnyResponseError`. `HttpClientError` covers transport failures
 * (connection, timeout, malformed body) and comes straight from Effect's
 * `effect/http`: one class, tagged `"HttpClientError"`, whose `reason`
 * (`TransportError`, `StatusCodeError`, …) says what happened.
 */
export type BunnyClientError =
  | BunnyInputError
  | BunnyDecodeError
  | BunnyUnexpectedStatusError
  | HttpClientError.HttpClientError;
