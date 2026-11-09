import { Context, Effect, Layer, Schema } from "effect";
import { HttpClient } from "@effect/platform";
import { BunnyCredentials, executeOperation, type BunnyClientError, type ClientContext, type ClientOptions, type OperationDescriptor, type OperationFailure, type ResponseUnion } from "@bunny.net/api-client-effect-runtime";
import * as Schemas from "./schemas.ts";

type SchemaType<S extends Schema.Schema.Any> = Schema.Schema.Type<S>;

export const securitySchemes = {} as const;
export const GetUserInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.String
    })
  });

export type GetUserInput = SchemaType<typeof GetUserInput>;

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
/** The operations of `Fixture`, one method per spec operation. */
export interface FixtureService {
  readonly getUser: (input: GetUserInput) => Effect.Effect<GetUserSuccess, GetUserFailure | BunnyClientError>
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
        getUser: (input) => executeOperation(ctx, getUserOperation, input),
      }
    })

  static readonly layer = (options: ClientOptions & { readonly baseUrl: string }): Layer.Layer<Fixture, never, HttpClient.HttpClient | BunnyCredentials> =>
    Layer.effect(Fixture, Fixture.make(options))

}
