<div align="center">
  <a href="https://bunny.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-white.svg">
      <img src="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-blue.svg" width="500" alt="bunny.net">
    </picture>
  </a>
</div>

# OpenAPI to Zod generator

This package contains `@bunny.net/openapi-zod`, the generator the
`@bunny.net/api-client-zod-*` clients are built with. Point it at an OpenAPI 3.0
or 3.1 spec and it writes [Zod](https://zod.dev) schemas for every model and a
typed `fetch` client with one `async` method per endpoint. It works on any spec,
not only Bunny's, and shares its spec loading and naming with
`@bunny.net/openapi-effect`, so the flavours never disagree on how a spec is
read.

## 🥕 Usage

```sh
npm install -D @bunny.net/openapi-zod
npx openapi-zod generate --input ./api.json --output ./src/generated --client PetStore
```

### Calling the generated client

```typescript
import { createPetStore } from "./src/generated/client.ts";

const api = createPetStore({
  accessKey: "my-api-key",
  baseUrl: "https://api.example.com",
});

const pet = await api.getPet({ path: { id: "123" } });
console.log(pet.status, pet.value);
```

`client.ts` exports, per operation, the input schema (`path`, `query`,
`headers`, `body`), one schema per documented response, the `*Success` and
`*Failure` types and an operation descriptor; then the `<Name>` interface and
`create<Name>(options)`. The client runs on `@bunny.net/api-client-zod-runtime`
(or the module given with `--runtime`): inputs are encoded with their schema,
responses decoded by status, a documented error status rejects with
`BunnyResponseError` and anything else with another `BunnyClientError`. An error
status the spec declares without content is typed `z.unknown()`: the runtime
carries the body the API sends for it. Pass your own `fetch` for retries,
timeouts or tests.

An operation whose `security` lists several alternatives is generated with all
of them, and when a token fits at least one scheme an operation accepts (an
`apiKey` in the `Authorization` header, `http` `bearer`, `oauth2`,
`openIdConnect`), `create<Name>` takes `{ bearerToken }` in place of
`{ accessKey }`. Output for a spec with either needs
`@bunny.net/api-client-zod-runtime` 1.2.0 or later: several alternatives do not
compile against an older one, and a `bearerToken` compiles there and is then
refused on every call.

`schemas.ts` holds one `z` schema per component schema, exported with a type of
the same name and declared dependencies first, so references are plain
identifiers; `z.lazy` appears only inside reference cycles, with an explicit
type. `DateTime` is a codec, an ISO string on the wire and a `Date` in memory; a
date-time written without a zone (`2026-11-18T10:00:00`) is read as UTC, not as
local time. A `binary` string is `z.instanceof(Uint8Array)`. `integer` is
`z.int()`, enums are `z.literal([...])`, and objects keep unknown keys unless
the spec says `additionalProperties: false`.

### Options

| Option                | Description                                                   |
| --------------------- | ------------------------------------------------------------- |
| `-i, --input`         | OpenAPI 3.0/3.1 file path or URL                              |
| `-o, --output`        | Output directory (default: `src/generated`)                   |
| `--client <Name>`     | Interface and factory name: `<Name>` / `create<Name>`         |
| `--runtime <module>`  | Runtime module (default: `@bunny.net/api-client-zod-runtime`) |
| `--format-map <file>` | JSON of OpenAPI `format` → Zod expression                     |
| `--schemas-only`      | Only generate `schemas.ts`                                    |
| `--client-only`       | Only generate `client.ts`                                     |

Programmatically, `generateFromOpenApi(input, options)` and
`generateFromSpec(spec, options)` return `{ schemas, client, warnings }`.
Breaking-change detection between two specs stays in `@bunny.net/openapi-effect`
(`openapi-effect diff`), since it is about the spec, not the target library.

## 🔧 Contributing

The development setup, the commands and how releases are made are described in
[docs/human_development.md](https://github.com/BunnyWay/bunnynet-typescript/blob/main/docs/human_development.md).
