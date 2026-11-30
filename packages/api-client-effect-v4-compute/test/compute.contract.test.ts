import { describe, it } from "vitest";
import { Effect } from "effect";
import {
  type ServiceContract,
  serviceContract,
} from "@bunny.net/api-client-effect-v4-runtime/testing";
import { BunnyCompute } from "../mod.ts";

const contract: ServiceContract<BunnyCompute> = {
  service: BunnyCompute,
  operation: {
    call: Effect.flatMap(
      BunnyCompute,
      (compute) =>
        compute.getEdgeScriptByIdEndpointGetEdgeScriptById({ path: { id: 7 } }),
    ),
    method: "GET",
    url: "https://api.bunny.net/compute/script/7",
    success: { status: 200, body: { Id: 7, Name: "script", ScriptType: 1 } },
    error: { status: 404 },
  },
  emptyError: {
    call: Effect.flatMap(
      BunnyCompute,
      (compute) =>
        compute.getEdgeScriptByIdEndpointGetEdgeScriptById({ path: { id: 7 } }),
    ),
    status: 500,
  },
  // Every operation takes a JWT wherever it takes the key.
  token: {
    accepted: Effect.flatMap(
      BunnyCompute,
      (compute) =>
        compute.getEdgeScriptByIdEndpointGetEdgeScriptById({ path: { id: 7 } }),
    ),
  },
};

describe("BunnyCompute contract", () => {
  for (const c of serviceContract(contract)) it(c.name, c.run);
});
