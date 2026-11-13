import {
  Config,
  type ConfigError,
  Context,
  Effect,
  Layer,
  Redacted,
} from "effect";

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
export class BunnyCredentials extends Context.Tag(
  "@bunny.net/api-client-effect-runtime/BunnyCredentials",
)<BunnyCredentials, BunnyCredentialsShape>() {
  /** A layer holding one key. Accepts a raw string (wrapped immediately) or an existing `Redacted`. */
  static readonly layer = (
    accessKey: string | Redacted.Redacted<string>,
  ): Layer.Layer<BunnyCredentials> =>
    Layer.succeed(BunnyCredentials, {
      accessKey: Redacted.isRedacted(accessKey)
        ? accessKey
        : Redacted.make(accessKey),
    });

  /**
   * A layer reading the key from configuration (the environment by default).
   *
   * With a name, it reads that name only. Without one, it reads
   * `BUNNYNET_API_KEY`, then the deprecated `BUNNY_API_KEY` when that is
   * unset; the fallback goes away in the next major.
   */
  static readonly fromEnv = (
    name?: string,
  ): Layer.Layer<BunnyCredentials, ConfigError.ConfigError> =>
    Layer.effect(
      BunnyCredentials,
      (name === undefined
        ? Config.redacted("BUNNYNET_API_KEY").pipe(
          Config.orElse(() => Config.redacted("BUNNY_API_KEY")),
        )
        : Config.redacted(name)).pipe(
          Effect.map((accessKey) => ({ accessKey })),
        ),
    );
}
