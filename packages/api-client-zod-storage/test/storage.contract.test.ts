import { describe, it } from "vitest";
import {
  type ClientContract,
  clientContract,
} from "@bunny.net/api-client-zod-runtime/testing";
import { type BunnyStorage, createBunnyStorage } from "../mod.ts";

/** Edge storage: a different host and credential than zone management; the listing is a JSON array of storage objects. */
const contract: ClientContract<BunnyStorage> = {
  create: createBunnyStorage,
  operation: {
    call: (storage) =>
      storage.getStorageZoneNamePath({
        path: { storageZoneName: "zone", path: "dir" },
      }),
    method: "GET",
    url: "https://storage.bunnycdn.com/zone/dir/",
    success: {
      status: 200,
      body: [{ ObjectName: "file.txt", Length: 3, IsDirectory: false }],
    },
  },
};

describe("BunnyStorage (zod) contract", () => {
  for (const c of clientContract(contract)) it(c.name, c.run);
});
