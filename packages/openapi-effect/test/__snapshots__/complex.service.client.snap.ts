import { Context, Effect, Layer, Schema } from "effect";
import { HttpClient } from "@effect/platform";
import { BunnyCredentials, executeOperation, type BunnyClientError, type ClientContext, type ClientOptions, type OperationDescriptor, type OperationFailure, type ResponseUnion, type SecurityScheme } from "@bunny.net/api-client-effect-runtime";
import * as Schemas from "./schemas.ts";

type SchemaType<S extends Schema.Schema.Any> = Schema.Schema.Type<S>;

export const securitySchemes = {
    ApiKey: {"type":"apiKey","in":"header","name":"X-Api-Key"} as SecurityScheme
  } as const;
export const GetUserByIdInput = Schema.Struct({
    path: Schema.Struct({
      userId: Schema.String
    }),
    query: Schema.optional(Schema.Struct({
      include: Schema.optional(Schema.Array(Schema.String)),
      verbose: Schema.optional(Schema.Boolean)
    })),
    headers: Schema.optional(Schema.Struct({
      "x-trace-id": Schema.optional(Schema.String)
    }))
  });

export type GetUserByIdInput = SchemaType<typeof GetUserByIdInput>;

export const GetUserByIdResponseStatus200 = Schemas.User;
export const GetUserByIdResponseStatus204 = Schema.Undefined;
export const GetUserByIdResponseStatus404 = Schemas.Error;
const GetUserByIdSuccessSchemas = {
    "200": { schema: GetUserByIdResponseStatus200, kind: "json" },
    "204": { schema: GetUserByIdResponseStatus204, kind: "empty" },
  } as const;
const GetUserByIdErrorSchemas = {
    "404": { schema: GetUserByIdResponseStatus404, kind: "json" },
  } as const;

export type GetUserByIdSuccess = ResponseUnion<typeof GetUserByIdSuccessSchemas>;
export type GetUserByIdError = ResponseUnion<typeof GetUserByIdErrorSchemas>;
export type GetUserByIdResponse = GetUserByIdSuccess | GetUserByIdError;
export type GetUserByIdFailure = OperationFailure<typeof GetUserByIdErrorSchemas>;

const getUserByIdOperation: OperationDescriptor<typeof GetUserByIdSuccessSchemas, typeof GetUserByIdErrorSchemas> = {
    name: "getUserById",
    method: "GET",
    path: "/users/{userId}",
    input: GetUserByIdInput,
    success: GetUserByIdSuccessSchemas,
    error: GetUserByIdErrorSchemas,
  };
export const UpdateUserInput = Schema.Struct({
    path: Schema.Struct({
      userId: Schema.String
    }),
    body: Schemas.UpdateUserRequest
  });

export type UpdateUserInput = SchemaType<typeof UpdateUserInput>;

export const UpdateUserResponseStatus200 = Schemas.User;
export const UpdateUserResponseStatus400 = Schemas.Error;
const UpdateUserSuccessSchemas = {
    "200": { schema: UpdateUserResponseStatus200, kind: "json" },
  } as const;
const UpdateUserErrorSchemas = {
    "400": { schema: UpdateUserResponseStatus400, kind: "json" },
  } as const;

export type UpdateUserSuccess = ResponseUnion<typeof UpdateUserSuccessSchemas>;
export type UpdateUserError = ResponseUnion<typeof UpdateUserErrorSchemas>;
export type UpdateUserResponse = UpdateUserSuccess | UpdateUserError;
export type UpdateUserFailure = OperationFailure<typeof UpdateUserErrorSchemas>;

const updateUserOperation: OperationDescriptor<typeof UpdateUserSuccessSchemas, typeof UpdateUserErrorSchemas> = {
    name: "updateUser",
    method: "PUT",
    path: "/users/{userId}",
    input: UpdateUserInput,
    contentType: "application/json",
    success: UpdateUserSuccessSchemas,
    error: UpdateUserErrorSchemas,
  };
export const ListPetsResponseStatus200 = Schema.Array(Schema.Union(Schemas.Cat, Schemas.Dog));
const ListPetsSuccessSchemas = {
    "200": { schema: ListPetsResponseStatus200, kind: "json" },
  } as const;

export type ListPetsSuccess = ResponseUnion<typeof ListPetsSuccessSchemas>;
export type ListPetsError = never;
export type ListPetsResponse = ListPetsSuccess | ListPetsError;
export type ListPetsFailure = never;

const listPetsOperation: OperationDescriptor<typeof ListPetsSuccessSchemas> = {
    name: "listPets",
    method: "GET",
    path: "/pets",
    success: ListPetsSuccessSchemas,
  };
export const SearchUsersInput = Schema.Struct({
    body: Schemas.SearchRequest
  });

export type SearchUsersInput = SchemaType<typeof SearchUsersInput>;

export const SearchUsersResponseStatus200 = Schemas.SearchResponse;
const SearchUsersSuccessSchemas = {
    "200": { schema: SearchUsersResponseStatus200, kind: "json" },
  } as const;

export type SearchUsersSuccess = ResponseUnion<typeof SearchUsersSuccessSchemas>;
export type SearchUsersError = never;
export type SearchUsersResponse = SearchUsersSuccess | SearchUsersError;
export type SearchUsersFailure = never;

const searchUsersOperation: OperationDescriptor<typeof SearchUsersSuccessSchemas> = {
    name: "searchUsers",
    method: "POST",
    path: "/search",
    input: SearchUsersInput,
    contentType: "application/json",
    success: SearchUsersSuccessSchemas,
  };
export const GetHealthResponseStatus200 = Schema.String;
const GetHealthSuccessSchemas = {
    "200": { schema: GetHealthResponseStatus200, kind: "text" },
  } as const;

export type GetHealthSuccess = ResponseUnion<typeof GetHealthSuccessSchemas>;
export type GetHealthError = never;
export type GetHealthResponse = GetHealthSuccess | GetHealthError;
export type GetHealthFailure = never;

const getHealthOperation: OperationDescriptor<typeof GetHealthSuccessSchemas> = {
    name: "getHealth",
    method: "GET",
    path: "/health",
    success: GetHealthSuccessSchemas,
  };
export const CreateNoteInput = Schema.Struct({
    body: Schema.String
  });

export type CreateNoteInput = SchemaType<typeof CreateNoteInput>;

export const CreateNoteResponseStatus201 = Schemas.Note;
const CreateNoteSuccessSchemas = {
    "201": { schema: CreateNoteResponseStatus201, kind: "json" },
  } as const;

export type CreateNoteSuccess = ResponseUnion<typeof CreateNoteSuccessSchemas>;
export type CreateNoteError = never;
export type CreateNoteResponse = CreateNoteSuccess | CreateNoteError;
export type CreateNoteFailure = never;

const createNoteOperation: OperationDescriptor<typeof CreateNoteSuccessSchemas> = {
    name: "createNote",
    method: "POST",
    path: "/notes",
    input: CreateNoteInput,
    contentType: "text/plain",
    success: CreateNoteSuccessSchemas,
  };
export const DownloadFileInput = Schema.Struct({
    path: Schema.Struct({
      name: Schema.String
    })
  });

export type DownloadFileInput = SchemaType<typeof DownloadFileInput>;

export const DownloadFileResponseStatus200 = Schema.Uint8ArrayFromSelf;
export const DownloadFileResponseStatus404 = Schemas.Error;
const DownloadFileSuccessSchemas = {
    "200": { schema: DownloadFileResponseStatus200, kind: "binary" },
  } as const;
const DownloadFileErrorSchemas = {
    "404": { schema: DownloadFileResponseStatus404, kind: "json" },
  } as const;

export type DownloadFileSuccess = ResponseUnion<typeof DownloadFileSuccessSchemas>;
export type DownloadFileError = ResponseUnion<typeof DownloadFileErrorSchemas>;
export type DownloadFileResponse = DownloadFileSuccess | DownloadFileError;
export type DownloadFileFailure = OperationFailure<typeof DownloadFileErrorSchemas>;

const downloadFileOperation: OperationDescriptor<typeof DownloadFileSuccessSchemas, typeof DownloadFileErrorSchemas> = {
    name: "downloadFile",
    method: "GET",
    path: "/files/{name}",
    security: securitySchemes["ApiKey"],
    input: DownloadFileInput,
    success: DownloadFileSuccessSchemas,
    error: DownloadFileErrorSchemas,
  };
export const UploadFileInput = Schema.Struct({
    path: Schema.Struct({
      name: Schema.String
    }),
    headers: Schema.optional(Schema.Struct({
      Checksum: Schema.optional(Schema.String)
    })),
    body: Schema.Uint8ArrayFromSelf
  });

export type UploadFileInput = SchemaType<typeof UploadFileInput>;

export const UploadFileResponseStatus201 = Schema.Undefined;
const UploadFileSuccessSchemas = {
    "201": { schema: UploadFileResponseStatus201, kind: "empty" },
  } as const;

export type UploadFileSuccess = ResponseUnion<typeof UploadFileSuccessSchemas>;
export type UploadFileError = never;
export type UploadFileResponse = UploadFileSuccess | UploadFileError;
export type UploadFileFailure = never;

const uploadFileOperation: OperationDescriptor<typeof UploadFileSuccessSchemas> = {
    name: "uploadFile",
    method: "PUT",
    path: "/files/{name}",
    security: securitySchemes["ApiKey"],
    input: UploadFileInput,
    contentType: "application/octet-stream",
    success: UploadFileSuccessSchemas,
  };
export const AttachToNoteInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.String
    }),
    body: Schemas.Attachment
  });

export type AttachToNoteInput = SchemaType<typeof AttachToNoteInput>;

export const AttachToNoteResponseStatus201 = Schemas.Attachment;
const AttachToNoteSuccessSchemas = {
    "201": { schema: AttachToNoteResponseStatus201, kind: "json" },
  } as const;

export type AttachToNoteSuccess = ResponseUnion<typeof AttachToNoteSuccessSchemas>;
export type AttachToNoteError = never;
export type AttachToNoteResponse = AttachToNoteSuccess | AttachToNoteError;
export type AttachToNoteFailure = never;

const attachToNoteOperation: OperationDescriptor<typeof AttachToNoteSuccessSchemas> = {
    name: "attachToNote",
    method: "POST",
    path: "/notes/{id}/attachments",
    input: AttachToNoteInput,
    contentType: "application/json",
    success: AttachToNoteSuccessSchemas,
  };
export const GetAssetInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.UUID
    })
  });

export type GetAssetInput = SchemaType<typeof GetAssetInput>;

export const GetAssetResponseStatus200 = Schemas.Asset;
const GetAssetSuccessSchemas = {
    "200": { schema: GetAssetResponseStatus200, kind: "json" },
  } as const;

export type GetAssetSuccess = ResponseUnion<typeof GetAssetSuccessSchemas>;
export type GetAssetError = never;
export type GetAssetResponse = GetAssetSuccess | GetAssetError;
export type GetAssetFailure = never;

const getAssetOperation: OperationDescriptor<typeof GetAssetSuccessSchemas> = {
    name: "getAsset",
    method: "GET",
    path: "/assets/{id}",
    input: GetAssetInput,
    success: GetAssetSuccessSchemas,
  };
/** The operations of `Fixture`, one method per spec operation. */
export interface FixtureService {
  readonly getUserById: (input: GetUserByIdInput) => Effect.Effect<GetUserByIdSuccess, GetUserByIdFailure | BunnyClientError>
  readonly updateUser: (input: UpdateUserInput) => Effect.Effect<UpdateUserSuccess, UpdateUserFailure | BunnyClientError>
  readonly listPets: () => Effect.Effect<ListPetsSuccess, ListPetsFailure | BunnyClientError>
  readonly searchUsers: (input: SearchUsersInput) => Effect.Effect<SearchUsersSuccess, SearchUsersFailure | BunnyClientError>
  readonly getHealth: () => Effect.Effect<GetHealthSuccess, GetHealthFailure | BunnyClientError>
  readonly createNote: (input: CreateNoteInput) => Effect.Effect<CreateNoteSuccess, CreateNoteFailure | BunnyClientError>
  readonly downloadFile: (input: DownloadFileInput) => Effect.Effect<DownloadFileSuccess, DownloadFileFailure | BunnyClientError>
  readonly uploadFile: (input: UploadFileInput) => Effect.Effect<UploadFileSuccess, UploadFileFailure | BunnyClientError>
  readonly attachToNote: (input: AttachToNoteInput) => Effect.Effect<AttachToNoteSuccess, AttachToNoteFailure | BunnyClientError>
  readonly getAsset: (input: GetAssetInput) => Effect.Effect<GetAssetSuccess, GetAssetFailure | BunnyClientError>
}
/**
 * `Fixture` as an Effect service. Provide `Fixture.Default` (or
 * `Fixture.layer({ baseUrl })`) together with an `HttpClient` layer and
 * `BunnyCredentials`; every method is an Effect that fails with the
 * operation's typed `BunnyResponseError` or a `BunnyClientError`.
 */
export class Fixture extends Context.Tag("@test/fixture/Fixture")<Fixture, FixtureService>() {
  static readonly make = (options: ClientOptions & { readonly baseUrl: string }): Effect.Effect<FixtureService, never, HttpClient.HttpClient | BunnyCredentials> =>
    Effect.gen(function* () {
      const ctx: ClientContext = {
        http: yield* HttpClient.HttpClient,
        credentials: yield* BunnyCredentials,
        options
      }
      return {
        getUserById: (input) => executeOperation(ctx, getUserByIdOperation, input),
        updateUser: (input) => executeOperation(ctx, updateUserOperation, input),
        listPets: () => executeOperation(ctx, listPetsOperation, undefined),
        searchUsers: (input) => executeOperation(ctx, searchUsersOperation, input),
        getHealth: () => executeOperation(ctx, getHealthOperation, undefined),
        createNote: (input) => executeOperation(ctx, createNoteOperation, input),
        downloadFile: (input) => executeOperation(ctx, downloadFileOperation, input),
        uploadFile: (input) => executeOperation(ctx, uploadFileOperation, input),
        attachToNote: (input) => executeOperation(ctx, attachToNoteOperation, input),
        getAsset: (input) => executeOperation(ctx, getAssetOperation, input),
      }
    })

  static readonly layer = (options: ClientOptions & { readonly baseUrl: string }): Layer.Layer<Fixture, never, HttpClient.HttpClient | BunnyCredentials> =>
    Layer.effect(Fixture, Fixture.make(options))

}
