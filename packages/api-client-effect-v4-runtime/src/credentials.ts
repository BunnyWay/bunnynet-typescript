import { Config, Context, Effect, Layer, Redacted } from "effect";

/**
 * The two kinds of credential. An `accessKey` is the API key (or, for the
 * Edge Storage API, the zone password); a `bearerToken` is a JWT, sent in the
 * `Authorization` header.
 */
export type CredentialKind = "accessKey" | "bearerToken";

/**
 * What a Bunny.net client needs to authenticate: exactly one credential, an
 * API key or a token. The `?: never` side makes holding both a type error; a
 * value built around the types is refused on call with a
 * `BunnyCredentialsError`.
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
 * The credential is held as `Redacted` so it never appears through
 * `toString`/`JSON.stringify`/inspection; it is revealed at exactly one
 * place, when it is written on the outgoing request.
 *
 * The service is shared by every client, so it holds one credential for all
 * of them, and of two credentials layers merged the later one wins.
 */
export class BunnyCredentials
  extends Context.Service<BunnyCredentials, BunnyCredentialsShape>()(
    "@bunny.net/api-client-effect-v4-runtime/BunnyCredentials",
  ) {
  /** A layer holding one key. Accepts a raw string (wrapped immediately) or an existing `Redacted`. */
  static readonly layer = (
    accessKey: string | Redacted.Redacted<string>,
  ): Layer.Layer<BunnyCredentials> =>
    Layer.succeed(BunnyCredentials, { accessKey: redacted(accessKey) });

  /**
   * A layer holding one token (a JWT) in place of the key, as a raw string
   * or an existing `Redacted`. The token is a fixed value: one that expires
   * means a new layer. An operation that takes the key only refuses it with
   * a `BunnyCredentialsError`, before any request.
   */
  static readonly bearer = (
    token: string | Redacted.Redacted<string>,
  ): Layer.Layer<BunnyCredentials> =>
    Layer.succeed(BunnyCredentials, { bearerToken: redacted(token) });

  /**
   * A layer reading the key from configuration (the environment by default).
   *
   * With a name, it reads that name only. Without one, it reads
   * `BUNNYNET_API_KEY`, then the deprecated `BUNNY_API_KEY` when that is
   * unset; the fallback goes away in the next major.
   */
  static readonly fromEnv = (
    name?: string,
  ): Layer.Layer<BunnyCredentials, Config.ConfigError> =>
    Layer.effect(
      BunnyCredentials,
      (name === undefined
        ? Config.Redacted("BUNNYNET_API_KEY").pipe(
          Config.orElse(() => Config.Redacted("BUNNY_API_KEY")),
        )
        : Config.Redacted(name)).pipe(
          Effect.map((accessKey) => ({ accessKey })),
        ),
    );
}
