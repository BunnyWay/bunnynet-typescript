import { z } from "zod";
import { createContext, executeOperation, type ClientOptions, type OperationDescriptor, type OperationFailure, type ResponseUnion, type SecurityScheme } from "@bunny.net/api-client-zod-runtime";
import * as Schemas from "./schemas.ts";

export const securitySchemes = {
    key: {"type":"apiKey","in":"header","name":"AccessKey"} as SecurityScheme,
    token: {"type":"apiKey","in":"header","name":"Authorization"} as SecurityScheme,
    signature: {"type":"apiKey","in":"query","name":"sig"} as SecurityScheme,
    httpBearer: {"type":"http","scheme":"bearer"} as SecurityScheme
  } as const;
export const InheritedResponseStatus204 = z.undefined();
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
export const PublicResponseStatus204 = z.undefined();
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
export const OneSchemeResponseStatus204 = z.undefined();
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
export const TwoAtOnceResponseStatus204 = z.undefined();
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
export const UndeclaredResponseStatus204 = z.undefined();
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
export const AnonymousResponseStatus204 = z.undefined();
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
export const UndeclaredOrKeyResponseStatus204 = z.undefined();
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
export const AnonymousOrKeyResponseStatus204 = z.undefined();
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
export const TwoAtOnceOrHttpBearerResponseStatus204 = z.undefined();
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
export const KeyOrHttpBearerResponseStatus204 = z.undefined();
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
/**
 * The operations of `Fixture`, one method per spec operation. Each
 * resolves with `{ status, value }` and rejects with the operation's own
 * `*Failure` (a typed `BunnyResponseError`) or a `BunnyClientError`.
 */
export interface Fixture {
  readonly inherited: () => Promise<InheritedSuccess>
  readonly public: () => Promise<PublicSuccess>
  readonly oneScheme: () => Promise<OneSchemeSuccess>
  readonly twoAtOnce: () => Promise<TwoAtOnceSuccess>
  readonly undeclared: () => Promise<UndeclaredSuccess>
  readonly anonymous: () => Promise<AnonymousSuccess>
  readonly undeclaredOrKey: () => Promise<UndeclaredOrKeySuccess>
  readonly anonymousOrKey: () => Promise<AnonymousOrKeySuccess>
  readonly twoAtOnceOrHttpBearer: () => Promise<TwoAtOnceOrHttpBearerSuccess>
  readonly keyOrHttpBearer: () => Promise<KeyOrHttpBearerSuccess>
}
/**
 * Create a `Fixture` client over `fetch` with the API key or a bearer token. Pass `baseUrl` to target
 * another host than the spec's, and `fetch` to supply your own transport.
 */
export const createFixture = (options: ClientOptions & ({ readonly accessKey: string; readonly bearerToken?: never } | { readonly bearerToken: string; readonly accessKey?: never })): Fixture => {
  const ctx = createContext(options)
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
}
