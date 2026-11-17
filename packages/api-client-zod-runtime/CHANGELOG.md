# @bunny.net/api-client-zod-runtime

## 1.1.1

### Patch Changes

- 4e07673: Republished without a code change.

## 1.1.0

### Minor Changes

- e9e8638: An error status the spec declares without content now carries the API's body in
  `BunnyResponseError.response.value`, parsed when it is JSON, instead of
  `undefined`. The body is decoded by the status's schema and dropped when that
  schema rejects it, so a client generated before this release keeps its
  `undefined` and never sees a `BunnyDecodeError` for such a status. The contract
  kit (`/testing`) gains an optional `emptyError` case that pins this for a
  generated client.
