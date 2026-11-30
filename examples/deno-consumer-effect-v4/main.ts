/**
 * Consumer smoke for the Effect 4 packages: imports them by their PUBLISHED
 * names, resolved through node_modules → package.json `exports` → dist/.
 * Run it with `node main.ts` and `deno run -A main.ts`; both must succeed.
 * It never touches the network — a stub HttpClient layer answers the
 * request, which exercises the whole chain (service → runtime →
 * effect/http) exactly as a real HttpClient layer would be wired. The
 * Effect 3 twin in ../deno-consumer also covers the generators and Zod.
 */
import { Effect, Layer, Redacted, Schema } from "effect";
import { FetchHttpClient, HttpClient, HttpClientResponse } from "effect/http";
import { BunnyCore, PullZoneModel } from "@bunny.net/api-client-effect-v4-core";
import {
  BunnyCompute,
  securitySchemes,
} from "@bunny.net/api-client-effect-v4-compute";
import { BunnyStorage } from "@bunny.net/api-client-effect-v4-storage";
import { BunnyDatabase } from "@bunny.net/api-client-effect-v4-database";
// The umbrella re-exports the runtime (and namespaces the surfaces).
import {
  BunnyCredentials,
  type BunnyCredentialsShape,
  BunnyDatabase as DatabaseNs,
  BunnyResponseError,
  BunnyStorage as StorageNs,
} from "@bunny.net/api-client-effect-v4";

const assert = (cond: unknown, msg: string): void => {
  if (!cond) throw new Error(`consumer smoke failed: ${msg}`);
};
type IsAny<T> = 0 extends 1 & T ? true : false;

// 1. Generated schemas decode (and are typed — the guard fails to compile if
//    the published .d.ts chain is broken and `zone` degrades to `any`).
const zone = Schema.decodeUnknownSync(PullZoneModel)({
  Id: 1,
  Name: "example",
});
assert(zone.Id === 1 && zone.Name === "example", "PullZoneModel decode");
const _zoneIsTyped: IsAny<typeof zone> extends false ? true : never = true;
void _zoneIsTyped;

// 2. The three core listings answer a plain array, or a page object when `page`
//    is above 0. The stubs give one of them an array, one a page and one a page
//    whose `Items` is null, so both sides of the narrowing run.
const listingReply = (pathname: string): unknown => {
  switch (pathname) {
    case "/pullzone":
      return [{ Id: 1, Name: "one" }, { Id: 2, Name: "two" }];
    case "/storagezone":
      return {
        Items: [{ Id: 3, Name: "three" }],
        CurrentPage: 1,
        TotalItems: 1,
        HasMoreItems: false,
      };
    case "/videolibrary":
      return {
        Items: null,
        CurrentPage: 1,
        TotalItems: 0,
        HasMoreItems: false,
      };
    // The one database reply: the account's database count against its limit.
    case "/database/v3/config/limits":
      return { CurrentDatabases: 1, MaxDatabases: 50 };
    default:
      return undefined;
  }
};

// A stub HttpClient answers every request; it records what was sent.
const sent: Array<{
  url: string;
  accessKey: string | undefined;
  authorization: string | undefined;
}> = [];
const stubHttp = Layer.succeed(
  HttpClient.HttpClient,
  HttpClient.make((request, url) =>
    Effect.sync(() => {
      sent.push({
        url: url.toString(),
        accessKey: request.headers["accesskey"],
        authorization: request.headers["authorization"],
      });
      const notFound = url.pathname.endsWith("/pullzone/404");
      return HttpClientResponse.fromWeb(
        request,
        new Response(
          JSON.stringify(
            notFound
              ? { ErrorKey: "pullzone.not_found" }
              : listingReply(url.pathname) ?? { Id: 42, Name: "from-stub" },
          ),
          {
            status: notFound ? 404 : 200,
            headers: { "content-type": "application/json" },
          },
        ),
      );
    })
  ),
);

// 3. Run real operations through the layered API on every surface.
const program = Effect.gen(function* () {
  const core = yield* BunnyCore;
  const ok = yield* core.pullZonePublicIndex({ path: { id: 42 } });
  assert(ok.status === 200 && ok.value.Id === 42, "core success path");
  const _okIsTyped: IsAny<typeof ok> extends false ? true : never = true;
  void _okIsTyped;

  const failure = yield* Effect.flip(
    core.pullZonePublicIndex({ path: { id: 404 } }),
  );
  assert(
    failure instanceof BunnyResponseError && failure.response.status === 404,
    "typed 404 failure",
  );

  // The listings: `value` is an array or a page, narrowed by the line the
  // READMEs print. Using each list as a list fails to compile if a page schema
  // loses its required `Items`, and the guard does if the items degrade to
  // `any`.
  {
    const result = yield* core.pullZonePublicIndexAll({});
    const list = "Items" in result.value
      ? result.value.Items ?? []
      : result.value;
    let ids = 0;
    for (const item of list) ids += item.Id ?? 0;
    assert(list.length === 2 && ids === 3, "pull zones listed, from an array");
    const _typed: IsAny<(typeof list)[number]> extends false ? true : never =
      true;
    void _typed;
  }
  {
    const result = yield* core.storageZonePublicIndexAll({
      query: { page: 1 },
    });
    const list = "Items" in result.value
      ? result.value.Items ?? []
      : result.value;
    let ids = 0;
    for (const item of list) ids += item.Id ?? 0;
    assert(list.length === 1 && ids === 3, "storage zones listed, from a page");
    const _typed: IsAny<(typeof list)[number]> extends false ? true : never =
      true;
    void _typed;
  }
  {
    const result = yield* core.listVideoLibrariesEndpointListVideoLibraries({
      query: { page: 1 },
    });
    const list = "Items" in result.value
      ? result.value.Items ?? []
      : result.value;
    let ids = 0;
    for (const item of list) ids += item.Id ?? 0;
    assert(
      list.length === 0 && ids === 0,
      "video libraries listed, from a page whose `Items` is null",
    );
    const _typed: IsAny<(typeof list)[number]> extends false ? true : never =
      true;
    void _typed;
  }

  const compute = yield* BunnyCompute;
  const storage = yield* BunnyStorage;
  assert(
    typeof compute.listEdgeScriptsEndpointListEdgeScriptsByAccount ===
      "function",
    "compute service",
  );
  assert(
    typeof storage.getStorageZoneNamePath === "function",
    "storage service",
  );

  // Database lists its JWT scheme first on every operation: a runtime that
  // ignored the alternatives would put the key in `Authorization`.
  const database = yield* BunnyDatabase;
  const limits = yield* database.getLimitsV3();
  assert(
    limits.status === 200 && limits.value.CurrentDatabases === 1 &&
      limits.value.MaxDatabases === 50,
    "database limits read",
  );
  const _limitsIsTyped: IsAny<typeof limits> extends false ? true : never =
    true;
  void _limitsIsTyped;
});

// One provide with merged layers: the services sit on top of the stub
// HttpClient and the credentials, exactly as a real app wires them.
const services = Layer.mergeAll(
  BunnyCore.Default,
  BunnyCompute.Default,
  BunnyStorage.layer({ baseUrl: "https://storage.example.invalid" }),
  BunnyDatabase.Default,
);
await Effect.runPromise(
  program.pipe(
    Effect.provide(
      Layer.provide(
        services,
        Layer.merge(stubHttp, BunnyCredentials.layer("stub-key")),
      ),
    ),
  ),
);
assert(sent.length === 6, "six requests sent");
assert(
  sent[0]!.url === "https://api.bunny.net/pullzone/42",
  `spec host used: ${sent[0]!.url}`,
);
assert(
  sent.every((s) => s.accessKey === "stub-key"),
  "AccessKey header set from BunnyCredentials",
);
assert(
  sent[5]!.url === "https://api.bunny.net/database/v3/config/limits" &&
    sent[5]!.authorization === undefined,
  "database key sent in AccessKey, no Authorization",
);
assert(securitySchemes.AccessKey.type === "apiKey", "securitySchemes are data");
assert(
  StorageNs.BunnyStorage === BunnyStorage,
  "umbrella namespaces the same service class",
);
assert(
  DatabaseNs.BunnyDatabase === BunnyDatabase,
  "umbrella namespaces the database service class",
);

// 3b. A JWT instead of the key, through the published types: the token goes
//    out bare in `Authorization`, with no AccessKey beside it, and a
//    credential is the key or the token, never both.
await Effect.runPromise(
  Effect.flatMap(
    BunnyCore,
    (core) => core.pullZonePublicIndex({ path: { id: 42 } }),
  ).pipe(
    Effect.provide(
      Layer.provide(
        BunnyCore.Default,
        Layer.merge(stubHttp, BunnyCredentials.bearer("stub-token")),
      ),
    ),
  ),
);
assert(
  sent.length === 7 && sent[6]!.authorization === "stub-token" &&
    sent[6]!.accessKey === undefined,
  "token sent in Authorization, no AccessKey",
);
// The same token to database, whose spec accepts either credential.
await Effect.runPromise(
  Effect.flatMap(BunnyDatabase, (database) => database.getLimitsV3()).pipe(
    Effect.provide(
      Layer.provide(
        BunnyDatabase.Default,
        Layer.merge(stubHttp, BunnyCredentials.bearer("stub-token")),
      ),
    ),
  ),
);
assert(
  sent.length === 8 &&
    sent[7]!.url === "https://api.bunny.net/database/v3/config/limits" &&
    sent[7]!.authorization === "stub-token" &&
    sent[7]!.accessKey === undefined,
  "database token sent in Authorization, no AccessKey",
);
const _keyAlone: BunnyCredentialsShape = { accessKey: Redacted.make("k") };
// @ts-expect-error a credential is the key or the token, never both
const _keyAndToken: BunnyCredentialsShape = {
  accessKey: Redacted.make("k"),
  bearerToken: Redacted.make("t"),
};
void _keyAlone;
void _keyAndToken;

// 4. The real HttpClient layer resolves (not executed — no network).
assert(Layer.isLayer(FetchHttpClient.layer), "FetchHttpClient layer available");

const runtime = typeof (globalThis as { Deno?: unknown }).Deno === "undefined"
  ? "node"
  : "deno";
console.log(`consumer smoke (Effect 4) OK on ${runtime}`);
