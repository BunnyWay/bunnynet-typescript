import { expect, test } from "vitest";
import { createBunnyCompute } from "../mod.ts";

/**
 * Upstream drift corrected by `specs/patches/compute.json`: the spec documents
 * the 204 of the variable upsert with a JSON body, and the API sends none. The
 * replies below are written from the reporter's account (staging 2026-11-18,
 * production 2026-11-23), not from a recording held in this repository.
 */
const upsert = (response: () => Response) =>
  createBunnyCompute({
    accessKey: "k",
    fetch: () => Promise.resolve(response()),
  }).upsertEdgeScriptVariableEndpointUpsertEdgeScriptVariable({
    path: { id: 42 },
    body: { Name: "REGION", DefaultValue: "eu" },
  });

test("upserting a variable that already existed succeeds on a 204 without a body", async () => {
  const result = await upsert(() => new Response(null, { status: 204 }));
  expect(result).toEqual({ status: 204, value: undefined });
});

test("upserting a new variable still decodes the variable from the 200", async () => {
  const variable = {
    Id: 9,
    Name: "REGION",
    Required: false,
    DefaultValue: "eu",
  };
  const result = await upsert(() =>
    new Response(JSON.stringify(variable), {
      status: 200,
      headers: { "content-type": "application/json" },
    })
  );
  expect(result).toEqual({ status: 200, value: variable });
});
