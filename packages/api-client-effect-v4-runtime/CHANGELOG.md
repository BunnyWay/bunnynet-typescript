# @bunny.net/api-client-effect-v4-runtime

## 1.2.1

### Patch Changes

- 4e07673: Republished without a code change.

## 1.2.0

### Minor Changes

- e9e8638: An error status the spec declares without content now carries the API's body in
  `BunnyResponseError.response.value`, parsed when it is JSON, instead of
  `undefined`. The body is decoded by the status's schema and dropped when that
  schema rejects it, so a client generated before this release keeps its
  `undefined` and never sees a `BunnyDecodeError` for such a status. The contract
  kit (`/testing`) gains an optional `emptyError` case that pins this for a
  generated client.

## 1.1.0

### Minor Changes

- 1baeec8: `BunnyCredentials.fromEnv()` without a name now reads
  `BUNNYNET_API_KEY`. The previous default, `BUNNY_API_KEY`, is still read when
  `BUNNYNET_API_KEY` is unset, and is deprecated: the fallback goes away in the
  next major. A name passed explicitly is read as before.
