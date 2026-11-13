---
"@bunny.net/api-client-effect-runtime": minor
---

`BunnyCredentials.fromEnv()` without a name now reads `BUNNYNET_API_KEY`. The
previous default, `BUNNY_API_KEY`, is still read when `BUNNYNET_API_KEY` is
unset, and is deprecated: the fallback goes away in the next major. A name
passed explicitly is read as before.
