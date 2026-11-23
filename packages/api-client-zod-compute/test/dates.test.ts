import process from "node:process";
import { afterEach, beforeEach, expect, test } from "vitest";
import { z } from "zod";
import {
  BunnyDecodeError,
  BunnyInputError,
} from "@bunny.net/api-client-zod-runtime";
import { createBunnyCompute, DateTime } from "../mod.ts";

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

const compute = (body: unknown) =>
  createBunnyCompute({
    accessKey: "k",
    fetch: () =>
      Promise.resolve(
        new Response(JSON.stringify(body), {
          status: 200,
          headers: { "content-type": "application/json" },
        }),
      ),
  });

test("DateTime reads a date-time without a zone as UTC and every other string as new Date does", () => {
  for (const [wire, instant] of cases) {
    expect(z.decode(DateTime, wire).toISOString(), wire).toBe(instant);
  }
});

test("DateTime rejects what is not a date and writes Z", () => {
  expect(z.safeDecode(DateTime, "garbage").success).toBe(false);
  expect(z.safeDecode(DateTime, "").success).toBe(false);
  expect(z.encode(DateTime, new Date("2026-11-18T10:00:00Z"))).toBe(
    "2026-11-18T10:00:00.000Z",
  );
});

/**
 * The reply the defect was reported on: `LastModified` of a script, written
 * without a zone. The shape is the reporter's account (no `Z`, no offset); the
 * value is illustrative, and no recording is held in this repository.
 */
test("a script whose LastModified has no zone decodes to the UTC instant", async () => {
  const script = await compute({ Id: 42, LastModified: "2026-11-18T10:00:00" })
    .getEdgeScriptByIdEndpointGetEdgeScriptById({ path: { id: 42 } });
  expect(script.status).toBe(200);
  expect(
    script.value.LastModified?.toISOString(),
  ).toBe("2026-11-18T10:00:00.000Z");
});

test("an unparseable date in a reply is a BunnyDecodeError", async () => {
  const error = await compute({ Id: 42, LastModified: "garbage" })
    .getEdgeScriptByIdEndpointGetEdgeScriptById({ path: { id: 42 } })
    .catch((e: unknown) => e);
  expect(error).toBeInstanceOf(BunnyDecodeError);
});

test("an invalid Date given as a parameter is a BunnyInputError", async () => {
  const error = await compute({})
    .edgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpoint({
      path: { id: 42 },
      query: { dateFrom: new Date("not a date") },
    })
    .catch((e: unknown) => e);
  expect(error).toBeInstanceOf(BunnyInputError);
});
