import { describe, expect, it } from "vitest";
import { Effect, Schema } from "effect";
import {
  type BunnyClientError,
  BunnyCredentialsError,
  BunnyDecodeError,
  BunnyInputError,
  BunnyResponseError,
  BunnyUnexpectedStatusError,
} from "../mod.ts";

/**
 * The error classes narrow the way a consumer expects: `instanceof` and the
 * `_tag` discriminant both single out `BunnyResponseError`, so
 * `failure.response.status` type-checks after either test. Pinned here
 * because Effect 4's `Data.TaggedError` base changed shape and a consumer
 * program is the first place a narrowing regression would show.
 */
type Failure =
  | BunnyResponseError<{ readonly status: 404; readonly value: undefined }>
  | BunnyClientError;

const sample = (): Failure =>
  new BunnyResponseError({
    operation: "getZone",
    response: { status: 404, value: undefined },
  });

/**
 * Exhaustive over the union: a member added to `BunnyClientError` without a
 * case here leaves `failure` something other than `never` in the default
 * branch, and the file stops compiling.
 */
const describeFailure = (failure: Failure): string => {
  switch (failure._tag) {
    case "BunnyResponseError":
      return `HTTP ${failure.response.status}`;
    case "BunnyCredentialsError":
      return `credentials: ${failure.reason}`;
    case "BunnyInputError":
    case "BunnyDecodeError":
      return failure.cause.message;
    case "BunnyUnexpectedStatusError":
      return `unexpected HTTP ${failure.status}`;
    case "HttpClientError":
      return failure.reason._tag;
    default: {
      const unreachable: never = failure;
      return unreachable;
    }
  }
};

describe("error narrowing", () => {
  it("instanceof narrows to the response error", () => {
    const failure = sample();
    if (failure instanceof BunnyResponseError) {
      const status: number = failure.response.status;
      expect(status).toBe(404);
    } else {
      throw new Error("expected a BunnyResponseError");
    }
  });

  it("the _tag discriminant narrows to each member", () => {
    const failure = sample();
    switch (failure._tag) {
      case "BunnyResponseError": {
        const status: number = failure.response.status;
        expect(status).toBe(404);
        break;
      }
      case "BunnyCredentialsError":
      case "BunnyInputError":
      case "BunnyDecodeError":
      case "BunnyUnexpectedStatusError":
      case "HttpClientError":
        throw new Error(`unexpected ${failure._tag}`);
    }
  });

  it("a switch over the union is exhaustive with BunnyCredentialsError in it", () => {
    expect(describeFailure(sample())).toBe("HTTP 404");
    const refusal = new BunnyCredentialsError({
      operation: "getZone",
      reason: "kind",
      held: ["bearerToken"],
      accepted: ["accessKey"],
    });
    expect(describeFailure(refusal)).toBe("credentials: kind");
    // The control for the `never` above: with a member left out of the
    // cases, the same assignment does not compile.
    const partial = (failure: Failure): string => {
      switch (failure._tag) {
        case "BunnyCredentialsError":
          return failure.reason;
        default: {
          // @ts-expect-error the other members are still in the union here
          const unreachable: never = failure;
          return String(unreachable);
        }
      }
    };
    expect(partial(refusal)).toBe("kind");
  });

  it("Effect.catchTag narrows and removes the member from the channel", async () => {
    const program: Effect.Effect<
      number,
      Exclude<Failure, { _tag: "BunnyResponseError" }>
    > = Effect.fail(sample()).pipe(
      Effect.catchTag(
        "BunnyResponseError",
        (e) => Effect.succeed(e.response.status),
      ),
    );
    expect(await Effect.runPromise(program)).toBe(404);
  });

  it("every error class carries its tag and a message, and is yieldable", async () => {
    const issue = await Effect.runPromise(
      Effect.flip(Schema.decodeUnknownEffect(Schema.Number)("x")),
    );
    const errors: BunnyClientError[] = [
      new BunnyInputError({ operation: "op", cause: issue }),
      new BunnyCredentialsError({
        operation: "op",
        reason: "none",
        held: [],
        accepted: ["accessKey", "bearerToken"],
      }),
      new BunnyDecodeError({ operation: "op", status: 200, cause: issue }),
      new BunnyUnexpectedStatusError({
        operation: "op",
        status: 418,
        body: "teapot",
      }),
    ];
    for (const error of errors) {
      expect(error.message).toContain("op");
      const failed = await Effect.runPromise(Effect.flip(Effect.fail(error)));
      expect(failed).toBe(error);
    }
    expect(
      new BunnyDecodeError({ operation: "op", status: 200, cause: issue })
        .message,
    )
      .toMatch(/op: HTTP 200 body does not match the spec — .+/);
    expect(
      new BunnyCredentialsError({
        operation: "op",
        reason: "none",
        held: [],
        accepted: ["accessKey", "bearerToken"],
      }).message,
    ).toBe(
      "op: no credential — the operation needs an API key or a token and the client holds none",
    );
  });
});
