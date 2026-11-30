import { describe, it } from "vitest";
import {
  type ClientContract,
  clientContract,
} from "@bunny.net/api-client-zod-runtime/testing";
import { type BunnyCore, createBunnyCore } from "../mod.ts";

/** The runtime contract, pinned to one representative core operation (the spec's documented server + AccessKey). */
const contract: ClientContract<BunnyCore> = {
  create: createBunnyCore,
  operation: {
    call: (core) => core.pullZonePublicIndex({ path: { id: 7 } }),
    method: "GET",
    url: "https://api.bunny.net/pullzone/7",
    success: { status: 200, body: { Id: 7, Name: "zone" } },
    error: { status: 404 },
  },
  emptyError: {
    call: (core) => core.pullZonePublicIndex({ path: { id: 7 } }),
    status: 500,
  },
  // Every operation takes a JWT wherever it takes the key.
  token: {
    create: createBunnyCore,
    accepted: (core) => core.pullZonePublicIndex({ path: { id: 7 } }),
  },
};

describe("BunnyCore (zod) contract", () => {
  for (const c of clientContract(contract)) it(c.name, c.run);
});
