<div align="center">
  <a href="https://bunny.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-white.svg">
      <img src="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-blue.svg" width="500" alt="bunny.net">
    </picture>
  </a>
</div>

# Bunny API client runtime for Effect 4

This package contains `@bunny.net/api-client-effect-v4-runtime`, what every
`@bunny.net/api-client-effect-v4-*` client shares: the `BunnyCredentials`
service, the error types and the operation executor. You get it with any client;
import it directly for the credential layers and to match on errors. It is the
Effect 4 flavour; on Effect 3, use `@bunny.net/api-client-effect-runtime` and
the `@bunny.net/api-client-effect-*` clients instead.

## 🥕 Usage

It comes as a peer dependency of each client, so one copy serves every Bunny
client in an app and their service tags and error classes are the same objects:

```sh
npm install @bunny.net/api-client-effect-v4-core @bunny.net/api-client-effect-v4-runtime effect
```

### Handling a documented error

```typescript
import { Effect, Layer } from "effect";
import { FetchHttpClient } from "effect/http";
import { BunnyCore } from "@bunny.net/api-client-effect-v4-core";
import { BunnyCredentials } from "@bunny.net/api-client-effect-v4-runtime";

const program = Effect.gen(function* () {
  const core = yield* BunnyCore;
  const zone = yield* core.pullZonePublicIndex({ path: { id: 123 } });
  return zone.value.Name;
}).pipe(
  Effect.catchTag(
    "BunnyResponseError",
    (error) =>
      Effect.succeed(`pull zone 123 answered HTTP ${error.response.status}`),
  ),
);

const Live = BunnyCore.Default.pipe(
  Layer.provide(BunnyCredentials.layer(process.env.BUNNYNET_API_KEY!)),
  Layer.provide(FetchHttpClient.layer),
);

console.log(await Effect.runPromise(program.pipe(Effect.provide(Live))));
```

`BunnyCredentials.layer(key)` holds one key, as a string or an existing
`Redacted`; `BunnyCredentials.fromEnv(name)` reads it from configuration,
`BUNNYNET_API_KEY` by default, falling back to the deprecated `BUNNY_API_KEY`
when it is unset. `BunnyCredentials.bearer(jwt)` holds a JWT instead, sent as
`Authorization: <jwt>`; no environment variable is read for it, and the token is
fixed when the layer is built, so one that expires means a new layer. The secret
is kept `Redacted`, so it never shows up through `toString`, `JSON.stringify` or
inspection, and it is revealed at one place only: when the auth header is set on
the outgoing request.

A client holds one credential. The service is shared by every Bunny client, so
its type cannot say which kind an API takes: a token given to an operation that
accepts the API key only compiles, and fails with `BunnyCredentialsError` when
the operation is called. Two credentials layers merged resolve to the later one,
as any service does.

The errors are all `Data.TaggedError`, so `Effect.catchTag` narrows them:

- `BunnyInputError`: the input was rejected by the operation's schema and
  nothing was sent.
- `BunnyCredentialsError`: the operation does not accept the credential the
  client holds and nothing was sent. `reason`, `held` and `accepted` say why, by
  kind of credential (`accessKey`, `bearerToken`).
- `BunnyResponseError`: a documented error status, with `response` holding the
  status and the body decoded by that status's schema. A status the spec
  declares without content carries the body the API sent anyway, parsed when it
  is JSON.
- `BunnyDecodeError`: a documented status whose body the schema rejects. This is
  the signal that the live API drifted from its spec.
- `BunnyUnexpectedStatusError`: a status the spec doesn't document, with the raw
  body attached.

Transport failures are Effect's own `HttpClientError` from `effect/http`: one
class, tagged `"HttpClientError"`, whose `reason` says what happened
(`TransportError`, `StatusCodeError`, …). Coming from the Effect 3 client,
`Effect.catchTag("RequestError", …)` becomes
`Effect.catchTag("HttpClientError", …)` with a match on `error.reason._tag`.
Generated clients contain no transport code: retries, timeouts, tracing and
request rewriting are whatever your `HttpClient` layer does, and every operation
runs inside a span named after its operation id.

The `/testing` subpath has `stubHttpClient()`, `fetchHttpClient()` and
`serviceContract()`, the behaviours every generated client is checked against.

## 🔧 Contributing

The development setup, the commands and how releases are made are described in
[docs/human_development.md](https://github.com/BunnyWay/bunnynet-typescript/blob/main/docs/human_development.md).
