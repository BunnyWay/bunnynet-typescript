---
"@bunny.net/api-client-effect-runtime": patch
---

`serviceContract()` compares decoded values as JSON with sorted keys, so a
client generated from a document with another property order passes the same
contract.
