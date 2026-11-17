<div align="center">
  <a href="https://bunny.net">
    <img src="https://github.com/BunnyWay/bunnynet-typescript/blob/main/asset/bunny.png?raw=true" width="500" height="auto" alt="Bunny"/>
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
- `BunnyResponseError`: a documented error status, with `response` holding the
  status and the body decoded by that status's schema. A status the spec
  declares without content carries the body the API sent anyway, parsed when it
  is JSON.
- `BunnyDecodeError`: a documented status whose body the schema rejects. This is
  the signal that the live API drifted from its spec.
- `BunnyUnexpectedStatusError`: a status the spec doesn't document, with the raw
  body attached.
- `BunnyRequestError`: `fetch` rejected or the body could not be read. The API
  key never appears in it.

A client built without the API key or base URL an operation needs is a
programming error and throws a plain `Error` at the call instead.

Inputs are encoded with their Zod schema before they are sent, so a `Date`
becomes an ISO string on the wire, and responses are decoded by status.
Generated clients contain no transport code: pass your own `fetch` in the client
options for retries, timeouts, tracing or tests.

The `/testing` subpath has `stubFetch()`, `serverFetch()` and
`clientContract()`, the behaviours every generated client is checked against.

## 🔧 Contributing

The development setup, the commands and how releases are made are described in
[docs/human_development.md](https://github.com/BunnyWay/bunnynet-typescript/blob/main/docs/human_development.md).
