# @bunny.net/api-client-effect-runtime

## 1.0.1

### Patch Changes

- 2f21afc: `serviceContract()` compares decoded values as JSON with sorted keys, so a
  client generated from a document with another property order passes the same
  contract.
