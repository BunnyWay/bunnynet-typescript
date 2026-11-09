import { z } from "zod";
import { createContext, executeOperation, type ClientOptions, type OperationDescriptor, type OperationFailure, type ResponseUnion } from "@bunny.net/api-client-zod-runtime";
import * as Schemas from "./schemas.ts";

export const securitySchemes = {} as const;
export const GetTreeResponseStatus200 = z.lazy(() => Schemas.Node);
const GetTreeSuccessSchemas = {
    "200": { schema: GetTreeResponseStatus200, kind: "json" },
  } as const;

export type GetTreeSuccess = ResponseUnion<typeof GetTreeSuccessSchemas>;
export type GetTreeError = never;
export type GetTreeResponse = GetTreeSuccess | GetTreeError;
export type GetTreeFailure = never;

const getTreeOperation: OperationDescriptor<typeof GetTreeSuccessSchemas> = {
    name: "getTree",
    method: "GET",
    path: "/tree",
    baseUrl: "https://api.example.com",
    success: GetTreeSuccessSchemas,
  };
export const GetFolderInput = z.object({
    path: z.object({
      id: z.string()
    })
  });

export type GetFolderInput = z.infer<typeof GetFolderInput>;

export const GetFolderResponseStatus200 = z.lazy(() => Schemas.Folder);
export const GetFolderResponseStatus404 = Schemas.Problem;
const GetFolderSuccessSchemas = {
    "200": { schema: GetFolderResponseStatus200, kind: "json" },
  } as const;
const GetFolderErrorSchemas = {
    "404": { schema: GetFolderResponseStatus404, kind: "json" },
  } as const;

export type GetFolderSuccess = ResponseUnion<typeof GetFolderSuccessSchemas>;
export type GetFolderError = ResponseUnion<typeof GetFolderErrorSchemas>;
export type GetFolderResponse = GetFolderSuccess | GetFolderError;
export type GetFolderFailure = OperationFailure<typeof GetFolderErrorSchemas>;

const getFolderOperation: OperationDescriptor<typeof GetFolderSuccessSchemas, typeof GetFolderErrorSchemas> = {
    name: "getFolder",
    method: "GET",
    path: "/folders/{id}",
    baseUrl: "https://api.example.com",
    input: GetFolderInput,
    success: GetFolderSuccessSchemas,
    error: GetFolderErrorSchemas,
  };
/**
 * The operations of `Fixture`, one method per spec operation. Each
 * resolves with `{ status, value }` and rejects with the operation's own
 * `*Failure` (a typed `BunnyResponseError`) or a `BunnyClientError`.
 */
export interface Fixture {
  readonly getTree: () => Promise<GetTreeSuccess>
  readonly getFolder: (input: GetFolderInput) => Promise<GetFolderSuccess>
}
/**
 * Create a `Fixture` client over `fetch`. Pass `baseUrl` to target
 * another host than the spec's, and `fetch` to supply your own transport.
 */
export const createFixture = (options: ClientOptions = {}): Fixture => {
  const ctx = createContext(options)
  return {
    getTree: () => executeOperation(ctx, getTreeOperation, undefined),
    getFolder: (input) => executeOperation(ctx, getFolderOperation, input),
  }
}
