# @bunny.net/api-client-zod-runtime

## 1.2.1

### Patch Changes

- f1e9d83: The README banner is now the bunny.net logo.

## 1.2.0

### Minor Changes

- 6d12225: A client can now authenticate with a JWT instead of the API key: the generated
  `createBunny*` functions take `{ bearerToken }` in place of `{ accessKey }`,
  except `createBunnyStorage`, since Edge Storage takes its zone password only. A
  client holds one or the other, and each call sends it the way the operation's
  spec declares: the key in `AccessKey`, the token bare in `Authorization`. An
  operation that does not accept the credential held rejects before any request
  with the new `BunnyCredentialsError`.
  
  What may need a change in your code:
  
  - A call made without a key used to throw a plain `Error`; it now rejects with
    `BunnyCredentialsError` (reason `none`), a member of `BunnyClientError`. An
    exhaustive match over that union must handle it.
  
  An operation descriptor can carry `securityAlternatives`, every scheme the
  operation accepts; clients generated before this keep working. An API key on an
  operation that declares no key scheme is still sent under the first scheme, as
  before; this fallback goes away in the next major.
  
  An `http` scheme a spec spells `Basic` is now sent as `Basic <base64>`; the name
  was compared with its case, and that spelling was sent as `Bearer`.
  
  The message of `BunnyDecodeError` and `BunnyInputError` no longer stops at a
  union. Where a schema is "this or that" and the value fits neither, it said
  `Invalid input`; it now says what the closest alternative rejected and where, as
  it does for any other field. Which alternative is closest is a guess (the one
  that got furthest); `cause` still holds every alternative's issues.
  
  `securityKind` and the type `CredentialKind` are exported.
  
  `/testing`: `ClientContract` gains an optional `token` member, with its own
  `create`, `accepted` and `refused`.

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
