import {
  Config,
  type ConfigError,
  Context,
  Effect,
  Layer,
  Redacted,
} from "effect";

/**
 * The two kinds of credential. Which one an operation takes comes from the
 * shape of its security scheme, not from the scheme's name.
 */
export type CredentialKind = "accessKey" | "bearerToken";

/**
 * What a Bunny.net client authenticates with, one of two: the API key (or,
 * for the Edge Storage API, the zone password), or a JWT. The service is
 * shared by every client, so it cannot say which kind a given API takes: an
 * operation that does not accept the one held fails with
 * `BunnyCredentialsError` when it is called.
 */
export type BunnyCredentialsShape =
  | {
    readonly accessKey: Redacted.Redacted<string>;
    readonly bearerToken?: never;
  }
  | {
    readonly bearerToken: Redacted.Redacted<string>;
    readonly accessKey?: never;
  };

const redacted = (
  secret: string | Redacted.Redacted<string>,
): Redacted.Redacted<string> =>
  Redacted.isRedacted(secret) ? secret : Redacted.make(secret);

/**
 * The credential service every generated client reads from context.
 *
 * The secret is held as `Redacted` so it never appears through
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
    Layer.succeed(BunnyCredentials, { accessKey: redacted(accessKey) });

  /**
   * A layer holding one JWT, as a raw string (wrapped immediately) or an
   * existing `Redacted`. The token is fixed when the layer is built: one that
   * expires means a new layer.
   */
  static readonly bearer = (
    token: string | Redacted.Redacted<string>,
  ): Layer.Layer<BunnyCredentials> =>
    Layer.succeed(BunnyCredentials, { bearerToken: redacted(token) });

  /**
   * A layer reading the key from configuration (the environment by default).
   * There is no variable for a token.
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
