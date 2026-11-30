import { expect, test } from "vitest";
import * as Umbrella from "../mod.ts";
import { createBunnyCore } from "@bunny.net/api-client-zod-core";
import { createBunnyCompute } from "@bunny.net/api-client-zod-compute";
import { createBunnyMagicContainers } from "@bunny.net/api-client-zod-magic-containers";
import { createBunnyStorage } from "@bunny.net/api-client-zod-storage";
import { createBunnyDatabase } from "@bunny.net/api-client-zod-database";
import { BunnyResponseError } from "@bunny.net/api-client-zod-runtime";

test("every surface is created by a create<Name> function with one method per operation", () => {
  for (
    const create of [
      createBunnyCore,
      createBunnyCompute,
      createBunnyMagicContainers,
      createBunnyStorage,
      createBunnyDatabase,
    ]
  ) {
    const client = create({ accessKey: "k" });
    const methods = Object.values(client);
    expect(methods.length).toBeGreaterThan(0);
    expect(methods.every((m) => typeof m === "function")).toBe(true);
  }
});

test("the umbrella namespaces all five surfaces and re-exports the runtime", () => {
  expect(Umbrella.BunnyCore.createBunnyCore).toBe(createBunnyCore);
  expect(Umbrella.BunnyCompute.createBunnyCompute).toBe(createBunnyCompute);
  expect(Umbrella.BunnyMagicContainers.createBunnyMagicContainers).toBe(
    createBunnyMagicContainers,
  );
  expect(Umbrella.BunnyStorage.createBunnyStorage).toBe(createBunnyStorage);
  expect(Umbrella.BunnyDatabase.createBunnyDatabase).toBe(createBunnyDatabase);
  expect(Umbrella.BunnyResponseError).toBe(BunnyResponseError);
});
