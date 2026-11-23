import { expect, test } from "vitest";
import { createBunnyCore } from "../mod.ts";

/**
 * Upstream drift corrected by `specs/patches/core.json`: the spec declares
 * `ExecutionPhase` as 0, 1 or 2, and live pull zones carry 3 (Before Cache).
 * The body below is written from the reporter's account (production
 * 2026-11-23), not from a recording held in this repository.
 */
const pullZone = (phase: number) =>
  createBunnyCore({
    accessKey: "k",
    fetch: () =>
      Promise.resolve(
        new Response(
          JSON.stringify({
            Id: 7,
            Name: "zone",
            EdgeScriptExecutionPhase: phase,
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        ),
      ),
  }).pullZonePublicIndex({ path: { id: 7 } });

test("a pull zone with the undocumented execution phase 3 decodes", async () => {
  const result = await pullZone(3);
  expect(result.value.EdgeScriptExecutionPhase).toBe(3);
});

test("a pull zone with a documented execution phase decodes, and an unknown one is refused", async () => {
  const result = await pullZone(2);
  expect(result.value.EdgeScriptExecutionPhase).toBe(2);
  await expect(pullZone(4)).rejects.toThrow(
    /body does not match the spec/,
  );
});
