import { Context, Effect, Layer, Schema } from "effect";
import { HttpClient } from "@effect/platform";
import { BunnyCredentials, executeOperation, type BunnyClientError, type ClientContext, type ClientOptions, type OperationDescriptor, type OperationFailure, type ResponseUnion } from "@bunny.net/api-client-effect-runtime";
import * as Schemas from "./schemas.ts";

type SchemaType<S extends Schema.Schema.Any> = Schema.Schema.Type<S>;

export const securitySchemes = {} as const;
export const GetTreeResponseStatus200 = Schema.suspend((): Schema.Schema<Schemas.Node, Schemas.NodeEncoded> => Schemas.Node);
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
export const GetFolderInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.String
    })
  });

export type GetFolderInput = SchemaType<typeof GetFolderInput>;

export const GetFolderResponseStatus200 = Schema.suspend((): Schema.Schema<Schemas.Folder, Schemas.FolderEncoded> => Schemas.Folder);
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
/** The operations of `Fixture`, one method per spec operation. */
export interface FixtureService {
  readonly getTree: () => Effect.Effect<GetTreeSuccess, GetTreeFailure | BunnyClientError>
  readonly getFolder: (input: GetFolderInput) => Effect.Effect<GetFolderSuccess, GetFolderFailure | BunnyClientError>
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
        getTree: () => executeOperation(ctx, getTreeOperation, undefined),
        getFolder: (input) => executeOperation(ctx, getFolderOperation, input),
      }
    })

  static readonly layer = (options: ClientOptions = {}): Layer.Layer<Fixture, never, HttpClient.HttpClient | BunnyCredentials> =>
    Layer.effect(Fixture, Fixture.make(options))

  /** The service with the spec's own server URL. */
  static readonly Default: Layer.Layer<Fixture, never, HttpClient.HttpClient | BunnyCredentials> = Fixture.layer()
}
