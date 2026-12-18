<div align="center">
  <a href="https://bunny.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-white.svg">
      <img src="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-blue.svg" width="500" alt="bunny.net">
    </picture>
  </a>
</div>

# Bunny API client runtime with Zod

This package contains `@bunny.net/api-client-zod-runtime`, what every
`@bunny.net/api-client-zod-*` client shares: the error types and the operation
executor over `fetch`. You get it with any client; import it directly to match
on errors.

## 🥕 Usage

It comes as a peer dependency of each client, so one copy serves every Bunny
client in an app and the error classes are the same objects:

```sh
npm install @bunny.net/api-client-zod-core @bunny.net/api-client-zod-runtime zod
```

### Handling a documented error

```typescript
import { createBunnyCore } from "@bunny.net/api-client-zod-core";
import {
  BunnyRequestError,
  BunnyResponseError,
} from "@bunny.net/api-client-zod-runtime";

const core = createBunnyCore({ accessKey: process.env.BUNNYNET_API_KEY! });

try {
  const zone = await core.pullZonePublicIndex({ path: { id: 123 } });
  console.log(zone.value.Name);
} catch (error) {
  if (error instanceof BunnyResponseError) {
    console.log(`pull zone 123 answered HTTP ${error.response.status}`);
  } else if (error instanceof BunnyRequestError) {
    console.log("could not reach Bunny:", error.cause);
  } else {
    throw error;
  }
}
```

The errors are `Error` subclasses with a `_tag`, so `instanceof` and a `switch`
on the tag both narrow them:

- `BunnyInputError`: the input was rejected by the operation's schema and
  nothing was sent.
- `BunnyCredentialsError`: the client's credential does not fit the operation
  and nothing was sent. `reason` is `none` (no credential), `both` (an API key
  and a token) or `kind` (a token on an operation that takes the API key only);
  `held` and `accepted` name the kinds.
- `BunnyResponseError`: a documented error status, with `response` holding the
  status and the body decoded by that status's schema. A status the spec
  declares without content carries the body the API sent anyway, parsed when it
  is JSON.
- `BunnyDecodeError`: a documented status whose body the schema rejects. This is
  the signal that the live API drifted from its spec.
- `BunnyUnexpectedStatusError`: a status the spec doesn't document, with the raw
  body attached.
- `BunnyRequestError`: `fetch` rejected or the body could not be read. The
  credential never appears in it.

A client built without the base URL an operation needs is a programming error
and throws a plain `Error` at the call instead.

A client holds one credential, fixed when it is created: the API key
(`accessKey`), or a token (`bearerToken`, a JWT) where its spec accepts one.
Passing both is a type error. Each call sends it the way the operation's spec
declares: the API key in the `AccessKey` header, the token as
`Authorization: <jwt>` with no `Bearer` prefix. An operation without a security
scheme sends no credential, and a token that expires means a new client.

Inputs are encoded with their Zod schema before they are sent, so a `Date`
becomes an ISO string on the wire, and responses are decoded by status.
Generated clients contain no transport code: pass your own `fetch` in the client
options for retries, timeouts, tracing or tests.

The `/testing` subpath has `stubFetch()`, `serverFetch()` and
`clientContract()`, the behaviours every generated client is checked against.

## 🔧 Contributing

The development setup, the commands and how releases are made are described in
[docs/human_development.md](https://github.com/BunnyWay/bunnynet-typescript/blob/main/docs/human_development.md).
