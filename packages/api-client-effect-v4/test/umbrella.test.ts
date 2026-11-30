import { expect, test } from "vitest";
import { Layer } from "effect";
import * as Umbrella from "../mod.ts";
import { BunnyCore } from "@bunny.net/api-client-effect-v4-core";
import { BunnyCompute } from "@bunny.net/api-client-effect-v4-compute";
import { BunnyMagicContainers } from "@bunny.net/api-client-effect-v4-magic-containers";
import { BunnyStorage } from "@bunny.net/api-client-effect-v4-storage";
import { BunnyDatabase } from "@bunny.net/api-client-effect-v4-database";
import { BunnyCredentials } from "@bunny.net/api-client-effect-v4-runtime";

test("every surface is an Effect service with make/layer/Default", () => {
  for (
    const svc of [
      BunnyCore,
      BunnyCompute,
      BunnyMagicContainers,
      BunnyStorage,
      BunnyDatabase,
    ]
  ) {
    expect(typeof svc.make).toBe("function");
    expect(typeof svc.layer).toBe("function");
    expect(Layer.isLayer(svc.Default)).toBe(true);
  }
});

test("the umbrella namespaces all five surfaces and re-exports the runtime", () => {
  expect(Umbrella.BunnyCore.BunnyCore).toBe(BunnyCore);
  expect(Umbrella.BunnyCompute.BunnyCompute).toBe(BunnyCompute);
  expect(Umbrella.BunnyMagicContainers.BunnyMagicContainers).toBe(
    BunnyMagicContainers,
  );
  expect(Umbrella.BunnyStorage.BunnyStorage).toBe(BunnyStorage);
  expect(Umbrella.BunnyDatabase.BunnyDatabase).toBe(BunnyDatabase);
  expect(Umbrella.BunnyCredentials).toBe(BunnyCredentials);
});
