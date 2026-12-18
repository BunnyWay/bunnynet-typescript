<div align="center">
  <a href="https://bunny.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-white.svg">
      <img src="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-blue.svg" width="500" alt="bunny.net">
    </picture>
  </a>
</div>

# Bunny Edge Storage API client with Zod

This package contains `@bunny.net/api-client-zod-storage`, the Bunny Edge
Storage file API with [Zod](https://zod.dev) schemas and plain `async` methods
over `fetch`: list, upload, download and delete files inside a storage zone. It
is generated from the official OpenAPI spec, so there is one method per endpoint
and a typed error per documented status.

## 🥕 Usage

Install it together with `zod`:

```sh
npm install @bunny.net/api-client-zod-storage zod
```

### Listing the files of a storage zone

```typescript
import { createBunnyStorage } from "@bunny.net/api-client-zod-storage";
import { BunnyResponseError } from "@bunny.net/api-client-zod-runtime";

const storage = createBunnyStorage({
  accessKey: process.env.BUNNYNET_STORAGE_PASSWORD!,
});

try {
  const listing = await storage.getStorageZoneNamePath({
    path: { storageZoneName: "my-zone", path: "docs" },
  });
  for (const entry of listing.value) {
    console.log(entry.IsDirectory ? "dir " : "file", entry.ObjectName);
  }
} catch (error) {
  if (error instanceof BunnyResponseError) console.log(error.response.status);
}
```

This is the file API, not zone management: it authenticates with the storage
zone's own password, so pass that as `accessKey`, never the account API key.
Creating zones, deleting them and resetting their passwords is in
`@bunny.net/api-client-zod-core`. The client talks to
`https://storage.bunnycdn.com`; a zone in another region has its own host, which
you pass as `baseUrl`. Pass `fetch` to supply your own, for retries, timeouts or
tests.

### Uploading and downloading a file

```typescript
const at = { storageZoneName: "my-zone", path: "docs", fileName: "hello.txt" };
await storage.putStorageZoneNamePathFileName({
  path: at,
  body: new TextEncoder().encode("hello"),
});
const file = await storage.getStorageZoneNamePathFileName({ path: at });
console.log(new TextDecoder().decode(file.value));
```

An upload takes the bytes as a `Uint8Array` and a download resolves with them as
an `ArrayBuffer`. Every method resolves with `{ status, value }`. A documented
error status rejects with `BunnyResponseError` and anything else with another
`BunnyClientError`.

The same API for Effect is `@bunny.net/api-client-effect-storage`. On Deno,
import `npm:@bunny.net/api-client-zod-storage`; the package also runs in
browsers.

Versions are `<spec major>.<minor>.<fetch time>`: a breaking change in Bunny's
spec raises the minor, so the caret range `npm install` writes follows breaking
upstream changes; depend with `~` to review them first.

## 🔧 Contributing

This package is generated from the official OpenAPI spec and versioned from it.
How to regenerate it, how versions are derived and how to run the checks is
described in
[docs/human_development.md](https://github.com/BunnyWay/bunnynet-typescript/blob/main/docs/human_development.md).
