<div align="center">
  <a href="https://bunny.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-white.svg">
      <img src="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-blue.svg" width="500" alt="bunny.net">
    </picture>
  </a>
</div>

# Bunny Edge Scripting API client with Zod

This package contains `@bunny.net/api-client-zod-compute`, the Bunny Edge
Scripting API with [Zod](https://zod.dev) schemas and plain `async` methods over
`fetch`: scripts, code, releases, secrets, variables, statistics and deployment
keys. It is generated from the official OpenAPI spec, so there is one method per
endpoint, a schema per model and a typed error per documented status.

## 🥕 Usage

Install it together with `zod`:

```sh
npm install @bunny.net/api-client-zod-compute zod
```

### Listing your scripts

```typescript
import { createBunnyCompute } from "@bunny.net/api-client-zod-compute";
import { BunnyResponseError } from "@bunny.net/api-client-zod-runtime";

const compute = createBunnyCompute({
  accessKey: process.env.BUNNYNET_API_KEY!,
});

try {
  const scripts = await compute.listEdgeScriptsEndpointListEdgeScriptsByAccount(
    {
      query: { perPage: 10 },
    },
  );
  for (const script of scripts.value.Items ?? []) {
    console.log(script.Id, script.Name);
  }
} catch (error) {
  if (error instanceof BunnyResponseError) console.log(error.response.status);
}
```

The client talks to `https://api.bunny.net`; pass `baseUrl` to target another
host and `fetch` to supply your own, for retries, timeouts or tests. Every
method resolves with `{ status, value }` typed by the documented success
statuses. A documented error status rejects with `BunnyResponseError`, carrying
the status and the decoded body, and anything else with another
`BunnyClientError`.

The credential is the account API key or a JWT:
`createBunnyCompute({ bearerToken: jwt })` sends the token as
`Authorization: <jwt>` instead of the key. Passing both is a type error.

The same API for Effect is `@bunny.net/api-client-effect-compute`. On Deno,
import `npm:@bunny.net/api-client-zod-compute`; the package also runs in
browsers.

Versions are `<spec major>.<minor>.<fetch time>`: a breaking change in Bunny's
spec raises the minor, so the caret range `npm install` writes follows breaking
upstream changes; depend with `~` to review them first.

## 🔧 Contributing

This package is generated from the official OpenAPI spec and versioned from it.
How to regenerate it, how versions are derived and how to run the checks is
described in
[docs/human_development.md](https://github.com/BunnyWay/bunnynet-typescript/blob/main/docs/human_development.md).
