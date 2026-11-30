import process from "node:process";
import { afterEach, beforeEach, expect, test } from "vitest";
import { Effect, Layer } from "effect";
import { HttpClient, HttpClientResponse } from "@effect/platform";
import {
  BunnyCredentials,
  BunnyDecodeError,
  BunnyResponseError,
} from "@bunny.net/api-client-effect-runtime";
import { BunnyDatabase } from "../mod.ts";

/**
 * What the database spec has and no other Bunny spec does: it is the one
 * OpenAPI 3.1 document among them, its errors are `application/problem+json`,
 * its `Datapoint` is a `prefixItems` tuple and its `LiveStatusV3` a `oneOf`
 * told apart by a `const`. Each case drives the generated client over a
 * stubbed transport, on an operation whose reply uses the shape; the last two
 * pin its dates without a zone. The bodies are written from the spec's
 * schemas on 2026-11-30, not from a recording of the API.
 *
 * The dates without a zone are asserted in a zone that is not UTC: on a UTC
 * machine plain `new Date` reads them right, and the test would prove nothing.
 * Setting `TZ` only moves the clock in a forked worker, not in a worker
 * thread, so the precondition below fails loudly if the pool ever changes.
 * `TZ` is deleted when it was unset: assigning `undefined` stores the string
 * "undefined", which is read as UTC.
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

const answering = (status: number, contentType: string, body: unknown) =>
  Layer.provide(
    BunnyDatabase.Default,
    Layer.merge(
      Layer.succeed(
        HttpClient.HttpClient,
        HttpClient.make((request) =>
          Effect.succeed(
            HttpClientResponse.fromWeb(
              request,
              new Response(JSON.stringify(body), {
                status,
                headers: { "content-type": contentType },
              }),
            ),
          )
        ),
      ),
      BunnyCredentials.layer("test-key"),
    ),
  );

const ok = (body: unknown) => answering(200, "application/json", body);

const region = {
  Id: "DE",
  Name: "Frankfurt",
  Latitude: 50.11,
  Longitude: 8.68,
  Group: "EU",
  Country: { Alpha2: "DE" },
};
const storageRegion = { Id: "eu-west-1", Name: "Europe (West)", Group: "EU" };

/** `Datapoint` is a tuple, `prefixItems` of a date-time and a number. */
const chart = (...data: ReadonlyArray<readonly [unknown, unknown]>) => ({
  Unit: "NoUnit",
  Data: data,
});
const statistics = (rowReads: unknown) => ({
  RowReadCount: rowReads,
  RowWriteCount: chart(),
  DelegatedWriteRequests: chart(),
  Storage: { Unit: "megabyte", Data: [] },
  Latency: {
    Unit: "milliseconds",
    Data: { DE: { Data: [["2026-11-18T10:00:00Z", 1.5]] } },
  },
  QueryCount: chart(),
});

/** `LiveStatusV3` is a `oneOf` of three objects, told apart by `State`. */
const liveMetrics = (status: unknown) => ({
  LiveMetrics: {
    db_01: { State: "Live", Metadata: { Main: "DE", Replicas: ["UK", "NY"] } },
    db_02: { State: "ReplicaOnly" },
    db_03: { State: "Offline" },
    db_04: status,
  },
});

const getLiveMetrics = Effect.flatMap(
  BunnyDatabase,
  (database) =>
    database.getLiveDatabasesMetricsV3({
      body: { DbIds: ["db_01", "db_02", "db_03", "db_04"] },
    }),
);
const getStatistics = Effect.flatMap(
  BunnyDatabase,
  (database) =>
    database.getDatabaseStatisticsV3({
      path: { db_id: "db_01" },
      query: {
        from: new Date("2026-11-18T00:00:00Z"),
        to: new Date("2026-11-19T00:00:00Z"),
      },
    }),
);
const getOptimalSingle = Effect.flatMap(
  BunnyDatabase,
  (database) =>
    database.getOptimalSingleRegionConfigV3({
      query: { cdnServerToken: "hdr-eu-1" },
    }),
);
const generateToken = Effect.flatMap(
  BunnyDatabase,
  (database) =>
    database.generateDatabaseTokenV3({
      path: { db_id: "db_01" },
      body: { Authorization: "read-only" },
    }),
);

test("a documented error answered as application/problem+json is a BunnyResponseError carrying the problem", async () => {
  const problem = {
    type: "about:blank",
    title: "Not Found",
    status: 404,
    detail: "no database db_01",
    instance: "/v3/databases/db_01",
  };
  const error = await Effect.runPromise(
    Effect.flip(
      Effect.flatMap(
        BunnyDatabase,
        (database) => database.getDatabaseV3({ path: { db_id: "db_01" } }),
      ),
    ).pipe(Effect.provide(answering(404, "application/problem+json", problem))),
  );
  expect(error).toBeInstanceOf(BunnyResponseError);
  expect(error).toMatchObject({ response: { status: 404, value: problem } });
});

test("statistics holding Datapoint tuples decode to a Date and a number", async () => {
  const result = await Effect.runPromise(
    getStatistics.pipe(
      Effect.provide(ok(statistics(
        chart(["2026-11-18T10:00:00Z", 12], ["2026-11-18T11:00:00Z", 0.5]),
      ))),
    ),
  );
  expect(
    result.value.RowReadCount.Data.map(([at, count]) => [
      at.toISOString(),
      count,
    ]),
  ).toEqual([
    ["2026-11-18T10:00:00.000Z", 12],
    ["2026-11-18T11:00:00.000Z", 0.5],
  ]);
  expect(
    result.value.Latency.Data["DE"]?.Data.map(([at, ms]) => [
      at.toISOString(),
      ms,
    ]),
  ).toEqual([["2026-11-18T10:00:00.000Z", 1.5]]);
});

test("a Datapoint with a wrong member, or a third one, is refused", async () => {
  for (
    const rowReads of [
      chart(["2026-11-18T10:00:00Z", "12"]),
      chart([12, 12]),
      { Unit: "NoUnit", Data: [["2026-11-18T10:00:00Z", 12, 1]] },
    ]
  ) {
    const error = await Effect.runPromise(
      Effect.flip(getStatistics).pipe(
        Effect.provide(ok(statistics(rowReads))),
      ),
    );
    expect(error, JSON.stringify(rowReads)).toBeInstanceOf(BunnyDecodeError);
  }
});

test("an optimal single-region reply whose Region is null decodes, as does one with a region", async () => {
  const none = await Effect.runPromise(
    getOptimalSingle.pipe(
      Effect.provide(ok({ StorageRegion: storageRegion, Region: null })),
    ),
  );
  expect(none.value.Region).toBeNull();
  expect(none.value.StorageRegion.Id).toBe("eu-west-1");

  const one = await Effect.runPromise(
    getOptimalSingle.pipe(
      Effect.provide(ok({ StorageRegion: storageRegion, Region: region })),
    ),
  );
  expect(one.value.Region?.Id).toBe("DE");
});

test("a live status decodes in each of its three states, and an unknown State or a Live one without Metadata is refused", async () => {
  const body = liveMetrics({ State: "Offline" });
  const result = await Effect.runPromise(
    getLiveMetrics.pipe(Effect.provide(ok(body))),
  );
  expect(result.value.LiveMetrics).toEqual(body.LiveMetrics);
  const live = result.value.LiveMetrics["db_01"];
  expect(live?.State === "Live" ? live.Metadata.Replicas : live?.State)
    .toEqual(["UK", "NY"]);

  for (const status of [{ State: "Loading" }, { State: "Live" }]) {
    const error = await Effect.runPromise(
      Effect.flip(getLiveMetrics).pipe(
        Effect.provide(ok(liveMetrics(status))),
      ),
    );
    expect(error, JSON.stringify(status)).toBeInstanceOf(BunnyDecodeError);
  }
});

test("a Datapoint written without a zone is read as UTC", async () => {
  const result = await Effect.runPromise(
    getStatistics.pipe(
      Effect.provide(ok(statistics(chart(["2026-11-18T10:00:00", 12])))),
    ),
  );
  expect(
    result.value.RowReadCount.Data.map(([at]) => at.toISOString()),
  ).toEqual(["2026-11-18T10:00:00.000Z"]);
});

test("a token's ExpiresAt without a zone is read as UTC, and null is kept", async () => {
  const expiring = await Effect.runPromise(
    generateToken.pipe(
      Effect.provide(
        ok({ Token: "stub-db-token", ExpiresAt: "2026-11-18T10:00:00" }),
      ),
    ),
  );
  expect(expiring.value.Token).toBe("stub-db-token");
  expect(expiring.value.ExpiresAt?.toISOString()).toBe(
    "2026-11-18T10:00:00.000Z",
  );

  const lasting = await Effect.runPromise(
    generateToken.pipe(
      Effect.provide(ok({ Token: "stub-db-token", ExpiresAt: null })),
    ),
  );
  expect(lasting.value.ExpiresAt).toBeNull();
});
