# @bunny.net/api-client-effect-core

## 1.3.202611231050

**Breaking: the minor was raised.** `ExecutionPhase` accepts `3` (Before Cache) besides `0`, `1` and `2`. The spec declares three values, but live pull zones carry `EdgeScriptExecutionPhase: 3`, and the strict enum rejected the whole pull zone on decode. Corrected by `specs/patches/core.json` until the spec is fixed; a `switch` over the phase needs a branch for the new value.

## 1.2.202611172017

Regenerated from the upstream spec (`info.version` 1.0.0, fetched 2026-11-17T20:17Z). **Breaking: the minor was raised.**

1 breaking change(s):

| Rule | Location | Detail |
|---|---|---|
| `type-changed` | `GET /billing › response 200 › BillingModel.MonthlyAiGatewayCachedTokens[oneOf:0] › UsageBreakdown.TotalUnits` | integer → number |

## 1.1.202611171049

**Breaking: the minor was raised.** `value` of an error status the spec declares
without content is now `unknown` instead of `undefined`: it carries the API's
body, parsed when it is JSON (with the runtime minor released alongside; older
runtimes leave it `undefined`). The per-status schema constant of each such
status accepts any value instead of only `undefined`. An error union mixing such
a status with a typed one now has an `unknown` `value`: narrow on `status`
before reading it.

## 1.0.202611131919

The `@effect/platform` peer range is now `^0.97.1`, the range
`@bunny.net/api-client-effect-runtime` requires. The previous version declared
`^0.96.1`, which excludes 0.97, so it could not be installed alongside the
current runtime without a peer conflict. The generated code is unchanged.
