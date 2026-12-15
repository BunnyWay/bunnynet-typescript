import { Context, Effect, Layer, Schema } from "effect";
import { HttpClient } from "@effect/platform";
import { BunnyCredentials, executeOperation, type BunnyClientError, type ClientContext, type ClientOptions, type OperationDescriptor, type OperationFailure, type ResponseUnion, type SecurityScheme } from "@bunny.net/api-client-effect-runtime";
import * as Schemas from "./schemas.ts";

type SchemaType<S extends Schema.Schema.Any> = Schema.Schema.Type<S>;

export const securitySchemes = {
    "Scoped API Key": {"type":"apiKey","description":"A scoped API key with one of the permissions listed in the endpoint description.","name":"AccessKey","in":"header"} as SecurityScheme,
    AccessKey: {"type":"apiKey","description":"API Access Key authorization header","name":"AccessKey","in":"header"} as SecurityScheme,
    bearer: {"type":"apiKey","description":"Bearer token authorization header","name":"Authorization","in":"header"} as SecurityScheme
  } as const;
export const GetEdgeScriptCodeEndpointGetCodeInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type GetEdgeScriptCodeEndpointGetCodeInput = SchemaType<typeof GetEdgeScriptCodeEndpointGetCodeInput>;

export const GetEdgeScriptCodeEndpointGetCodeResponseStatus200 = Schemas.EdgeScriptCodeModel;
export const GetEdgeScriptCodeEndpointGetCodeResponseStatus401 = Schema.Unknown;
export const GetEdgeScriptCodeEndpointGetCodeResponseStatus404 = Schema.Unknown;
export const GetEdgeScriptCodeEndpointGetCodeResponseStatus500 = Schema.Unknown;
const GetEdgeScriptCodeEndpointGetCodeSuccessSchemas = {
    "200": { schema: GetEdgeScriptCodeEndpointGetCodeResponseStatus200, kind: "json" },
  } as const;
const GetEdgeScriptCodeEndpointGetCodeErrorSchemas = {
    "401": { schema: GetEdgeScriptCodeEndpointGetCodeResponseStatus401, kind: "empty" },
    "404": { schema: GetEdgeScriptCodeEndpointGetCodeResponseStatus404, kind: "empty" },
    "500": { schema: GetEdgeScriptCodeEndpointGetCodeResponseStatus500, kind: "empty" },
  } as const;

export type GetEdgeScriptCodeEndpointGetCodeSuccess = ResponseUnion<typeof GetEdgeScriptCodeEndpointGetCodeSuccessSchemas>;
export type GetEdgeScriptCodeEndpointGetCodeError = ResponseUnion<typeof GetEdgeScriptCodeEndpointGetCodeErrorSchemas>;
export type GetEdgeScriptCodeEndpointGetCodeResponse = GetEdgeScriptCodeEndpointGetCodeSuccess | GetEdgeScriptCodeEndpointGetCodeError;
export type GetEdgeScriptCodeEndpointGetCodeFailure = OperationFailure<typeof GetEdgeScriptCodeEndpointGetCodeErrorSchemas>;

const getEdgeScriptCodeEndpointGetCodeOperation: OperationDescriptor<typeof GetEdgeScriptCodeEndpointGetCodeSuccessSchemas, typeof GetEdgeScriptCodeEndpointGetCodeErrorSchemas> = {
    name: "getEdgeScriptCodeEndpointGetCode",
    method: "GET",
    path: "/compute/script/{id}/code",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetEdgeScriptCodeEndpointGetCodeInput,
    success: GetEdgeScriptCodeEndpointGetCodeSuccessSchemas,
    error: GetEdgeScriptCodeEndpointGetCodeErrorSchemas,
  };
export const UploadEdgeScriptCodeEndpointSetCodeInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.UpdateEdgeScriptCodeModel
  });

export type UploadEdgeScriptCodeEndpointSetCodeInput = SchemaType<typeof UploadEdgeScriptCodeEndpointSetCodeInput>;

export const UploadEdgeScriptCodeEndpointSetCodeResponseStatus204 = Schema.Undefined;
export const UploadEdgeScriptCodeEndpointSetCodeResponseStatus401 = Schema.Unknown;
export const UploadEdgeScriptCodeEndpointSetCodeResponseStatus404 = Schema.Unknown;
export const UploadEdgeScriptCodeEndpointSetCodeResponseStatus500 = Schema.Unknown;
const UploadEdgeScriptCodeEndpointSetCodeSuccessSchemas = {
    "204": { schema: UploadEdgeScriptCodeEndpointSetCodeResponseStatus204, kind: "empty" },
  } as const;
const UploadEdgeScriptCodeEndpointSetCodeErrorSchemas = {
    "401": { schema: UploadEdgeScriptCodeEndpointSetCodeResponseStatus401, kind: "empty" },
    "404": { schema: UploadEdgeScriptCodeEndpointSetCodeResponseStatus404, kind: "empty" },
    "500": { schema: UploadEdgeScriptCodeEndpointSetCodeResponseStatus500, kind: "empty" },
  } as const;

export type UploadEdgeScriptCodeEndpointSetCodeSuccess = ResponseUnion<typeof UploadEdgeScriptCodeEndpointSetCodeSuccessSchemas>;
export type UploadEdgeScriptCodeEndpointSetCodeError = ResponseUnion<typeof UploadEdgeScriptCodeEndpointSetCodeErrorSchemas>;
export type UploadEdgeScriptCodeEndpointSetCodeResponse = UploadEdgeScriptCodeEndpointSetCodeSuccess | UploadEdgeScriptCodeEndpointSetCodeError;
export type UploadEdgeScriptCodeEndpointSetCodeFailure = OperationFailure<typeof UploadEdgeScriptCodeEndpointSetCodeErrorSchemas>;

const uploadEdgeScriptCodeEndpointSetCodeOperation: OperationDescriptor<typeof UploadEdgeScriptCodeEndpointSetCodeSuccessSchemas, typeof UploadEdgeScriptCodeEndpointSetCodeErrorSchemas> = {
    name: "uploadEdgeScriptCodeEndpointSetCode",
    method: "POST",
    path: "/compute/script/{id}/code",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: UploadEdgeScriptCodeEndpointSetCodeInput,
    contentType: "application/json",
    success: UploadEdgeScriptCodeEndpointSetCodeSuccessSchemas,
    error: UploadEdgeScriptCodeEndpointSetCodeErrorSchemas,
  };
export const GetEdgeScriptByIdEndpointGetEdgeScriptByIdInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type GetEdgeScriptByIdEndpointGetEdgeScriptByIdInput = SchemaType<typeof GetEdgeScriptByIdEndpointGetEdgeScriptByIdInput>;

export const GetEdgeScriptByIdEndpointGetEdgeScriptByIdResponseStatus200 = Schemas.EdgeScriptModel;
export const GetEdgeScriptByIdEndpointGetEdgeScriptByIdResponseStatus401 = Schema.Unknown;
export const GetEdgeScriptByIdEndpointGetEdgeScriptByIdResponseStatus404 = Schema.Unknown;
export const GetEdgeScriptByIdEndpointGetEdgeScriptByIdResponseStatus500 = Schema.Unknown;
const GetEdgeScriptByIdEndpointGetEdgeScriptByIdSuccessSchemas = {
    "200": { schema: GetEdgeScriptByIdEndpointGetEdgeScriptByIdResponseStatus200, kind: "json" },
  } as const;
const GetEdgeScriptByIdEndpointGetEdgeScriptByIdErrorSchemas = {
    "401": { schema: GetEdgeScriptByIdEndpointGetEdgeScriptByIdResponseStatus401, kind: "empty" },
    "404": { schema: GetEdgeScriptByIdEndpointGetEdgeScriptByIdResponseStatus404, kind: "empty" },
    "500": { schema: GetEdgeScriptByIdEndpointGetEdgeScriptByIdResponseStatus500, kind: "empty" },
  } as const;

export type GetEdgeScriptByIdEndpointGetEdgeScriptByIdSuccess = ResponseUnion<typeof GetEdgeScriptByIdEndpointGetEdgeScriptByIdSuccessSchemas>;
export type GetEdgeScriptByIdEndpointGetEdgeScriptByIdError = ResponseUnion<typeof GetEdgeScriptByIdEndpointGetEdgeScriptByIdErrorSchemas>;
export type GetEdgeScriptByIdEndpointGetEdgeScriptByIdResponse = GetEdgeScriptByIdEndpointGetEdgeScriptByIdSuccess | GetEdgeScriptByIdEndpointGetEdgeScriptByIdError;
export type GetEdgeScriptByIdEndpointGetEdgeScriptByIdFailure = OperationFailure<typeof GetEdgeScriptByIdEndpointGetEdgeScriptByIdErrorSchemas>;

const getEdgeScriptByIdEndpointGetEdgeScriptByIdOperation: OperationDescriptor<typeof GetEdgeScriptByIdEndpointGetEdgeScriptByIdSuccessSchemas, typeof GetEdgeScriptByIdEndpointGetEdgeScriptByIdErrorSchemas> = {
    name: "getEdgeScriptByIdEndpointGetEdgeScriptById",
    method: "GET",
    path: "/compute/script/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetEdgeScriptByIdEndpointGetEdgeScriptByIdInput,
    success: GetEdgeScriptByIdEndpointGetEdgeScriptByIdSuccessSchemas,
    error: GetEdgeScriptByIdEndpointGetEdgeScriptByIdErrorSchemas,
  };
export const UpdateEdgeScriptEndpointUpdateInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.UpdateEdgeScriptModel
  });

export type UpdateEdgeScriptEndpointUpdateInput = SchemaType<typeof UpdateEdgeScriptEndpointUpdateInput>;

export const UpdateEdgeScriptEndpointUpdateResponseStatus200 = Schemas.EdgeScriptModel;
export const UpdateEdgeScriptEndpointUpdateResponseStatus400 = Schemas.ApiErrorData;
export const UpdateEdgeScriptEndpointUpdateResponseStatus401 = Schema.Unknown;
export const UpdateEdgeScriptEndpointUpdateResponseStatus403 = Schemas.ApiErrorData;
export const UpdateEdgeScriptEndpointUpdateResponseStatus404 = Schema.Unknown;
export const UpdateEdgeScriptEndpointUpdateResponseStatus409 = Schemas.ApiErrorData;
export const UpdateEdgeScriptEndpointUpdateResponseStatus500 = Schema.Unknown;
const UpdateEdgeScriptEndpointUpdateSuccessSchemas = {
    "200": { schema: UpdateEdgeScriptEndpointUpdateResponseStatus200, kind: "json" },
  } as const;
const UpdateEdgeScriptEndpointUpdateErrorSchemas = {
    "400": { schema: UpdateEdgeScriptEndpointUpdateResponseStatus400, kind: "json" },
    "401": { schema: UpdateEdgeScriptEndpointUpdateResponseStatus401, kind: "empty" },
    "403": { schema: UpdateEdgeScriptEndpointUpdateResponseStatus403, kind: "json" },
    "404": { schema: UpdateEdgeScriptEndpointUpdateResponseStatus404, kind: "empty" },
    "409": { schema: UpdateEdgeScriptEndpointUpdateResponseStatus409, kind: "json" },
    "500": { schema: UpdateEdgeScriptEndpointUpdateResponseStatus500, kind: "empty" },
  } as const;

export type UpdateEdgeScriptEndpointUpdateSuccess = ResponseUnion<typeof UpdateEdgeScriptEndpointUpdateSuccessSchemas>;
export type UpdateEdgeScriptEndpointUpdateError = ResponseUnion<typeof UpdateEdgeScriptEndpointUpdateErrorSchemas>;
export type UpdateEdgeScriptEndpointUpdateResponse = UpdateEdgeScriptEndpointUpdateSuccess | UpdateEdgeScriptEndpointUpdateError;
export type UpdateEdgeScriptEndpointUpdateFailure = OperationFailure<typeof UpdateEdgeScriptEndpointUpdateErrorSchemas>;

const updateEdgeScriptEndpointUpdateOperation: OperationDescriptor<typeof UpdateEdgeScriptEndpointUpdateSuccessSchemas, typeof UpdateEdgeScriptEndpointUpdateErrorSchemas> = {
    name: "updateEdgeScriptEndpointUpdate",
    method: "POST",
    path: "/compute/script/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: UpdateEdgeScriptEndpointUpdateInput,
    contentType: "application/json",
    success: UpdateEdgeScriptEndpointUpdateSuccessSchemas,
    error: UpdateEdgeScriptEndpointUpdateErrorSchemas,
  };
export const DeleteEdgeScriptEndpointDeleteInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      deleteLinkedPullZones: Schema.optional(Schema.Boolean)
    }))
  });

export type DeleteEdgeScriptEndpointDeleteInput = SchemaType<typeof DeleteEdgeScriptEndpointDeleteInput>;

export const DeleteEdgeScriptEndpointDeleteResponseStatus204 = Schema.Undefined;
export const DeleteEdgeScriptEndpointDeleteResponseStatus400 = Schemas.ApiErrorData;
export const DeleteEdgeScriptEndpointDeleteResponseStatus401 = Schema.Unknown;
export const DeleteEdgeScriptEndpointDeleteResponseStatus404 = Schema.Unknown;
export const DeleteEdgeScriptEndpointDeleteResponseStatus500 = Schema.Unknown;
const DeleteEdgeScriptEndpointDeleteSuccessSchemas = {
    "204": { schema: DeleteEdgeScriptEndpointDeleteResponseStatus204, kind: "empty" },
  } as const;
const DeleteEdgeScriptEndpointDeleteErrorSchemas = {
    "400": { schema: DeleteEdgeScriptEndpointDeleteResponseStatus400, kind: "json" },
    "401": { schema: DeleteEdgeScriptEndpointDeleteResponseStatus401, kind: "empty" },
    "404": { schema: DeleteEdgeScriptEndpointDeleteResponseStatus404, kind: "empty" },
    "500": { schema: DeleteEdgeScriptEndpointDeleteResponseStatus500, kind: "empty" },
  } as const;

export type DeleteEdgeScriptEndpointDeleteSuccess = ResponseUnion<typeof DeleteEdgeScriptEndpointDeleteSuccessSchemas>;
export type DeleteEdgeScriptEndpointDeleteError = ResponseUnion<typeof DeleteEdgeScriptEndpointDeleteErrorSchemas>;
export type DeleteEdgeScriptEndpointDeleteResponse = DeleteEdgeScriptEndpointDeleteSuccess | DeleteEdgeScriptEndpointDeleteError;
export type DeleteEdgeScriptEndpointDeleteFailure = OperationFailure<typeof DeleteEdgeScriptEndpointDeleteErrorSchemas>;

const deleteEdgeScriptEndpointDeleteOperation: OperationDescriptor<typeof DeleteEdgeScriptEndpointDeleteSuccessSchemas, typeof DeleteEdgeScriptEndpointDeleteErrorSchemas> = {
    name: "deleteEdgeScriptEndpointDelete",
    method: "DELETE",
    path: "/compute/script/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeleteEdgeScriptEndpointDeleteInput,
    success: DeleteEdgeScriptEndpointDeleteSuccessSchemas,
    error: DeleteEdgeScriptEndpointDeleteErrorSchemas,
  };
export const DisconnectEdgeScriptIntegrationEndpointDisconnectInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type DisconnectEdgeScriptIntegrationEndpointDisconnectInput = SchemaType<typeof DisconnectEdgeScriptIntegrationEndpointDisconnectInput>;

export const DisconnectEdgeScriptIntegrationEndpointDisconnectResponseStatus204 = Schema.Undefined;
export const DisconnectEdgeScriptIntegrationEndpointDisconnectResponseStatus400 = Schemas.ApiErrorData;
export const DisconnectEdgeScriptIntegrationEndpointDisconnectResponseStatus401 = Schema.Unknown;
export const DisconnectEdgeScriptIntegrationEndpointDisconnectResponseStatus404 = Schema.Unknown;
export const DisconnectEdgeScriptIntegrationEndpointDisconnectResponseStatus409 = Schemas.ApiErrorData;
export const DisconnectEdgeScriptIntegrationEndpointDisconnectResponseStatus500 = Schema.Unknown;
const DisconnectEdgeScriptIntegrationEndpointDisconnectSuccessSchemas = {
    "204": { schema: DisconnectEdgeScriptIntegrationEndpointDisconnectResponseStatus204, kind: "empty" },
  } as const;
const DisconnectEdgeScriptIntegrationEndpointDisconnectErrorSchemas = {
    "400": { schema: DisconnectEdgeScriptIntegrationEndpointDisconnectResponseStatus400, kind: "json" },
    "401": { schema: DisconnectEdgeScriptIntegrationEndpointDisconnectResponseStatus401, kind: "empty" },
    "404": { schema: DisconnectEdgeScriptIntegrationEndpointDisconnectResponseStatus404, kind: "empty" },
    "409": { schema: DisconnectEdgeScriptIntegrationEndpointDisconnectResponseStatus409, kind: "json" },
    "500": { schema: DisconnectEdgeScriptIntegrationEndpointDisconnectResponseStatus500, kind: "empty" },
  } as const;

export type DisconnectEdgeScriptIntegrationEndpointDisconnectSuccess = ResponseUnion<typeof DisconnectEdgeScriptIntegrationEndpointDisconnectSuccessSchemas>;
export type DisconnectEdgeScriptIntegrationEndpointDisconnectError = ResponseUnion<typeof DisconnectEdgeScriptIntegrationEndpointDisconnectErrorSchemas>;
export type DisconnectEdgeScriptIntegrationEndpointDisconnectResponse = DisconnectEdgeScriptIntegrationEndpointDisconnectSuccess | DisconnectEdgeScriptIntegrationEndpointDisconnectError;
export type DisconnectEdgeScriptIntegrationEndpointDisconnectFailure = OperationFailure<typeof DisconnectEdgeScriptIntegrationEndpointDisconnectErrorSchemas>;

const disconnectEdgeScriptIntegrationEndpointDisconnectOperation: OperationDescriptor<typeof DisconnectEdgeScriptIntegrationEndpointDisconnectSuccessSchemas, typeof DisconnectEdgeScriptIntegrationEndpointDisconnectErrorSchemas> = {
    name: "disconnectEdgeScriptIntegrationEndpointDisconnect",
    method: "DELETE",
    path: "/compute/script/{id}/integration",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DisconnectEdgeScriptIntegrationEndpointDisconnectInput,
    success: DisconnectEdgeScriptIntegrationEndpointDisconnectSuccessSchemas,
    error: DisconnectEdgeScriptIntegrationEndpointDisconnectErrorSchemas,
  };
export const EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      dateFrom: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      dateTo: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      loadLatest: Schema.optional(Schema.Boolean),
      hourly: Schema.optional(Schema.Boolean)
    }))
  });

export type EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointInput = SchemaType<typeof EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointInput>;

export const EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointResponseStatus200 = Schemas.EdgeScriptStatisticsModel;
export const EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointResponseStatus401 = Schema.Unknown;
export const EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointResponseStatus404 = Schema.Unknown;
export const EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointResponseStatus500 = Schema.Unknown;
const EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointSuccessSchemas = {
    "200": { schema: EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointResponseStatus200, kind: "json" },
  } as const;
const EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointErrorSchemas = {
    "401": { schema: EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointResponseStatus401, kind: "empty" },
    "404": { schema: EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointResponseStatus404, kind: "empty" },
    "500": { schema: EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointResponseStatus500, kind: "empty" },
  } as const;

export type EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointSuccess = ResponseUnion<typeof EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointSuccessSchemas>;
export type EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointError = ResponseUnion<typeof EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointErrorSchemas>;
export type EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointResponse = EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointSuccess | EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointError;
export type EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointFailure = OperationFailure<typeof EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointErrorSchemas>;

const edgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointOperation: OperationDescriptor<typeof EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointSuccessSchemas, typeof EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointErrorSchemas> = {
    name: "edgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpoint",
    method: "GET",
    path: "/compute/script/{id}/statistics",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointInput,
    success: EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointSuccessSchemas,
    error: EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointErrorSchemas,
  };
export const ListEdgeScriptsEndpointListEdgeScriptsByAccountInput = Schema.Struct({
    query: Schema.optional(Schema.Struct({
      type: Schema.optional(Schema.NullOr(Schema.Array(Schemas.EdgeScriptTypes2))),
      page: Schema.optional(Schema.Number.pipe(Schema.int())),
      perPage: Schema.optional(Schema.Number.pipe(Schema.int())),
      search: Schema.optional(Schema.NullOr(Schema.String)),
      includeLinkedPullzones: Schema.optional(Schema.Boolean),
      integrationId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int())))
    }))
  });

export type ListEdgeScriptsEndpointListEdgeScriptsByAccountInput = SchemaType<typeof ListEdgeScriptsEndpointListEdgeScriptsByAccountInput>;

export const ListEdgeScriptsEndpointListEdgeScriptsByAccountResponseStatus200 = Schemas.PaginationListModelOfEdgeScriptModel;
export const ListEdgeScriptsEndpointListEdgeScriptsByAccountResponseStatus401 = Schema.Unknown;
export const ListEdgeScriptsEndpointListEdgeScriptsByAccountResponseStatus500 = Schema.Unknown;
const ListEdgeScriptsEndpointListEdgeScriptsByAccountSuccessSchemas = {
    "200": { schema: ListEdgeScriptsEndpointListEdgeScriptsByAccountResponseStatus200, kind: "json" },
  } as const;
const ListEdgeScriptsEndpointListEdgeScriptsByAccountErrorSchemas = {
    "401": { schema: ListEdgeScriptsEndpointListEdgeScriptsByAccountResponseStatus401, kind: "empty" },
    "500": { schema: ListEdgeScriptsEndpointListEdgeScriptsByAccountResponseStatus500, kind: "empty" },
  } as const;

export type ListEdgeScriptsEndpointListEdgeScriptsByAccountSuccess = ResponseUnion<typeof ListEdgeScriptsEndpointListEdgeScriptsByAccountSuccessSchemas>;
export type ListEdgeScriptsEndpointListEdgeScriptsByAccountError = ResponseUnion<typeof ListEdgeScriptsEndpointListEdgeScriptsByAccountErrorSchemas>;
export type ListEdgeScriptsEndpointListEdgeScriptsByAccountResponse = ListEdgeScriptsEndpointListEdgeScriptsByAccountSuccess | ListEdgeScriptsEndpointListEdgeScriptsByAccountError;
export type ListEdgeScriptsEndpointListEdgeScriptsByAccountFailure = OperationFailure<typeof ListEdgeScriptsEndpointListEdgeScriptsByAccountErrorSchemas>;

const listEdgeScriptsEndpointListEdgeScriptsByAccountOperation: OperationDescriptor<typeof ListEdgeScriptsEndpointListEdgeScriptsByAccountSuccessSchemas, typeof ListEdgeScriptsEndpointListEdgeScriptsByAccountErrorSchemas> = {
    name: "listEdgeScriptsEndpointListEdgeScriptsByAccount",
    method: "GET",
    path: "/compute/script",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ListEdgeScriptsEndpointListEdgeScriptsByAccountInput,
    success: ListEdgeScriptsEndpointListEdgeScriptsByAccountSuccessSchemas,
    error: ListEdgeScriptsEndpointListEdgeScriptsByAccountErrorSchemas,
  };
export const CreateEdgeScriptEndpointAddScriptInput = Schema.Struct({
    body: Schemas.AddEdgeScriptModel
  });

export type CreateEdgeScriptEndpointAddScriptInput = SchemaType<typeof CreateEdgeScriptEndpointAddScriptInput>;

export const CreateEdgeScriptEndpointAddScriptResponseStatus201 = Schemas.EdgeScriptModel;
export const CreateEdgeScriptEndpointAddScriptResponseStatus400 = Schemas.ApiErrorData;
export const CreateEdgeScriptEndpointAddScriptResponseStatus401 = Schema.Unknown;
export const CreateEdgeScriptEndpointAddScriptResponseStatus500 = Schema.Unknown;
const CreateEdgeScriptEndpointAddScriptSuccessSchemas = {
    "201": { schema: CreateEdgeScriptEndpointAddScriptResponseStatus201, kind: "json" },
  } as const;
const CreateEdgeScriptEndpointAddScriptErrorSchemas = {
    "400": { schema: CreateEdgeScriptEndpointAddScriptResponseStatus400, kind: "json" },
    "401": { schema: CreateEdgeScriptEndpointAddScriptResponseStatus401, kind: "empty" },
    "500": { schema: CreateEdgeScriptEndpointAddScriptResponseStatus500, kind: "empty" },
  } as const;

export type CreateEdgeScriptEndpointAddScriptSuccess = ResponseUnion<typeof CreateEdgeScriptEndpointAddScriptSuccessSchemas>;
export type CreateEdgeScriptEndpointAddScriptError = ResponseUnion<typeof CreateEdgeScriptEndpointAddScriptErrorSchemas>;
export type CreateEdgeScriptEndpointAddScriptResponse = CreateEdgeScriptEndpointAddScriptSuccess | CreateEdgeScriptEndpointAddScriptError;
export type CreateEdgeScriptEndpointAddScriptFailure = OperationFailure<typeof CreateEdgeScriptEndpointAddScriptErrorSchemas>;

const createEdgeScriptEndpointAddScriptOperation: OperationDescriptor<typeof CreateEdgeScriptEndpointAddScriptSuccessSchemas, typeof CreateEdgeScriptEndpointAddScriptErrorSchemas> = {
    name: "createEdgeScriptEndpointAddScript",
    method: "POST",
    path: "/compute/script",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: CreateEdgeScriptEndpointAddScriptInput,
    contentType: "application/json",
    success: CreateEdgeScriptEndpointAddScriptSuccessSchemas,
    error: CreateEdgeScriptEndpointAddScriptErrorSchemas,
  };
export const RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyInput = SchemaType<typeof RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyInput>;

export const RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyResponseStatus204 = Schema.Undefined;
export const RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyResponseStatus401 = Schema.Unknown;
export const RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyResponseStatus404 = Schema.Unknown;
export const RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyResponseStatus500 = Schema.Unknown;
const RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeySuccessSchemas = {
    "204": { schema: RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyResponseStatus204, kind: "empty" },
  } as const;
const RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyErrorSchemas = {
    "401": { schema: RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyResponseStatus401, kind: "empty" },
    "404": { schema: RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyResponseStatus404, kind: "empty" },
    "500": { schema: RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyResponseStatus500, kind: "empty" },
  } as const;

export type RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeySuccess = ResponseUnion<typeof RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeySuccessSchemas>;
export type RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyError = ResponseUnion<typeof RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyErrorSchemas>;
export type RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyResponse = RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeySuccess | RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyError;
export type RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyFailure = OperationFailure<typeof RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyErrorSchemas>;

const rotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyOperation: OperationDescriptor<typeof RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeySuccessSchemas, typeof RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyErrorSchemas> = {
    name: "rotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKey",
    method: "POST",
    path: "/compute/script/{id}/deploymentKey/rotate",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyInput,
    success: RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeySuccessSchemas,
    error: RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyErrorSchemas,
  };
export const AddEdgeScriptVariableEndpointAddEdgeScriptVariableInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.AddEdgeScriptVariableModel
  });

export type AddEdgeScriptVariableEndpointAddEdgeScriptVariableInput = SchemaType<typeof AddEdgeScriptVariableEndpointAddEdgeScriptVariableInput>;

export const AddEdgeScriptVariableEndpointAddEdgeScriptVariableResponseStatus200 = Schemas.EdgeScriptVariableModel;
export const AddEdgeScriptVariableEndpointAddEdgeScriptVariableResponseStatus401 = Schema.Unknown;
export const AddEdgeScriptVariableEndpointAddEdgeScriptVariableResponseStatus404 = Schema.Unknown;
export const AddEdgeScriptVariableEndpointAddEdgeScriptVariableResponseStatus500 = Schema.Unknown;
const AddEdgeScriptVariableEndpointAddEdgeScriptVariableSuccessSchemas = {
    "200": { schema: AddEdgeScriptVariableEndpointAddEdgeScriptVariableResponseStatus200, kind: "json" },
  } as const;
const AddEdgeScriptVariableEndpointAddEdgeScriptVariableErrorSchemas = {
    "401": { schema: AddEdgeScriptVariableEndpointAddEdgeScriptVariableResponseStatus401, kind: "empty" },
    "404": { schema: AddEdgeScriptVariableEndpointAddEdgeScriptVariableResponseStatus404, kind: "empty" },
    "500": { schema: AddEdgeScriptVariableEndpointAddEdgeScriptVariableResponseStatus500, kind: "empty" },
  } as const;

export type AddEdgeScriptVariableEndpointAddEdgeScriptVariableSuccess = ResponseUnion<typeof AddEdgeScriptVariableEndpointAddEdgeScriptVariableSuccessSchemas>;
export type AddEdgeScriptVariableEndpointAddEdgeScriptVariableError = ResponseUnion<typeof AddEdgeScriptVariableEndpointAddEdgeScriptVariableErrorSchemas>;
export type AddEdgeScriptVariableEndpointAddEdgeScriptVariableResponse = AddEdgeScriptVariableEndpointAddEdgeScriptVariableSuccess | AddEdgeScriptVariableEndpointAddEdgeScriptVariableError;
export type AddEdgeScriptVariableEndpointAddEdgeScriptVariableFailure = OperationFailure<typeof AddEdgeScriptVariableEndpointAddEdgeScriptVariableErrorSchemas>;

const addEdgeScriptVariableEndpointAddEdgeScriptVariableOperation: OperationDescriptor<typeof AddEdgeScriptVariableEndpointAddEdgeScriptVariableSuccessSchemas, typeof AddEdgeScriptVariableEndpointAddEdgeScriptVariableErrorSchemas> = {
    name: "addEdgeScriptVariableEndpointAddEdgeScriptVariable",
    method: "POST",
    path: "/compute/script/{id}/variables/add",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: AddEdgeScriptVariableEndpointAddEdgeScriptVariableInput,
    contentType: "application/json",
    success: AddEdgeScriptVariableEndpointAddEdgeScriptVariableSuccessSchemas,
    error: AddEdgeScriptVariableEndpointAddEdgeScriptVariableErrorSchemas,
  };
export const GetEdgeScriptVariableEndpointGetVariableInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int()),
      variableId: Schema.Number.pipe(Schema.int())
    })
  });

export type GetEdgeScriptVariableEndpointGetVariableInput = SchemaType<typeof GetEdgeScriptVariableEndpointGetVariableInput>;

export const GetEdgeScriptVariableEndpointGetVariableResponseStatus200 = Schemas.EdgeScriptVariableModel;
export const GetEdgeScriptVariableEndpointGetVariableResponseStatus401 = Schema.Unknown;
export const GetEdgeScriptVariableEndpointGetVariableResponseStatus404 = Schema.Unknown;
export const GetEdgeScriptVariableEndpointGetVariableResponseStatus500 = Schema.Unknown;
const GetEdgeScriptVariableEndpointGetVariableSuccessSchemas = {
    "200": { schema: GetEdgeScriptVariableEndpointGetVariableResponseStatus200, kind: "json" },
  } as const;
const GetEdgeScriptVariableEndpointGetVariableErrorSchemas = {
    "401": { schema: GetEdgeScriptVariableEndpointGetVariableResponseStatus401, kind: "empty" },
    "404": { schema: GetEdgeScriptVariableEndpointGetVariableResponseStatus404, kind: "empty" },
    "500": { schema: GetEdgeScriptVariableEndpointGetVariableResponseStatus500, kind: "empty" },
  } as const;

export type GetEdgeScriptVariableEndpointGetVariableSuccess = ResponseUnion<typeof GetEdgeScriptVariableEndpointGetVariableSuccessSchemas>;
export type GetEdgeScriptVariableEndpointGetVariableError = ResponseUnion<typeof GetEdgeScriptVariableEndpointGetVariableErrorSchemas>;
export type GetEdgeScriptVariableEndpointGetVariableResponse = GetEdgeScriptVariableEndpointGetVariableSuccess | GetEdgeScriptVariableEndpointGetVariableError;
export type GetEdgeScriptVariableEndpointGetVariableFailure = OperationFailure<typeof GetEdgeScriptVariableEndpointGetVariableErrorSchemas>;

const getEdgeScriptVariableEndpointGetVariableOperation: OperationDescriptor<typeof GetEdgeScriptVariableEndpointGetVariableSuccessSchemas, typeof GetEdgeScriptVariableEndpointGetVariableErrorSchemas> = {
    name: "getEdgeScriptVariableEndpointGetVariable",
    method: "GET",
    path: "/compute/script/{id}/variables/{variableId}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetEdgeScriptVariableEndpointGetVariableInput,
    success: GetEdgeScriptVariableEndpointGetVariableSuccessSchemas,
    error: GetEdgeScriptVariableEndpointGetVariableErrorSchemas,
  };
export const UpdateEdgeScriptVariableEndpointUpdateVariableInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int()),
      variableId: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.UpdateEdgeScriptVariableModel
  });

export type UpdateEdgeScriptVariableEndpointUpdateVariableInput = SchemaType<typeof UpdateEdgeScriptVariableEndpointUpdateVariableInput>;

export const UpdateEdgeScriptVariableEndpointUpdateVariableResponseStatus200 = Schemas.EdgeScriptVariableModel;
export const UpdateEdgeScriptVariableEndpointUpdateVariableResponseStatus401 = Schema.Unknown;
export const UpdateEdgeScriptVariableEndpointUpdateVariableResponseStatus404 = Schema.Unknown;
export const UpdateEdgeScriptVariableEndpointUpdateVariableResponseStatus500 = Schema.Unknown;
const UpdateEdgeScriptVariableEndpointUpdateVariableSuccessSchemas = {
    "200": { schema: UpdateEdgeScriptVariableEndpointUpdateVariableResponseStatus200, kind: "json" },
  } as const;
const UpdateEdgeScriptVariableEndpointUpdateVariableErrorSchemas = {
    "401": { schema: UpdateEdgeScriptVariableEndpointUpdateVariableResponseStatus401, kind: "empty" },
    "404": { schema: UpdateEdgeScriptVariableEndpointUpdateVariableResponseStatus404, kind: "empty" },
    "500": { schema: UpdateEdgeScriptVariableEndpointUpdateVariableResponseStatus500, kind: "empty" },
  } as const;

export type UpdateEdgeScriptVariableEndpointUpdateVariableSuccess = ResponseUnion<typeof UpdateEdgeScriptVariableEndpointUpdateVariableSuccessSchemas>;
export type UpdateEdgeScriptVariableEndpointUpdateVariableError = ResponseUnion<typeof UpdateEdgeScriptVariableEndpointUpdateVariableErrorSchemas>;
export type UpdateEdgeScriptVariableEndpointUpdateVariableResponse = UpdateEdgeScriptVariableEndpointUpdateVariableSuccess | UpdateEdgeScriptVariableEndpointUpdateVariableError;
export type UpdateEdgeScriptVariableEndpointUpdateVariableFailure = OperationFailure<typeof UpdateEdgeScriptVariableEndpointUpdateVariableErrorSchemas>;

const updateEdgeScriptVariableEndpointUpdateVariableOperation: OperationDescriptor<typeof UpdateEdgeScriptVariableEndpointUpdateVariableSuccessSchemas, typeof UpdateEdgeScriptVariableEndpointUpdateVariableErrorSchemas> = {
    name: "updateEdgeScriptVariableEndpointUpdateVariable",
    method: "POST",
    path: "/compute/script/{id}/variables/{variableId}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: UpdateEdgeScriptVariableEndpointUpdateVariableInput,
    contentType: "application/json",
    success: UpdateEdgeScriptVariableEndpointUpdateVariableSuccessSchemas,
    error: UpdateEdgeScriptVariableEndpointUpdateVariableErrorSchemas,
  };
export const DeleteEdgeScriptVariableEndpointDeleteVariableInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int()),
      variableId: Schema.Number.pipe(Schema.int())
    })
  });

export type DeleteEdgeScriptVariableEndpointDeleteVariableInput = SchemaType<typeof DeleteEdgeScriptVariableEndpointDeleteVariableInput>;

export const DeleteEdgeScriptVariableEndpointDeleteVariableResponseStatus204 = Schema.Undefined;
export const DeleteEdgeScriptVariableEndpointDeleteVariableResponseStatus400 = Schemas.ApiErrorData;
export const DeleteEdgeScriptVariableEndpointDeleteVariableResponseStatus401 = Schema.Unknown;
export const DeleteEdgeScriptVariableEndpointDeleteVariableResponseStatus404 = Schema.Unknown;
export const DeleteEdgeScriptVariableEndpointDeleteVariableResponseStatus500 = Schema.Unknown;
const DeleteEdgeScriptVariableEndpointDeleteVariableSuccessSchemas = {
    "204": { schema: DeleteEdgeScriptVariableEndpointDeleteVariableResponseStatus204, kind: "empty" },
  } as const;
const DeleteEdgeScriptVariableEndpointDeleteVariableErrorSchemas = {
    "400": { schema: DeleteEdgeScriptVariableEndpointDeleteVariableResponseStatus400, kind: "json" },
    "401": { schema: DeleteEdgeScriptVariableEndpointDeleteVariableResponseStatus401, kind: "empty" },
    "404": { schema: DeleteEdgeScriptVariableEndpointDeleteVariableResponseStatus404, kind: "empty" },
    "500": { schema: DeleteEdgeScriptVariableEndpointDeleteVariableResponseStatus500, kind: "empty" },
  } as const;

export type DeleteEdgeScriptVariableEndpointDeleteVariableSuccess = ResponseUnion<typeof DeleteEdgeScriptVariableEndpointDeleteVariableSuccessSchemas>;
export type DeleteEdgeScriptVariableEndpointDeleteVariableError = ResponseUnion<typeof DeleteEdgeScriptVariableEndpointDeleteVariableErrorSchemas>;
export type DeleteEdgeScriptVariableEndpointDeleteVariableResponse = DeleteEdgeScriptVariableEndpointDeleteVariableSuccess | DeleteEdgeScriptVariableEndpointDeleteVariableError;
export type DeleteEdgeScriptVariableEndpointDeleteVariableFailure = OperationFailure<typeof DeleteEdgeScriptVariableEndpointDeleteVariableErrorSchemas>;

const deleteEdgeScriptVariableEndpointDeleteVariableOperation: OperationDescriptor<typeof DeleteEdgeScriptVariableEndpointDeleteVariableSuccessSchemas, typeof DeleteEdgeScriptVariableEndpointDeleteVariableErrorSchemas> = {
    name: "deleteEdgeScriptVariableEndpointDeleteVariable",
    method: "DELETE",
    path: "/compute/script/{id}/variables/{variableId}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeleteEdgeScriptVariableEndpointDeleteVariableInput,
    success: DeleteEdgeScriptVariableEndpointDeleteVariableSuccessSchemas,
    error: DeleteEdgeScriptVariableEndpointDeleteVariableErrorSchemas,
  };
export const UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.UpsertEdgeScriptVariableModel
  });

export type UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableInput = SchemaType<typeof UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableInput>;

export const UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableResponseStatus200 = Schemas.EdgeScriptVariableModel;
export const UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableResponseStatus204 = Schema.Undefined;
export const UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableResponseStatus401 = Schema.Unknown;
export const UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableResponseStatus404 = Schema.Unknown;
export const UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableResponseStatus500 = Schema.Unknown;
const UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableSuccessSchemas = {
    "200": { schema: UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableResponseStatus200, kind: "json" },
    "204": { schema: UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableResponseStatus204, kind: "empty" },
  } as const;
const UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableErrorSchemas = {
    "401": { schema: UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableResponseStatus401, kind: "empty" },
    "404": { schema: UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableResponseStatus404, kind: "empty" },
    "500": { schema: UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableResponseStatus500, kind: "empty" },
  } as const;

export type UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableSuccess = ResponseUnion<typeof UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableSuccessSchemas>;
export type UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableError = ResponseUnion<typeof UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableErrorSchemas>;
export type UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableResponse = UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableSuccess | UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableError;
export type UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableFailure = OperationFailure<typeof UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableErrorSchemas>;

const upsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableOperation: OperationDescriptor<typeof UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableSuccessSchemas, typeof UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableErrorSchemas> = {
    name: "upsertEdgeScriptVariableEndpointUpsertEdgeScriptVariable",
    method: "PUT",
    path: "/compute/script/{id}/variables",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableInput,
    contentType: "application/json",
    success: UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableSuccessSchemas,
    error: UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableErrorSchemas,
  };
export const ListEdgeScriptSecretsEndpointListEdgeScriptSecretsInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type ListEdgeScriptSecretsEndpointListEdgeScriptSecretsInput = SchemaType<typeof ListEdgeScriptSecretsEndpointListEdgeScriptSecretsInput>;

export const ListEdgeScriptSecretsEndpointListEdgeScriptSecretsResponseStatus200 = Schemas.ListEdgeScriptSecretsModel;
export const ListEdgeScriptSecretsEndpointListEdgeScriptSecretsResponseStatus401 = Schema.Unknown;
export const ListEdgeScriptSecretsEndpointListEdgeScriptSecretsResponseStatus500 = Schema.Unknown;
const ListEdgeScriptSecretsEndpointListEdgeScriptSecretsSuccessSchemas = {
    "200": { schema: ListEdgeScriptSecretsEndpointListEdgeScriptSecretsResponseStatus200, kind: "json" },
  } as const;
const ListEdgeScriptSecretsEndpointListEdgeScriptSecretsErrorSchemas = {
    "401": { schema: ListEdgeScriptSecretsEndpointListEdgeScriptSecretsResponseStatus401, kind: "empty" },
    "500": { schema: ListEdgeScriptSecretsEndpointListEdgeScriptSecretsResponseStatus500, kind: "empty" },
  } as const;

export type ListEdgeScriptSecretsEndpointListEdgeScriptSecretsSuccess = ResponseUnion<typeof ListEdgeScriptSecretsEndpointListEdgeScriptSecretsSuccessSchemas>;
export type ListEdgeScriptSecretsEndpointListEdgeScriptSecretsError = ResponseUnion<typeof ListEdgeScriptSecretsEndpointListEdgeScriptSecretsErrorSchemas>;
export type ListEdgeScriptSecretsEndpointListEdgeScriptSecretsResponse = ListEdgeScriptSecretsEndpointListEdgeScriptSecretsSuccess | ListEdgeScriptSecretsEndpointListEdgeScriptSecretsError;
export type ListEdgeScriptSecretsEndpointListEdgeScriptSecretsFailure = OperationFailure<typeof ListEdgeScriptSecretsEndpointListEdgeScriptSecretsErrorSchemas>;

const listEdgeScriptSecretsEndpointListEdgeScriptSecretsOperation: OperationDescriptor<typeof ListEdgeScriptSecretsEndpointListEdgeScriptSecretsSuccessSchemas, typeof ListEdgeScriptSecretsEndpointListEdgeScriptSecretsErrorSchemas> = {
    name: "listEdgeScriptSecretsEndpointListEdgeScriptSecrets",
    method: "GET",
    path: "/compute/script/{id}/secrets",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ListEdgeScriptSecretsEndpointListEdgeScriptSecretsInput,
    success: ListEdgeScriptSecretsEndpointListEdgeScriptSecretsSuccessSchemas,
    error: ListEdgeScriptSecretsEndpointListEdgeScriptSecretsErrorSchemas,
  };
export const AddEdgeScriptSecretEndpointAddEdgeScriptSecretInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.EdgeScriptAddSecretModel
  });

export type AddEdgeScriptSecretEndpointAddEdgeScriptSecretInput = SchemaType<typeof AddEdgeScriptSecretEndpointAddEdgeScriptSecretInput>;

export const AddEdgeScriptSecretEndpointAddEdgeScriptSecretResponseStatus200 = Schemas.EdgeScriptSecretModel;
export const AddEdgeScriptSecretEndpointAddEdgeScriptSecretResponseStatus400 = Schemas.ApiErrorData;
export const AddEdgeScriptSecretEndpointAddEdgeScriptSecretResponseStatus401 = Schema.Unknown;
export const AddEdgeScriptSecretEndpointAddEdgeScriptSecretResponseStatus404 = Schema.Unknown;
export const AddEdgeScriptSecretEndpointAddEdgeScriptSecretResponseStatus500 = Schema.Unknown;
const AddEdgeScriptSecretEndpointAddEdgeScriptSecretSuccessSchemas = {
    "200": { schema: AddEdgeScriptSecretEndpointAddEdgeScriptSecretResponseStatus200, kind: "json" },
  } as const;
const AddEdgeScriptSecretEndpointAddEdgeScriptSecretErrorSchemas = {
    "400": { schema: AddEdgeScriptSecretEndpointAddEdgeScriptSecretResponseStatus400, kind: "json" },
    "401": { schema: AddEdgeScriptSecretEndpointAddEdgeScriptSecretResponseStatus401, kind: "empty" },
    "404": { schema: AddEdgeScriptSecretEndpointAddEdgeScriptSecretResponseStatus404, kind: "empty" },
    "500": { schema: AddEdgeScriptSecretEndpointAddEdgeScriptSecretResponseStatus500, kind: "empty" },
  } as const;

export type AddEdgeScriptSecretEndpointAddEdgeScriptSecretSuccess = ResponseUnion<typeof AddEdgeScriptSecretEndpointAddEdgeScriptSecretSuccessSchemas>;
export type AddEdgeScriptSecretEndpointAddEdgeScriptSecretError = ResponseUnion<typeof AddEdgeScriptSecretEndpointAddEdgeScriptSecretErrorSchemas>;
export type AddEdgeScriptSecretEndpointAddEdgeScriptSecretResponse = AddEdgeScriptSecretEndpointAddEdgeScriptSecretSuccess | AddEdgeScriptSecretEndpointAddEdgeScriptSecretError;
export type AddEdgeScriptSecretEndpointAddEdgeScriptSecretFailure = OperationFailure<typeof AddEdgeScriptSecretEndpointAddEdgeScriptSecretErrorSchemas>;

const addEdgeScriptSecretEndpointAddEdgeScriptSecretOperation: OperationDescriptor<typeof AddEdgeScriptSecretEndpointAddEdgeScriptSecretSuccessSchemas, typeof AddEdgeScriptSecretEndpointAddEdgeScriptSecretErrorSchemas> = {
    name: "addEdgeScriptSecretEndpointAddEdgeScriptSecret",
    method: "POST",
    path: "/compute/script/{id}/secrets",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: AddEdgeScriptSecretEndpointAddEdgeScriptSecretInput,
    contentType: "application/json",
    success: AddEdgeScriptSecretEndpointAddEdgeScriptSecretSuccessSchemas,
    error: AddEdgeScriptSecretEndpointAddEdgeScriptSecretErrorSchemas,
  };
export const UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.EdgeScriptUpsertSecretModel
  });

export type UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretInput = SchemaType<typeof UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretInput>;

export const UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretResponseStatus200 = Schemas.EdgeScriptSecretModel;
export const UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretResponseStatus204 = Schema.Undefined;
export const UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretResponseStatus400 = Schemas.ApiErrorData;
export const UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretResponseStatus401 = Schema.Unknown;
export const UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretResponseStatus404 = Schema.Unknown;
export const UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretResponseStatus500 = Schema.Unknown;
const UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretSuccessSchemas = {
    "200": { schema: UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretResponseStatus200, kind: "json" },
    "204": { schema: UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretResponseStatus204, kind: "empty" },
  } as const;
const UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretErrorSchemas = {
    "400": { schema: UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretResponseStatus400, kind: "json" },
    "401": { schema: UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretResponseStatus401, kind: "empty" },
    "404": { schema: UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretResponseStatus404, kind: "empty" },
    "500": { schema: UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretResponseStatus500, kind: "empty" },
  } as const;

export type UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretSuccess = ResponseUnion<typeof UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretSuccessSchemas>;
export type UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretError = ResponseUnion<typeof UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretErrorSchemas>;
export type UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretResponse = UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretSuccess | UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretError;
export type UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretFailure = OperationFailure<typeof UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretErrorSchemas>;

const upsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretOperation: OperationDescriptor<typeof UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretSuccessSchemas, typeof UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretErrorSchemas> = {
    name: "upsertEdgeScriptSecretEndpointUpsertEdgeScriptSecret",
    method: "PUT",
    path: "/compute/script/{id}/secrets",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretInput,
    contentType: "application/json",
    success: UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretSuccessSchemas,
    error: UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretErrorSchemas,
  };
export const UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int()),
      secretId: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.EdgeScriptUpdateSecretModel
  });

export type UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretInput = SchemaType<typeof UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretInput>;

export const UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretResponseStatus200 = Schemas.EdgeScriptSecretModel;
export const UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretResponseStatus400 = Schemas.ApiErrorData;
export const UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretResponseStatus401 = Schema.Unknown;
export const UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretResponseStatus404 = Schema.Unknown;
export const UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretResponseStatus500 = Schema.Unknown;
const UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretSuccessSchemas = {
    "200": { schema: UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretResponseStatus200, kind: "json" },
  } as const;
const UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretErrorSchemas = {
    "400": { schema: UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretResponseStatus400, kind: "json" },
    "401": { schema: UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretResponseStatus401, kind: "empty" },
    "404": { schema: UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretResponseStatus404, kind: "empty" },
    "500": { schema: UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretResponseStatus500, kind: "empty" },
  } as const;

export type UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretSuccess = ResponseUnion<typeof UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretSuccessSchemas>;
export type UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretError = ResponseUnion<typeof UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretErrorSchemas>;
export type UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretResponse = UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretSuccess | UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretError;
export type UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretFailure = OperationFailure<typeof UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretErrorSchemas>;

const updateEdgeScriptSecretEndpointUpdateEdgeScriptSecretOperation: OperationDescriptor<typeof UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretSuccessSchemas, typeof UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretErrorSchemas> = {
    name: "updateEdgeScriptSecretEndpointUpdateEdgeScriptSecret",
    method: "POST",
    path: "/compute/script/{id}/secrets/{secretId}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretInput,
    contentType: "application/json",
    success: UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretSuccessSchemas,
    error: UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretErrorSchemas,
  };
export const DeleteEdgeScriptSecretEndpointDeleteSecretInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int()),
      secretId: Schema.Number.pipe(Schema.int())
    })
  });

export type DeleteEdgeScriptSecretEndpointDeleteSecretInput = SchemaType<typeof DeleteEdgeScriptSecretEndpointDeleteSecretInput>;

export const DeleteEdgeScriptSecretEndpointDeleteSecretResponseStatus204 = Schema.Undefined;
export const DeleteEdgeScriptSecretEndpointDeleteSecretResponseStatus400 = Schemas.ApiErrorData;
export const DeleteEdgeScriptSecretEndpointDeleteSecretResponseStatus401 = Schema.Unknown;
export const DeleteEdgeScriptSecretEndpointDeleteSecretResponseStatus404 = Schema.Unknown;
export const DeleteEdgeScriptSecretEndpointDeleteSecretResponseStatus500 = Schema.Unknown;
const DeleteEdgeScriptSecretEndpointDeleteSecretSuccessSchemas = {
    "204": { schema: DeleteEdgeScriptSecretEndpointDeleteSecretResponseStatus204, kind: "empty" },
  } as const;
const DeleteEdgeScriptSecretEndpointDeleteSecretErrorSchemas = {
    "400": { schema: DeleteEdgeScriptSecretEndpointDeleteSecretResponseStatus400, kind: "json" },
    "401": { schema: DeleteEdgeScriptSecretEndpointDeleteSecretResponseStatus401, kind: "empty" },
    "404": { schema: DeleteEdgeScriptSecretEndpointDeleteSecretResponseStatus404, kind: "empty" },
    "500": { schema: DeleteEdgeScriptSecretEndpointDeleteSecretResponseStatus500, kind: "empty" },
  } as const;

export type DeleteEdgeScriptSecretEndpointDeleteSecretSuccess = ResponseUnion<typeof DeleteEdgeScriptSecretEndpointDeleteSecretSuccessSchemas>;
export type DeleteEdgeScriptSecretEndpointDeleteSecretError = ResponseUnion<typeof DeleteEdgeScriptSecretEndpointDeleteSecretErrorSchemas>;
export type DeleteEdgeScriptSecretEndpointDeleteSecretResponse = DeleteEdgeScriptSecretEndpointDeleteSecretSuccess | DeleteEdgeScriptSecretEndpointDeleteSecretError;
export type DeleteEdgeScriptSecretEndpointDeleteSecretFailure = OperationFailure<typeof DeleteEdgeScriptSecretEndpointDeleteSecretErrorSchemas>;

const deleteEdgeScriptSecretEndpointDeleteSecretOperation: OperationDescriptor<typeof DeleteEdgeScriptSecretEndpointDeleteSecretSuccessSchemas, typeof DeleteEdgeScriptSecretEndpointDeleteSecretErrorSchemas> = {
    name: "deleteEdgeScriptSecretEndpointDeleteSecret",
    method: "DELETE",
    path: "/compute/script/{id}/secrets/{secretId}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeleteEdgeScriptSecretEndpointDeleteSecretInput,
    success: DeleteEdgeScriptSecretEndpointDeleteSecretSuccessSchemas,
    error: DeleteEdgeScriptSecretEndpointDeleteSecretErrorSchemas,
  };
export const GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointInput = SchemaType<typeof GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointInput>;

export const GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointResponseStatus200 = Schemas.EdgeScriptReleaseModel;
export const GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointResponseStatus401 = Schema.Unknown;
export const GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointResponseStatus404 = Schema.Unknown;
export const GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointResponseStatus500 = Schema.Unknown;
const GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointSuccessSchemas = {
    "200": { schema: GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointResponseStatus200, kind: "json" },
  } as const;
const GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointErrorSchemas = {
    "401": { schema: GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointResponseStatus401, kind: "empty" },
    "404": { schema: GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointResponseStatus404, kind: "empty" },
    "500": { schema: GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointResponseStatus500, kind: "empty" },
  } as const;

export type GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointSuccess = ResponseUnion<typeof GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointSuccessSchemas>;
export type GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointError = ResponseUnion<typeof GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointErrorSchemas>;
export type GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointResponse = GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointSuccess | GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointError;
export type GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointFailure = OperationFailure<typeof GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointErrorSchemas>;

const getEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointOperation: OperationDescriptor<typeof GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointSuccessSchemas, typeof GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointErrorSchemas> = {
    name: "getEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpoint",
    method: "GET",
    path: "/compute/script/{id}/releases/active",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointInput,
    success: GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointSuccessSchemas,
    error: GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointErrorSchemas,
  };
export const GetEdgeScriptReleaseEndpointGetReleasesInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      page: Schema.optional(Schema.Number.pipe(Schema.int())),
      perPage: Schema.optional(Schema.Number.pipe(Schema.int()))
    }))
  });

export type GetEdgeScriptReleaseEndpointGetReleasesInput = SchemaType<typeof GetEdgeScriptReleaseEndpointGetReleasesInput>;

export const GetEdgeScriptReleaseEndpointGetReleasesResponseStatus200 = Schemas.PaginationListModelOfEdgeScriptReleaseModel;
export const GetEdgeScriptReleaseEndpointGetReleasesResponseStatus401 = Schema.Unknown;
export const GetEdgeScriptReleaseEndpointGetReleasesResponseStatus404 = Schema.Unknown;
export const GetEdgeScriptReleaseEndpointGetReleasesResponseStatus500 = Schema.Unknown;
const GetEdgeScriptReleaseEndpointGetReleasesSuccessSchemas = {
    "200": { schema: GetEdgeScriptReleaseEndpointGetReleasesResponseStatus200, kind: "json" },
  } as const;
const GetEdgeScriptReleaseEndpointGetReleasesErrorSchemas = {
    "401": { schema: GetEdgeScriptReleaseEndpointGetReleasesResponseStatus401, kind: "empty" },
    "404": { schema: GetEdgeScriptReleaseEndpointGetReleasesResponseStatus404, kind: "empty" },
    "500": { schema: GetEdgeScriptReleaseEndpointGetReleasesResponseStatus500, kind: "empty" },
  } as const;

export type GetEdgeScriptReleaseEndpointGetReleasesSuccess = ResponseUnion<typeof GetEdgeScriptReleaseEndpointGetReleasesSuccessSchemas>;
export type GetEdgeScriptReleaseEndpointGetReleasesError = ResponseUnion<typeof GetEdgeScriptReleaseEndpointGetReleasesErrorSchemas>;
export type GetEdgeScriptReleaseEndpointGetReleasesResponse = GetEdgeScriptReleaseEndpointGetReleasesSuccess | GetEdgeScriptReleaseEndpointGetReleasesError;
export type GetEdgeScriptReleaseEndpointGetReleasesFailure = OperationFailure<typeof GetEdgeScriptReleaseEndpointGetReleasesErrorSchemas>;

const getEdgeScriptReleaseEndpointGetReleasesOperation: OperationDescriptor<typeof GetEdgeScriptReleaseEndpointGetReleasesSuccessSchemas, typeof GetEdgeScriptReleaseEndpointGetReleasesErrorSchemas> = {
    name: "getEdgeScriptReleaseEndpointGetReleases",
    method: "GET",
    path: "/compute/script/{id}/releases",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetEdgeScriptReleaseEndpointGetReleasesInput,
    success: GetEdgeScriptReleaseEndpointGetReleasesSuccessSchemas,
    error: GetEdgeScriptReleaseEndpointGetReleasesErrorSchemas,
  };
export const PublishEdgeScriptReleaseEndpointPublishInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int()),
      uuid: Schema.NullOr(Schema.String)
    }),
    body: Schemas.PublishEdgeScriptModel
  });

export type PublishEdgeScriptReleaseEndpointPublishInput = SchemaType<typeof PublishEdgeScriptReleaseEndpointPublishInput>;

export const PublishEdgeScriptReleaseEndpointPublishResponseStatus204 = Schema.Undefined;
export const PublishEdgeScriptReleaseEndpointPublishResponseStatus400 = Schema.Unknown;
export const PublishEdgeScriptReleaseEndpointPublishResponseStatus401 = Schema.Unknown;
export const PublishEdgeScriptReleaseEndpointPublishResponseStatus404 = Schema.Unknown;
export const PublishEdgeScriptReleaseEndpointPublishResponseStatus500 = Schema.Unknown;
const PublishEdgeScriptReleaseEndpointPublishSuccessSchemas = {
    "204": { schema: PublishEdgeScriptReleaseEndpointPublishResponseStatus204, kind: "empty" },
  } as const;
const PublishEdgeScriptReleaseEndpointPublishErrorSchemas = {
    "400": { schema: PublishEdgeScriptReleaseEndpointPublishResponseStatus400, kind: "empty" },
    "401": { schema: PublishEdgeScriptReleaseEndpointPublishResponseStatus401, kind: "empty" },
    "404": { schema: PublishEdgeScriptReleaseEndpointPublishResponseStatus404, kind: "empty" },
    "500": { schema: PublishEdgeScriptReleaseEndpointPublishResponseStatus500, kind: "empty" },
  } as const;

export type PublishEdgeScriptReleaseEndpointPublishSuccess = ResponseUnion<typeof PublishEdgeScriptReleaseEndpointPublishSuccessSchemas>;
export type PublishEdgeScriptReleaseEndpointPublishError = ResponseUnion<typeof PublishEdgeScriptReleaseEndpointPublishErrorSchemas>;
export type PublishEdgeScriptReleaseEndpointPublishResponse = PublishEdgeScriptReleaseEndpointPublishSuccess | PublishEdgeScriptReleaseEndpointPublishError;
export type PublishEdgeScriptReleaseEndpointPublishFailure = OperationFailure<typeof PublishEdgeScriptReleaseEndpointPublishErrorSchemas>;

const publishEdgeScriptReleaseEndpointPublishOperation: OperationDescriptor<typeof PublishEdgeScriptReleaseEndpointPublishSuccessSchemas, typeof PublishEdgeScriptReleaseEndpointPublishErrorSchemas> = {
    name: "publishEdgeScriptReleaseEndpointPublish",
    method: "POST",
    path: "/compute/script/{id}/publish",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PublishEdgeScriptReleaseEndpointPublishInput,
    contentType: "application/json",
    success: PublishEdgeScriptReleaseEndpointPublishSuccessSchemas,
    error: PublishEdgeScriptReleaseEndpointPublishErrorSchemas,
  };
export const PublishEdgeScriptReleaseEndpointPublish2Input = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int()),
      uuid: Schema.NullOr(Schema.String)
    }),
    body: Schemas.PublishEdgeScriptModel
  });

export type PublishEdgeScriptReleaseEndpointPublish2Input = SchemaType<typeof PublishEdgeScriptReleaseEndpointPublish2Input>;

export const PublishEdgeScriptReleaseEndpointPublish2ResponseStatus204 = Schema.Undefined;
export const PublishEdgeScriptReleaseEndpointPublish2ResponseStatus400 = Schema.Unknown;
export const PublishEdgeScriptReleaseEndpointPublish2ResponseStatus401 = Schema.Unknown;
export const PublishEdgeScriptReleaseEndpointPublish2ResponseStatus404 = Schema.Unknown;
export const PublishEdgeScriptReleaseEndpointPublish2ResponseStatus500 = Schema.Unknown;
const PublishEdgeScriptReleaseEndpointPublish2SuccessSchemas = {
    "204": { schema: PublishEdgeScriptReleaseEndpointPublish2ResponseStatus204, kind: "empty" },
  } as const;
const PublishEdgeScriptReleaseEndpointPublish2ErrorSchemas = {
    "400": { schema: PublishEdgeScriptReleaseEndpointPublish2ResponseStatus400, kind: "empty" },
    "401": { schema: PublishEdgeScriptReleaseEndpointPublish2ResponseStatus401, kind: "empty" },
    "404": { schema: PublishEdgeScriptReleaseEndpointPublish2ResponseStatus404, kind: "empty" },
    "500": { schema: PublishEdgeScriptReleaseEndpointPublish2ResponseStatus500, kind: "empty" },
  } as const;

export type PublishEdgeScriptReleaseEndpointPublish2Success = ResponseUnion<typeof PublishEdgeScriptReleaseEndpointPublish2SuccessSchemas>;
export type PublishEdgeScriptReleaseEndpointPublish2Error = ResponseUnion<typeof PublishEdgeScriptReleaseEndpointPublish2ErrorSchemas>;
export type PublishEdgeScriptReleaseEndpointPublish2Response = PublishEdgeScriptReleaseEndpointPublish2Success | PublishEdgeScriptReleaseEndpointPublish2Error;
export type PublishEdgeScriptReleaseEndpointPublish2Failure = OperationFailure<typeof PublishEdgeScriptReleaseEndpointPublish2ErrorSchemas>;

const publishEdgeScriptReleaseEndpointPublish2Operation: OperationDescriptor<typeof PublishEdgeScriptReleaseEndpointPublish2SuccessSchemas, typeof PublishEdgeScriptReleaseEndpointPublish2ErrorSchemas> = {
    name: "publishEdgeScriptReleaseEndpointPublish2",
    method: "POST",
    path: "/compute/script/{id}/publish/{uuid}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PublishEdgeScriptReleaseEndpointPublish2Input,
    contentType: "application/json",
    success: PublishEdgeScriptReleaseEndpointPublish2SuccessSchemas,
    error: PublishEdgeScriptReleaseEndpointPublish2ErrorSchemas,
  };
export const EdgeScriptLogsListInput = Schema.Struct({
    path: Schema.Struct({
      scriptId: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      logsToReturn: Schema.optional(Schema.Number.pipe(Schema.int())),
      order: Schema.optional(Schema.Literal("asc", "desc")),
      filterByDate: Schema.optional(Schema.Boolean),
      type: Schema.optional(Schema.Literal("json", "raw")),
      ServerZone: Schema.optional(Schema.String),
      Type: Schema.optional(Schema.String),
      Level: Schema.optional(Schema.String)
    }))
  });

export type EdgeScriptLogsListInput = SchemaType<typeof EdgeScriptLogsListInput>;

export const EdgeScriptLogsListResponseStatus200 = Schemas.EdgeScriptLogsResponse;
export const EdgeScriptLogsListResponseStatus403 = Schema.Unknown;
const EdgeScriptLogsListSuccessSchemas = {
    "200": { schema: EdgeScriptLogsListResponseStatus200, kind: "json" },
  } as const;
const EdgeScriptLogsListErrorSchemas = {
    "403": { schema: EdgeScriptLogsListResponseStatus403, kind: "empty" },
  } as const;

export type EdgeScriptLogsListSuccess = ResponseUnion<typeof EdgeScriptLogsListSuccessSchemas>;
export type EdgeScriptLogsListError = ResponseUnion<typeof EdgeScriptLogsListErrorSchemas>;
export type EdgeScriptLogsListResponse = EdgeScriptLogsListSuccess | EdgeScriptLogsListError;
export type EdgeScriptLogsListFailure = OperationFailure<typeof EdgeScriptLogsListErrorSchemas>;

const edgeScriptLogsListOperation: OperationDescriptor<typeof EdgeScriptLogsListSuccessSchemas, typeof EdgeScriptLogsListErrorSchemas> = {
    name: "edgeScriptLogsList",
    method: "GET",
    path: "/{scriptId}",
    baseUrl: "https://scripting-logging.bunny.net",
    security: securitySchemes["AccessKey"],
    input: EdgeScriptLogsListInput,
    success: EdgeScriptLogsListSuccessSchemas,
    error: EdgeScriptLogsListErrorSchemas,
  };
export const EdgeScriptLogsListByDateInput = Schema.Struct({
    path: Schema.Struct({
      scriptId: Schema.Number.pipe(Schema.int()),
      date: Schema.Date
    }),
    query: Schema.optional(Schema.Struct({
      logsToReturn: Schema.optional(Schema.Number.pipe(Schema.int())),
      order: Schema.optional(Schema.Literal("asc", "desc")),
      filterByDate: Schema.optional(Schema.Boolean),
      type: Schema.optional(Schema.Literal("json", "raw")),
      ServerZone: Schema.optional(Schema.String),
      Type: Schema.optional(Schema.String),
      Level: Schema.optional(Schema.String)
    }))
  });

export type EdgeScriptLogsListByDateInput = SchemaType<typeof EdgeScriptLogsListByDateInput>;

export const EdgeScriptLogsListByDateResponseStatus200 = Schemas.EdgeScriptLogsResponse;
export const EdgeScriptLogsListByDateResponseStatus403 = Schema.Unknown;
const EdgeScriptLogsListByDateSuccessSchemas = {
    "200": { schema: EdgeScriptLogsListByDateResponseStatus200, kind: "json" },
  } as const;
const EdgeScriptLogsListByDateErrorSchemas = {
    "403": { schema: EdgeScriptLogsListByDateResponseStatus403, kind: "empty" },
  } as const;

export type EdgeScriptLogsListByDateSuccess = ResponseUnion<typeof EdgeScriptLogsListByDateSuccessSchemas>;
export type EdgeScriptLogsListByDateError = ResponseUnion<typeof EdgeScriptLogsListByDateErrorSchemas>;
export type EdgeScriptLogsListByDateResponse = EdgeScriptLogsListByDateSuccess | EdgeScriptLogsListByDateError;
export type EdgeScriptLogsListByDateFailure = OperationFailure<typeof EdgeScriptLogsListByDateErrorSchemas>;

const edgeScriptLogsListByDateOperation: OperationDescriptor<typeof EdgeScriptLogsListByDateSuccessSchemas, typeof EdgeScriptLogsListByDateErrorSchemas> = {
    name: "edgeScriptLogsListByDate",
    method: "GET",
    path: "/{scriptId}/{date}",
    baseUrl: "https://scripting-logging.bunny.net",
    security: securitySchemes["AccessKey"],
    input: EdgeScriptLogsListByDateInput,
    success: EdgeScriptLogsListByDateSuccessSchemas,
    error: EdgeScriptLogsListByDateErrorSchemas,
  };
/** The operations of `BunnyCompute`, one method per spec operation. */
export interface BunnyComputeService {
  readonly getEdgeScriptCodeEndpointGetCode: (input: GetEdgeScriptCodeEndpointGetCodeInput) => Effect.Effect<GetEdgeScriptCodeEndpointGetCodeSuccess, GetEdgeScriptCodeEndpointGetCodeFailure | BunnyClientError>
  readonly uploadEdgeScriptCodeEndpointSetCode: (input: UploadEdgeScriptCodeEndpointSetCodeInput) => Effect.Effect<UploadEdgeScriptCodeEndpointSetCodeSuccess, UploadEdgeScriptCodeEndpointSetCodeFailure | BunnyClientError>
  readonly getEdgeScriptByIdEndpointGetEdgeScriptById: (input: GetEdgeScriptByIdEndpointGetEdgeScriptByIdInput) => Effect.Effect<GetEdgeScriptByIdEndpointGetEdgeScriptByIdSuccess, GetEdgeScriptByIdEndpointGetEdgeScriptByIdFailure | BunnyClientError>
  readonly updateEdgeScriptEndpointUpdate: (input: UpdateEdgeScriptEndpointUpdateInput) => Effect.Effect<UpdateEdgeScriptEndpointUpdateSuccess, UpdateEdgeScriptEndpointUpdateFailure | BunnyClientError>
  readonly deleteEdgeScriptEndpointDelete: (input: DeleteEdgeScriptEndpointDeleteInput) => Effect.Effect<DeleteEdgeScriptEndpointDeleteSuccess, DeleteEdgeScriptEndpointDeleteFailure | BunnyClientError>
  readonly disconnectEdgeScriptIntegrationEndpointDisconnect: (input: DisconnectEdgeScriptIntegrationEndpointDisconnectInput) => Effect.Effect<DisconnectEdgeScriptIntegrationEndpointDisconnectSuccess, DisconnectEdgeScriptIntegrationEndpointDisconnectFailure | BunnyClientError>
  readonly edgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpoint: (input: EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointInput) => Effect.Effect<EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointSuccess, EdgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointFailure | BunnyClientError>
  readonly listEdgeScriptsEndpointListEdgeScriptsByAccount: (input: ListEdgeScriptsEndpointListEdgeScriptsByAccountInput) => Effect.Effect<ListEdgeScriptsEndpointListEdgeScriptsByAccountSuccess, ListEdgeScriptsEndpointListEdgeScriptsByAccountFailure | BunnyClientError>
  readonly createEdgeScriptEndpointAddScript: (input: CreateEdgeScriptEndpointAddScriptInput) => Effect.Effect<CreateEdgeScriptEndpointAddScriptSuccess, CreateEdgeScriptEndpointAddScriptFailure | BunnyClientError>
  readonly rotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKey: (input: RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyInput) => Effect.Effect<RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeySuccess, RotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyFailure | BunnyClientError>
  readonly addEdgeScriptVariableEndpointAddEdgeScriptVariable: (input: AddEdgeScriptVariableEndpointAddEdgeScriptVariableInput) => Effect.Effect<AddEdgeScriptVariableEndpointAddEdgeScriptVariableSuccess, AddEdgeScriptVariableEndpointAddEdgeScriptVariableFailure | BunnyClientError>
  readonly getEdgeScriptVariableEndpointGetVariable: (input: GetEdgeScriptVariableEndpointGetVariableInput) => Effect.Effect<GetEdgeScriptVariableEndpointGetVariableSuccess, GetEdgeScriptVariableEndpointGetVariableFailure | BunnyClientError>
  readonly updateEdgeScriptVariableEndpointUpdateVariable: (input: UpdateEdgeScriptVariableEndpointUpdateVariableInput) => Effect.Effect<UpdateEdgeScriptVariableEndpointUpdateVariableSuccess, UpdateEdgeScriptVariableEndpointUpdateVariableFailure | BunnyClientError>
  readonly deleteEdgeScriptVariableEndpointDeleteVariable: (input: DeleteEdgeScriptVariableEndpointDeleteVariableInput) => Effect.Effect<DeleteEdgeScriptVariableEndpointDeleteVariableSuccess, DeleteEdgeScriptVariableEndpointDeleteVariableFailure | BunnyClientError>
  readonly upsertEdgeScriptVariableEndpointUpsertEdgeScriptVariable: (input: UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableInput) => Effect.Effect<UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableSuccess, UpsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableFailure | BunnyClientError>
  readonly listEdgeScriptSecretsEndpointListEdgeScriptSecrets: (input: ListEdgeScriptSecretsEndpointListEdgeScriptSecretsInput) => Effect.Effect<ListEdgeScriptSecretsEndpointListEdgeScriptSecretsSuccess, ListEdgeScriptSecretsEndpointListEdgeScriptSecretsFailure | BunnyClientError>
  readonly addEdgeScriptSecretEndpointAddEdgeScriptSecret: (input: AddEdgeScriptSecretEndpointAddEdgeScriptSecretInput) => Effect.Effect<AddEdgeScriptSecretEndpointAddEdgeScriptSecretSuccess, AddEdgeScriptSecretEndpointAddEdgeScriptSecretFailure | BunnyClientError>
  readonly upsertEdgeScriptSecretEndpointUpsertEdgeScriptSecret: (input: UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretInput) => Effect.Effect<UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretSuccess, UpsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretFailure | BunnyClientError>
  readonly updateEdgeScriptSecretEndpointUpdateEdgeScriptSecret: (input: UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretInput) => Effect.Effect<UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretSuccess, UpdateEdgeScriptSecretEndpointUpdateEdgeScriptSecretFailure | BunnyClientError>
  readonly deleteEdgeScriptSecretEndpointDeleteSecret: (input: DeleteEdgeScriptSecretEndpointDeleteSecretInput) => Effect.Effect<DeleteEdgeScriptSecretEndpointDeleteSecretSuccess, DeleteEdgeScriptSecretEndpointDeleteSecretFailure | BunnyClientError>
  readonly getEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpoint: (input: GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointInput) => Effect.Effect<GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointSuccess, GetEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointFailure | BunnyClientError>
  readonly getEdgeScriptReleaseEndpointGetReleases: (input: GetEdgeScriptReleaseEndpointGetReleasesInput) => Effect.Effect<GetEdgeScriptReleaseEndpointGetReleasesSuccess, GetEdgeScriptReleaseEndpointGetReleasesFailure | BunnyClientError>
  readonly publishEdgeScriptReleaseEndpointPublish: (input: PublishEdgeScriptReleaseEndpointPublishInput) => Effect.Effect<PublishEdgeScriptReleaseEndpointPublishSuccess, PublishEdgeScriptReleaseEndpointPublishFailure | BunnyClientError>
  readonly publishEdgeScriptReleaseEndpointPublish2: (input: PublishEdgeScriptReleaseEndpointPublish2Input) => Effect.Effect<PublishEdgeScriptReleaseEndpointPublish2Success, PublishEdgeScriptReleaseEndpointPublish2Failure | BunnyClientError>
  readonly edgeScriptLogsList: (input: EdgeScriptLogsListInput) => Effect.Effect<EdgeScriptLogsListSuccess, EdgeScriptLogsListFailure | BunnyClientError>
  readonly edgeScriptLogsListByDate: (input: EdgeScriptLogsListByDateInput) => Effect.Effect<EdgeScriptLogsListByDateSuccess, EdgeScriptLogsListByDateFailure | BunnyClientError>
}
/**
 * `BunnyCompute` as an Effect service. Provide `BunnyCompute.Default` (or
 * `BunnyCompute.layer({ baseUrl })`) together with an `HttpClient` layer and
 * `BunnyCredentials`; every method is an Effect that fails with the
 * operation's typed `BunnyResponseError` or a `BunnyClientError`.
 */
export class BunnyCompute extends Context.Tag("@bunny.net/api-client-effect-compute/BunnyCompute")<BunnyCompute, BunnyComputeService>() {
  static readonly make = (options: ClientOptions = {}): Effect.Effect<BunnyComputeService, never, HttpClient.HttpClient | BunnyCredentials> =>
    Effect.gen(function* () {
      const ctx: ClientContext = {
        http: yield* HttpClient.HttpClient,
        credentials: yield* BunnyCredentials,
        options
      }
      return {
        getEdgeScriptCodeEndpointGetCode: (input) => executeOperation(ctx, getEdgeScriptCodeEndpointGetCodeOperation, input),
        uploadEdgeScriptCodeEndpointSetCode: (input) => executeOperation(ctx, uploadEdgeScriptCodeEndpointSetCodeOperation, input),
        getEdgeScriptByIdEndpointGetEdgeScriptById: (input) => executeOperation(ctx, getEdgeScriptByIdEndpointGetEdgeScriptByIdOperation, input),
        updateEdgeScriptEndpointUpdate: (input) => executeOperation(ctx, updateEdgeScriptEndpointUpdateOperation, input),
        deleteEdgeScriptEndpointDelete: (input) => executeOperation(ctx, deleteEdgeScriptEndpointDeleteOperation, input),
        disconnectEdgeScriptIntegrationEndpointDisconnect: (input) => executeOperation(ctx, disconnectEdgeScriptIntegrationEndpointDisconnectOperation, input),
        edgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpoint: (input) => executeOperation(ctx, edgeScriptStatisticsEndpointGetEdgeScriptStatisticsEndpointOperation, input),
        listEdgeScriptsEndpointListEdgeScriptsByAccount: (input) => executeOperation(ctx, listEdgeScriptsEndpointListEdgeScriptsByAccountOperation, input),
        createEdgeScriptEndpointAddScript: (input) => executeOperation(ctx, createEdgeScriptEndpointAddScriptOperation, input),
        rotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKey: (input) => executeOperation(ctx, rotateEdgeScriptDeploymentKeyEndpointRotateEdgeScriptDeploymentKeyOperation, input),
        addEdgeScriptVariableEndpointAddEdgeScriptVariable: (input) => executeOperation(ctx, addEdgeScriptVariableEndpointAddEdgeScriptVariableOperation, input),
        getEdgeScriptVariableEndpointGetVariable: (input) => executeOperation(ctx, getEdgeScriptVariableEndpointGetVariableOperation, input),
        updateEdgeScriptVariableEndpointUpdateVariable: (input) => executeOperation(ctx, updateEdgeScriptVariableEndpointUpdateVariableOperation, input),
        deleteEdgeScriptVariableEndpointDeleteVariable: (input) => executeOperation(ctx, deleteEdgeScriptVariableEndpointDeleteVariableOperation, input),
        upsertEdgeScriptVariableEndpointUpsertEdgeScriptVariable: (input) => executeOperation(ctx, upsertEdgeScriptVariableEndpointUpsertEdgeScriptVariableOperation, input),
        listEdgeScriptSecretsEndpointListEdgeScriptSecrets: (input) => executeOperation(ctx, listEdgeScriptSecretsEndpointListEdgeScriptSecretsOperation, input),
        addEdgeScriptSecretEndpointAddEdgeScriptSecret: (input) => executeOperation(ctx, addEdgeScriptSecretEndpointAddEdgeScriptSecretOperation, input),
        upsertEdgeScriptSecretEndpointUpsertEdgeScriptSecret: (input) => executeOperation(ctx, upsertEdgeScriptSecretEndpointUpsertEdgeScriptSecretOperation, input),
        updateEdgeScriptSecretEndpointUpdateEdgeScriptSecret: (input) => executeOperation(ctx, updateEdgeScriptSecretEndpointUpdateEdgeScriptSecretOperation, input),
        deleteEdgeScriptSecretEndpointDeleteSecret: (input) => executeOperation(ctx, deleteEdgeScriptSecretEndpointDeleteSecretOperation, input),
        getEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpoint: (input) => executeOperation(ctx, getEdgeScriptActiveReleaseEndpointGetCurrentlyActiveReleaseEndpointOperation, input),
        getEdgeScriptReleaseEndpointGetReleases: (input) => executeOperation(ctx, getEdgeScriptReleaseEndpointGetReleasesOperation, input),
        publishEdgeScriptReleaseEndpointPublish: (input) => executeOperation(ctx, publishEdgeScriptReleaseEndpointPublishOperation, input),
        publishEdgeScriptReleaseEndpointPublish2: (input) => executeOperation(ctx, publishEdgeScriptReleaseEndpointPublish2Operation, input),
        edgeScriptLogsList: (input) => executeOperation(ctx, edgeScriptLogsListOperation, input),
        edgeScriptLogsListByDate: (input) => executeOperation(ctx, edgeScriptLogsListByDateOperation, input),
      }
    })

  static readonly layer = (options: ClientOptions = {}): Layer.Layer<BunnyCompute, never, HttpClient.HttpClient | BunnyCredentials> =>
    Layer.effect(BunnyCompute, BunnyCompute.make(options))

  /** The service with the spec's own server URL. */
  static readonly Default: Layer.Layer<BunnyCompute, never, HttpClient.HttpClient | BunnyCredentials> = BunnyCompute.layer()
}
