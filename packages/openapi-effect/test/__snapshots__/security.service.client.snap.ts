import { Context, Effect, Layer, Schema } from "effect";
import { HttpClient } from "@effect/platform";
import { BunnyCredentials, executeOperation, type BunnyClientError, type ClientContext, type ClientOptions, type OperationDescriptor, type OperationFailure, type ResponseUnion, type SecurityScheme } from "@bunny.net/api-client-effect-runtime";
import * as Schemas from "./schemas.ts";

type SchemaType<S extends Schema.Schema.Any> = Schema.Schema.Type<S>;

export const securitySchemes = {
    key: {"type":"apiKey","in":"header","name":"AccessKey"} as SecurityScheme,
    token: {"type":"apiKey","in":"header","name":"Authorization"} as SecurityScheme,
    signature: {"type":"apiKey","in":"query","name":"sig"} as SecurityScheme,
    httpBearer: {"type":"http","scheme":"bearer"} as SecurityScheme
  } as const;
export const InheritedResponseStatus204 = Schema.Undefined;
const InheritedSuccessSchemas = {
    "204": { schema: InheritedResponseStatus204, kind: "empty" },
  } as const;

export type InheritedSuccess = ResponseUnion<typeof InheritedSuccessSchemas>;
export type InheritedError = never;
export type InheritedResponse = InheritedSuccess | InheritedError;
export type InheritedFailure = never;

const inheritedOperation: OperationDescriptor<typeof InheritedSuccessSchemas> = {
    name: "inherited",
    method: "GET",
    path: "/inherited",
    baseUrl: "https://api.example.com",
    security: securitySchemes["key"],
    securityAlternatives: [securitySchemes["key"], securitySchemes["token"]],
    success: InheritedSuccessSchemas,
  };
export const PublicResponseStatus204 = Schema.Undefined;
const PublicSuccessSchemas = {
    "204": { schema: PublicResponseStatus204, kind: "empty" },
  } as const;

export type PublicSuccess = ResponseUnion<typeof PublicSuccessSchemas>;
export type PublicError = never;
export type PublicResponse = PublicSuccess | PublicError;
export type PublicFailure = never;

const publicOperation: OperationDescriptor<typeof PublicSuccessSchemas> = {
    name: "public",
    method: "GET",
    path: "/public",
    baseUrl: "https://api.example.com",
    success: PublicSuccessSchemas,
  };
export const OneSchemeResponseStatus204 = Schema.Undefined;
const OneSchemeSuccessSchemas = {
    "204": { schema: OneSchemeResponseStatus204, kind: "empty" },
  } as const;

export type OneSchemeSuccess = ResponseUnion<typeof OneSchemeSuccessSchemas>;
export type OneSchemeError = never;
export type OneSchemeResponse = OneSchemeSuccess | OneSchemeError;
export type OneSchemeFailure = never;

const oneSchemeOperation: OperationDescriptor<typeof OneSchemeSuccessSchemas> = {
    name: "oneScheme",
    method: "GET",
    path: "/one-scheme",
    baseUrl: "https://api.example.com",
    security: securitySchemes["key"],
    success: OneSchemeSuccessSchemas,
  };
export const TwoAtOnceResponseStatus204 = Schema.Undefined;
const TwoAtOnceSuccessSchemas = {
    "204": { schema: TwoAtOnceResponseStatus204, kind: "empty" },
  } as const;

export type TwoAtOnceSuccess = ResponseUnion<typeof TwoAtOnceSuccessSchemas>;
export type TwoAtOnceError = never;
export type TwoAtOnceResponse = TwoAtOnceSuccess | TwoAtOnceError;
export type TwoAtOnceFailure = never;

const twoAtOnceOperation: OperationDescriptor<typeof TwoAtOnceSuccessSchemas> = {
    name: "twoAtOnce",
    method: "GET",
    path: "/two-at-once",
    baseUrl: "https://api.example.com",
    success: TwoAtOnceSuccessSchemas,
  };
export const UndeclaredResponseStatus204 = Schema.Undefined;
const UndeclaredSuccessSchemas = {
    "204": { schema: UndeclaredResponseStatus204, kind: "empty" },
  } as const;

export type UndeclaredSuccess = ResponseUnion<typeof UndeclaredSuccessSchemas>;
export type UndeclaredError = never;
export type UndeclaredResponse = UndeclaredSuccess | UndeclaredError;
export type UndeclaredFailure = never;

const undeclaredOperation: OperationDescriptor<typeof UndeclaredSuccessSchemas> = {
    name: "undeclared",
    method: "GET",
    path: "/undeclared",
    baseUrl: "https://api.example.com",
    success: UndeclaredSuccessSchemas,
  };
export const AnonymousResponseStatus204 = Schema.Undefined;
const AnonymousSuccessSchemas = {
    "204": { schema: AnonymousResponseStatus204, kind: "empty" },
  } as const;

export type AnonymousSuccess = ResponseUnion<typeof AnonymousSuccessSchemas>;
export type AnonymousError = never;
export type AnonymousResponse = AnonymousSuccess | AnonymousError;
export type AnonymousFailure = never;

const anonymousOperation: OperationDescriptor<typeof AnonymousSuccessSchemas> = {
    name: "anonymous",
    method: "GET",
    path: "/anonymous",
    baseUrl: "https://api.example.com",
    success: AnonymousSuccessSchemas,
  };
export const UndeclaredOrKeyResponseStatus204 = Schema.Undefined;
const UndeclaredOrKeySuccessSchemas = {
    "204": { schema: UndeclaredOrKeyResponseStatus204, kind: "empty" },
  } as const;

export type UndeclaredOrKeySuccess = ResponseUnion<typeof UndeclaredOrKeySuccessSchemas>;
export type UndeclaredOrKeyError = never;
export type UndeclaredOrKeyResponse = UndeclaredOrKeySuccess | UndeclaredOrKeyError;
export type UndeclaredOrKeyFailure = never;

const undeclaredOrKeyOperation: OperationDescriptor<typeof UndeclaredOrKeySuccessSchemas> = {
    name: "undeclaredOrKey",
    method: "GET",
    path: "/undeclared-or-key",
    baseUrl: "https://api.example.com",
    security: securitySchemes["key"],
    success: UndeclaredOrKeySuccessSchemas,
  };
export const AnonymousOrKeyResponseStatus204 = Schema.Undefined;
const AnonymousOrKeySuccessSchemas = {
    "204": { schema: AnonymousOrKeyResponseStatus204, kind: "empty" },
  } as const;

export type AnonymousOrKeySuccess = ResponseUnion<typeof AnonymousOrKeySuccessSchemas>;
export type AnonymousOrKeyError = never;
export type AnonymousOrKeyResponse = AnonymousOrKeySuccess | AnonymousOrKeyError;
export type AnonymousOrKeyFailure = never;

const anonymousOrKeyOperation: OperationDescriptor<typeof AnonymousOrKeySuccessSchemas> = {
    name: "anonymousOrKey",
    method: "GET",
    path: "/anonymous-or-key",
    baseUrl: "https://api.example.com",
    security: securitySchemes["key"],
    success: AnonymousOrKeySuccessSchemas,
  };
export const TwoAtOnceOrHttpBearerResponseStatus204 = Schema.Undefined;
const TwoAtOnceOrHttpBearerSuccessSchemas = {
    "204": { schema: TwoAtOnceOrHttpBearerResponseStatus204, kind: "empty" },
  } as const;

export type TwoAtOnceOrHttpBearerSuccess = ResponseUnion<typeof TwoAtOnceOrHttpBearerSuccessSchemas>;
export type TwoAtOnceOrHttpBearerError = never;
export type TwoAtOnceOrHttpBearerResponse = TwoAtOnceOrHttpBearerSuccess | TwoAtOnceOrHttpBearerError;
export type TwoAtOnceOrHttpBearerFailure = never;

const twoAtOnceOrHttpBearerOperation: OperationDescriptor<typeof TwoAtOnceOrHttpBearerSuccessSchemas> = {
    name: "twoAtOnceOrHttpBearer",
    method: "GET",
    path: "/two-at-once-or-http-bearer",
    baseUrl: "https://api.example.com",
    security: securitySchemes["httpBearer"],
    success: TwoAtOnceOrHttpBearerSuccessSchemas,
  };
export const KeyOrHttpBearerResponseStatus204 = Schema.Undefined;
const KeyOrHttpBearerSuccessSchemas = {
    "204": { schema: KeyOrHttpBearerResponseStatus204, kind: "empty" },
  } as const;

export type KeyOrHttpBearerSuccess = ResponseUnion<typeof KeyOrHttpBearerSuccessSchemas>;
export type KeyOrHttpBearerError = never;
export type KeyOrHttpBearerResponse = KeyOrHttpBearerSuccess | KeyOrHttpBearerError;
export type KeyOrHttpBearerFailure = never;

const keyOrHttpBearerOperation: OperationDescriptor<typeof KeyOrHttpBearerSuccessSchemas> = {
    name: "keyOrHttpBearer",
    method: "GET",
    path: "/key-or-http-bearer",
    baseUrl: "https://api.example.com",
    security: securitySchemes["key"],
    securityAlternatives: [securitySchemes["key"], securitySchemes["httpBearer"]],
    success: KeyOrHttpBearerSuccessSchemas,
  };
/** The operations of `Fixture`, one method per spec operation. */
export interface FixtureService {
  readonly inherited: () => Effect.Effect<InheritedSuccess, InheritedFailure | BunnyClientError>
  readonly public: () => Effect.Effect<PublicSuccess, PublicFailure | BunnyClientError>
  readonly oneScheme: () => Effect.Effect<OneSchemeSuccess, OneSchemeFailure | BunnyClientError>
  readonly twoAtOnce: () => Effect.Effect<TwoAtOnceSuccess, TwoAtOnceFailure | BunnyClientError>
  readonly undeclared: () => Effect.Effect<UndeclaredSuccess, UndeclaredFailure | BunnyClientError>
  readonly anonymous: () => Effect.Effect<AnonymousSuccess, AnonymousFailure | BunnyClientError>
  readonly undeclaredOrKey: () => Effect.Effect<UndeclaredOrKeySuccess, UndeclaredOrKeyFailure | BunnyClientError>
  readonly anonymousOrKey: () => Effect.Effect<AnonymousOrKeySuccess, AnonymousOrKeyFailure | BunnyClientError>
  readonly twoAtOnceOrHttpBearer: () => Effect.Effect<TwoAtOnceOrHttpBearerSuccess, TwoAtOnceOrHttpBearerFailure | BunnyClientError>
  readonly keyOrHttpBearer: () => Effect.Effect<KeyOrHttpBearerSuccess, KeyOrHttpBearerFailure | BunnyClientError>
}
/**
 * `Fixture` as an Effect service. Provide `Fixture.Default` (or
 * `Fixture.layer({ baseUrl })`) together with an `HttpClient` layer and
 * `BunnyCredentials`; every method is an Effect that fails with the
 * operation's typed `BunnyResponseError` or a `BunnyClientError`.
 */
export class Fixture extends Context.Tag("@test/fixture/Fixture")<Fixture, FixtureService>() {
  static readonly make = (options: ClientOptions = {}): Effect.Effect<FixtureService, never, HttpClient.HttpClient | BunnyCredentials> =>
    Effect.gen(function* () {
      const ctx: ClientContext = {
        http: yield* HttpClient.HttpClient,
        credentials: yield* BunnyCredentials,
        options
      }
      return {
        inherited: () => executeOperation(ctx, inheritedOperation, undefined),
        public: () => executeOperation(ctx, publicOperation, undefined),
        oneScheme: () => executeOperation(ctx, oneSchemeOperation, undefined),
        twoAtOnce: () => executeOperation(ctx, twoAtOnceOperation, undefined),
        undeclared: () => executeOperation(ctx, undeclaredOperation, undefined),
        anonymous: () => executeOperation(ctx, anonymousOperation, undefined),
        undeclaredOrKey: () => executeOperation(ctx, undeclaredOrKeyOperation, undefined),
        anonymousOrKey: () => executeOperation(ctx, anonymousOrKeyOperation, undefined),
        twoAtOnceOrHttpBearer: () => executeOperation(ctx, twoAtOnceOrHttpBearerOperation, undefined),
        keyOrHttpBearer: () => executeOperation(ctx, keyOrHttpBearerOperation, undefined),
      }
    })

  static readonly layer = (options: ClientOptions = {}): Layer.Layer<Fixture, never, HttpClient.HttpClient | BunnyCredentials> =>
    Layer.effect(Fixture, Fixture.make(options))

  /** The service with the spec's own server URL. */
  static readonly Default: Layer.Layer<Fixture, never, HttpClient.HttpClient | BunnyCredentials> = Fixture.layer()
}
