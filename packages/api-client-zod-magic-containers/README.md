<div align="center">
  <a href="https://bunny.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-white.svg">
      <img src="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-blue.svg" width="500" alt="bunny.net">
    </picture>
  </a>
</div>

# Bunny Magic Containers API client with Zod

This package contains `@bunny.net/api-client-zod-magic-containers`, the Bunny
Magic Containers API with [Zod](https://zod.dev) schemas and plain `async`
methods over `fetch`: apps, containers, endpoints, volumes, autoscaling,
registries, regions and log forwarding. It is generated from the official
OpenAPI spec, so there is one method per endpoint, a schema per model and a
typed error per documented status.

## 🥕 Usage

Install it together with `zod`:

```sh
npm install @bunny.net/api-client-zod-magic-containers zod
```

### Listing your apps

```typescript
import { createBunnyMagicContainers } from "@bunny.net/api-client-zod-magic-containers";
import { BunnyResponseError } from "@bunny.net/api-client-zod-runtime";

const mc = createBunnyMagicContainers({
  accessKey: process.env.BUNNYNET_API_KEY!,
});

try {
  const apps = await mc.listApplications({ query: { limit: 10 } });
  for (const app of apps.value.items ?? []) {
    console.log(app.id, app.name);
  }
} catch (error) {
  if (error instanceof BunnyResponseError) console.log(error.response.status);
}
```

The client talks to `https://api.bunny.net/mc`; pass `baseUrl` to target another
host and `fetch` to supply your own, for retries, timeouts or tests. Every
method resolves with `{ status, value }` typed by the documented success
statuses. A documented error status rejects with `BunnyResponseError`, carrying
the status and the decoded body, and anything else with another
`BunnyClientError`.

The credential is the account API key or a JWT:
`createBunnyMagicContainers({ bearerToken: jwt })` sends the token as
`Authorization: <jwt>` instead of the key. Passing both is a type error.

The package exports the client, `securitySchemes`, the component schemas and the
per-operation `*Input` types. The spec names several response schemas like
per-operation aliases, so the response aliases are not re-exported. The same API
for Effect is `@bunny.net/api-client-effect-magic-containers`. On Deno, import
`npm:@bunny.net/api-client-zod-magic-containers`; the package also runs in
browsers.

Versions are `<spec major>.<minor>.<fetch time>`: a breaking change in Bunny's
spec raises the minor, so the caret range `npm install` writes follows breaking
upstream changes; depend with `~` to review them first.

## 🔧 Contributing

This package is generated from the official OpenAPI spec and versioned from it.
How to regenerate it, how versions are derived and how to run the checks is
described in
[docs/human_development.md](https://github.com/BunnyWay/bunnynet-typescript/blob/main/docs/human_development.md).
