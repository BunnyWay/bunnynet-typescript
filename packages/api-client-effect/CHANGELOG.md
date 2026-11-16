# @bunny.net/api-client-effect

## 0.1.1

### Patch Changes

- 84abb57: The `@effect/platform` peer range is now `^0.97.1`, the range the Effect 3
  clients and `@bunny.net/api-client-effect-runtime` require. `0.1.0` declared
  `^0.96.1`, which excludes 0.97, so it could not be installed alongside them
  without a peer conflict. It also depends on the republished `core` and `storage`
  clients, which carry the same fix.
