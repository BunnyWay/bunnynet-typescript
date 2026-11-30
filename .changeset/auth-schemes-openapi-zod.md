---
"@bunny.net/openapi-zod": minor
---

An operation whose spec lists several security alternatives, such as
`[{ AccessKey }, { bearer }]`, is now generated with all of them: `security`
keeps the first and a new `securityAlternatives` field lists every one. When a
spec has a scheme a token fits, the generated `create*` takes `{ bearerToken }`
in place of `{ accessKey }`, one or the other. Everything else is generated as
before.

Generated code for a spec with several alternatives, or with a scheme a token
fits, needs `@bunny.net/api-client-zod-runtime` 1.2.0: on an older runtime the
first does not compile, and the second compiles and then fails every call made
with a token.

`security` now comes from the alternatives that can be honoured, so it changes
for four shapes of requirement, none of which Bunny's specs have:
`[{Unknown},{K}]` and `[{},{K}]` go from no `security` to `K`, `[{A,B},{K}]`
from `A` to `K`, and `[{A,B}]` from `A` to no `security`, with a warning.
