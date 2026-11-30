import { expect, test } from "vitest";
import { Effect, Layer } from "effect";
import { HttpClient, HttpClientResponse } from "@effect/platform";
import { BunnyCredentials } from "@bunny.net/api-client-effect-runtime";
import { BunnyCore } from "../mod.ts";

/**
 * Upstream drift corrected by `specs/patches/core.json`: the spec declares
 * `ExecutionPhase` as 0, 1 or 2, and live pull zones carry 3 (Before Cache).
 * The body below is written from the reporter's account (production
 * 2026-11-23), not from a recording held in this repository.
 */
const run = <A, E>(
  effect: Effect.Effect<A, E, BunnyCore>,
  response: () => Response,
) =>
  Effect.runPromise(
    effect.pipe(
      Effect.provide(
        Layer.provide(
          BunnyCore.Default,
          Layer.merge(
            Layer.succeed(
              HttpClient.HttpClient,
              HttpClient.make((request) =>
                Effect.succeed(HttpClientResponse.fromWeb(request, response()))
              ),
            ),
            BunnyCredentials.layer("test-key"),
          ),
        ),
      ),
    ),
  );

const pullZone = (phase: number) =>
  run(
    Effect.flatMap(
      BunnyCore,
      (core) => core.pullZonePublicIndex({ path: { id: 7 } }),
    ),
    () =>
      new Response(
        JSON.stringify({
          Id: 7,
          Name: "zone",
          EdgeScriptExecutionPhase: phase,
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      ),
  );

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

/**
 * Upstream drift corrected by `specs/patches/core.json`: `GET /pullzone`,
 * `/storagezone` and `/videolibrary` answer a plain array when `page` is unset
 * or 0 and a page object when it is above 0, and the spec declares one of the
 * two. The patch declares both, with `Items` required on the page so that an
 * object that is not a page is refused. The page body below is written from the
 * keys measured on the live API on 2026-11-30 (`Items`, `CurrentPage`,
 * `TotalItems`, `HasMoreItems`), not from a recording.
 */
const paged = { query: { page: 1 } };
type ListingInput = Record<string, never> | typeof paged;

const json = (body: unknown) => () =>
  new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });

const listings = [
  {
    name: "GET /pullzone",
    call: (input: ListingInput, body: unknown) =>
      run(
        Effect.flatMap(
          BunnyCore,
          (core) => core.pullZonePublicIndexAll(input),
        ),
        json(body),
      ),
    bad: { Id: 3, EdgeScriptExecutionPhase: 99 },
  },
  {
    name: "GET /storagezone",
    call: (input: ListingInput, body: unknown) =>
      run(
        Effect.flatMap(
          BunnyCore,
          (core) => core.storageZonePublicIndexAll(input),
        ),
        json(body),
      ),
    bad: { Id: "three" },
  },
  {
    name: "GET /videolibrary",
    call: (input: ListingInput, body: unknown) =>
      run(
        Effect.flatMap(
          BunnyCore,
          (core) => core.listVideoLibrariesEndpointListVideoLibraries(input),
        ),
        json(body),
      ),
    bad: { Id: "three" },
  },
];

const page = (items: unknown) => ({
  Items: items,
  CurrentPage: 1,
  TotalItems: 2,
  HasMoreItems: false,
});

for (const { name, call, bad } of listings) {
  const items = [{ Id: 1, Name: "one" }, { Id: 2, Name: "two" }];

  test(`${name}: an array reply decodes, empty or not`, async () => {
    expect((await call({}, items)).value).toEqual(items);
    expect((await call({}, [])).value).toEqual([]);
  });

  test(`${name}: a page reply decodes, with items or with Items null`, async () => {
    expect((await call(paged, page(items))).value).toEqual(page(items));
    expect((await call(paged, page(null))).value).toEqual(page(null));
  });

  test(`${name}: an array or a page with one bad item is refused`, async () => {
    await expect(call({}, [...items, bad])).rejects.toThrow(
      /body does not match the spec/,
    );
    await expect(call(paged, page([...items, bad]))).rejects.toThrow(
      /body does not match the spec/,
    );
  });

  test(`${name}: an object that is not a page is refused`, async () => {
    await expect(call(paged, {})).rejects.toThrow(
      /body does not match the spec/,
    );
    await expect(
      call(paged, { CurrentPage: 1, TotalItems: 0, HasMoreItems: false }),
    ).rejects.toThrow(/body does not match the spec/);
  });
}
