import { describe, it } from "vitest";
import { Effect } from "effect";
import {
  type ServiceContract,
  serviceContract,
} from "@bunny.net/api-client-effect-v4-runtime/testing";
import { BunnyCore } from "../mod.ts";

/** The runtime contract, pinned to one representative core operation (the spec's documented server + AccessKey). */
const contract: ServiceContract<BunnyCore> = {
  service: BunnyCore,
  operation: {
    call: Effect.flatMap(
      BunnyCore,
      (core) => core.pullZonePublicIndex({ path: { id: 7 } }),
    ),
    method: "GET",
    url: "https://api.bunny.net/pullzone/7",
    success: { status: 200, body: { Id: 7, Name: "zone" } },
    error: { status: 404 },
  },
  emptyError: {
    call: Effect.flatMap(
      BunnyCore,
      (core) => core.pullZonePublicIndex({ path: { id: 7 } }),
    ),
    status: 500,
  },
  // Every operation takes a JWT wherever it takes the key.
  token: {
    accepted: Effect.flatMap(
      BunnyCore,
      (core) => core.pullZonePublicIndex({ path: { id: 7 } }),
    ),
  },
};

describe("BunnyCore contract", () => {
  for (const c of serviceContract(contract)) it(c.name, c.run);
});
