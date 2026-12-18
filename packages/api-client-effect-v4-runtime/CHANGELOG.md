# @bunny.net/api-client-effect-v4-runtime

## 1.3.1

### Patch Changes

- f1e9d83: The README banner is now the bunny.net logo.

## 1.3.0

### Minor Changes

- 6d12225: A client can now authenticate with a JWT instead of the API key:
  `BunnyCredentials.bearer(jwt)`, next to `BunnyCredentials.layer(key)` and
  `BunnyCredentials.fromEnv()`, which are unchanged. A client holds one credential
  or the other, and each call sends it the way the operation's spec declares: the
  key in `AccessKey`, the token bare in `Authorization`. An operation that does
  not accept the credential held fails before any request with the new
  `BunnyCredentialsError`.
  
  What may need a change in your code:
  
  - `BunnyCredentialsShape` is now a union, `{ accessKey } | { bearerToken }`.
    Reading `accessKey` off it gives `Redacted | undefined`, and an interface can
    no longer extend it.
  - `BunnyClientError` has a new member, `BunnyCredentialsError`, which an
    exhaustive match over it must handle.
  
  An operation descriptor can carry `securityAlternatives`, every scheme the
  operation accepts; clients generated before this keep working. An API key on an
  operation that declares no key scheme is still sent under the first scheme, as
  before; this fallback goes away in the next major. The `authorization` header is
  now redacted from spans for `http`, `oauth2` and `openIdConnect` schemes too,
  whatever the HTTP client's own list of redacted names.
  
  An `http` scheme a spec spells `Basic` is now sent as `Basic <base64>`; the name
  was compared with its case, and that spelling was sent as `Bearer`.
  
  `securityKind` and the type `CredentialKind` are exported.
  
  `/testing`: `ServiceContract` gains an optional `token` member, with `accepted`
  and `refused`, for a service whose spec declares a scheme a token fits.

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
