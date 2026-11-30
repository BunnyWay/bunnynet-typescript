---
"@bunny.net/api-client-effect": patch
"@bunny.net/api-client-effect-v4": patch
"@bunny.net/api-client-zod": patch
---

The core, compute and magic-containers clients can now authenticate with a JWT
instead of the API key; the README says how. Edge Storage still takes its zone
password only. The clients and the runtime this package installs are the
versions that carry it.

Depends on the core client's new minor, in which three listings return an array
or a page: `pullZonePublicIndexAll`, `storageZonePublicIndexAll` and
`listVideoLibrariesEndpointListVideoLibraries`. The API answers a page object
when `page` is above 0 and a plain array otherwise, and the client used to
decode one of the two. Code that iterates their `value` no longer compiles; read
the items from both shapes with
`"Items" in result.value ? result.value.Items ?? [] : result.value`, as the
README's example now does.
