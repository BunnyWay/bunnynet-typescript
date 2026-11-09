import { Context, Effect, Layer, Schema } from "effect";
import { HttpClient } from "@effect/platform";
import { BunnyCredentials, executeOperation, type BunnyClientError, type ClientContext, type ClientOptions, type OperationDescriptor, type OperationFailure, type ResponseUnion, type SecurityScheme } from "@bunny.net/api-client-effect-runtime";
import * as Schemas from "./schemas.ts";

type SchemaType<S extends Schema.Schema.Any> = Schema.Schema.Type<S>;

export const securitySchemes = {
    AccessKeyAuthentication: {"type":"apiKey","in":"header","name":"AccessKey","description":"The storage zone password also doubles as your API key. You can find it in your storage zone details page in the bunny.net dashboard."} as SecurityScheme
  } as const;
export const GetStorageZoneNamePathFileNameInput = Schema.Struct({
    path: Schema.Struct({
      storageZoneName: Schema.String,
      path: Schema.String,
      fileName: Schema.String
    })
  });

export type GetStorageZoneNamePathFileNameInput = SchemaType<typeof GetStorageZoneNamePathFileNameInput>;

export const GetStorageZoneNamePathFileNameResponseStatus200 = Schema.Uint8ArrayFromSelf;
export const GetStorageZoneNamePathFileNameResponseStatus404 = Schema.Array(Schemas.ErrorObject);
const GetStorageZoneNamePathFileNameSuccessSchemas = {
    "200": { schema: GetStorageZoneNamePathFileNameResponseStatus200, kind: "binary" },
  } as const;
const GetStorageZoneNamePathFileNameErrorSchemas = {
    "404": { schema: GetStorageZoneNamePathFileNameResponseStatus404, kind: "json" },
  } as const;

export type GetStorageZoneNamePathFileNameSuccess = ResponseUnion<typeof GetStorageZoneNamePathFileNameSuccessSchemas>;
export type GetStorageZoneNamePathFileNameError = ResponseUnion<typeof GetStorageZoneNamePathFileNameErrorSchemas>;
export type GetStorageZoneNamePathFileNameResponse = GetStorageZoneNamePathFileNameSuccess | GetStorageZoneNamePathFileNameError;
export type GetStorageZoneNamePathFileNameFailure = OperationFailure<typeof GetStorageZoneNamePathFileNameErrorSchemas>;

const getStorageZoneNamePathFileNameOperation: OperationDescriptor<typeof GetStorageZoneNamePathFileNameSuccessSchemas, typeof GetStorageZoneNamePathFileNameErrorSchemas> = {
    name: "getStorageZoneNamePathFileName",
    method: "GET",
    path: "/{storageZoneName}/{path}/{fileName}",
    baseUrl: "https://storage.bunnycdn.com/",
    security: securitySchemes["AccessKeyAuthentication"],
    input: GetStorageZoneNamePathFileNameInput,
    success: GetStorageZoneNamePathFileNameSuccessSchemas,
    error: GetStorageZoneNamePathFileNameErrorSchemas,
  };
export const PutStorageZoneNamePathFileNameInput = Schema.Struct({
    path: Schema.Struct({
      storageZoneName: Schema.String,
      path: Schema.String,
      fileName: Schema.String
    }),
    headers: Schema.optional(Schema.Struct({
      Checksum: Schema.optional(Schema.String)
    })),
    body: Schema.Uint8ArrayFromSelf
  });

export type PutStorageZoneNamePathFileNameInput = SchemaType<typeof PutStorageZoneNamePathFileNameInput>;

export const PutStorageZoneNamePathFileNameResponseStatus201 = Schema.Undefined;
export const PutStorageZoneNamePathFileNameResponseStatus400 = Schema.Undefined;
const PutStorageZoneNamePathFileNameSuccessSchemas = {
    "201": { schema: PutStorageZoneNamePathFileNameResponseStatus201, kind: "empty" },
  } as const;
const PutStorageZoneNamePathFileNameErrorSchemas = {
    "400": { schema: PutStorageZoneNamePathFileNameResponseStatus400, kind: "empty" },
  } as const;

export type PutStorageZoneNamePathFileNameSuccess = ResponseUnion<typeof PutStorageZoneNamePathFileNameSuccessSchemas>;
export type PutStorageZoneNamePathFileNameError = ResponseUnion<typeof PutStorageZoneNamePathFileNameErrorSchemas>;
export type PutStorageZoneNamePathFileNameResponse = PutStorageZoneNamePathFileNameSuccess | PutStorageZoneNamePathFileNameError;
export type PutStorageZoneNamePathFileNameFailure = OperationFailure<typeof PutStorageZoneNamePathFileNameErrorSchemas>;

const putStorageZoneNamePathFileNameOperation: OperationDescriptor<typeof PutStorageZoneNamePathFileNameSuccessSchemas, typeof PutStorageZoneNamePathFileNameErrorSchemas> = {
    name: "putStorageZoneNamePathFileName",
    method: "PUT",
    path: "/{storageZoneName}/{path}/{fileName}",
    baseUrl: "https://storage.bunnycdn.com/",
    security: securitySchemes["AccessKeyAuthentication"],
    input: PutStorageZoneNamePathFileNameInput,
    contentType: "application/octet-stream",
    success: PutStorageZoneNamePathFileNameSuccessSchemas,
    error: PutStorageZoneNamePathFileNameErrorSchemas,
  };
export const DeleteStorageZoneNamePathFileNameInput = Schema.Struct({
    path: Schema.Struct({
      storageZoneName: Schema.String,
      path: Schema.String,
      fileName: Schema.String
    }),
    query: Schema.optional(Schema.Struct({
      allowRootDelete: Schema.optional(Schema.Literal("true"))
    })),
    headers: Schema.optional(Schema.Struct({
      allowRootDelete: Schema.optional(Schema.Literal("true"))
    }))
  });

export type DeleteStorageZoneNamePathFileNameInput = SchemaType<typeof DeleteStorageZoneNamePathFileNameInput>;

export const DeleteStorageZoneNamePathFileNameResponseStatus200 = Schema.Undefined;
export const DeleteStorageZoneNamePathFileNameResponseStatus400 = Schema.Undefined;
const DeleteStorageZoneNamePathFileNameSuccessSchemas = {
    "200": { schema: DeleteStorageZoneNamePathFileNameResponseStatus200, kind: "empty" },
  } as const;
const DeleteStorageZoneNamePathFileNameErrorSchemas = {
    "400": { schema: DeleteStorageZoneNamePathFileNameResponseStatus400, kind: "empty" },
  } as const;

export type DeleteStorageZoneNamePathFileNameSuccess = ResponseUnion<typeof DeleteStorageZoneNamePathFileNameSuccessSchemas>;
export type DeleteStorageZoneNamePathFileNameError = ResponseUnion<typeof DeleteStorageZoneNamePathFileNameErrorSchemas>;
export type DeleteStorageZoneNamePathFileNameResponse = DeleteStorageZoneNamePathFileNameSuccess | DeleteStorageZoneNamePathFileNameError;
export type DeleteStorageZoneNamePathFileNameFailure = OperationFailure<typeof DeleteStorageZoneNamePathFileNameErrorSchemas>;

const deleteStorageZoneNamePathFileNameOperation: OperationDescriptor<typeof DeleteStorageZoneNamePathFileNameSuccessSchemas, typeof DeleteStorageZoneNamePathFileNameErrorSchemas> = {
    name: "deleteStorageZoneNamePathFileName",
    method: "DELETE",
    path: "/{storageZoneName}/{path}/{fileName}",
    baseUrl: "https://storage.bunnycdn.com/",
    security: securitySchemes["AccessKeyAuthentication"],
    input: DeleteStorageZoneNamePathFileNameInput,
    success: DeleteStorageZoneNamePathFileNameSuccessSchemas,
    error: DeleteStorageZoneNamePathFileNameErrorSchemas,
  };
export const GetStorageZoneNamePathInput = Schema.Struct({
    path: Schema.Struct({
      storageZoneName: Schema.String,
      path: Schema.String
    })
  });

export type GetStorageZoneNamePathInput = SchemaType<typeof GetStorageZoneNamePathInput>;

export const GetStorageZoneNamePathResponseStatus200 = Schema.Array(Schemas.StorageObject);
const GetStorageZoneNamePathSuccessSchemas = {
    "200": { schema: GetStorageZoneNamePathResponseStatus200, kind: "json" },
  } as const;

export type GetStorageZoneNamePathSuccess = ResponseUnion<typeof GetStorageZoneNamePathSuccessSchemas>;
export type GetStorageZoneNamePathError = never;
export type GetStorageZoneNamePathResponse = GetStorageZoneNamePathSuccess | GetStorageZoneNamePathError;
export type GetStorageZoneNamePathFailure = never;

const getStorageZoneNamePathOperation: OperationDescriptor<typeof GetStorageZoneNamePathSuccessSchemas> = {
    name: "getStorageZoneNamePath",
    method: "GET",
    path: "/{storageZoneName}/{path}/",
    baseUrl: "https://storage.bunnycdn.com/",
    security: securitySchemes["AccessKeyAuthentication"],
    input: GetStorageZoneNamePathInput,
    success: GetStorageZoneNamePathSuccessSchemas,
  };
/** The operations of `BunnyStorage`, one method per spec operation. */
export interface BunnyStorageService {
  readonly getStorageZoneNamePathFileName: (input: GetStorageZoneNamePathFileNameInput) => Effect.Effect<GetStorageZoneNamePathFileNameSuccess, GetStorageZoneNamePathFileNameFailure | BunnyClientError>
  readonly putStorageZoneNamePathFileName: (input: PutStorageZoneNamePathFileNameInput) => Effect.Effect<PutStorageZoneNamePathFileNameSuccess, PutStorageZoneNamePathFileNameFailure | BunnyClientError>
  readonly deleteStorageZoneNamePathFileName: (input: DeleteStorageZoneNamePathFileNameInput) => Effect.Effect<DeleteStorageZoneNamePathFileNameSuccess, DeleteStorageZoneNamePathFileNameFailure | BunnyClientError>
  readonly getStorageZoneNamePath: (input: GetStorageZoneNamePathInput) => Effect.Effect<GetStorageZoneNamePathSuccess, GetStorageZoneNamePathFailure | BunnyClientError>
}
/**
 * `BunnyStorage` as an Effect service. Provide `BunnyStorage.Default` (or
 * `BunnyStorage.layer({ baseUrl })`) together with an `HttpClient` layer and
 * `BunnyCredentials`; every method is an Effect that fails with the
 * operation's typed `BunnyResponseError` or a `BunnyClientError`.
 */
export class BunnyStorage extends Context.Tag("@bunny.net/api-client-effect-storage/BunnyStorage")<BunnyStorage, BunnyStorageService>() {
  static readonly make = (options: ClientOptions = {}): Effect.Effect<BunnyStorageService, never, HttpClient.HttpClient | BunnyCredentials> =>
    Effect.gen(function* () {
      const ctx: ClientContext = {
        http: yield* HttpClient.HttpClient,
        credentials: yield* BunnyCredentials,
        options
      }
      return {
        getStorageZoneNamePathFileName: (input) => executeOperation(ctx, getStorageZoneNamePathFileNameOperation, input),
        putStorageZoneNamePathFileName: (input) => executeOperation(ctx, putStorageZoneNamePathFileNameOperation, input),
        deleteStorageZoneNamePathFileName: (input) => executeOperation(ctx, deleteStorageZoneNamePathFileNameOperation, input),
        getStorageZoneNamePath: (input) => executeOperation(ctx, getStorageZoneNamePathOperation, input),
      }
    })

  static readonly layer = (options: ClientOptions = {}): Layer.Layer<BunnyStorage, never, HttpClient.HttpClient | BunnyCredentials> =>
    Layer.effect(BunnyStorage, BunnyStorage.make(options))

  /** The service with the spec's own server URL. */
  static readonly Default: Layer.Layer<BunnyStorage, never, HttpClient.HttpClient | BunnyCredentials> = BunnyStorage.layer()
}
