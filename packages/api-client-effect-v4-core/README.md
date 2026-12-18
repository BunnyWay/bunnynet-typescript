<div align="center">
  <a href="https://bunny.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-white.svg">
      <img src="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-blue.svg" width="500" alt="bunny.net">
    </picture>
  </a>
</div>

# Bunny Core API client for Effect 4

This package contains `@bunny.net/api-client-effect-v4-core`, the Bunny core API
as an [Effect](https://effect.website) service: pull zones, storage zone
management, DNS, video libraries, billing, purge and statistics. It is generated
from the official OpenAPI spec, so there is one method per endpoint, a schema
per model and a typed error per documented status.

Effect 3 or 4? This package is the Effect 4 flavour (`effect` 4, HTTP client
from `effect/http`). On Effect 3, install `@bunny.net/api-client-effect-core`
instead; the exported names are the same.

## 🥕 Usage

Install it together with `effect`:

```sh
npm install @bunny.net/api-client-effect-v4-core effect
```

### Listing your pull zones

```typescript
import { Effect, Layer } from "effect";
import { FetchHttpClient } from "effect/http";
import { BunnyCore } from "@bunny.net/api-client-effect-v4-core";
import { BunnyCredentials } from "@bunny.net/api-client-effect-v4-runtime";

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

`BunnyCore.Default` talks to `https://api.bunny.net`;
`BunnyCore.layer({ baseUrl })` targets another host. Every method returns
`{ status, value }` typed by the documented success statuses. A documented error
status fails with `BunnyResponseError`, carrying the status and the decoded
body, and anything else with another `BunnyClientError`. Transport failures come
through as Effect's own `HttpClientError` from `effect/http`, so retries,
timeouts and tracing are whatever your `HttpClient` layer does.

The credential is the account API key or a JWT: provide
`BunnyCredentials.bearer(jwt)` in place of `BunnyCredentials.fromEnv()` and the
token is sent as `Authorization: <jwt>` instead of the key.

Edge Scripting is not part of this API; it lives in
`@bunny.net/api-client-effect-v4-compute`. The same API with Zod schemas instead
of Effect is `@bunny.net/api-client-zod-core`. On Deno, import
`npm:@bunny.net/api-client-effect-v4-core`.

Versions are `<spec major>.<minor>.<fetch time>`: a breaking change in Bunny's
spec raises the minor, so the caret range `npm install` writes follows breaking
upstream changes; depend with `~` to review them first.

## 🔧 Contributing

This package is generated from the official OpenAPI spec and versioned from it.
How to regenerate it, how versions are derived and how to run the checks is
described in
[docs/human_development.md](https://github.com/BunnyWay/bunnynet-typescript/blob/main/docs/human_development.md).
