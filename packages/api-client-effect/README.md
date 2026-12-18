<div align="center">
  <a href="https://bunny.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-white.svg">
      <img src="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-blue.svg" width="500" alt="bunny.net">
    </picture>
  </a>
</div>

# Bunny API client for Effect

This package contains `@bunny.net/api-client-effect`, the whole Bunny API as one
[Effect](https://effect.website) package. It re-exports the generated clients
under a namespace each, plus the runtime they share:

- `BunnyCore`: pull zones, storage zone management, DNS, video, billing, purge
  and statistics (`@bunny.net/api-client-effect-core`)
- `BunnyCompute`: Edge Scripting (`@bunny.net/api-client-effect-compute`)
- `BunnyMagicContainers`: Magic Containers
  (`@bunny.net/api-client-effect-magic-containers`)
- `BunnyStorage`: Edge Storage files (`@bunny.net/api-client-effect-storage`)
- `BunnyDatabase`: Bunny Database (`@bunny.net/api-client-effect-database`)
- `BunnyCredentials` and the error types
  (`@bunny.net/api-client-effect-runtime`)

Install a single client instead if that is all you need; each one is published
on its own and versions with its spec.

## 🥕 Usage

Install it together with `effect` and `@effect/platform`:

```sh
npm install @bunny.net/api-client-effect effect @effect/platform
```

### Using two APIs with one credential

```typescript
import { Effect, Layer } from "effect";
import { FetchHttpClient } from "@effect/platform";
import {
  BunnyCompute,
  BunnyCore,
  BunnyCredentials,
} from "@bunny.net/api-client-effect";

const program = Effect.gen(function* () {
  const core = yield* BunnyCore.BunnyCore;
  const compute = yield* BunnyCompute.BunnyCompute;
  const zones = yield* core.pullZonePublicIndexAll({ query: { perPage: 10 } });
  const list = "Items" in zones.value ? zones.value.Items ?? [] : zones.value;
  const scripts = yield* compute
    .listEdgeScriptsEndpointListEdgeScriptsByAccount({});
  console.log(list.length, "pull zones");
  console.log(scripts.value.Items?.length ?? 0, "scripts");
});

const services = Layer.mergeAll(
  BunnyCore.BunnyCore.Default,
  BunnyCompute.BunnyCompute.Default,
);

const Live = services.pipe(
  Layer.provide(BunnyCredentials.fromEnv()), // reads BUNNYNET_API_KEY
  Layer.provide(FetchHttpClient.layer),
);

await Effect.runPromise(program.pipe(Effect.provide(Live)));
```

The pull zone listing answers an array, or a page object when `page` is above 0;
the `list` line reads the zones from either.

Every client is an Effect service that needs an `HttpClient` and
`BunnyCredentials`; merge the ones you use and provide both once. Each client's
README describes its own host and credential; `BunnyCredentials.bearer(jwt)`
provides a JWT instead of the API key, except to `BunnyStorage`, which takes its
zone password only. The same package with Zod schemas instead of Effect is
`@bunny.net/api-client-zod`. On Deno, import `npm:@bunny.net/api-client-effect`.

## 🔧 Contributing

The development setup, the commands and how releases are made are described in
[docs/human_development.md](https://github.com/BunnyWay/bunnynet-typescript/blob/main/docs/human_development.md).
