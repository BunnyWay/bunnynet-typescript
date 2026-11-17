---
"@bunny.net/openapi-effect": minor
"@bunny.net/openapi-zod": minor
---

An error status the spec declares without content is now typed `Schema.Unknown`
/ `z.unknown()` instead of `Schema.Undefined` / `z.undefined()`: the runtimes
read its body. This widens the emitted error types. A consumer that reads
`value` of an error union mixing such a status with a typed one must narrow on
`status` first. A success without content stays `undefined`. The standalone
client that `openapi-effect` emits without `--service` reads the body the same
way.
