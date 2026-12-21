<div align="center">
  <a href="https://bunny.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-white.svg">
      <img src="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-blue.svg" width="500" alt="bunny.net">
    </picture>
  </a>
</div>

# Bunny TypeScript libraries

This repository contains the TypeScript libraries to work with bunny.net,
published on npm under the `@bunny.net` scope. They run on Node, Deno and Bun.

- [@bunny.net/api-client-effect](./packages/api-client-effect/): the whole Bunny
  API as one [Effect](https://effect.website) package. It bundles the clients
  below plus the runtime, each under its own namespace.
- [@bunny.net/api-client-effect-core](./packages/api-client-effect-core/): the
  core API: pull zones, storage zones, DNS, video, billing, purge and
  statistics.
- [@bunny.net/api-client-effect-compute](./packages/api-client-effect-compute/):
  Edge Scripting: scripts, releases, secrets and variables.
- [@bunny.net/api-client-effect-magic-containers](./packages/api-client-effect-magic-containers/):
  Magic Containers: apps, containers, endpoints, volumes and registries.
- [@bunny.net/api-client-effect-storage](./packages/api-client-effect-storage/):
  Edge Storage files: upload, download, list and delete inside a storage zone.
- [@bunny.net/api-client-effect-database](./packages/api-client-effect-database/):
  Bunny Database: databases, their usage and statistics, their access tokens,
  the regions and limits, and live metrics.
- [@bunny.net/api-client-effect-runtime](./packages/api-client-effect-runtime/):
  what the clients share: the `BunnyCredentials` service and the error types.
  You get it with any client.
- [@bunny.net/api-client-effect-v4](./packages/api-client-effect-v4/): the same
  Bunny API for Effect 4, where the HTTP client lives in `effect/http` and
  `effect` is the only dependency. Also published per API as
  [-core](./packages/api-client-effect-v4-core/),
  [-compute](./packages/api-client-effect-v4-compute/),
  [-magic-containers](./packages/api-client-effect-v4-magic-containers/),
  [-storage](./packages/api-client-effect-v4-storage/) and
  [-database](./packages/api-client-effect-v4-database/), sharing
  [@bunny.net/api-client-effect-v4-runtime](./packages/api-client-effect-v4-runtime/).
  Same exported names as the Effect 3 packages: on the Bunny side, moving to
  Effect 4 means changing the import specifiers and matching transport failures
  on `HttpClientError`'s `reason`.
- [@bunny.net/openapi-effect](./packages/openapi-effect/): the OpenAPI to Effect
  generator the clients are built with. It works on any OpenAPI 3.0 or 3.1 spec,
  not only ours.
- [@bunny.net/api-client-zod](./packages/api-client-zod/): the same Bunny API
  with [Zod](https://zod.dev) schemas and plain `async` methods over `fetch`,
  for projects that don't use Effect. Also published per API as
  [-core](./packages/api-client-zod-core/),
  [-compute](./packages/api-client-zod-compute/),
  [-magic-containers](./packages/api-client-zod-magic-containers/),
  [-storage](./packages/api-client-zod-storage/) and
  [-database](./packages/api-client-zod-database/), sharing
  [@bunny.net/api-client-zod-runtime](./packages/api-client-zod-runtime/).
- [@bunny.net/openapi-zod](./packages/openapi-zod/): the OpenAPI to Zod
  generator behind them.

All flavours are generated from the same official OpenAPI specs and follow them:
an operation per endpoint, a schema per model, typed errors per documented
status.

## 🥕 Usage

### Effect.TS

Install the client you need together with `effect` and `@effect/platform`:

```sh
npm install @bunny.net/api-client-effect-core effect @effect/platform
```

Every client is an Effect service. Give it an `HttpClient` and your API key,
then call the operations as plain functions:

```typescript
import { Effect, Layer } from "effect";
import { FetchHttpClient } from "@effect/platform";
import { BunnyCore } from "@bunny.net/api-client-effect-core";
import { BunnyCredentials } from "@bunny.net/api-client-effect-runtime";

const program = Effect.gen(function* () {
  const core = yield* BunnyCore;
  const zones = yield* core.pullZonePublicIndexAll({ query: { perPage: 10 } });
  const list = "Items" in zones.value ? zones.value.Items ?? [] : zones.value;
  for (const zone of list) {
    console.log(zone.Id, zone.Name);
  }
});

const Live = BunnyCore.Default.pipe(
  Layer.provide(BunnyCredentials.fromEnv()), // reads BUNNYNET_API_KEY
  Layer.provide(FetchHttpClient.layer),
);

await Effect.runPromise(program.pipe(Effect.provide(Live)));
```

The pull zone listing answers an array, or a page object when `page` is above 0;
the `list` line reads the zones from either.

Errors land on the Effect error channel: a `BunnyResponseError` carries the
status and the decoded body of a documented error response, and transport
failures come through as `@effect/platform`'s `HttpClientError`. To authenticate
with a JWT instead of the API key, provide `BunnyCredentials.bearer(jwt)` in
place of `fromEnv()`. Edge Storage takes its zone password only.

On Effect 4, install the `-v4` packages with `effect` alone:

```sh
npm install @bunny.net/api-client-effect-v4-core effect
```

The example above runs unchanged once `FetchHttpClient` comes from `effect/http`
and the imports name the `-v4` packages. Transport failures are Effect 4's own
`HttpClientError`, one class whose `reason` says what happened.

### Zod

Install the client you need together with `zod`:

```sh
npm install @bunny.net/api-client-zod-core zod
```

Every client is created with your API key and exposes one `async` method per
operation:

```typescript
import { createBunnyCore } from "@bunny.net/api-client-zod-core";
import { BunnyResponseError } from "@bunny.net/api-client-zod-runtime";

const core = createBunnyCore({ accessKey: process.env.BUNNYNET_API_KEY! });

try {
  const zones = await core.pullZonePublicIndexAll({ query: { perPage: 10 } });
  const list = "Items" in zones.value ? zones.value.Items ?? [] : zones.value;
  for (const zone of list) {
    console.log(zone.Id, zone.Name);
  }
} catch (error) {
  if (error instanceof BunnyResponseError) console.log(error.response.status);
}
```

The pull zone listing answers an array, or a page object when `page` is above 0;
the `list` line reads the zones from either.

A documented error status rejects with `BunnyResponseError`, carrying the status
and the decoded body; anything else rejects with another `BunnyClientError`.
Pass your own `fetch` in the options for retries, timeouts or tests, and
`bearerToken` in place of `accessKey` to authenticate with a JWT instead of the
API key. Edge Storage takes its zone password only.

On Deno, import the same packages with `npm:` specifiers. Each package has its
own README with the details that are specific to it, and the
[consumer example](./examples/deno-consumer/) shows the full wiring on Node and
Deno.

## 🔧 Contributing

The development setup, the commands, how the clients are regenerated from the
specs and how versions are derived are described in
[docs/human_development.md](./docs/human_development.md), with the full
reference in [docs/agent_development.md](./docs/agent_development.md).
