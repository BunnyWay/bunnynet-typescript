import { describe, it } from "vitest";
import { Effect } from "effect";
import {
  type ServiceContract,
  serviceContract,
} from "@bunny.net/api-client-effect-v4-runtime/testing";
import { BunnyMagicContainers } from "../mod.ts";

/** The documented server is the production host; `baseUrl` overrides it. */
const contract: ServiceContract<BunnyMagicContainers> = {
  service: BunnyMagicContainers,
  operation: {
    call: Effect.flatMap(
      BunnyMagicContainers,
      (mc) =>
        mc.getApplicationStatistics({
          path: { appId: "app-1" },
          query: {
            fromDate: new Date("2026-01-01T00:00:00.000Z"),
            granularity: "Hourly",
          },
        }),
    ),
    method: "GET",
    server: "https://api.bunny.net/mc",
    url:
      "https://api.bunny.net/mc/apps/app-1/statistics?fromDate=2026-01-01T00:00:00.000Z&granularity=Hourly",
    success: { status: 200, body: { activeRegionsChart: { eu: 2, us: null } } },
    error: {
      status: 404,
      body: { title: "Not Found", status: 404, detail: null },
    },
  },
  emptyError: {
    call: Effect.flatMap(
      BunnyMagicContainers,
      (mc) => mc.getLogForwardingConfiguration({ path: { appId: "app-1" } }),
    ),
    status: 500,
  },
  // Every operation takes a JWT wherever it takes the key.
  token: {
    accepted: Effect.flatMap(
      BunnyMagicContainers,
      (mc) =>
        mc.getApplicationStatistics({
          path: { appId: "app-1" },
          query: {
            fromDate: new Date("2026-01-01T00:00:00.000Z"),
            granularity: "Hourly",
          },
        }),
    ),
  },
};

describe("BunnyMagicContainers contract", () => {
  for (const c of serviceContract(contract)) it(c.name, c.run);
});
