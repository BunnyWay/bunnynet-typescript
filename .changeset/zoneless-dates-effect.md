---
"@bunny.net/openapi-effect": minor
---

A `date-time` is now generated as `DateTimeZ`, a codec `schemas.ts` declares and
exports when the spec uses the format, instead of `Schema.Date` (Effect 3) or
`Schema.DateFromString` (Effect 4). It reads a value written without a zone
(`2026-11-18T10:00:00`) as UTC, where those schemas read local time, and parses
every other string as before. An unparseable string still fails to decode, and
an invalid `Date` still fails to encode.

Regenerating a client changes the instant of every date the API writes without a
zone, on any machine that is not in UTC. `DateTimeZ` is a reserved name, with
`SchemaTransformation` on Effect 4: a component with either name gets a `2`
suffix. A `formatMap` entry for `date-time` still replaces the mapping, and the
codec is then not declared; `format: date` is unchanged.

The schema of a date field is no longer `typeof Schema.Date` (or
`typeof Schema.DateFromString`), and the text of an Effect 3 decode failure on a
date differs; the error tag and channel do not.

`@bunny.net/openapi-effect/openapi` exports `ZONELESS_DATE_TIME`, the pattern
the codec matches.
