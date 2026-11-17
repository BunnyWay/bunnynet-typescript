import { z } from "zod";

type Issues = z.ZodError;

/** The caller's input did not satisfy the operation's input schema. */
export class BunnyInputError extends Error {
  readonly _tag = "BunnyInputError" as const;
  readonly operation: string;
  override readonly cause: Issues;
  constructor(args: { readonly operation: string; readonly cause: Issues }) {
    super(
      `${args.operation}: invalid input — ${z.prettifyError(args.cause)}`,
    );
    this.name = "BunnyInputError";
    this.operation = args.operation;
    this.cause = args.cause;
  }
}

/**
 * The API answered with a status the spec documents as an error. `response`
 * is `{ status, value }` with `value` decoded by that status's schema, so
 * the error is as typed as the success value (see the operation's
 * `*Failure` type). For a status the spec declares without content, `value`
 * is the body the API sent anyway, parsed when it is JSON, or `undefined`
 * when there is none or the schema rejects it.
 *
 * `value` is the API's body as sent, not redacted, and can echo the
 * request's input: log it with care. `message` names the operation and the
 * status, never the body.
 */
export class BunnyResponseError<
  R = { readonly status: number; readonly value: unknown },
> extends Error {
  readonly _tag = "BunnyResponseError" as const;
  readonly operation: string;
  readonly response: R;
  constructor(args: { readonly operation: string; readonly response: R }) {
    const status = (args.response as { status?: number }).status;
    super(`${args.operation}: HTTP ${status ?? "?"}`);
    this.name = "BunnyResponseError";
    this.operation = args.operation;
    this.response = args.response;
  }
}

/**
 * The API answered with a documented status but a body the schema rejects.
 * This is the spec-drift signal: the fix belongs in a `patches.ts` next to
 * the surface's barrel, not in the caller.
 */
export class BunnyDecodeError extends Error {
  readonly _tag = "BunnyDecodeError" as const;
  readonly operation: string;
  readonly status: number;
  override readonly cause: Issues;
  constructor(
    args: {
      readonly operation: string;
      readonly status: number;
      readonly cause: Issues;
    },
  ) {
    super(
      `${args.operation}: HTTP ${args.status} body does not match the spec — ${
        z.prettifyError(args.cause)
      }`,
    );
    this.name = "BunnyDecodeError";
    this.operation = args.operation;
    this.status = args.status;
    this.cause = args.cause;
  }
}

/** The API answered with a status the spec does not document at all. `body` is the raw payload (JSON-parsed when possible). */
export class BunnyUnexpectedStatusError extends Error {
  readonly _tag = "BunnyUnexpectedStatusError" as const;
  readonly operation: string;
  readonly status: number;
  readonly body: unknown;
  constructor(
    args: {
      readonly operation: string;
      readonly status: number;
      readonly body: unknown;
    },
  ) {
    super(`${args.operation}: unexpected HTTP ${args.status}`);
    this.name = "BunnyUnexpectedStatusError";
    this.operation = args.operation;
    this.status = args.status;
    this.body = args.body;
  }
}

/**
 * The request never produced a response the operation could interpret:
 * `fetch` rejected (connection, DNS, abort) or the body could not be read.
 * `url` has the credential removed when the API key travels in the query.
 */
export class BunnyRequestError extends Error {
  readonly _tag = "BunnyRequestError" as const;
  readonly operation: string;
  readonly method: string;
  readonly url: string;
  override readonly cause: unknown;
  constructor(
    args: {
      readonly operation: string;
      readonly method: string;
      readonly url: string;
      readonly cause: unknown;
    },
  ) {
    super(
      `${args.operation}: ${args.method} ${args.url} failed — ${
        args.cause instanceof Error ? args.cause.message : String(args.cause)
      }`,
    );
    this.name = "BunnyRequestError";
    this.operation = args.operation;
    this.method = args.method;
    this.url = args.url;
    this.cause = args.cause;
  }
}

/**
 * Everything an operation can reject with besides its own typed
 * `BunnyResponseError`. Narrow with `instanceof` or on `_tag`.
 */
export type BunnyClientError =
  | BunnyInputError
  | BunnyDecodeError
  | BunnyUnexpectedStatusError
  | BunnyRequestError;
