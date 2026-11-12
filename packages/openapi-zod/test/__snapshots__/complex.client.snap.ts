import { z } from "zod";
import { createContext, executeOperation, type ClientOptions, type OperationDescriptor, type OperationFailure, type ResponseUnion, type SecurityScheme } from "@bunny.net/api-client-zod-runtime";
import * as Schemas from "./schemas.ts";

export const securitySchemes = {
    ApiKey: {"type":"apiKey","in":"header","name":"X-Api-Key"} as SecurityScheme
  } as const;
export const GetUserByIdInput = z.object({
    path: z.object({
      userId: z.string()
    }),
    query: z.object({
      include: z.array(z.string()).optional(),
      verbose: z.boolean().optional()
    }).optional(),
    headers: z.object({
      "x-trace-id": z.string().optional()
    }).optional()
  });

export type GetUserByIdInput = z.infer<typeof GetUserByIdInput>;

export const GetUserByIdResponseStatus200 = Schemas.User;
export const GetUserByIdResponseStatus204 = z.undefined();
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
export const UpdateUserInput = z.object({
    path: z.object({
      userId: z.string()
    }),
    body: Schemas.UpdateUserRequest
  });

export type UpdateUserInput = z.infer<typeof UpdateUserInput>;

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
export const ListPetsResponseStatus200 = z.array(z.union([Schemas.Cat, Schemas.Dog]));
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
export const SearchUsersInput = z.object({
    body: Schemas.SearchRequest
  });

export type SearchUsersInput = z.infer<typeof SearchUsersInput>;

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
export const GetHealthResponseStatus200 = z.string();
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
export const CreateNoteInput = z.object({
    body: z.string()
  });

export type CreateNoteInput = z.infer<typeof CreateNoteInput>;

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
export const DownloadFileInput = z.object({
    path: z.object({
      name: z.string()
    })
  });

export type DownloadFileInput = z.infer<typeof DownloadFileInput>;

export const DownloadFileResponseStatus200 = z.instanceof(Uint8Array);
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
export const UploadFileInput = z.object({
    path: z.object({
      name: z.string()
    }),
    headers: z.object({
      Checksum: z.string().optional()
    }).optional(),
    body: z.instanceof(Uint8Array)
  });

export type UploadFileInput = z.infer<typeof UploadFileInput>;

export const UploadFileResponseStatus201 = z.undefined();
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
export const AttachToNoteInput = z.object({
    path: z.object({
      id: z.string()
    }),
    body: Schemas.Attachment
  });

export type AttachToNoteInput = z.infer<typeof AttachToNoteInput>;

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
export const GetAssetInput = z.object({
    path: z.object({
      id: z.uuid()
    })
  });

export type GetAssetInput = z.infer<typeof GetAssetInput>;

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
/**
 * The operations of `Fixture`, one method per spec operation. Each
 * resolves with `{ status, value }` and rejects with the operation's own
 * `*Failure` (a typed `BunnyResponseError`) or a `BunnyClientError`.
 */
export interface Fixture {
  readonly getUserById: (input: GetUserByIdInput) => Promise<GetUserByIdSuccess>
  readonly updateUser: (input: UpdateUserInput) => Promise<UpdateUserSuccess>
  readonly listPets: () => Promise<ListPetsSuccess>
  readonly searchUsers: (input: SearchUsersInput) => Promise<SearchUsersSuccess>
  readonly getHealth: () => Promise<GetHealthSuccess>
  readonly createNote: (input: CreateNoteInput) => Promise<CreateNoteSuccess>
  readonly downloadFile: (input: DownloadFileInput) => Promise<DownloadFileSuccess>
  readonly uploadFile: (input: UploadFileInput) => Promise<UploadFileSuccess>
  readonly attachToNote: (input: AttachToNoteInput) => Promise<AttachToNoteSuccess>
  readonly getAsset: (input: GetAssetInput) => Promise<GetAssetSuccess>
}
/**
 * Create a `Fixture` client over `fetch` with the API key. Pass `baseUrl` to target
 * another host than the spec's, and `fetch` to supply your own transport.
 */
export const createFixture = (options: ClientOptions & { readonly accessKey: string; readonly baseUrl: string }): Fixture => {
  const ctx = createContext(options)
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
}
