import { z } from "zod";

type Issues = z.ZodError;

type Line = {
  readonly path: ReadonlyArray<PropertyKey>;
  readonly message: string;
};

/**
 * One line per issue, with `prefix` ahead of its path. An `invalid_union`
 * issue is replaced by the lines of the branch that got furthest; with no
 * branch to show it stays a line of its own.
 */
const issueLines = (
  issues: ReadonlyArray<z.core.$ZodIssue>,
  prefix: ReadonlyArray<PropertyKey>,
): Array<Line> =>
  issues.flatMap((issue) => {
    const path = [...prefix, ...issue.path];
    if (issue.code === "invalid_union") {
      let furthest: Array<Line> = [];
      let depth = -1;
      for (const branch of issue.errors) {
        const lines = issueLines(branch, path);
        const reached = lines.reduce(
          (deepest, line) => Math.max(deepest, line.path.length),
          -1,
        );
        if (reached > depth) {
          furthest = lines;
          depth = reached;
        }
      }
      if (furthest.length > 0) return furthest;
    }
    return [{ path, message: issue.message }];
  });

/**
 * Renders a `ZodError` as `z.prettifyError` does, except below a union.
 * `prettifyError` prints `✖ Invalid input` for a value no branch accepts
 * and nothing of the branches; this prints the issues of one branch
 * instead, under the union's own path, and does the same for a union
 * inside that branch.
 *
 * The branch is chosen by a heuristic: the one whose issues reach the
 * deepest path, as the branch the value most likely meant, and the first
 * on a tie. It can pick the wrong one. Every branch's issues are on the
 * error's `cause`, the untouched `ZodError`, under the `errors` of its
 * `invalid_union` issues.
 *
 * A union issue without branch issues (a discriminated union given an
 * unknown discriminator) keeps its own message.
 */
const describeIssues = (error: Issues): string =>
  issueLines(error.issues, [])
    .sort((a, b) => a.path.length - b.path.length)
    .flatMap((line) => [
      `✖ ${line.message}`,
      ...(line.path.length > 0
        ? [`  → at ${z.core.toDotPath(line.path)}`]
        : []),
    ])
    .join("\n");

/**
 * The caller's input did not satisfy the operation's input schema. `message`
 * shows one branch of a union the input fails; `cause` has them all.
 */
export class BunnyInputError extends Error {
  readonly _tag = "BunnyInputError" as const;
  readonly operation: string;
  override readonly cause: Issues;
  constructor(args: { readonly operation: string; readonly cause: Issues }) {
    super(
      `${args.operation}: invalid input — ${describeIssues(args.cause)}`,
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
 *
 * `message` lists the issues. Where the schema is a union, it shows the
 * branch that got furthest, which is a guess; `cause` is the `ZodError`
 * with every branch.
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
        describeIssues(args.cause)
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
 * `url` has the credential removed when the API key travels in the query; a
 * token only ever travels in the `Authorization` header.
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

/** The two kinds of credential a client can hold: the API key or a token (a JWT). */
export type CredentialKind = "accessKey" | "bearerToken";

const kindWords: Record<CredentialKind, string> = {
  accessKey: "an API key (accessKey)",
  bearerToken: "a token (bearerToken)",
};

const kindsInWords = (kinds: ReadonlyArray<CredentialKind>): string =>
  kinds.map((kind) => kindWords[kind]).join(" or ");

/**
 * The client's credential cannot authenticate the operation, and nothing
 * was sent. `reason` says why: `none` and `both` when the client holds no
 * credential or two (the types forbid both, a cast or a JavaScript caller
 * does not), `kind` when it holds a token and the operation takes the API
 * key only. `held` and `accepted` name kinds of credential; no field and no
 * rendering carries a secret.
 */
export class BunnyCredentialsError extends Error {
  readonly _tag = "BunnyCredentialsError" as const;
  readonly operation: string;
  readonly reason: "none" | "both" | "kind";
  readonly held: ReadonlyArray<CredentialKind>;
  readonly accepted: ReadonlyArray<CredentialKind>;
  constructor(
    args: {
      readonly operation: string;
      readonly reason: "none" | "both" | "kind";
      readonly held: ReadonlyArray<CredentialKind>;
      readonly accepted: ReadonlyArray<CredentialKind>;
    },
  ) {
    const needs = `this operation needs ${kindsInWords(args.accepted)}`;
    super(
      `${args.operation}: ${
        args.reason === "none"
          ? `${needs} and the client holds no credential`
          : args.reason === "both"
          ? "the client holds both an API key and a token — pass accessKey or bearerToken, not both"
          : `${needs}, not ${kindsInWords(args.held)}`
      }`,
    );
    this.name = "BunnyCredentialsError";
    this.operation = args.operation;
    this.reason = args.reason;
    this.held = args.held;
    this.accepted = args.accepted;
  }
}

/**
 * Everything an operation can reject with besides its own typed
 * `BunnyResponseError`. Narrow with `instanceof` or on `_tag`.
 */
export type BunnyClientError =
  | BunnyInputError
  | BunnyCredentialsError
  | BunnyDecodeError
  | BunnyUnexpectedStatusError
  | BunnyRequestError;
