import { describe, it } from "vitest";
import {
  type ClientContract,
  clientContract,
} from "@bunny.net/api-client-zod-runtime/testing";
import {
  type BunnyMagicContainers,
  createBunnyMagicContainers,
} from "../mod.ts";

/** Note the documented server is the staging host (this is the staging spec); production overrides `baseUrl`. */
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
    server: "https://testfluffle.net/api/mc",
    url:
      "https://testfluffle.net/api/mc/apps/app-1/statistics?fromDate=2026-01-01T00:00:00.000Z&granularity=Hourly",
    success: { status: 200, body: { activeRegionsChart: { eu: 2, us: null } } },
    error: {
      status: 404,
      body: { title: "Not Found", status: 404, detail: null },
    },
  },
};

describe("BunnyMagicContainers (zod) contract", () => {
  for (const c of clientContract(contract)) it(c.name, c.run);
});
