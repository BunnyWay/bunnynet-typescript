import { Context, Effect, Layer, Schema } from "effect";
import { HttpClient } from "@effect/platform";
import { BunnyCredentials, executeOperation, type BunnyClientError, type ClientContext, type ClientOptions, type OperationDescriptor, type OperationFailure, type ResponseUnion, type SecurityScheme } from "@bunny.net/api-client-effect-runtime";
import * as Schemas from "./schemas.ts";

type SchemaType<S extends Schema.Schema.Any> = Schema.Schema.Type<S>;

export const securitySchemes = {
    Bearer: {"type":"apiKey","in":"header","name":"Authorization","description":"A JWT Token linked to your account."} as SecurityScheme,
    AccessKey: {"type":"apiKey","in":"header","name":"AccessKey","description":"The account API key, or an API key granted the permission an operation names as the scope of its `AccessKey` requirement (and under \"Permission\"). Permissions: `Database.Create`, `Database.Delete`, `Database.Read`, `Database.Statistics`, `Database.Update`."} as SecurityScheme
  } as const;
export const ListConfigV3ResponseStatus200 = Schemas.ListConfigV3Response;
export const ListConfigV3ResponseStatus401 = Schemas.Problem;
export const ListConfigV3ResponseStatus403 = Schemas.Problem;
export const ListConfigV3ResponseStatus429 = Schemas.Problem;
const ListConfigV3SuccessSchemas = {
    "200": { schema: ListConfigV3ResponseStatus200, kind: "json" },
  } as const;
const ListConfigV3ErrorSchemas = {
    "401": { schema: ListConfigV3ResponseStatus401, kind: "json" },
    "403": { schema: ListConfigV3ResponseStatus403, kind: "json" },
    "429": { schema: ListConfigV3ResponseStatus429, kind: "json" },
  } as const;

export type ListConfigV3Success = ResponseUnion<typeof ListConfigV3SuccessSchemas>;
export type ListConfigV3Error = ResponseUnion<typeof ListConfigV3ErrorSchemas>;
export type ListConfigV3Response = ListConfigV3Success | ListConfigV3Error;
export type ListConfigV3Failure = OperationFailure<typeof ListConfigV3ErrorSchemas>;

const listConfigV3Operation: OperationDescriptor<typeof ListConfigV3SuccessSchemas, typeof ListConfigV3ErrorSchemas> = {
    name: "listConfigV3",
    method: "GET",
    path: "/v3/config",
    baseUrl: "https://api.bunny.net/database",
    security: securitySchemes["Bearer"],
    securityAlternatives: [securitySchemes["Bearer"], securitySchemes["AccessKey"]],
    success: ListConfigV3SuccessSchemas,
    error: ListConfigV3ErrorSchemas,
  };
export const GetOptimalConfigV3Input = Schema.Struct({
    query: Schema.Struct({
      cdnServerToken: Schemas.CDNServerTokenV3
    })
  });

export type GetOptimalConfigV3Input = SchemaType<typeof GetOptimalConfigV3Input>;

export const GetOptimalConfigV3ResponseStatus200 = Schemas.OptimalConfigV3Response;
export const GetOptimalConfigV3ResponseStatus400 = Schemas.Problem;
export const GetOptimalConfigV3ResponseStatus401 = Schemas.Problem;
export const GetOptimalConfigV3ResponseStatus403 = Schemas.Problem;
export const GetOptimalConfigV3ResponseStatus429 = Schemas.Problem;
export const GetOptimalConfigV3ResponseStatus500 = Schemas.Problem;
const GetOptimalConfigV3SuccessSchemas = {
    "200": { schema: GetOptimalConfigV3ResponseStatus200, kind: "json" },
  } as const;
const GetOptimalConfigV3ErrorSchemas = {
    "400": { schema: GetOptimalConfigV3ResponseStatus400, kind: "json" },
    "401": { schema: GetOptimalConfigV3ResponseStatus401, kind: "json" },
    "403": { schema: GetOptimalConfigV3ResponseStatus403, kind: "json" },
    "429": { schema: GetOptimalConfigV3ResponseStatus429, kind: "json" },
    "500": { schema: GetOptimalConfigV3ResponseStatus500, kind: "json" },
  } as const;

export type GetOptimalConfigV3Success = ResponseUnion<typeof GetOptimalConfigV3SuccessSchemas>;
export type GetOptimalConfigV3Error = ResponseUnion<typeof GetOptimalConfigV3ErrorSchemas>;
export type GetOptimalConfigV3Response = GetOptimalConfigV3Success | GetOptimalConfigV3Error;
export type GetOptimalConfigV3Failure = OperationFailure<typeof GetOptimalConfigV3ErrorSchemas>;

const getOptimalConfigV3Operation: OperationDescriptor<typeof GetOptimalConfigV3SuccessSchemas, typeof GetOptimalConfigV3ErrorSchemas> = {
    name: "getOptimalConfigV3",
    method: "GET",
    path: "/v3/config/optimal",
    baseUrl: "https://api.bunny.net/database",
    security: securitySchemes["Bearer"],
    securityAlternatives: [securitySchemes["Bearer"], securitySchemes["AccessKey"]],
    input: GetOptimalConfigV3Input,
    success: GetOptimalConfigV3SuccessSchemas,
    error: GetOptimalConfigV3ErrorSchemas,
  };
export const GetOptimalSingleRegionConfigV3Input = Schema.Struct({
    query: Schema.Struct({
      cdnServerToken: Schemas.CDNServerTokenV3
    })
  });

export type GetOptimalSingleRegionConfigV3Input = SchemaType<typeof GetOptimalSingleRegionConfigV3Input>;

export const GetOptimalSingleRegionConfigV3ResponseStatus200 = Schemas.OptimalSingleConfigV3Response;
export const GetOptimalSingleRegionConfigV3ResponseStatus400 = Schemas.Problem;
export const GetOptimalSingleRegionConfigV3ResponseStatus401 = Schemas.Problem;
export const GetOptimalSingleRegionConfigV3ResponseStatus403 = Schemas.Problem;
export const GetOptimalSingleRegionConfigV3ResponseStatus429 = Schemas.Problem;
export const GetOptimalSingleRegionConfigV3ResponseStatus500 = Schemas.Problem;
const GetOptimalSingleRegionConfigV3SuccessSchemas = {
    "200": { schema: GetOptimalSingleRegionConfigV3ResponseStatus200, kind: "json" },
  } as const;
const GetOptimalSingleRegionConfigV3ErrorSchemas = {
    "400": { schema: GetOptimalSingleRegionConfigV3ResponseStatus400, kind: "json" },
    "401": { schema: GetOptimalSingleRegionConfigV3ResponseStatus401, kind: "json" },
    "403": { schema: GetOptimalSingleRegionConfigV3ResponseStatus403, kind: "json" },
    "429": { schema: GetOptimalSingleRegionConfigV3ResponseStatus429, kind: "json" },
    "500": { schema: GetOptimalSingleRegionConfigV3ResponseStatus500, kind: "json" },
  } as const;

export type GetOptimalSingleRegionConfigV3Success = ResponseUnion<typeof GetOptimalSingleRegionConfigV3SuccessSchemas>;
export type GetOptimalSingleRegionConfigV3Error = ResponseUnion<typeof GetOptimalSingleRegionConfigV3ErrorSchemas>;
export type GetOptimalSingleRegionConfigV3Response = GetOptimalSingleRegionConfigV3Success | GetOptimalSingleRegionConfigV3Error;
export type GetOptimalSingleRegionConfigV3Failure = OperationFailure<typeof GetOptimalSingleRegionConfigV3ErrorSchemas>;

const getOptimalSingleRegionConfigV3Operation: OperationDescriptor<typeof GetOptimalSingleRegionConfigV3SuccessSchemas, typeof GetOptimalSingleRegionConfigV3ErrorSchemas> = {
    name: "getOptimalSingleRegionConfigV3",
    method: "GET",
    path: "/v3/config/optimal_single",
    baseUrl: "https://api.bunny.net/database",
    security: securitySchemes["Bearer"],
    securityAlternatives: [securitySchemes["Bearer"], securitySchemes["AccessKey"]],
    input: GetOptimalSingleRegionConfigV3Input,
    success: GetOptimalSingleRegionConfigV3SuccessSchemas,
    error: GetOptimalSingleRegionConfigV3ErrorSchemas,
  };
export const GetLimitsV3ResponseStatus200 = Schemas.LimitsV3Response;
export const GetLimitsV3ResponseStatus401 = Schemas.Problem;
export const GetLimitsV3ResponseStatus403 = Schemas.Problem;
export const GetLimitsV3ResponseStatus429 = Schemas.Problem;
export const GetLimitsV3ResponseStatus500 = Schemas.Problem;
const GetLimitsV3SuccessSchemas = {
    "200": { schema: GetLimitsV3ResponseStatus200, kind: "json" },
  } as const;
const GetLimitsV3ErrorSchemas = {
    "401": { schema: GetLimitsV3ResponseStatus401, kind: "json" },
    "403": { schema: GetLimitsV3ResponseStatus403, kind: "json" },
    "429": { schema: GetLimitsV3ResponseStatus429, kind: "json" },
    "500": { schema: GetLimitsV3ResponseStatus500, kind: "json" },
  } as const;

export type GetLimitsV3Success = ResponseUnion<typeof GetLimitsV3SuccessSchemas>;
export type GetLimitsV3Error = ResponseUnion<typeof GetLimitsV3ErrorSchemas>;
export type GetLimitsV3Response = GetLimitsV3Success | GetLimitsV3Error;
export type GetLimitsV3Failure = OperationFailure<typeof GetLimitsV3ErrorSchemas>;

const getLimitsV3Operation: OperationDescriptor<typeof GetLimitsV3SuccessSchemas, typeof GetLimitsV3ErrorSchemas> = {
    name: "getLimitsV3",
    method: "GET",
    path: "/v3/config/limits",
    baseUrl: "https://api.bunny.net/database",
    security: securitySchemes["Bearer"],
    securityAlternatives: [securitySchemes["Bearer"], securitySchemes["AccessKey"]],
    success: GetLimitsV3SuccessSchemas,
    error: GetLimitsV3ErrorSchemas,
  };
export const GetLiveDatabasesMetricsV3Input = Schema.Struct({
    body: Schemas.LiveMetricsDatabasesV3Payload
  });

export type GetLiveDatabasesMetricsV3Input = SchemaType<typeof GetLiveDatabasesMetricsV3Input>;

export const GetLiveDatabasesMetricsV3ResponseStatus200 = Schemas.LiveMetricsDatabasesV3Response;
export const GetLiveDatabasesMetricsV3ResponseStatus400 = Schemas.Problem;
export const GetLiveDatabasesMetricsV3ResponseStatus401 = Schemas.Problem;
export const GetLiveDatabasesMetricsV3ResponseStatus403 = Schemas.Problem;
export const GetLiveDatabasesMetricsV3ResponseStatus429 = Schemas.Problem;
export const GetLiveDatabasesMetricsV3ResponseStatus500 = Schemas.Problem;
const GetLiveDatabasesMetricsV3SuccessSchemas = {
    "200": { schema: GetLiveDatabasesMetricsV3ResponseStatus200, kind: "json" },
  } as const;
const GetLiveDatabasesMetricsV3ErrorSchemas = {
    "400": { schema: GetLiveDatabasesMetricsV3ResponseStatus400, kind: "json" },
    "401": { schema: GetLiveDatabasesMetricsV3ResponseStatus401, kind: "json" },
    "403": { schema: GetLiveDatabasesMetricsV3ResponseStatus403, kind: "json" },
    "429": { schema: GetLiveDatabasesMetricsV3ResponseStatus429, kind: "json" },
    "500": { schema: GetLiveDatabasesMetricsV3ResponseStatus500, kind: "json" },
  } as const;

export type GetLiveDatabasesMetricsV3Success = ResponseUnion<typeof GetLiveDatabasesMetricsV3SuccessSchemas>;
export type GetLiveDatabasesMetricsV3Error = ResponseUnion<typeof GetLiveDatabasesMetricsV3ErrorSchemas>;
export type GetLiveDatabasesMetricsV3Response = GetLiveDatabasesMetricsV3Success | GetLiveDatabasesMetricsV3Error;
export type GetLiveDatabasesMetricsV3Failure = OperationFailure<typeof GetLiveDatabasesMetricsV3ErrorSchemas>;

const getLiveDatabasesMetricsV3Operation: OperationDescriptor<typeof GetLiveDatabasesMetricsV3SuccessSchemas, typeof GetLiveDatabasesMetricsV3ErrorSchemas> = {
    name: "getLiveDatabasesMetricsV3",
    method: "POST",
    path: "/v3/live/live_db",
    baseUrl: "https://api.bunny.net/database",
    security: securitySchemes["Bearer"],
    securityAlternatives: [securitySchemes["Bearer"], securitySchemes["AccessKey"]],
    input: GetLiveDatabasesMetricsV3Input,
    contentType: "application/json",
    success: GetLiveDatabasesMetricsV3SuccessSchemas,
    error: GetLiveDatabasesMetricsV3ErrorSchemas,
  };
export const ListDatabasesV3Input = Schema.Struct({
    query: Schema.Struct({
      search: Schema.optional(Schema.NullOr(Schema.String)),
      page: Schema.Number.pipe(Schema.int()),
      perPage: Schema.optional(Schemas.PageLimit)
    })
  });

export type ListDatabasesV3Input = SchemaType<typeof ListDatabasesV3Input>;

export const ListDatabasesV3ResponseStatus200 = Schemas.ListDatabaseV3Response;
export const ListDatabasesV3ResponseStatus400 = Schemas.Problem;
export const ListDatabasesV3ResponseStatus401 = Schemas.Problem;
export const ListDatabasesV3ResponseStatus403 = Schemas.Problem;
export const ListDatabasesV3ResponseStatus429 = Schemas.Problem;
export const ListDatabasesV3ResponseStatus500 = Schemas.Problem;
const ListDatabasesV3SuccessSchemas = {
    "200": { schema: ListDatabasesV3ResponseStatus200, kind: "json" },
  } as const;
const ListDatabasesV3ErrorSchemas = {
    "400": { schema: ListDatabasesV3ResponseStatus400, kind: "json" },
    "401": { schema: ListDatabasesV3ResponseStatus401, kind: "json" },
    "403": { schema: ListDatabasesV3ResponseStatus403, kind: "json" },
    "429": { schema: ListDatabasesV3ResponseStatus429, kind: "json" },
    "500": { schema: ListDatabasesV3ResponseStatus500, kind: "json" },
  } as const;

export type ListDatabasesV3Success = ResponseUnion<typeof ListDatabasesV3SuccessSchemas>;
export type ListDatabasesV3Error = ResponseUnion<typeof ListDatabasesV3ErrorSchemas>;
export type ListDatabasesV3Response = ListDatabasesV3Success | ListDatabasesV3Error;
export type ListDatabasesV3Failure = OperationFailure<typeof ListDatabasesV3ErrorSchemas>;

const listDatabasesV3Operation: OperationDescriptor<typeof ListDatabasesV3SuccessSchemas, typeof ListDatabasesV3ErrorSchemas> = {
    name: "listDatabasesV3",
    method: "GET",
    path: "/v3/databases",
    baseUrl: "https://api.bunny.net/database",
    security: securitySchemes["Bearer"],
    securityAlternatives: [securitySchemes["Bearer"], securitySchemes["AccessKey"]],
    input: ListDatabasesV3Input,
    success: ListDatabasesV3SuccessSchemas,
    error: ListDatabasesV3ErrorSchemas,
  };
export const CreateDatabaseV3Input = Schema.Struct({
    body: Schemas.CreateDatabaseV3Payload
  });

export type CreateDatabaseV3Input = SchemaType<typeof CreateDatabaseV3Input>;

export const CreateDatabaseV3ResponseStatus200 = Schemas.CreateDatabaseV3Response;
export const CreateDatabaseV3ResponseStatus400 = Schemas.Problem;
export const CreateDatabaseV3ResponseStatus401 = Schemas.Problem;
export const CreateDatabaseV3ResponseStatus403 = Schemas.Problem;
export const CreateDatabaseV3ResponseStatus409 = Schemas.Problem;
export const CreateDatabaseV3ResponseStatus429 = Schemas.Problem;
export const CreateDatabaseV3ResponseStatus500 = Schemas.Problem;
const CreateDatabaseV3SuccessSchemas = {
    "200": { schema: CreateDatabaseV3ResponseStatus200, kind: "json" },
  } as const;
const CreateDatabaseV3ErrorSchemas = {
    "400": { schema: CreateDatabaseV3ResponseStatus400, kind: "json" },
    "401": { schema: CreateDatabaseV3ResponseStatus401, kind: "json" },
    "403": { schema: CreateDatabaseV3ResponseStatus403, kind: "json" },
    "409": { schema: CreateDatabaseV3ResponseStatus409, kind: "json" },
    "429": { schema: CreateDatabaseV3ResponseStatus429, kind: "json" },
    "500": { schema: CreateDatabaseV3ResponseStatus500, kind: "json" },
  } as const;

export type CreateDatabaseV3Success = ResponseUnion<typeof CreateDatabaseV3SuccessSchemas>;
export type CreateDatabaseV3Error = ResponseUnion<typeof CreateDatabaseV3ErrorSchemas>;
export type CreateDatabaseV3Response = CreateDatabaseV3Success | CreateDatabaseV3Error;
export type CreateDatabaseV3Failure = OperationFailure<typeof CreateDatabaseV3ErrorSchemas>;

const createDatabaseV3Operation: OperationDescriptor<typeof CreateDatabaseV3SuccessSchemas, typeof CreateDatabaseV3ErrorSchemas> = {
    name: "createDatabaseV3",
    method: "POST",
    path: "/v3/databases",
    baseUrl: "https://api.bunny.net/database",
    security: securitySchemes["Bearer"],
    securityAlternatives: [securitySchemes["Bearer"], securitySchemes["AccessKey"]],
    input: CreateDatabaseV3Input,
    contentType: "application/json",
    success: CreateDatabaseV3SuccessSchemas,
    error: CreateDatabaseV3ErrorSchemas,
  };
export const GetDatabaseV3Input = Schema.Struct({
    path: Schema.Struct({
      db_id: Schemas.DatabaseId
    })
  });

export type GetDatabaseV3Input = SchemaType<typeof GetDatabaseV3Input>;

export const GetDatabaseV3ResponseStatus200 = Schemas.ReadDatabaseV3Response;
export const GetDatabaseV3ResponseStatus400 = Schemas.Problem;
export const GetDatabaseV3ResponseStatus401 = Schemas.Problem;
export const GetDatabaseV3ResponseStatus403 = Schemas.Problem;
export const GetDatabaseV3ResponseStatus404 = Schemas.Problem;
export const GetDatabaseV3ResponseStatus429 = Schemas.Problem;
export const GetDatabaseV3ResponseStatus500 = Schemas.Problem;
const GetDatabaseV3SuccessSchemas = {
    "200": { schema: GetDatabaseV3ResponseStatus200, kind: "json" },
  } as const;
const GetDatabaseV3ErrorSchemas = {
    "400": { schema: GetDatabaseV3ResponseStatus400, kind: "json" },
    "401": { schema: GetDatabaseV3ResponseStatus401, kind: "json" },
    "403": { schema: GetDatabaseV3ResponseStatus403, kind: "json" },
    "404": { schema: GetDatabaseV3ResponseStatus404, kind: "json" },
    "429": { schema: GetDatabaseV3ResponseStatus429, kind: "json" },
    "500": { schema: GetDatabaseV3ResponseStatus500, kind: "json" },
  } as const;

export type GetDatabaseV3Success = ResponseUnion<typeof GetDatabaseV3SuccessSchemas>;
export type GetDatabaseV3Error = ResponseUnion<typeof GetDatabaseV3ErrorSchemas>;
export type GetDatabaseV3Response = GetDatabaseV3Success | GetDatabaseV3Error;
export type GetDatabaseV3Failure = OperationFailure<typeof GetDatabaseV3ErrorSchemas>;

const getDatabaseV3Operation: OperationDescriptor<typeof GetDatabaseV3SuccessSchemas, typeof GetDatabaseV3ErrorSchemas> = {
    name: "getDatabaseV3",
    method: "GET",
    path: "/v3/databases/{db_id}",
    baseUrl: "https://api.bunny.net/database",
    security: securitySchemes["Bearer"],
    securityAlternatives: [securitySchemes["Bearer"], securitySchemes["AccessKey"]],
    input: GetDatabaseV3Input,
    success: GetDatabaseV3SuccessSchemas,
    error: GetDatabaseV3ErrorSchemas,
  };
export const UpdateDatabaseV3Input = Schema.Struct({
    path: Schema.Struct({
      db_id: Schemas.DatabaseId
    }),
    body: Schemas.UpdateDatabaseV3Payload
  });

export type UpdateDatabaseV3Input = SchemaType<typeof UpdateDatabaseV3Input>;

export const UpdateDatabaseV3ResponseStatus200 = Schemas.UpdateDatabaseV3Response;
export const UpdateDatabaseV3ResponseStatus400 = Schemas.Problem;
export const UpdateDatabaseV3ResponseStatus401 = Schemas.Problem;
export const UpdateDatabaseV3ResponseStatus403 = Schemas.Problem;
export const UpdateDatabaseV3ResponseStatus404 = Schemas.Problem;
export const UpdateDatabaseV3ResponseStatus409 = Schemas.Problem;
export const UpdateDatabaseV3ResponseStatus429 = Schemas.Problem;
export const UpdateDatabaseV3ResponseStatus500 = Schemas.Problem;
const UpdateDatabaseV3SuccessSchemas = {
    "200": { schema: UpdateDatabaseV3ResponseStatus200, kind: "json" },
  } as const;
const UpdateDatabaseV3ErrorSchemas = {
    "400": { schema: UpdateDatabaseV3ResponseStatus400, kind: "json" },
    "401": { schema: UpdateDatabaseV3ResponseStatus401, kind: "json" },
    "403": { schema: UpdateDatabaseV3ResponseStatus403, kind: "json" },
    "404": { schema: UpdateDatabaseV3ResponseStatus404, kind: "json" },
    "409": { schema: UpdateDatabaseV3ResponseStatus409, kind: "json" },
    "429": { schema: UpdateDatabaseV3ResponseStatus429, kind: "json" },
    "500": { schema: UpdateDatabaseV3ResponseStatus500, kind: "json" },
  } as const;

export type UpdateDatabaseV3Success = ResponseUnion<typeof UpdateDatabaseV3SuccessSchemas>;
export type UpdateDatabaseV3Error = ResponseUnion<typeof UpdateDatabaseV3ErrorSchemas>;
export type UpdateDatabaseV3Response = UpdateDatabaseV3Success | UpdateDatabaseV3Error;
export type UpdateDatabaseV3Failure = OperationFailure<typeof UpdateDatabaseV3ErrorSchemas>;

const updateDatabaseV3Operation: OperationDescriptor<typeof UpdateDatabaseV3SuccessSchemas, typeof UpdateDatabaseV3ErrorSchemas> = {
    name: "updateDatabaseV3",
    method: "PATCH",
    path: "/v3/databases/{db_id}",
    baseUrl: "https://api.bunny.net/database",
    security: securitySchemes["Bearer"],
    securityAlternatives: [securitySchemes["Bearer"], securitySchemes["AccessKey"]],
    input: UpdateDatabaseV3Input,
    contentType: "application/json",
    success: UpdateDatabaseV3SuccessSchemas,
    error: UpdateDatabaseV3ErrorSchemas,
  };
export const DeleteDatabaseV3Input = Schema.Struct({
    path: Schema.Struct({
      db_id: Schemas.DatabaseId
    })
  });

export type DeleteDatabaseV3Input = SchemaType<typeof DeleteDatabaseV3Input>;

export const DeleteDatabaseV3ResponseStatus200 = Schemas.DeletedDatabaseV3Response;
export const DeleteDatabaseV3ResponseStatus400 = Schemas.Problem;
export const DeleteDatabaseV3ResponseStatus401 = Schemas.Problem;
export const DeleteDatabaseV3ResponseStatus403 = Schemas.Problem;
export const DeleteDatabaseV3ResponseStatus404 = Schemas.Problem;
export const DeleteDatabaseV3ResponseStatus429 = Schemas.Problem;
export const DeleteDatabaseV3ResponseStatus500 = Schemas.Problem;
const DeleteDatabaseV3SuccessSchemas = {
    "200": { schema: DeleteDatabaseV3ResponseStatus200, kind: "json" },
  } as const;
const DeleteDatabaseV3ErrorSchemas = {
    "400": { schema: DeleteDatabaseV3ResponseStatus400, kind: "json" },
    "401": { schema: DeleteDatabaseV3ResponseStatus401, kind: "json" },
    "403": { schema: DeleteDatabaseV3ResponseStatus403, kind: "json" },
    "404": { schema: DeleteDatabaseV3ResponseStatus404, kind: "json" },
    "429": { schema: DeleteDatabaseV3ResponseStatus429, kind: "json" },
    "500": { schema: DeleteDatabaseV3ResponseStatus500, kind: "json" },
  } as const;

export type DeleteDatabaseV3Success = ResponseUnion<typeof DeleteDatabaseV3SuccessSchemas>;
export type DeleteDatabaseV3Error = ResponseUnion<typeof DeleteDatabaseV3ErrorSchemas>;
export type DeleteDatabaseV3Response = DeleteDatabaseV3Success | DeleteDatabaseV3Error;
export type DeleteDatabaseV3Failure = OperationFailure<typeof DeleteDatabaseV3ErrorSchemas>;

const deleteDatabaseV3Operation: OperationDescriptor<typeof DeleteDatabaseV3SuccessSchemas, typeof DeleteDatabaseV3ErrorSchemas> = {
    name: "deleteDatabaseV3",
    method: "DELETE",
    path: "/v3/databases/{db_id}",
    baseUrl: "https://api.bunny.net/database",
    security: securitySchemes["Bearer"],
    securityAlternatives: [securitySchemes["Bearer"], securitySchemes["AccessKey"]],
    input: DeleteDatabaseV3Input,
    success: DeleteDatabaseV3SuccessSchemas,
    error: DeleteDatabaseV3ErrorSchemas,
  };
export const GetDatabaseUsageV3Input = Schema.Struct({
    path: Schema.Struct({
      db_id: Schemas.DatabaseId
    }),
    query: Schema.Struct({
      from: Schemas.DateTimeZ,
      to: Schemas.DateTimeZ
    })
  });

export type GetDatabaseUsageV3Input = SchemaType<typeof GetDatabaseUsageV3Input>;

export const GetDatabaseUsageV3ResponseStatus200 = Schemas.UsageDatabaseV3Response;
export const GetDatabaseUsageV3ResponseStatus400 = Schemas.Problem;
export const GetDatabaseUsageV3ResponseStatus401 = Schemas.Problem;
export const GetDatabaseUsageV3ResponseStatus403 = Schemas.Problem;
export const GetDatabaseUsageV3ResponseStatus404 = Schemas.Problem;
export const GetDatabaseUsageV3ResponseStatus429 = Schemas.Problem;
export const GetDatabaseUsageV3ResponseStatus500 = Schemas.Problem;
const GetDatabaseUsageV3SuccessSchemas = {
    "200": { schema: GetDatabaseUsageV3ResponseStatus200, kind: "json" },
  } as const;
const GetDatabaseUsageV3ErrorSchemas = {
    "400": { schema: GetDatabaseUsageV3ResponseStatus400, kind: "json" },
    "401": { schema: GetDatabaseUsageV3ResponseStatus401, kind: "json" },
    "403": { schema: GetDatabaseUsageV3ResponseStatus403, kind: "json" },
    "404": { schema: GetDatabaseUsageV3ResponseStatus404, kind: "json" },
    "429": { schema: GetDatabaseUsageV3ResponseStatus429, kind: "json" },
    "500": { schema: GetDatabaseUsageV3ResponseStatus500, kind: "json" },
  } as const;

export type GetDatabaseUsageV3Success = ResponseUnion<typeof GetDatabaseUsageV3SuccessSchemas>;
export type GetDatabaseUsageV3Error = ResponseUnion<typeof GetDatabaseUsageV3ErrorSchemas>;
export type GetDatabaseUsageV3Response = GetDatabaseUsageV3Success | GetDatabaseUsageV3Error;
export type GetDatabaseUsageV3Failure = OperationFailure<typeof GetDatabaseUsageV3ErrorSchemas>;

const getDatabaseUsageV3Operation: OperationDescriptor<typeof GetDatabaseUsageV3SuccessSchemas, typeof GetDatabaseUsageV3ErrorSchemas> = {
    name: "getDatabaseUsageV3",
    method: "GET",
    path: "/v3/databases/{db_id}/usage",
    baseUrl: "https://api.bunny.net/database",
    security: securitySchemes["Bearer"],
    securityAlternatives: [securitySchemes["Bearer"], securitySchemes["AccessKey"]],
    input: GetDatabaseUsageV3Input,
    success: GetDatabaseUsageV3SuccessSchemas,
    error: GetDatabaseUsageV3ErrorSchemas,
  };
export const GetActiveDatabasesUsageV3ResponseStatus200 = Schemas.ActiveStatsV3Response;
export const GetActiveDatabasesUsageV3ResponseStatus401 = Schemas.Problem;
export const GetActiveDatabasesUsageV3ResponseStatus403 = Schemas.Problem;
export const GetActiveDatabasesUsageV3ResponseStatus429 = Schemas.Problem;
export const GetActiveDatabasesUsageV3ResponseStatus500 = Schemas.Problem;
const GetActiveDatabasesUsageV3SuccessSchemas = {
    "200": { schema: GetActiveDatabasesUsageV3ResponseStatus200, kind: "json" },
  } as const;
const GetActiveDatabasesUsageV3ErrorSchemas = {
    "401": { schema: GetActiveDatabasesUsageV3ResponseStatus401, kind: "json" },
    "403": { schema: GetActiveDatabasesUsageV3ResponseStatus403, kind: "json" },
    "429": { schema: GetActiveDatabasesUsageV3ResponseStatus429, kind: "json" },
    "500": { schema: GetActiveDatabasesUsageV3ResponseStatus500, kind: "json" },
  } as const;

export type GetActiveDatabasesUsageV3Success = ResponseUnion<typeof GetActiveDatabasesUsageV3SuccessSchemas>;
export type GetActiveDatabasesUsageV3Error = ResponseUnion<typeof GetActiveDatabasesUsageV3ErrorSchemas>;
export type GetActiveDatabasesUsageV3Response = GetActiveDatabasesUsageV3Success | GetActiveDatabasesUsageV3Error;
export type GetActiveDatabasesUsageV3Failure = OperationFailure<typeof GetActiveDatabasesUsageV3ErrorSchemas>;

const getActiveDatabasesUsageV3Operation: OperationDescriptor<typeof GetActiveDatabasesUsageV3SuccessSchemas, typeof GetActiveDatabasesUsageV3ErrorSchemas> = {
    name: "getActiveDatabasesUsageV3",
    method: "GET",
    path: "/v3/databases/active_usage",
    baseUrl: "https://api.bunny.net/database",
    security: securitySchemes["Bearer"],
    securityAlternatives: [securitySchemes["Bearer"], securitySchemes["AccessKey"]],
    success: GetActiveDatabasesUsageV3SuccessSchemas,
    error: GetActiveDatabasesUsageV3ErrorSchemas,
  };
export const GetDatabaseStatisticsV3Input = Schema.Struct({
    path: Schema.Struct({
      db_id: Schemas.DatabaseId
    }),
    query: Schema.Struct({
      from: Schemas.DateTimeZ,
      to: Schemas.DateTimeZ
    })
  });

export type GetDatabaseStatisticsV3Input = SchemaType<typeof GetDatabaseStatisticsV3Input>;

export const GetDatabaseStatisticsV3ResponseStatus200 = Schemas.StatsDatabaseV3Response;
export const GetDatabaseStatisticsV3ResponseStatus400 = Schemas.Problem;
export const GetDatabaseStatisticsV3ResponseStatus401 = Schemas.Problem;
export const GetDatabaseStatisticsV3ResponseStatus403 = Schemas.Problem;
export const GetDatabaseStatisticsV3ResponseStatus404 = Schemas.Problem;
export const GetDatabaseStatisticsV3ResponseStatus429 = Schemas.Problem;
export const GetDatabaseStatisticsV3ResponseStatus500 = Schemas.Problem;
const GetDatabaseStatisticsV3SuccessSchemas = {
    "200": { schema: GetDatabaseStatisticsV3ResponseStatus200, kind: "json" },
  } as const;
const GetDatabaseStatisticsV3ErrorSchemas = {
    "400": { schema: GetDatabaseStatisticsV3ResponseStatus400, kind: "json" },
    "401": { schema: GetDatabaseStatisticsV3ResponseStatus401, kind: "json" },
    "403": { schema: GetDatabaseStatisticsV3ResponseStatus403, kind: "json" },
    "404": { schema: GetDatabaseStatisticsV3ResponseStatus404, kind: "json" },
    "429": { schema: GetDatabaseStatisticsV3ResponseStatus429, kind: "json" },
    "500": { schema: GetDatabaseStatisticsV3ResponseStatus500, kind: "json" },
  } as const;

export type GetDatabaseStatisticsV3Success = ResponseUnion<typeof GetDatabaseStatisticsV3SuccessSchemas>;
export type GetDatabaseStatisticsV3Error = ResponseUnion<typeof GetDatabaseStatisticsV3ErrorSchemas>;
export type GetDatabaseStatisticsV3Response = GetDatabaseStatisticsV3Success | GetDatabaseStatisticsV3Error;
export type GetDatabaseStatisticsV3Failure = OperationFailure<typeof GetDatabaseStatisticsV3ErrorSchemas>;

const getDatabaseStatisticsV3Operation: OperationDescriptor<typeof GetDatabaseStatisticsV3SuccessSchemas, typeof GetDatabaseStatisticsV3ErrorSchemas> = {
    name: "getDatabaseStatisticsV3",
    method: "GET",
    path: "/v3/databases/{db_id}/statistics",
    baseUrl: "https://api.bunny.net/database",
    security: securitySchemes["Bearer"],
    securityAlternatives: [securitySchemes["Bearer"], securitySchemes["AccessKey"]],
    input: GetDatabaseStatisticsV3Input,
    success: GetDatabaseStatisticsV3SuccessSchemas,
    error: GetDatabaseStatisticsV3ErrorSchemas,
  };
export const GenerateDatabaseTokenV3Input = Schema.Struct({
    path: Schema.Struct({
      db_id: Schemas.DatabaseId
    }),
    body: Schemas.GenerateTokenDatabaseV3Payload
  });

export type GenerateDatabaseTokenV3Input = SchemaType<typeof GenerateDatabaseTokenV3Input>;

export const GenerateDatabaseTokenV3ResponseStatus200 = Schemas.GenerateTokenDatabaseV3Response;
export const GenerateDatabaseTokenV3ResponseStatus400 = Schemas.Problem;
export const GenerateDatabaseTokenV3ResponseStatus401 = Schemas.Problem;
export const GenerateDatabaseTokenV3ResponseStatus403 = Schemas.Problem;
export const GenerateDatabaseTokenV3ResponseStatus404 = Schemas.Problem;
export const GenerateDatabaseTokenV3ResponseStatus429 = Schemas.Problem;
export const GenerateDatabaseTokenV3ResponseStatus500 = Schemas.Problem;
const GenerateDatabaseTokenV3SuccessSchemas = {
    "200": { schema: GenerateDatabaseTokenV3ResponseStatus200, kind: "json" },
  } as const;
const GenerateDatabaseTokenV3ErrorSchemas = {
    "400": { schema: GenerateDatabaseTokenV3ResponseStatus400, kind: "json" },
    "401": { schema: GenerateDatabaseTokenV3ResponseStatus401, kind: "json" },
    "403": { schema: GenerateDatabaseTokenV3ResponseStatus403, kind: "json" },
    "404": { schema: GenerateDatabaseTokenV3ResponseStatus404, kind: "json" },
    "429": { schema: GenerateDatabaseTokenV3ResponseStatus429, kind: "json" },
    "500": { schema: GenerateDatabaseTokenV3ResponseStatus500, kind: "json" },
  } as const;

export type GenerateDatabaseTokenV3Success = ResponseUnion<typeof GenerateDatabaseTokenV3SuccessSchemas>;
export type GenerateDatabaseTokenV3Error = ResponseUnion<typeof GenerateDatabaseTokenV3ErrorSchemas>;
export type GenerateDatabaseTokenV3Response = GenerateDatabaseTokenV3Success | GenerateDatabaseTokenV3Error;
export type GenerateDatabaseTokenV3Failure = OperationFailure<typeof GenerateDatabaseTokenV3ErrorSchemas>;

const generateDatabaseTokenV3Operation: OperationDescriptor<typeof GenerateDatabaseTokenV3SuccessSchemas, typeof GenerateDatabaseTokenV3ErrorSchemas> = {
    name: "generateDatabaseTokenV3",
    method: "PUT",
    path: "/v3/databases/{db_id}/auth/generate",
    baseUrl: "https://api.bunny.net/database",
    security: securitySchemes["Bearer"],
    securityAlternatives: [securitySchemes["Bearer"], securitySchemes["AccessKey"]],
    input: GenerateDatabaseTokenV3Input,
    contentType: "application/json",
    success: GenerateDatabaseTokenV3SuccessSchemas,
    error: GenerateDatabaseTokenV3ErrorSchemas,
  };
export const RevokeDatabaseTokensV3Input = Schema.Struct({
    path: Schema.Struct({
      db_id: Schemas.DatabaseId
    })
  });

export type RevokeDatabaseTokensV3Input = SchemaType<typeof RevokeDatabaseTokensV3Input>;

export const RevokeDatabaseTokensV3ResponseStatus204 = Schema.Undefined;
export const RevokeDatabaseTokensV3ResponseStatus400 = Schemas.Problem;
export const RevokeDatabaseTokensV3ResponseStatus401 = Schemas.Problem;
export const RevokeDatabaseTokensV3ResponseStatus403 = Schemas.Problem;
export const RevokeDatabaseTokensV3ResponseStatus404 = Schemas.Problem;
export const RevokeDatabaseTokensV3ResponseStatus429 = Schemas.Problem;
export const RevokeDatabaseTokensV3ResponseStatus500 = Schemas.Problem;
const RevokeDatabaseTokensV3SuccessSchemas = {
    "204": { schema: RevokeDatabaseTokensV3ResponseStatus204, kind: "empty" },
  } as const;
const RevokeDatabaseTokensV3ErrorSchemas = {
    "400": { schema: RevokeDatabaseTokensV3ResponseStatus400, kind: "json" },
    "401": { schema: RevokeDatabaseTokensV3ResponseStatus401, kind: "json" },
    "403": { schema: RevokeDatabaseTokensV3ResponseStatus403, kind: "json" },
    "404": { schema: RevokeDatabaseTokensV3ResponseStatus404, kind: "json" },
    "429": { schema: RevokeDatabaseTokensV3ResponseStatus429, kind: "json" },
    "500": { schema: RevokeDatabaseTokensV3ResponseStatus500, kind: "json" },
  } as const;

export type RevokeDatabaseTokensV3Success = ResponseUnion<typeof RevokeDatabaseTokensV3SuccessSchemas>;
export type RevokeDatabaseTokensV3Error = ResponseUnion<typeof RevokeDatabaseTokensV3ErrorSchemas>;
export type RevokeDatabaseTokensV3Response = RevokeDatabaseTokensV3Success | RevokeDatabaseTokensV3Error;
export type RevokeDatabaseTokensV3Failure = OperationFailure<typeof RevokeDatabaseTokensV3ErrorSchemas>;

const revokeDatabaseTokensV3Operation: OperationDescriptor<typeof RevokeDatabaseTokensV3SuccessSchemas, typeof RevokeDatabaseTokensV3ErrorSchemas> = {
    name: "revokeDatabaseTokensV3",
    method: "POST",
    path: "/v3/databases/{db_id}/auth/revoke",
    baseUrl: "https://api.bunny.net/database",
    security: securitySchemes["Bearer"],
    securityAlternatives: [securitySchemes["Bearer"], securitySchemes["AccessKey"]],
    input: RevokeDatabaseTokensV3Input,
    success: RevokeDatabaseTokensV3SuccessSchemas,
    error: RevokeDatabaseTokensV3ErrorSchemas,
  };
/** The operations of `BunnyDatabase`, one method per spec operation. */
export interface BunnyDatabaseService {
  readonly listConfigV3: () => Effect.Effect<ListConfigV3Success, ListConfigV3Failure | BunnyClientError>
  readonly getOptimalConfigV3: (input: GetOptimalConfigV3Input) => Effect.Effect<GetOptimalConfigV3Success, GetOptimalConfigV3Failure | BunnyClientError>
  readonly getOptimalSingleRegionConfigV3: (input: GetOptimalSingleRegionConfigV3Input) => Effect.Effect<GetOptimalSingleRegionConfigV3Success, GetOptimalSingleRegionConfigV3Failure | BunnyClientError>
  readonly getLimitsV3: () => Effect.Effect<GetLimitsV3Success, GetLimitsV3Failure | BunnyClientError>
  readonly getLiveDatabasesMetricsV3: (input: GetLiveDatabasesMetricsV3Input) => Effect.Effect<GetLiveDatabasesMetricsV3Success, GetLiveDatabasesMetricsV3Failure | BunnyClientError>
  readonly listDatabasesV3: (input: ListDatabasesV3Input) => Effect.Effect<ListDatabasesV3Success, ListDatabasesV3Failure | BunnyClientError>
  readonly createDatabaseV3: (input: CreateDatabaseV3Input) => Effect.Effect<CreateDatabaseV3Success, CreateDatabaseV3Failure | BunnyClientError>
  readonly getDatabaseV3: (input: GetDatabaseV3Input) => Effect.Effect<GetDatabaseV3Success, GetDatabaseV3Failure | BunnyClientError>
  readonly updateDatabaseV3: (input: UpdateDatabaseV3Input) => Effect.Effect<UpdateDatabaseV3Success, UpdateDatabaseV3Failure | BunnyClientError>
  readonly deleteDatabaseV3: (input: DeleteDatabaseV3Input) => Effect.Effect<DeleteDatabaseV3Success, DeleteDatabaseV3Failure | BunnyClientError>
  readonly getDatabaseUsageV3: (input: GetDatabaseUsageV3Input) => Effect.Effect<GetDatabaseUsageV3Success, GetDatabaseUsageV3Failure | BunnyClientError>
  readonly getActiveDatabasesUsageV3: () => Effect.Effect<GetActiveDatabasesUsageV3Success, GetActiveDatabasesUsageV3Failure | BunnyClientError>
  readonly getDatabaseStatisticsV3: (input: GetDatabaseStatisticsV3Input) => Effect.Effect<GetDatabaseStatisticsV3Success, GetDatabaseStatisticsV3Failure | BunnyClientError>
  readonly generateDatabaseTokenV3: (input: GenerateDatabaseTokenV3Input) => Effect.Effect<GenerateDatabaseTokenV3Success, GenerateDatabaseTokenV3Failure | BunnyClientError>
  readonly revokeDatabaseTokensV3: (input: RevokeDatabaseTokensV3Input) => Effect.Effect<RevokeDatabaseTokensV3Success, RevokeDatabaseTokensV3Failure | BunnyClientError>
}
/**
 * `BunnyDatabase` as an Effect service. Provide `BunnyDatabase.Default` (or
 * `BunnyDatabase.layer({ baseUrl })`) together with an `HttpClient` layer and
 * `BunnyCredentials`; every method is an Effect that fails with the
 * operation's typed `BunnyResponseError` or a `BunnyClientError`.
 */
export class BunnyDatabase extends Context.Tag("@bunny.net/api-client-effect-database/BunnyDatabase")<BunnyDatabase, BunnyDatabaseService>() {
  static readonly make = (options: ClientOptions = {}): Effect.Effect<BunnyDatabaseService, never, HttpClient.HttpClient | BunnyCredentials> =>
    Effect.gen(function* () {
      const ctx: ClientContext = {
        http: yield* HttpClient.HttpClient,
        credentials: yield* BunnyCredentials,
        options
      }
      return {
        listConfigV3: () => executeOperation(ctx, listConfigV3Operation, undefined),
        getOptimalConfigV3: (input) => executeOperation(ctx, getOptimalConfigV3Operation, input),
        getOptimalSingleRegionConfigV3: (input) => executeOperation(ctx, getOptimalSingleRegionConfigV3Operation, input),
        getLimitsV3: () => executeOperation(ctx, getLimitsV3Operation, undefined),
        getLiveDatabasesMetricsV3: (input) => executeOperation(ctx, getLiveDatabasesMetricsV3Operation, input),
        listDatabasesV3: (input) => executeOperation(ctx, listDatabasesV3Operation, input),
        createDatabaseV3: (input) => executeOperation(ctx, createDatabaseV3Operation, input),
        getDatabaseV3: (input) => executeOperation(ctx, getDatabaseV3Operation, input),
        updateDatabaseV3: (input) => executeOperation(ctx, updateDatabaseV3Operation, input),
        deleteDatabaseV3: (input) => executeOperation(ctx, deleteDatabaseV3Operation, input),
        getDatabaseUsageV3: (input) => executeOperation(ctx, getDatabaseUsageV3Operation, input),
        getActiveDatabasesUsageV3: () => executeOperation(ctx, getActiveDatabasesUsageV3Operation, undefined),
        getDatabaseStatisticsV3: (input) => executeOperation(ctx, getDatabaseStatisticsV3Operation, input),
        generateDatabaseTokenV3: (input) => executeOperation(ctx, generateDatabaseTokenV3Operation, input),
        revokeDatabaseTokensV3: (input) => executeOperation(ctx, revokeDatabaseTokensV3Operation, input),
      }
    })

  static readonly layer = (options: ClientOptions = {}): Layer.Layer<BunnyDatabase, never, HttpClient.HttpClient | BunnyCredentials> =>
    Layer.effect(BunnyDatabase, BunnyDatabase.make(options))

  /** The service with the spec's own server URL. */
  static readonly Default: Layer.Layer<BunnyDatabase, never, HttpClient.HttpClient | BunnyCredentials> = BunnyDatabase.layer()
}
