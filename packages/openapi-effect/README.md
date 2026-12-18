<div align="center">
  <a href="https://bunny.net">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-white.svg">
      <img src="https://raw.githubusercontent.com/BunnyWay/bunnynet-typescript/main/asset/Horizontal-full-color-blue.svg" width="500" alt="bunny.net">
    </picture>
  </a>
</div>

# OpenAPI to Effect generator

This package contains `@bunny.net/openapi-effect`, the generator the
`@bunny.net/api-client-effect-*` clients are built with. Point it at an OpenAPI
3.0 or 3.1 spec and it writes [Effect Schema](https://effect.website)
definitions for every model and a typed client with one operation per endpoint.
It works on any spec, not only Bunny's, and it also diffs two versions of a spec
for breaking changes.

## 🥕 Usage

```sh
npm install -D @bunny.net/openapi-effect
npx openapi-effect generate --input ./api.json --output ./src/generated --service PetStore
```

### Calling the generated service

```typescript
import { Effect, Layer } from "effect";
import { FetchHttpClient } from "@effect/platform";
import { BunnyCredentials } from "@bunny.net/api-client-effect-runtime";
import { PetStore } from "./src/generated/client.ts";

const program = Effect.gen(function* () {
  const api = yield* PetStore;
  const pet = yield* api.getPet({ path: { id: "123" } });
  console.log(pet.status, pet.value);
});

const Live = PetStore.layer({ baseUrl: "https://api.example.com" }).pipe(
  Layer.provide(BunnyCredentials.layer("my-api-key")),
  Layer.provide(FetchHttpClient.layer),
);

await Effect.runPromise(program.pipe(Effect.provide(Live)));
```

With `--service <Name>` the client is an Effect service: a service class
(`Context.Tag` on Effect 3, `Context.Service` on Effect 4) with one method per
operation, a `layer(options)` and a `Default` layer, built on Effect's
`HttpClient` (from `@effect/platform` on Effect 3, from `effect/http` on
Effect 4) and the credential service of the target's runtime package
(`@bunny.net/api-client-effect-runtime` or
`@bunny.net/api-client-effect-v4-runtime`, or the module given with
`--runtime`). `--target effect-v4` selects Effect 4; the default `effect-v3` is
unchanged. Effect 4 emits services only: the legacy `makeClient` mode below is
rejected for it. The generated code carries no transport logic: retries,
timeouts and tracing are whatever the `HttpClient` layer does. Every method
returns `{ status, value }` typed by the documented success statuses and fails
with a typed error per documented error status. An error status the spec
declares without content is typed `Schema.Unknown`: the runtime, and the
standalone client, carry the body the API sends for it.

An operation whose `security` lists several alternatives, an API key or a JWT
for example, is generated with all of them, and the runtime sends the one that
fits the credential it holds. Output for such a spec needs
`@bunny.net/api-client-effect-runtime` or
`@bunny.net/api-client-effect-v4-runtime` 1.3.0 or later: against an older one
it does not compile.

Without `--service`, the client is a self-contained `makeClient(config)` with
its own `fetch` transport, auth, timeout, retry and interceptors. See
[the generated client](#the-generated-client) below.

### Diffing two specs

```sh
npx openapi-effect diff --old ./specs/api.json --new https://example.com/api.json
```

Prints the changes that would break a consumer of code generated from `--old`,
plus the purely additive ones, and exits 1 when there is at least one breaking
change. Programmatically, `diffOpenApi(oldSpec, newSpec)` returns the same
report.

### Options

| Option                | Description                                                           |
| --------------------- | --------------------------------------------------------------------- |
| `-i, --input`         | OpenAPI 3.0/3.1 file path or URL                                      |
| `-o, --output`        | Output directory (default: `src/generated`)                           |
| `--service <Name>`    | Emit an Effect service class instead of `makeClient`                  |
| `--service-tag <id>`  | Service tag identifier for `--service` (default: the name)            |
| `--runtime <module>`  | Runtime module (default: the target's runtime package)                |
| `--target <major>`    | `effect-v3` (default) or `effect-v4`; `effect-v4` needs `--service`   |
| `--format-map <file>` | JSON of OpenAPI `format` → Schema expression, in the target's dialect |
| `--patch <file>`      | JSON merge patch applied to the spec before generation                |
| `--schemas-only`      | Only generate `schemas.ts`                                            |
| `--client-only`       | Only generate `client.ts`                                             |

Programmatically, `generateFromOpenApi(input, options)` and
`generateFromSpec(spec, options)` return `{ schemas, client, warnings }`;
`options.service` takes `{ name, tagId, runtime }` and `options.target` the
Effect major, the same as the flags. Custom formats map to Schema expressions
through `formatMap`, written for the selected target, for example
`{ uuid: "Schema.UUID", email: "Schema.NonEmptyString" }` on Effect 3; a mapping
may also give the TypeScript text of its `Type` and `Encoded` sides
(`{ schema, type, encoded }`), which a format inside a reference cycle needs,
and `warnOnUnknownFormat` reports the ones left unmapped.

The `@bunny.net/openapi-effect/openapi` subpath exports the spec loader,
normalizer and naming used by both this generator and `@bunny.net/openapi-zod`,
`resolveSecurity` and `securityKind`, which decide the schemes an operation
accepts and the kind of credential each takes, and `ZONELESS_DATE_TIME`, the
pattern both emit in their date codec.

## The generated client

Without `--service`, `client.ts` exports `makeClient(config)` and, grouped by
OpenAPI tag, `makeClients(config)`:

```typescript
import { Effect } from "effect";
import { makeClient } from "./src/generated/client.ts";

const client = makeClient({
  baseUrl: "https://api.example.com",
  auth: { type: "bearer", token: process.env.API_TOKEN! },
  timeoutMs: 5000,
  retry: { times: 3, delayMs: 200 },
});

const user = await Effect.runPromise(
  client.getUser({ path: { userId: "123" }, query: { include: ["profile"] } }),
); // { status: 200, value: User }
```

- `auth` supports `bearer`, `basic` and `apiKey` (header or query).
- `timeoutMs` and `retry: { times, delayMs, while }` apply per request; the
  default retry predicate retries transport errors, timeouts and 408, 429 and
  5xx responses.
- `interceptors.request` and `interceptors.response` are arrays of Effect
  functions run around every call.
- Every operation has `<Operation>Success`, `<Operation>Error`,
  `<Operation>Response` and `<Operation>Failure` types; errors are tagged
  (`HttpError`, `TimeoutError`, ...) on the Effect error channel.

Both modes share the schema output: one Effect Schema per component, exported
with a type of the same name.

## Supported OpenAPI features

Schemas: `$ref` to `#/components/schemas/*` (kept as a reference to the
component's constant, declared dependencies-first; a reference cycle gets
`Schema.suspend` and explicit `Type`/`Encoded` aliases), shared parameters,
responses and request bodies under `#/components/*` (inlined), every primitive
type, `type` arrays and `const` (3.1), `enum`, `nullable`, `format` with
built-in `uuid`, `date`, `date-time` and `binary` (`Uint8Array`) mappings,
`oneOf`, `anyOf` and `allOf`, `additionalProperties`, `prefixItems`,
`patternProperties` and `propertyNames` (approximated), `if`/`then`/`else` (as a
union), `unevaluatedProperties` (as `additionalProperties`), `contentEncoding`
and `contentMediaType` (as string, with a warning).

A `date-time` is `DateTimeZ`, a codec `schemas.ts` declares and exports when the
spec uses the format. It reads a value written without a zone
(`2026-11-18T10:00:00`) as UTC, where `new Date` reads local time. The name is
reserved, with `SchemaTransformation` on Effect 4: a component called
`DateTimeZ` becomes `DateTimeZ2`. Mapping `date-time` to something else in
`formatMap` removes the codec.

HTTP: path, query and header parameters, JSON, `multipart/form-data`, text,
binary and streaming (`text/event-stream`) bodies, global and per-operation
servers, and per-operation security requirements.

## 🔧 Contributing

The development setup, the commands and how releases are made are described in
[docs/human_development.md](https://github.com/BunnyWay/bunnynet-typescript/blob/main/docs/human_development.md).
