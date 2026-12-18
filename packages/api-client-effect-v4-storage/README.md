<div align="center">
  <a href="https://bunny.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-white.svg">
      <img src="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-blue.svg" width="500" alt="bunny.net">
    </picture>
  </a>
</div>

# Bunny Edge Storage API client for Effect 4

This package contains `@bunny.net/api-client-effect-v4-storage`, the Bunny Edge
Storage file API as an [Effect](https://effect.website) service: list, upload,
download and delete files inside a storage zone. It is generated from the
official OpenAPI spec, so there is one method per endpoint and a typed error per
documented status.

Effect 3 or 4? This package is the Effect 4 flavour (`effect` 4, HTTP client
from `effect/http`). On Effect 3, install `@bunny.net/api-client-effect-storage`
instead; the exported names are the same.

## 🥕 Usage

Install it together with `effect`:

```sh
npm install @bunny.net/api-client-effect-v4-storage effect
```

### Listing the files of a storage zone

```typescript
import { Effect, Layer } from "effect";
import { FetchHttpClient } from "effect/http";
import { BunnyStorage } from "@bunny.net/api-client-effect-v4-storage";
import { BunnyCredentials } from "@bunny.net/api-client-effect-v4-runtime";

const program = Effect.gen(function* () {
  const storage = yield* BunnyStorage;
  const listing = yield* storage.getStorageZoneNamePath({
    path: { storageZoneName: "my-zone", path: "docs" },
  });
  for (const entry of listing.value) {
    console.log(entry.IsDirectory ? "dir " : "file", entry.ObjectName);
  }
});

const Live = BunnyStorage.Default.pipe(
  Layer.provide(BunnyCredentials.fromEnv("BUNNYNET_STORAGE_PASSWORD")),
  Layer.provide(FetchHttpClient.layer),
);

await Effect.runPromise(program.pipe(Effect.provide(Live)));
```

This is the file API, not zone management: it authenticates with the storage
zone's own password, so provide that as the credential, never the account API
key. Creating zones, deleting them and resetting their passwords is in
`@bunny.net/api-client-effect-v4-core`. `BunnyStorage.Default` talks to
`https://storage.bunnycdn.com`; a zone in another region has its own host, which
you pass to `BunnyStorage.layer({ baseUrl })`.

### Uploading and downloading a file

```typescript
const roundTrip = Effect.gen(function* () {
  const storage = yield* BunnyStorage;
  const at = {
    storageZoneName: "my-zone",
    path: "docs",
    fileName: "hello.txt",
  };
  yield* storage.putStorageZoneNamePathFileName({
    path: at,
    body: new TextEncoder().encode("hello"),
  });
  const file = yield* storage.getStorageZoneNamePathFileName({ path: at });
  console.log(new TextDecoder().decode(file.value));
});
```

An upload takes the bytes as a `Uint8Array` and a download resolves with them as
an `ArrayBuffer`. Every method returns `{ status, value }`. A documented error
status fails with `BunnyResponseError` and anything else with another
`BunnyClientError`. Transport failures come through as Effect's own
`HttpClientError` from `effect/http`.

The same API with Zod schemas instead of Effect is
`@bunny.net/api-client-zod-storage`. On Deno, import
`npm:@bunny.net/api-client-effect-v4-storage`.

Versions are `<spec major>.<minor>.<fetch time>`: a breaking change in Bunny's
spec raises the minor, so the caret range `npm install` writes follows breaking
upstream changes; depend with `~` to review them first.

## 🔧 Contributing

This package is generated from the official OpenAPI spec and versioned from it.
How to regenerate it, how versions are derived and how to run the checks is
described in
[docs/human_development.md](https://github.com/BunnyWay/bunnynet-typescript/blob/main/docs/human_development.md).
