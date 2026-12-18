<div align="center">
  <a href="https://bunny.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-white.svg">
      <img src="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-blue.svg" width="500" alt="bunny.net">
    </picture>
  </a>
</div>

# Bunny Core API client with Zod

This package contains `@bunny.net/api-client-zod-core`, the Bunny core API with
[Zod](https://zod.dev) schemas and plain `async` methods over `fetch`: pull
zones, storage zone management, DNS, video libraries, billing, purge and
statistics. It is generated from the official OpenAPI spec, so there is one
method per endpoint, a schema per model and a typed error per documented status.

## 🥕 Usage

Install it together with `zod`:

```sh
npm install @bunny.net/api-client-zod-core zod
```

### Listing your pull zones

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

The client talks to `https://api.bunny.net`; pass `baseUrl` to target another
host and `fetch` to supply your own, for retries, timeouts or tests. Every
method resolves with `{ status, value }` typed by the documented success
statuses. A documented error status rejects with `BunnyResponseError`, carrying
the status and the decoded body, and anything else with another
`BunnyClientError`.

The credential is the account API key or a JWT:
`createBunnyCore({ bearerToken: jwt })` sends the token as
`Authorization: <jwt>` instead of the key. Passing both is a type error.

Edge Scripting is not part of this API; it lives in
`@bunny.net/api-client-zod-compute`. The same API for Effect is
`@bunny.net/api-client-effect-core`. On Deno, import
`npm:@bunny.net/api-client-zod-core`; the package also runs in browsers.

Versions are `<spec major>.<minor>.<fetch time>`: a breaking change in Bunny's
spec raises the minor, so the caret range `npm install` writes follows breaking
upstream changes; depend with `~` to review them first.

## 🔧 Contributing

This package is generated from the official OpenAPI spec and versioned from it.
How to regenerate it, how versions are derived and how to run the checks is
described in
[docs/human_development.md](https://github.com/BunnyWay/bunnynet-typescript/blob/main/docs/human_development.md).
