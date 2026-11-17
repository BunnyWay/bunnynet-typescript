---
"@bunny.net/api-client-effect": patch
"@bunny.net/api-client-effect-v4": patch
"@bunny.net/api-client-zod": patch
---

Depends on the clients' new minors, in which `value` of an error status the spec
declares without content is `unknown` (the API's body) instead of `undefined`;
their changelogs list what that breaks.
