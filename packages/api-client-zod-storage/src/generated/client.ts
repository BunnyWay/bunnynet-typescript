import { z } from "zod";
import { createContext, executeOperation, type ClientOptions, type OperationDescriptor, type OperationFailure, type ResponseUnion, type SecurityScheme } from "@bunny.net/api-client-zod-runtime";
import * as Schemas from "./schemas.ts";

export const securitySchemes = {
    AccessKeyAuthentication: {"type":"apiKey","in":"header","name":"AccessKey","description":"The storage zone password also doubles as your API key. You can find it in your storage zone details page in the bunny.net dashboard."} as SecurityScheme
  } as const;
export const GetStorageZoneNamePathFileNameInput = z.object({
    path: z.object({
      storageZoneName: z.string(),
      path: z.string(),
      fileName: z.string()
    })
  });

export type GetStorageZoneNamePathFileNameInput = z.infer<typeof GetStorageZoneNamePathFileNameInput>;

export const GetStorageZoneNamePathFileNameResponseStatus200 = z.instanceof(Uint8Array);
export const GetStorageZoneNamePathFileNameResponseStatus404 = z.array(Schemas.ErrorObject);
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
export const PutStorageZoneNamePathFileNameInput = z.object({
    path: z.object({
      storageZoneName: z.string(),
      path: z.string(),
      fileName: z.string()
    }),
    headers: z.object({
      Checksum: z.string().optional()
    }).optional(),
    body: z.instanceof(Uint8Array)
  });

export type PutStorageZoneNamePathFileNameInput = z.infer<typeof PutStorageZoneNamePathFileNameInput>;

export const PutStorageZoneNamePathFileNameResponseStatus201 = z.undefined();
export const PutStorageZoneNamePathFileNameResponseStatus400 = z.undefined();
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
export const DeleteStorageZoneNamePathFileNameInput = z.object({
    path: z.object({
      storageZoneName: z.string(),
      path: z.string(),
      fileName: z.string()
    }),
    query: z.object({
      allowRootDelete: z.literal("true").optional()
    }).optional(),
    headers: z.object({
      allowRootDelete: z.literal("true").optional()
    }).optional()
  });

export type DeleteStorageZoneNamePathFileNameInput = z.infer<typeof DeleteStorageZoneNamePathFileNameInput>;

export const DeleteStorageZoneNamePathFileNameResponseStatus200 = z.undefined();
export const DeleteStorageZoneNamePathFileNameResponseStatus400 = z.undefined();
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
export const GetStorageZoneNamePathInput = z.object({
    path: z.object({
      storageZoneName: z.string(),
      path: z.string()
    })
  });

export type GetStorageZoneNamePathInput = z.infer<typeof GetStorageZoneNamePathInput>;

export const GetStorageZoneNamePathResponseStatus200 = z.array(Schemas.StorageObject);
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
/**
 * The operations of `BunnyStorage`, one method per spec operation. Each
 * resolves with `{ status, value }` and rejects with the operation's own
 * `*Failure` (a typed `BunnyResponseError`) or a `BunnyClientError`.
 */
export interface BunnyStorage {
  readonly getStorageZoneNamePathFileName: (input: GetStorageZoneNamePathFileNameInput) => Promise<GetStorageZoneNamePathFileNameSuccess>
  readonly putStorageZoneNamePathFileName: (input: PutStorageZoneNamePathFileNameInput) => Promise<PutStorageZoneNamePathFileNameSuccess>
  readonly deleteStorageZoneNamePathFileName: (input: DeleteStorageZoneNamePathFileNameInput) => Promise<DeleteStorageZoneNamePathFileNameSuccess>
  readonly getStorageZoneNamePath: (input: GetStorageZoneNamePathInput) => Promise<GetStorageZoneNamePathSuccess>
}
/**
 * Create a `BunnyStorage` client over `fetch` with the API key. Pass `baseUrl` to target
 * another host than the spec's, and `fetch` to supply your own transport.
 */
export const createBunnyStorage = (options: ClientOptions & { readonly accessKey: string }): BunnyStorage => {
  const ctx = createContext(options)
  return {
    getStorageZoneNamePathFileName: (input) => executeOperation(ctx, getStorageZoneNamePathFileNameOperation, input),
    putStorageZoneNamePathFileName: (input) => executeOperation(ctx, putStorageZoneNamePathFileNameOperation, input),
    deleteStorageZoneNamePathFileName: (input) => executeOperation(ctx, deleteStorageZoneNamePathFileNameOperation, input),
    getStorageZoneNamePath: (input) => executeOperation(ctx, getStorageZoneNamePathOperation, input),
  }
}
