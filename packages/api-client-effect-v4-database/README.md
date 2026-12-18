<div align="center">
  <a href="https://bunny.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-white.svg">
      <img src="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-blue.svg" width="500" alt="bunny.net">
    </picture>
  </a>
</div>

# Bunny Database API client for Effect 4

This package contains `@bunny.net/api-client-effect-v4-database`, the Bunny
Database API as an [Effect](https://effect.website) service: databases, their
usage and statistics, their access tokens, the regions and limits, and live
metrics. It is generated from the official OpenAPI spec, so there is one method
per endpoint, a schema per model and a typed error per documented status.

Effect 3 or 4? This package is the Effect 4 flavour (`effect` 4, HTTP client
from `effect/http`). On Effect 3, install
`@bunny.net/api-client-effect-database` instead; the exported names are the
same.

## 🥕 Usage

Install it together with `effect`:

```sh
npm install @bunny.net/api-client-effect-v4-database effect
```

### Listing your databases

```typescript
import { Effect, Layer } from "effect";
import { FetchHttpClient } from "effect/http";
import { BunnyDatabase } from "@bunny.net/api-client-effect-v4-database";
import { BunnyCredentials } from "@bunny.net/api-client-effect-v4-runtime";

const program = Effect.gen(function* () {
  const database = yield* BunnyDatabase;
  const databases = yield* database.listDatabasesV3({ query: { page: 1 } });
  for (const db of databases.value.Items) {
    console.log(db.Id, db.Name);
  }
});

const Live = BunnyDatabase.Default.pipe(
  Layer.provide(BunnyCredentials.fromEnv()), // reads BUNNYNET_API_KEY
  Layer.provide(FetchHttpClient.layer),
);

await Effect.runPromise(program.pipe(Effect.provide(Live)));
```

`BunnyDatabase.Default` talks to `https://api.bunny.net/database`;
`BunnyDatabase.layer({ baseUrl })` targets another host. Every method returns
`{ status, value }` typed by the documented success statuses. A documented error
status fails with `BunnyResponseError`, carrying the status and the decoded
body, and anything else with another `BunnyClientError`. Transport failures come
through as Effect's own `HttpClientError` from `effect/http`, so retries,
timeouts and tracing are whatever your `HttpClient` layer does.

The credential is an API key or a JWT: provide `BunnyCredentials.bearer(jwt)` in
place of `BunnyCredentials.fromEnv()` and the token is sent bare, as
`Authorization: <jwt>`, instead of the key. The key may be a scoped one. A
scoped key works on the operations for which Bunny's API reference names a
permission, and needs that permission: one of `Database.Create`,
`Database.Delete`, `Database.Read`, `Database.Statistics` and `Database.Update`.
The other operations take the account key or a JWT only. The generated code does
not say which operation needs which; the API reference does.

The package exports the service, `securitySchemes`, the component schemas and
the per-operation `*Input` types. The spec names several response schemas like
per-operation aliases, so the response aliases are not re-exported. The same API
with Zod schemas instead of Effect is `@bunny.net/api-client-zod-database`. On
Deno, import `npm:@bunny.net/api-client-effect-v4-database`.

Versions are `<spec major>.<minor>.<fetch time>`: a breaking change in Bunny's
spec raises the minor, so the caret range `npm install` writes follows breaking
upstream changes; depend with `~` to review them first.

## 🔧 Contributing

This package is generated from the official OpenAPI spec and versioned from it.
How to regenerate it, how versions are derived and how to run the checks is
described in
[docs/human_development.md](https://github.com/BunnyWay/bunnynet-typescript/blob/main/docs/human_development.md).
