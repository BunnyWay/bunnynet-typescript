# @bunny.net/api-client-effect-storage

## 1.2.202612181230

The README banner is now the bunny.net logo. The generated code did not change. The `effect` peer range is now `^3.22.6`; it was `^3.22.5`.

## 1.2.202611231408

**Breaking: the minor was raised.** `DateCreated` and `LastChanged` of a listed object are now a `Date` instead of a `string`. The API writes them without a zone, and they are read as UTC. Code that passed the string to `new Date` keeps working and is now right. Code that appended `Z` or an offset to the string still compiles and gives a wrong date: remove it. A listing with a date that cannot be parsed now fails to decode. A caret range on the previous minor installs this version without asking; to stay on the previous minor until you have checked your code, use a `~` range on it.

The Effect 3 client, `@bunny.net/api-client-effect-storage`, now requires `effect` `^3.22.5`; it was `^3.21.3`. The Effect 4 and Zod clients keep their ranges.

## 1.1.202611172020

Republished without a code change (restamped at 2026-11-17T20:20Z): the same generated code as the previous version.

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
