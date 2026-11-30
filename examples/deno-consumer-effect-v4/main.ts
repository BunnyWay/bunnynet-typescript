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
// The umbrella re-exports the runtime (and namespaces the surfaces).
import {
  BunnyCredentials,
  type BunnyCredentialsShape,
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

// 2. A stub HttpClient answers every request; it records what was sent.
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
              : { Id: 42, Name: "from-stub" },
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
});

// One provide with merged layers: the services sit on top of the stub
// HttpClient and the credentials, exactly as a real app wires them.
const services = Layer.mergeAll(
  BunnyCore.Default,
  BunnyCompute.Default,
  BunnyStorage.layer({ baseUrl: "https://storage.example.invalid" }),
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
assert(sent.length === 2, "two requests sent");
assert(
  sent[0]!.url === "https://api.bunny.net/pullzone/42",
  `spec host used: ${sent[0]!.url}`,
);
assert(
  sent.every((s) => s.accessKey === "stub-key"),
  "AccessKey header set from BunnyCredentials",
);
assert(securitySchemes.AccessKey.type === "apiKey", "securitySchemes are data");
assert(
  StorageNs.BunnyStorage === BunnyStorage,
  "umbrella namespaces the same service class",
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
  sent.length === 3 && sent[2]!.authorization === "stub-token" &&
    sent[2]!.accessKey === undefined,
  "token sent in Authorization, no AccessKey",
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
