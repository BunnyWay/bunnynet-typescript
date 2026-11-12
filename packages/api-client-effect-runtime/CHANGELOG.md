# @bunny.net/api-client-effect-runtime

## 1.0.2

### Patch Changes

- a73d6d0: The API key no longer reaches the HTTP client's tracing span. `@effect/platform`
  records every request header on its `http.client` span and redacts only its
  default names, which do not include Bunny's `AccessKey`; the runtime now adds
  the credential's header name to that list for each call, and disables the client
  span for operations that send the key as a query parameter, since the span
  records the full URL unredacted; for those operations this also stops
  `traceparent` propagation to the server. The `bunny.<operation>` span is
  unchanged.

## 1.0.1

### Patch Changes

- 2f21afc: `serviceContract()` compares decoded values as JSON with sorted keys, so a
  client generated from a document with another property order passes the same
  contract.
