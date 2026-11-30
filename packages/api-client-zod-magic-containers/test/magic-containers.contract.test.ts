import { describe, it } from "vitest";
import {
  type ClientContract,
  clientContract,
} from "@bunny.net/api-client-zod-runtime/testing";
import {
  type BunnyMagicContainers,
  createBunnyMagicContainers,
} from "../mod.ts";

/** The documented server is the production host; `baseUrl` overrides it. */
const contract: ClientContract<BunnyMagicContainers> = {
  create: createBunnyMagicContainers,
  operation: {
    call: (mc) =>
      mc.getApplicationStatistics({
        path: { appId: "app-1" },
        query: {
          fromDate: new Date("2026-01-01T00:00:00.000Z"),
          granularity: "Hourly",
        },
      }),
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
    call: (mc) =>
      mc.getLogForwardingConfiguration({ path: { appId: "app-1" } }),
    status: 500,
  },
  // Every operation takes a JWT wherever it takes the key.
  token: {
    create: createBunnyMagicContainers,
    accepted: (mc) =>
      mc.getApplicationStatistics({
        path: { appId: "app-1" },
        query: {
          fromDate: new Date("2026-01-01T00:00:00.000Z"),
          granularity: "Hourly",
        },
      }),
  },
};

describe("BunnyMagicContainers (zod) contract", () => {
  for (const c of clientContract(contract)) it(c.name, c.run);
});
