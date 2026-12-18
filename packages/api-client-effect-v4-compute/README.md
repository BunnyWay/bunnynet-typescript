<div align="center">
  <a href="https://bunny.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-white.svg">
      <img src="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-blue.svg" width="500" alt="bunny.net">
    </picture>
  </a>
</div>

# Bunny Edge Scripting API client for Effect 4

This package contains `@bunny.net/api-client-effect-v4-compute`, the Bunny Edge
Scripting API as an [Effect](https://effect.website) service: scripts, code,
releases, secrets, variables and statistics. It is generated from the official
OpenAPI spec, so there is one method per endpoint, a schema per model and a
typed error per documented status.

Effect 3 or 4? This package is the Effect 4 flavour (`effect` 4, HTTP client
from `effect/http`). On Effect 3, install `@bunny.net/api-client-effect-compute`
instead; the exported names are the same.

## 🥕 Usage

Install it together with `effect`:

```sh
npm install @bunny.net/api-client-effect-v4-compute effect
```

### Listing your scripts

```typescript
import { Effect, Layer } from "effect";
import { FetchHttpClient } from "effect/http";
import { BunnyCompute } from "@bunny.net/api-client-effect-v4-compute";
import { BunnyCredentials } from "@bunny.net/api-client-effect-v4-runtime";

const program = Effect.gen(function* () {
  const compute = yield* BunnyCompute;
  const scripts = yield* compute
    .listEdgeScriptsEndpointListEdgeScriptsByAccount({
      query: { perPage: 10 },
    });
  for (const script of scripts.value.Items ?? []) {
    console.log(script.Id, script.Name);
  }
});

const Live = BunnyCompute.Default.pipe(
  Layer.provide(BunnyCredentials.fromEnv()), // reads BUNNYNET_API_KEY
  Layer.provide(FetchHttpClient.layer),
);

await Effect.runPromise(program.pipe(Effect.provide(Live)));
```

`BunnyCompute.Default` talks to `https://api.bunny.net`;
`BunnyCompute.layer({ baseUrl })` targets another host. Every method returns
`{ status, value }` typed by the documented success statuses. A documented error
status fails with `BunnyResponseError`, carrying the status and the decoded
body, and anything else with another `BunnyClientError`. Transport failures come
through as Effect's own `HttpClientError` from `effect/http`, so retries,
timeouts and tracing are whatever your `HttpClient` layer does.

The credential is the account API key or a JWT: provide
`BunnyCredentials.bearer(jwt)` in place of `BunnyCredentials.fromEnv()` and the
token is sent as `Authorization: <jwt>` instead of the key.

The same API with Zod schemas instead of Effect is
`@bunny.net/api-client-zod-compute`. On Deno, import
`npm:@bunny.net/api-client-effect-v4-compute`.

Versions are `<spec major>.<minor>.<fetch time>`: a breaking change in Bunny's
spec raises the minor, so the caret range `npm install` writes follows breaking
upstream changes; depend with `~` to review them first.

## 🔧 Contributing

This package is generated from the official OpenAPI spec and versioned from it.
How to regenerate it, how versions are derived and how to run the checks is
described in
[docs/human_development.md](https://github.com/BunnyWay/bunnynet-typescript/blob/main/docs/human_development.md).
