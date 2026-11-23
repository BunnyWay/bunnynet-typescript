import process from "node:process";
import { afterEach, beforeEach, expect, test } from "vitest";
import { Effect, Layer, Schema } from "effect";
import { HttpClient, HttpClientResponse } from "@effect/platform";
import {
  BunnyCredentials,
  BunnyDecodeError,
  BunnyInputError,
} from "@bunny.net/api-client-effect-runtime";
import { BunnyCompute, DateTimeZ } from "../mod.ts";

/**
 * Every assertion on a date without a zone runs in a zone that is not UTC:
 * on a UTC machine plain `new Date` reads these dates right, and the test
 * would prove nothing. Setting `TZ` only moves the clock in a forked worker, not in
 * a worker thread, so the precondition below fails loudly if the pool ever
 * changes. `TZ` is deleted when it was unset: assigning `undefined` stores the
 * string "undefined", which is read as UTC.
 */
let savedZone: string | undefined;
beforeEach(() => {
  savedZone = process.env["TZ"];
  process.env["TZ"] = "America/New_York";
  expect(new Date("2026-11-18T10:00:00").getTime()).not.toBe(
    new Date("2026-11-18T10:00:00Z").getTime(),
  );
});
afterEach(() => {
  if (savedZone === undefined) delete process.env["TZ"];
  else process.env["TZ"] = savedZone;
});

/** Wire value, and the instant it must decode to. */
const cases: ReadonlyArray<readonly [string, string]> = [
  // Without a zone: read as UTC. Plain `new Date` reads these as local time.
  ["2026-11-18T10:00:00", "2026-11-18T10:00:00.000Z"],
  ["2026-11-18T10:00:00.1234567", "2026-11-18T10:00:00.123Z"],
  ["2026-11-18T10:00", "2026-11-18T10:00:00.000Z"],
  ["2026-11-18t10:00:00", "2026-11-18T10:00:00.000Z"],
  ["0001-01-01T00:00:00", "0001-01-01T00:00:00.000Z"],
  // With a zone, date-only, or another form: exactly as `new Date` reads them.
  ["2026-11-18T10:00:00Z", "2026-11-18T10:00:00.000Z"],
  ["2026-11-18T10:00:00z", "2026-11-18T10:00:00.000Z"],
  ["2026-11-18T10:00:00+02:00", "2026-11-18T08:00:00.000Z"],
  ["2026-11-18T10:00:00+0200", "2026-11-18T08:00:00.000Z"],
  ["2026-11-18", "2026-11-18T00:00:00.000Z"],
  ["Wed, 18 Nov 2026 10:00:00 GMT", "2026-11-18T10:00:00.000Z"],
  // A space instead of T is not handled: still local time (New York, +5h).
  ["2026-11-18 10:00:00", "2026-11-18T15:00:00.000Z"],
];

const failure = <A, E>(
  effect: Effect.Effect<A, E, BunnyCompute>,
  body: unknown,
) =>
  Effect.runPromise(
    Effect.flip(effect).pipe(
      Effect.provide(
        Layer.provide(
          BunnyCompute.Default,
          Layer.merge(
            Layer.succeed(
              HttpClient.HttpClient,
              HttpClient.make((request) =>
                Effect.succeed(
                  HttpClientResponse.fromWeb(
                    request,
                    new Response(JSON.stringify(body), {
                      status: 200,
                      headers: { "content-type": "application/json" },
                    }),
                  ),
                )
              ),
            ),
            BunnyCredentials.layer("test-key"),
          ),
        ),
      ),
    ),
  );

test("DateTimeZ reads a date-time without a zone as UTC and every other string as new Date does", () => {
  const decode = Schema.decodeUnknownSync(DateTimeZ);
  for (const [wire, instant] of cases) {
    expect(decode(wire).toISOString(), wire).toBe(instant);
  }
});

test("DateTimeZ rejects what is not a date and writes Z", () => {
  expect(() => Schema.decodeUnknownSync(DateTimeZ)("garbage")).toThrow();
  expect(() => Schema.decodeUnknownSync(DateTimeZ)("")).toThrow();
  expect(
    Schema.encodeUnknownSync(DateTimeZ)(new Date("2026-11-18T10:00:00Z")),
  ).toBe("2026-11-18T10:00:00.000Z");
});

/**
 * The reply the defect was reported on: `LastModified` of a script, written
 * without a zone. The shape is the reporter's account (no `Z`, no offset); the
 * value is illustrative, and no recording is held in this repository.
 */
test("a script whose LastModified has no zone decodes to the UTC instant", async () => {
  const script = await Effect.runPromise(
    Effect.flatMap(
      BunnyCompute,
      (compute) =>
        compute.getEdgeScriptByIdEndpointGetEdgeScriptById({
          path: { id: 42 },
        }),
    ).pipe(
      Effect.provide(
        Layer.provide(
          BunnyCompute.Default,
          Layer.merge(
            Layer.succeed(
              HttpClient.HttpClient,
              HttpClient.make((request) =>
                Effect.succeed(
                  HttpClientResponse.fromWeb(
                    request,
                    new Response(
                      JSON.stringify({
                        Id: 42,
                        LastModified: "2026-11-18T10:00:00",
                      }),
                      {
                        status: 200,
                        headers: { "content-type": "application/json" },
                      },
                    ),
                  ),
                )
              ),
            ),
            BunnyCredentials.layer("test-key"),
          ),
        ),
      ),
    ),
  );
  expect(script.status).toBe(200);
  expect(
    script.value.LastModified?.toISOString(),
  ).toBe("2026-11-18T10:00:00.000Z");
});

test("an unparseable date in a reply is a BunnyDecodeError", async () => {
  const error = await failure(
    Effect.flatMap(
      BunnyCompute,
      (compute) =>
        compute.getEdgeScriptByIdEndpointGetEdgeScriptById({
          path: { id: 42 },
        }),
    ),
    { Id: 42, LastModified: "garbage" },
  );
  expect(error).toBeInstanceOf(BunnyDecodeError);
});

test("an invalid Date given as a parameter is a BunnyInputError, not a defect", async () => {
  const error = await failure(
    Effect.flatMap(
      BunnyCompute,
      (compute) =>
        compute.edgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpoint({
          path: { id: 42 },
          query: { dateFrom: new Date("not a date") },
        }),
    ),
    {},
  );
  expect(error).toBeInstanceOf(BunnyInputError);
});
