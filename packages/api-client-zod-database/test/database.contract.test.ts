import { describe, it } from "vitest";
import {
  type ClientContract,
  clientContract,
} from "@bunny.net/api-client-zod-runtime/testing";
import { type BunnyDatabase, createBunnyDatabase } from "../mod.ts";

/** The documented server is the production host; `baseUrl` overrides it. */
const contract: ClientContract<BunnyDatabase> = {
  create: createBunnyDatabase,
  // The key case (`AccessKey`, no `Authorization`) pins here that a key is not
  // sent under `Bearer`, the scheme the spec lists first.
  operation: {
    call: (database) => database.getDatabaseV3({ path: { db_id: "db_01" } }),
    method: "GET",
    server: "https://api.bunny.net/database",
    url: "https://api.bunny.net/database/v3/databases/db_01",
    success: {
      status: 200,
      body: {
        Db: {
          Name: "main",
          Id: "db_01",
          Url: "libsql://main.example.invalid",
          BlockReads: false,
          BlockWrites: false,
          SizeMaxBytes: 1073741824,
          CurrentSizeBytes: 4096,
          StorageRegion: "eu-west-1",
          PrimaryRegions: ["DE"],
          ReplicasRegions: ["NY", "SG"],
        },
      },
    },
    error: {
      status: 404,
      body: { type: "about:blank", title: "Not Found", status: 404 },
    },
  },
  // Every operation takes a JWT wherever it takes the key.
  token: {
    create: createBunnyDatabase,
    accepted: (database) =>
      database.getDatabaseV3({ path: { db_id: "db_01" } }),
  },
};

describe("BunnyDatabase (zod) contract", () => {
  for (const c of clientContract(contract)) it(c.name, c.run);
});
