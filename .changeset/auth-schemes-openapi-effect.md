---
"@bunny.net/openapi-effect": minor
---

An operation whose spec lists several security alternatives, such as
`[{ AccessKey }, { bearer }]`, is now generated with all of them: `security`
keeps the first and a new `securityAlternatives` field lists every one, so the
runtime can send whichever fits the credential the client holds. An operation
with one alternative is generated as before.

Generated code for a spec with several alternatives needs
`@bunny.net/api-client-effect-runtime` 1.3.0 or
`@bunny.net/api-client-effect-v4-runtime` 1.3.0 to compile.

`security` now comes from the alternatives that can be honoured, so it changes
for four shapes of requirement, none of which Bunny's specs have:

| Requirement       | Before        | Now                           |
| ----------------- | ------------- | ----------------------------- |
| `[{Unknown},{K}]` | no `security` | `K`                           |
| `[{},{K}]`        | no `security` | `K`                           |
| `[{A,B},{K}]`     | `A`           | `K`                           |
| `[{A,B}]`         | `A`           | no `security`, with a warning |

`diff` now judges security. Breaking: an operation stops accepting a kind of
credential (`security-kind-removed`), an operation that needed none starts
needing one (`security-required-added`), a scheme leaves
`components.securitySchemes` (`security-scheme-removed`). An operation that
accepts one more kind of credential, and a new scheme, are listed under Added;
an operation made public under Changed.

`@bunny.net/openapi-effect/openapi` exports `resolveSecurity` and
`securityKind`. `resolveSecuritySchemeName` is deprecated and unchanged.
