import { expect, test } from "vitest";
import { Effect, Layer, Result } from "effect";
import { HttpClient, HttpClientResponse } from "effect/http";
import {
  BunnyCredentials,
  BunnyResponseError,
} from "@bunny.net/api-client-effect-v4-runtime";
import { BunnyCore, type BunnyCoreService, securitySchemes } from "../mod.ts";

const stubHttp = (status: number, body: unknown) =>
  Layer.succeed(
    HttpClient.HttpClient,
    HttpClient.make((request) =>
      Effect.succeed(
        HttpClientResponse.fromWeb(
          request,
          new Response(JSON.stringify(body), {
            status,
            headers: { "content-type": "application/json" },
          }),
        ),
      )
    ),
  );

const runWith = <A, E>(
  effect: Effect.Effect<A, E, BunnyCore>,
  status: number,
  body: unknown,
) =>
  Effect.runPromise(
    Effect.result(effect).pipe(
      Effect.provide(
        Layer.provide(
          BunnyCore.Default,
          Layer.merge(
            stubHttp(status, body),
            BunnyCredentials.layer("test-key"),
          ),
        ),
      ),
    ),
  );

test("the service resolves from context and decodes a documented success body", async () => {
  const result = await runWith(
    Effect.flatMap(
      BunnyCore,
      (core) => core.pullZonePublicIndex({ path: { id: 7 } }),
    ),
    200,
    { Id: 7, Name: "zone" },
  );
  expect(Result.isSuccess(result)).toBe(true);
  const ok = (result as Result.Success<
    { status: number; value: { Id?: number } },
    never
  >).success;
  expect(ok.status).toBe(200);
  expect(ok.value.Id).toBe(7);
});

test("a documented error status fails with a typed BunnyResponseError", async () => {
  const result = await runWith(
    Effect.flatMap(
      BunnyCore,
      (core) => core.pullZonePublicIndex({ path: { id: 404 } }),
    ),
    404,
    { ErrorKey: "pullzone.not_found", Field: "id", Message: "not found" },
  );
  const error = (result as Result.Failure<unknown, unknown>).failure;
  expect(error).toBeInstanceOf(BunnyResponseError);
  expect((error as BunnyResponseError).response.status).toBe(404);
});

test("core covers pull zones but NOT Edge Scripting; auth is the AccessKey header", () => {
  const methods: Array<keyof BunnyCoreService> = [];
  const probe = Effect.map(
    BunnyCore,
    (core) => Object.keys(core) as Array<keyof BunnyCoreService>,
  );
  return Effect.runPromise(
    probe.pipe(
      Effect.provide(
        Layer.provide(
          BunnyCore.Default,
          Layer.merge(stubHttp(200, {}), BunnyCredentials.layer("k")),
        ),
      ),
    ),
  ).then((names) => {
    methods.push(...names);
    expect(methods.length).toBeGreaterThan(50);
    expect(methods.join(",").toLowerCase()).not.toContain("edgescript");
    expect(securitySchemes.AccessKey).toMatchObject({
      type: "apiKey",
      in: "header",
      name: "AccessKey",
    });
  });
});
