# @bunny.net/api-client-effect-runtime

## 1.2.2

### Patch Changes

- 9e63a1d: The peer range of `effect` is now `^3.22.5`; it was `^3.21.3`.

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

## 1.0.2

### Patch Changes

- a73d6d0: The API key no longer reaches the HTTP client's tracing span.
  `@effect/platform` records every request header on its `http.client` span and
  redacts only its default names, which do not include Bunny's `AccessKey`; the
  runtime now adds the credential's header name to that list for each call, and
  disables the client span for operations that send the key as a query
  parameter, since the span records the full URL unredacted; for those
  operations this also stops `traceparent` propagation to the server. The
  `bunny.<operation>` span is unchanged.

## 1.0.1

### Patch Changes

- 2f21afc: `serviceContract()` compares decoded values as JSON with sorted keys,
  so a client generated from a document with another property order passes the
  same contract.
