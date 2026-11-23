import process from "node:process";
import { afterEach, beforeEach, expect, test } from "vitest";
import { Effect, Layer } from "effect";
import { HttpClient, HttpClientResponse } from "@effect/platform";
import { BunnyCredentials } from "@bunny.net/api-client-effect-runtime";
import { BunnyStorage } from "../mod.ts";

/**
 * Upstream drift corrected by `specs/patches/storage.json`: the spec gives
 * `DateCreated` and `LastChanged` the format `datetime`, a misspelling of
 * `date-time`, so they would be plain strings; and the API writes them without a
 * zone. The first entry of the first listing carries the dates of the spec's
 * own example reply (`specs/storage.json`), the only evidence held in this
 * repository. The second is a guess: `0001-01-01T00:00:00` is what a .NET
 * serializer writes for an unset date. No live listing is recorded, so what a
 * directory entry really carries is not known.
 */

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

const example = [
  {
    ObjectName: "300kb.jpg",
    IsDirectory: false,
    DateCreated: "2017-03-10T03:06:48.203",
    LastChanged: "2017-03-10T03:06:48.203",
  },
  // A guess, not a recording: see above.
  {
    ObjectName: "images",
    IsDirectory: true,
    DateCreated: "0001-01-01T00:00:00",
    LastChanged: "0001-01-01T00:00:00",
  },
];
const zoned = [{
  ObjectName: "300kb.jpg",
  DateCreated: "2017-03-10T03:06:48.203Z",
  LastChanged: "2017-03-10T05:06:48.203+02:00",
}];

const list = (body: unknown) =>
  Effect.runPromise(
    Effect.flatMap(
      BunnyStorage,
      (storage) =>
        storage.getStorageZoneNamePath({
          path: { storageZoneName: "zone", path: "dir" },
        }),
    ).pipe(
      Effect.provide(
        Layer.provide(
          BunnyStorage.Default,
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

test("a listing with dates without a zone decodes them as UTC", async () => {
  const listing = await list(example);
  expect(listing.value.map((o) => o.DateCreated?.toISOString())).toEqual([
    "2017-03-10T03:06:48.203Z",
    "0001-01-01T00:00:00.000Z",
  ]);
  expect(listing.value.map((o) => o.LastChanged?.toISOString())).toEqual([
    "2017-03-10T03:06:48.203Z",
    "0001-01-01T00:00:00.000Z",
  ]);
});

test("a listing with dates that carry a zone decodes them as written", async () => {
  const [object] = (await list(zoned)).value;
  expect(object?.DateCreated?.toISOString()).toBe("2017-03-10T03:06:48.203Z");
  expect(object?.LastChanged?.toISOString()).toBe("2017-03-10T03:06:48.203Z");
});

test("a listing with a date that cannot be parsed fails to decode as a whole", async () => {
  await expect(list([{ ObjectName: "a", DateCreated: "" }])).rejects.toThrow(
    /body does not match the spec/,
  );
});
