/**
 * Consumer smoke: imports the packages by their PUBLISHED names, resolved
 * through node_modules → package.json `exports` → dist/. Run it with
 * `node main.ts` and `deno run -A main.ts`; both must succeed. It never
 * touches the network — a stub HttpClient layer answers the request, which
 * exercises the whole chain (service → runtime → @effect/platform) exactly
 * as a real HttpClient layer would be wired.
 */
import { Effect, Layer, Redacted, Schema } from "effect";
import {
  FetchHttpClient,
  HttpClient,
  HttpClientResponse,
} from "@effect/platform";
import { BunnyCore, PullZoneModel } from "@bunny.net/api-client-effect-core";
import {
  BunnyCompute,
  securitySchemes,
} from "@bunny.net/api-client-effect-compute";
import { BunnyStorage } from "@bunny.net/api-client-effect-storage";
import { BunnyDatabase } from "@bunny.net/api-client-effect-database";
// The umbrella re-exports the runtime (and namespaces the surfaces).
import {
  BunnyCredentials,
  type BunnyCredentialsShape,
  BunnyDatabase as DatabaseNs,
  BunnyResponseError,
  BunnyStorage as StorageNs,
} from "@bunny.net/api-client-effect";
import { generateFromSpec } from "@bunny.net/openapi-effect";
// The Zod flavour: same APIs, plain promises over fetch.
import {
  createBunnyCore as createZodCore,
  PullZoneModel as ZodPullZoneModel,
} from "@bunny.net/api-client-zod-core";
import { createBunnyStorage as createZodStorage } from "@bunny.net/api-client-zod-storage";
import { createBunnyDatabase as createZodDatabase } from "@bunny.net/api-client-zod-database";
import {
  BunnyDatabase as ZodDatabaseNs,
  BunnyResponseError as ZodResponseError,
  BunnyStorage as ZodStorageNs,
} from "@bunny.net/api-client-zod";
import { generateFromSpec as generateZod } from "@bunny.net/openapi-zod";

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
  HttpClient.make((request) =>
    Effect.sync(() => {
      sent.push({
        url: request.url,
        accessKey: request.headers["accesskey"],
        authorization: request.headers["authorization"],
      });
      const notFound = request.url.endsWith("/pullzone/404");
      return HttpClientResponse.fromWeb(
        request,
        new Response(
          JSON.stringify(
            notFound
              ? { ErrorKey: "pullzone.not_found" }
              : listingReply(new URL(request.url).pathname) ??
                { Id: 42, Name: "from-stub" },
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

// 4. The real platform HttpClient layer resolves (not executed — no network).
assert(Layer.isLayer(FetchHttpClient.layer), "FetchHttpClient layer available");

// 5. The generator runs from an inline spec, in service mode.
const generated = generateFromSpec(
  {
    openapi: "3.0.0",
    info: { title: "smoke", version: "1" },
    paths: {
      "/ping": {
        get: {
          operationId: "ping",
          responses: { "200": { description: "ok" } },
        },
      },
    },
    components: {
      schemas: {
        Pong: { type: "object", properties: { ok: { type: "boolean" } } },
      },
    },
  },
  { service: { name: "Smoke" } },
);
assert(generated.schemas.includes("export const Pong"), "generator schemas");
assert(
  generated.client.includes("export class Smoke extends Context.Tag"),
  "generator service client",
);
const _generatedIsTyped: IsAny<typeof generated> extends false ? true : never =
  true;
void _generatedIsTyped;

// 6. The Zod flavour over a stub fetch: typed success, typed failure, the
//    umbrella namespaces the same factory, and its generator runs too.
const zodSent: Array<{
  url: string;
  accessKey: string | null;
  authorization: string | null;
}> = [];
const zodFetch: typeof fetch = (input, init) => {
  const request = new Request(input, init);
  zodSent.push({
    url: request.url,
    accessKey: request.headers.get("accesskey"),
    authorization: request.headers.get("authorization"),
  });
  const notFound = request.url.endsWith("/pullzone/404");
  return Promise.resolve(
    new Response(
      JSON.stringify(
        notFound
          ? { ErrorKey: "pullzone.not_found" }
          : listingReply(new URL(request.url).pathname) ??
            { Id: 42, Name: "z" },
      ),
      {
        status: notFound ? 404 : 200,
        headers: { "content-type": "application/json" },
      },
    ),
  );
};
const zodCore = createZodCore({ accessKey: "stub-key", fetch: zodFetch });
const zodOk = await zodCore.pullZonePublicIndex({ path: { id: 42 } });
assert(zodOk.status === 200 && zodOk.value.Id === 42, "zod success path");
const _zodOkIsTyped: IsAny<typeof zodOk> extends false ? true : never = true;
void _zodOkIsTyped;
const zodFailure = await zodCore.pullZonePublicIndex({ path: { id: 404 } })
  .catch((e: unknown) => e);
assert(
  zodFailure instanceof ZodResponseError && zodFailure.response.status === 404,
  "zod typed 404 failure",
);
// The same three listings and the same narrowing line as in step 3.
{
  const result = await zodCore.pullZonePublicIndexAll({});
  const list = "Items" in result.value
    ? result.value.Items ?? []
    : result.value;
  let ids = 0;
  for (const item of list) ids += item.Id ?? 0;
  assert(
    list.length === 2 && ids === 3,
    "zod pull zones listed, from an array",
  );
  const _typed: IsAny<(typeof list)[number]> extends false ? true : never =
    true;
  void _typed;
}
{
  const result = await zodCore.storageZonePublicIndexAll({
    query: { page: 1 },
  });
  const list = "Items" in result.value
    ? result.value.Items ?? []
    : result.value;
  let ids = 0;
  for (const item of list) ids += item.Id ?? 0;
  assert(
    list.length === 1 && ids === 3,
    "zod storage zones listed, from a page",
  );
  const _typed: IsAny<(typeof list)[number]> extends false ? true : never =
    true;
  void _typed;
}
{
  const result = await zodCore.listVideoLibrariesEndpointListVideoLibraries({
    query: { page: 1 },
  });
  const list = "Items" in result.value
    ? result.value.Items ?? []
    : result.value;
  let ids = 0;
  for (const item of list) ids += item.Id ?? 0;
  assert(
    list.length === 0 && ids === 0,
    "zod video libraries listed, from a page whose `Items` is null",
  );
  const _typed: IsAny<(typeof list)[number]> extends false ? true : never =
    true;
  void _typed;
}
// Database lists its JWT scheme first on every operation: a runtime that
// ignored the alternatives would put the key in `Authorization`.
const zodDatabase = createZodDatabase({
  accessKey: "stub-key",
  fetch: zodFetch,
});
const zodLimits = await zodDatabase.getLimitsV3();
assert(
  zodLimits.status === 200 && zodLimits.value.CurrentDatabases === 1 &&
    zodLimits.value.MaxDatabases === 50,
  "zod database limits read",
);
const _zodLimitsIsTyped: IsAny<typeof zodLimits> extends false ? true : never =
  true;
void _zodLimitsIsTyped;
assert(
  zodSent.length === 6 && zodSent.every((s) => s.accessKey === "stub-key"),
  "zod AccessKey header set from options",
);
assert(
  zodSent[5]!.url === "https://api.bunny.net/database/v3/config/limits" &&
    zodSent[5]!.authorization === null,
  "zod database key sent in AccessKey, no Authorization",
);
assert(ZodPullZoneModel.parse({ Id: 1 }).Id === 1, "zod schema parses");
assert(
  ZodStorageNs.createBunnyStorage === createZodStorage,
  "zod umbrella namespaces the same factory",
);
assert(
  ZodDatabaseNs.createBunnyDatabase === createZodDatabase,
  "zod umbrella namespaces the database factory",
);
const zodGenerated = generateZod(
  {
    openapi: "3.0.0",
    info: { title: "smoke", version: "1" },
    paths: {
      "/ping": {
        get: {
          operationId: "ping",
          responses: { "200": { description: "ok" } },
        },
      },
    },
    components: {
      schemas: {
        Pong: { type: "object", properties: { ok: { type: "boolean" } } },
      },
    },
  },
  { client: { name: "Smoke" } },
);
assert(
  zodGenerated.schemas.includes("export const Pong = z.looseObject") &&
    zodGenerated.client.includes("export const createSmoke"),
  "zod generator output",
);

// 7. The Zod flavour with a JWT: the same call, the token in `Authorization`.
//    Edge Storage takes the zone password only, so its client's options have
//    no `bearerToken` at all.
const zodTokenSent: Array<{ key: string | null; token: string | null }> = [];
const zodTokenFetch: typeof fetch = (input, init) => {
  const request = new Request(input, init);
  zodTokenSent.push({
    key: request.headers.get("accesskey"),
    token: request.headers.get("authorization"),
  });
  return zodFetch(input, init);
};
const zodTokenCore = createZodCore({
  bearerToken: "stub-token",
  fetch: zodTokenFetch,
});
await zodTokenCore.pullZonePublicIndex({ path: { id: 42 } });
assert(
  zodTokenSent.length === 1 && zodTokenSent[0]!.token === "stub-token" &&
    zodTokenSent[0]!.key === null,
  "zod token sent in Authorization, no AccessKey",
);
// The same token to database, whose spec accepts either credential.
await createZodDatabase({ bearerToken: "stub-token", fetch: zodTokenFetch })
  .getLimitsV3();
assert(
  zodTokenSent.length === 2 && zodTokenSent[1]!.token === "stub-token" &&
    zodTokenSent[1]!.key === null,
  "zod database token sent in Authorization, no AccessKey",
);
void createZodStorage({ accessKey: "zone-password" });
// @ts-expect-error a client holds the key or the token, never both
void createZodCore({ accessKey: "stub-key", bearerToken: "stub-token" });
void createZodStorage({
  accessKey: "zone-password",
  // @ts-expect-error Edge Storage takes no token
  bearerToken: "stub-token",
});

const runtime = typeof (globalThis as { Deno?: unknown }).Deno === "undefined"
  ? "node"
  : "deno";
console.log(`consumer smoke OK on ${runtime}`);
