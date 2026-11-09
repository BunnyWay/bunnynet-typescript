import { z } from "zod";
import { createContext, executeOperation, type ClientOptions, type OperationDescriptor, type OperationFailure, type ResponseUnion } from "@bunny.net/api-client-zod-runtime";
import * as Schemas from "./schemas.ts";

export const securitySchemes = {} as const;
export const GetUserInput = z.object({
    path: z.object({
      id: z.string()
    })
  });

export type GetUserInput = z.infer<typeof GetUserInput>;

export const GetUserResponseStatus200 = Schemas.User;
export const GetUserResponseStatus404 = Schemas.Error;
const GetUserSuccessSchemas = {
    "200": { schema: GetUserResponseStatus200, kind: "json" },
  } as const;
const GetUserErrorSchemas = {
    "404": { schema: GetUserResponseStatus404, kind: "json" },
  } as const;

export type GetUserSuccess = ResponseUnion<typeof GetUserSuccessSchemas>;
export type GetUserError = ResponseUnion<typeof GetUserErrorSchemas>;
export type GetUserResponse = GetUserSuccess | GetUserError;
export type GetUserFailure = OperationFailure<typeof GetUserErrorSchemas>;

const getUserOperation: OperationDescriptor<typeof GetUserSuccessSchemas, typeof GetUserErrorSchemas> = {
    name: "getUser",
    method: "GET",
    path: "/users/{id}",
    input: GetUserInput,
    success: GetUserSuccessSchemas,
    error: GetUserErrorSchemas,
  };
/**
 * The operations of `Fixture`, one method per spec operation. Each
 * resolves with `{ status, value }` and rejects with the operation's own
 * `*Failure` (a typed `BunnyResponseError`) or a `BunnyClientError`.
 */
export interface Fixture {
  readonly getUser: (input: GetUserInput) => Promise<GetUserSuccess>
}
/**
 * Create a `Fixture` client over `fetch`. Pass `baseUrl` to target
 * another host than the spec's, and `fetch` to supply your own transport.
 */
export const createFixture = (options: ClientOptions & { readonly baseUrl: string }): Fixture => {
  const ctx = createContext(options)
  return {
    getUser: (input) => executeOperation(ctx, getUserOperation, input),
  }
}
