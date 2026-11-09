import { describe, it } from "vitest";
import { Effect } from "effect";
import {
  type ServiceContract,
  serviceContract,
} from "@bunny.net/api-client-effect-runtime/testing";
import { BunnyMagicContainers } from "../mod.ts";

/** Note the documented server is the staging host (this is the staging spec); production overrides `baseUrl`. */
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

describe("BunnyMagicContainers contract", () => {
  for (const c of serviceContract(contract)) it(c.name, c.run);
});
