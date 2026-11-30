---
"@bunny.net/api-client-effect": patch
"@bunny.net/api-client-effect-v4": patch
"@bunny.net/api-client-zod": patch
---

Adds the Bunny Database API as a fifth surface, under the `BunnyDatabase`
namespace: databases, their usage, statistics and access tokens, the regions and
limits, and live metrics. It is also published on its own, as
`@bunny.net/api-client-effect-database`,
`@bunny.net/api-client-effect-v4-database` and
`@bunny.net/api-client-zod-database`, and takes an API key or a JWT.
