---
"@bunny.net/api-client-effect": patch
"@bunny.net/api-client-effect-v4": patch
"@bunny.net/api-client-zod": patch
---

The core, compute and magic-containers clients can now authenticate with a JWT
instead of the API key; the README says how. Edge Storage still takes its zone
password only. The clients and the runtime this package installs are the
versions that carry it.
