import { Config, Context, Effect, Layer, Redacted } from "effect";

/** What a Bunny.net client needs to authenticate: the API key (or, for the Edge Storage API, the zone password). */
export interface BunnyCredentialsShape {
  readonly accessKey: Redacted.Redacted<string>;
}

/**
 * The credential service every generated client reads from context.
 *
 * The key is held as `Redacted` so it never appears through
 * `toString`/`JSON.stringify`/inspection; it is revealed at exactly one
 * place, when the auth header is set on the outgoing request.
 */
export class BunnyCredentials
  extends Context.Service<BunnyCredentials, BunnyCredentialsShape>()(
    "@bunny.net/api-client-effect-v4-runtime/BunnyCredentials",
  ) {
  /** A layer holding one key. Accepts a raw string (wrapped immediately) or an existing `Redacted`. */
  static readonly layer = (
    accessKey: string | Redacted.Redacted<string>,
  ): Layer.Layer<BunnyCredentials> =>
    Layer.succeed(BunnyCredentials, {
      accessKey: Redacted.isRedacted(accessKey)
        ? accessKey
        : Redacted.make(accessKey),
    });

  /** A layer reading the key from configuration (the environment by default); `BUNNY_API_KEY` unless another name is given. */
  static readonly fromEnv = (
    name = "BUNNY_API_KEY",
  ): Layer.Layer<BunnyCredentials, Config.ConfigError> =>
    Layer.effect(
      BunnyCredentials,
      Config.Redacted(name).pipe(Effect.map((accessKey) => ({ accessKey }))),
    );
}
