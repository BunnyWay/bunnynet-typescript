import { expect, test } from "vitest";
import { z } from "zod";
import { BunnyResponseError } from "@bunny.net/api-client-zod-runtime";
import { createBunnyCore, DateTime, PullZoneModel } from "../mod.ts";

test("PullZoneModel parses a spec-shaped body and rejects a wrong-typed field", () => {
  const zone = PullZoneModel.parse({ Id: 1, Name: "example" });
  expect(zone.Id).toBe(1);
  expect(() => PullZoneModel.parse({ Id: "not-a-number" })).toThrow();
});

test("DateTime is a Date in memory and an ISO string on the wire", () => {
  const date = z.decode(DateTime, "2026-01-02T03:04:05Z");
  expect(date).toBeInstanceOf(Date);
  expect(z.encode(DateTime, date)).toBe("2026-01-02T03:04:05.000Z");
  expect(z.safeDecode(DateTime, "not a date").success).toBe(false);
});

test("a client rejects with the operation's typed failure", async () => {
  const core = createBunnyCore({
    accessKey: "k",
    fetch: () =>
      Promise.resolve(
        new Response(JSON.stringify({ ErrorKey: "pullzone.not_found" }), {
          status: 404,
          headers: { "content-type": "application/json" },
        }),
      ),
  });
  const failure = await core.pullZonePublicIndex({ path: { id: 404 } }).catch(
    (e: unknown) => e,
  );
  expect(failure).toBeInstanceOf(BunnyResponseError);
  expect((failure as BunnyResponseError).response.status).toBe(404);
});
