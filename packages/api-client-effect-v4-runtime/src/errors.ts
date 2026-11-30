import { Data, type Schema } from "effect";
import type { HttpClientError } from "effect/http";
import type { CredentialKind } from "./credentials.ts";

/** The caller's input did not satisfy the operation's input schema. */
export class BunnyInputError extends Data.TaggedError("BunnyInputError")<{
  readonly operation: string;
  readonly cause: Schema.SchemaError;
}> {
  override get message(): string {
    return `${this.operation}: invalid input — ${this.cause.message}`;
  }
}

const KIND_WORDS: Record<CredentialKind, string> = {
  accessKey: "an API key",
  bearerToken: "a token",
};

const kindWords = (kinds: ReadonlyArray<CredentialKind>): string =>
  kinds.map((kind) => KIND_WORDS[kind]).join(" or ");

/**
 * The client's credential cannot authenticate the operation, and nothing
 * was sent. `reason` says why: `none` and `both` when the client holds no
 * credential or two (the types forbid both, a cast or a JavaScript caller
 * does not), `kind` when it holds a token and the operation takes the API
 * key only. `held` and `accepted` name kinds of credential; no field and no
 * rendering carries a secret.
 */
export class BunnyCredentialsError
  extends Data.TaggedError("BunnyCredentialsError")<{
    readonly operation: string;
    readonly reason: "none" | "both" | "kind";
    readonly held: ReadonlyArray<CredentialKind>;
    readonly accepted: ReadonlyArray<CredentialKind>;
  }> {
  override get message(): string {
    const accepted = kindWords(this.accepted);
    if (this.reason === "none") {
      return `${this.operation}: no credential — the operation needs ${accepted} and the client holds none`;
    }
    if (this.reason === "both") {
      return `${this.operation}: two credentials — the client holds an API key and a token, and authenticates with one`;
    }
    return `${this.operation}: wrong kind of credential — the client holds ${
      kindWords(this.held)
    } and the operation accepts ${accepted} only`;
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
 * `BunnyResponseError`. `BunnyCredentialsError` is raised on call, before
 * any request. `HttpClientError` covers transport failures
 * (connection, timeout, malformed body) and comes straight from Effect's
 * `effect/http`: one class, tagged `"HttpClientError"`, whose `reason`
 * (`TransportError`, `StatusCodeError`, …) says what happened.
 */
export type BunnyClientError =
  | BunnyInputError
  | BunnyCredentialsError
  | BunnyDecodeError
  | BunnyUnexpectedStatusError
  | HttpClientError.HttpClientError;
