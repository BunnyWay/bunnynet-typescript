<div align="center">
  <a href="https://bunny.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-white.svg">
      <img src="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-blue.svg" width="500" alt="bunny.net">
    </picture>
  </a>
</div>

# Bunny API client with Zod

This package contains `@bunny.net/api-client-zod`, the whole Bunny API as one
package with [Zod](https://zod.dev) schemas and plain `async` methods over
`fetch`, for projects that don't use Effect. It re-exports the generated clients
under a namespace each, plus the runtime they share:

- `BunnyCore`: pull zones, storage zone management, DNS, video, billing, purge
  and statistics (`@bunny.net/api-client-zod-core`)
- `BunnyCompute`: Edge Scripting (`@bunny.net/api-client-zod-compute`)
- `BunnyMagicContainers`: Magic Containers
  (`@bunny.net/api-client-zod-magic-containers`)
- `BunnyStorage`: Edge Storage files (`@bunny.net/api-client-zod-storage`)
- `BunnyDatabase`: Bunny Database (`@bunny.net/api-client-zod-database`)
- the error types (`@bunny.net/api-client-zod-runtime`)

Install a single client instead if that is all you need; each one is published
on its own and versions with its spec.

## 🥕 Usage

Install it together with `zod`:

```sh
npm install @bunny.net/api-client-zod zod
```

### Using two APIs with one credential

```typescript
import {
  BunnyCompute,
  BunnyCore,
  BunnyResponseError,
} from "@bunny.net/api-client-zod";

const accessKey = process.env.BUNNYNET_API_KEY!;
const core = BunnyCore.createBunnyCore({ accessKey });
const compute = BunnyCompute.createBunnyCompute({ accessKey });

try {
  const zones = await core.pullZonePublicIndexAll({ query: { perPage: 10 } });
  const list = "Items" in zones.value ? zones.value.Items ?? [] : zones.value;
  const scripts = await compute.listEdgeScriptsEndpointListEdgeScriptsByAccount(
    {},
  );
  console.log(list.length, "pull zones");
  console.log(scripts.value.Items?.length ?? 0, "scripts");
} catch (error) {
  if (error instanceof BunnyResponseError) console.log(error.response.status);
}
```

The pull zone listing answers an array, or a page object when `page` is above 0;
the `list` line reads the zones from either.

Every client is created with your API key, or with a JWT as `bearerToken` in
place of `accessKey`, and optionally a `baseUrl` and a `fetch`. `BunnyStorage`
is the exception: it takes its zone password as `accessKey` and no JWT. Each
client's README describes its own host and credential. The same package for
Effect is `@bunny.net/api-client-effect`. On Deno, import
`npm:@bunny.net/api-client-zod`; the package also runs in browsers.

## 🔧 Contributing

The development setup, the commands and how releases are made are described in
[docs/human_development.md](https://github.com/BunnyWay/bunnynet-typescript/blob/main/docs/human_development.md).
