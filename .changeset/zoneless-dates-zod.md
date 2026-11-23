---
"@bunny.net/openapi-zod": minor
---

The `DateTime` codec of a generated `schemas.ts` reads a value written without a
zone (`2026-11-18T10:00:00`) as UTC, where it read local time, and parses every
other string as before. Regenerating a client changes the instant of every such
date on any machine that is not in UTC. The exported name and its type are
unchanged.
