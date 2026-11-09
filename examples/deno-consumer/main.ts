/**
 * Consumer smoke: imports the packages by their PUBLISHED names, resolved
 * through node_modules → package.json `exports` → dist/. Run it with
 * `node main.ts` and `deno run -A main.ts`; both must succeed. It never
 * touches the network — a stub HttpClient layer answers the request, which
 * exercises the whole chain (service → runtime → @effect/platform) exactly
 * as a real HttpClient layer would be wired.
 */
import { Effect, Layer, Schema } from "effect";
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
// The umbrella re-exports the runtime (and namespaces the surfaces).
import {
  BunnyCredentials,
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
import {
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

// 2. A stub HttpClient answers every request; it records what was sent.
const sent: Array<{ url: string; accessKey: string | undefined }> = [];
const stubHttp = Layer.succeed(
  HttpClient.HttpClient,
  HttpClient.make((request) =>
    Effect.sync(() => {
      sent.push({ url: request.url, accessKey: request.headers["accesskey"] });
      const notFound = request.url.endsWith("/pullzone/404");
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
const zodSent: Array<{ url: string; accessKey: string | null }> = [];
const zodFetch: typeof fetch = (input, init) => {
  const request = new Request(input, init);
  zodSent.push({
    url: request.url,
    accessKey: request.headers.get("accesskey"),
  });
  const notFound = request.url.endsWith("/pullzone/404");
  return Promise.resolve(
    new Response(
      JSON.stringify(
        notFound ? { ErrorKey: "pullzone.not_found" } : { Id: 42, Name: "z" },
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
assert(
  zodSent.length === 2 && zodSent.every((s) => s.accessKey === "stub-key"),
  "zod AccessKey header set from options",
);
assert(ZodPullZoneModel.parse({ Id: 1 }).Id === 1, "zod schema parses");
assert(
  ZodStorageNs.createBunnyStorage === createZodStorage,
  "zod umbrella namespaces the same factory",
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

const runtime = typeof (globalThis as { Deno?: unknown }).Deno === "undefined"
  ? "node"
  : "deno";
console.log(`consumer smoke OK on ${runtime}`);
