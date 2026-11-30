import { describe, it } from "vitest";
import { Effect } from "effect";
import {
  type ServiceContract,
  serviceContract,
} from "@bunny.net/api-client-effect-v4-runtime/testing";
import { BunnyStorage } from "../mod.ts";

/** Edge storage: a different host and credential than zone management; the listing is a JSON array of storage objects. */
const contract: ServiceContract<BunnyStorage> = {
  service: BunnyStorage,
  operation: {
    call: Effect.flatMap(
      BunnyStorage,
      (storage) =>
        storage.getStorageZoneNamePath({
          path: { storageZoneName: "zone", path: "dir" },
        }),
    ),
    method: "GET",
    url: "https://storage.bunnycdn.com/zone/dir/",
    success: {
      status: 200,
      body: [{ ObjectName: "file.txt", Length: 3, IsDirectory: false }],
    },
  },
  emptyError: {
    call: Effect.flatMap(
      BunnyStorage,
      (storage) =>
        storage.deleteStorageZoneNamePathFileName({
          path: { storageZoneName: "zone", path: "dir", fileName: "f.txt" },
        }),
    ),
    status: 400,
  },
  // The zone password is the only credential here: a JWT is refused before
  // any request.
  token: {
    refused: Effect.flatMap(
      BunnyStorage,
      (storage) =>
        storage.getStorageZoneNamePath({
          path: { storageZoneName: "zone", path: "dir" },
        }),
    ),
  },
};

describe("BunnyStorage contract", () => {
  for (const c of serviceContract(contract)) it(c.name, c.run);
});
