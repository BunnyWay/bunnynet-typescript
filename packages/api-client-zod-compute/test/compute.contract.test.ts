import { describe, it } from "vitest";
import {
  type ClientContract,
  clientContract,
} from "@bunny.net/api-client-zod-runtime/testing";
import { type BunnyCompute, createBunnyCompute } from "../mod.ts";

/** Edge Scripting: one representative read with a path parameter. */
const contract: ClientContract<BunnyCompute> = {
  create: createBunnyCompute,
  operation: {
    call: (compute) =>
      compute.getEdgeScriptByIdEndpointGetEdgeScriptById({ path: { id: 42 } }),
    method: "GET",
    url: "https://api.bunny.net/compute/script/42",
    success: {
      status: 200,
      body: { Id: 42, Name: "my-edge-script", ScriptType: 1 },
    },
    error: { status: 404 },
  },
  emptyError: {
    call: (compute) =>
      compute.getEdgeScriptByIdEndpointGetEdgeScriptById({ path: { id: 7 } }),
    status: 500,
  },
  // Every operation takes a JWT wherever it takes the key.
  token: {
    create: createBunnyCompute,
    accepted: (compute) =>
      compute.getEdgeScriptByIdEndpointGetEdgeScriptById({ path: { id: 42 } }),
  },
};

describe("BunnyCompute (zod) contract", () => {
  for (const c of clientContract(contract)) it(c.name, c.run);
});
