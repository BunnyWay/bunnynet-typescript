import { z } from "zod";
import { createContext, executeOperation, type ClientOptions, type OperationDescriptor, type OperationFailure, type ResponseUnion, type SecurityScheme } from "@bunny.net/api-client-zod-runtime";
import * as Schemas from "./schemas.ts";

export const securitySchemes = {
    "Scoped API Key": {"type":"apiKey","description":"A scoped API key with one of the permissions listed in the endpoint description.","name":"AccessKey","in":"header"} as SecurityScheme,
    AccessKey: {"type":"apiKey","description":"Please enter a valid personal API key.","name":"AccessKey","in":"header"} as SecurityScheme,
    bearer: {"type":"apiKey","in":"header","name":"Authorization","description":"Bearer token authorization header"} as SecurityScheme
  } as const;
export const DeployApplicationInput = z.object({
    path: z.object({
      appId: z.string()
    })
  });

export type DeployApplicationInput = z.infer<typeof DeployApplicationInput>;

export const DeployApplicationResponseStatus200 = z.undefined();
export const DeployApplicationResponseStatus401 = Schemas.ProblemDetails;
export const DeployApplicationResponseStatus404 = Schemas.ErrorDetails;
export const DeployApplicationResponseStatus409 = Schemas.ErrorDetails;
export const DeployApplicationResponseStatus500 = Schemas.ErrorDetails;
const DeployApplicationSuccessSchemas = {
    "200": { schema: DeployApplicationResponseStatus200, kind: "empty" },
  } as const;
const DeployApplicationErrorSchemas = {
    "401": { schema: DeployApplicationResponseStatus401, kind: "json" },
    "404": { schema: DeployApplicationResponseStatus404, kind: "json" },
    "409": { schema: DeployApplicationResponseStatus409, kind: "json" },
    "500": { schema: DeployApplicationResponseStatus500, kind: "json" },
  } as const;

export type DeployApplicationSuccess = ResponseUnion<typeof DeployApplicationSuccessSchemas>;
export type DeployApplicationError = ResponseUnion<typeof DeployApplicationErrorSchemas>;
export type DeployApplicationResponse = DeployApplicationSuccess | DeployApplicationError;
export type DeployApplicationFailure = OperationFailure<typeof DeployApplicationErrorSchemas>;

const deployApplicationOperation: OperationDescriptor<typeof DeployApplicationSuccessSchemas, typeof DeployApplicationErrorSchemas> = {
    name: "deployApplication",
    method: "POST",
    path: "/apps/{appId}/deploy",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeployApplicationInput,
    success: DeployApplicationSuccessSchemas,
    error: DeployApplicationErrorSchemas,
  };
export const UndeployApplicationInput = z.object({
    path: z.object({
      appId: z.string()
    })
  });

export type UndeployApplicationInput = z.infer<typeof UndeployApplicationInput>;

export const UndeployApplicationResponseStatus200 = z.undefined();
export const UndeployApplicationResponseStatus401 = Schemas.ProblemDetails;
export const UndeployApplicationResponseStatus404 = Schemas.ErrorDetails;
export const UndeployApplicationResponseStatus409 = Schemas.ErrorDetails;
export const UndeployApplicationResponseStatus500 = Schemas.ErrorDetails;
const UndeployApplicationSuccessSchemas = {
    "200": { schema: UndeployApplicationResponseStatus200, kind: "empty" },
  } as const;
const UndeployApplicationErrorSchemas = {
    "401": { schema: UndeployApplicationResponseStatus401, kind: "json" },
    "404": { schema: UndeployApplicationResponseStatus404, kind: "json" },
    "409": { schema: UndeployApplicationResponseStatus409, kind: "json" },
    "500": { schema: UndeployApplicationResponseStatus500, kind: "json" },
  } as const;

export type UndeployApplicationSuccess = ResponseUnion<typeof UndeployApplicationSuccessSchemas>;
export type UndeployApplicationError = ResponseUnion<typeof UndeployApplicationErrorSchemas>;
export type UndeployApplicationResponse = UndeployApplicationSuccess | UndeployApplicationError;
export type UndeployApplicationFailure = OperationFailure<typeof UndeployApplicationErrorSchemas>;

const undeployApplicationOperation: OperationDescriptor<typeof UndeployApplicationSuccessSchemas, typeof UndeployApplicationErrorSchemas> = {
    name: "undeployApplication",
    method: "POST",
    path: "/apps/{appId}/undeploy",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: UndeployApplicationInput,
    success: UndeployApplicationSuccessSchemas,
    error: UndeployApplicationErrorSchemas,
  };
export const GetApplicationStatisticsInput = z.object({
    path: z.object({
      appId: z.string()
    }),
    query: z.object({
      fromDate: Schemas.DateTime,
      toDate: Schemas.DateTime.optional(),
      granularity: Schemas.DataGranularity
    })
  });

export type GetApplicationStatisticsInput = z.infer<typeof GetApplicationStatisticsInput>;

export const GetApplicationStatisticsResponseStatus200 = Schemas.Statistics;
export const GetApplicationStatisticsResponseStatus400 = Schemas.ErrorDetails;
export const GetApplicationStatisticsResponseStatus401 = Schemas.ProblemDetails;
export const GetApplicationStatisticsResponseStatus404 = Schemas.ErrorDetails;
export const GetApplicationStatisticsResponseStatus500 = Schemas.ErrorDetails;
const GetApplicationStatisticsSuccessSchemas = {
    "200": { schema: GetApplicationStatisticsResponseStatus200, kind: "json" },
  } as const;
const GetApplicationStatisticsErrorSchemas = {
    "400": { schema: GetApplicationStatisticsResponseStatus400, kind: "json" },
    "401": { schema: GetApplicationStatisticsResponseStatus401, kind: "json" },
    "404": { schema: GetApplicationStatisticsResponseStatus404, kind: "json" },
    "500": { schema: GetApplicationStatisticsResponseStatus500, kind: "json" },
  } as const;

export type GetApplicationStatisticsSuccess = ResponseUnion<typeof GetApplicationStatisticsSuccessSchemas>;
export type GetApplicationStatisticsError = ResponseUnion<typeof GetApplicationStatisticsErrorSchemas>;
export type GetApplicationStatisticsResponse = GetApplicationStatisticsSuccess | GetApplicationStatisticsError;
export type GetApplicationStatisticsFailure = OperationFailure<typeof GetApplicationStatisticsErrorSchemas>;

const getApplicationStatisticsOperation: OperationDescriptor<typeof GetApplicationStatisticsSuccessSchemas, typeof GetApplicationStatisticsErrorSchemas> = {
    name: "getApplicationStatistics",
    method: "GET",
    path: "/apps/{appId}/statistics",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetApplicationStatisticsInput,
    success: GetApplicationStatisticsSuccessSchemas,
    error: GetApplicationStatisticsErrorSchemas,
  };
export const GetApplicationStatisticsChartsInput = z.object({
    path: z.object({
      appId: z.string()
    }),
    query: z.object({
      fromDate: Schemas.DateTime,
      toDate: Schemas.DateTime.optional(),
      granularity: Schemas.DataGranularity
    })
  });

export type GetApplicationStatisticsChartsInput = z.infer<typeof GetApplicationStatisticsChartsInput>;

export const GetApplicationStatisticsChartsResponseStatus200 = Schemas.StatisticsCharts;
export const GetApplicationStatisticsChartsResponseStatus400 = Schemas.ErrorDetails;
export const GetApplicationStatisticsChartsResponseStatus401 = Schemas.ProblemDetails;
export const GetApplicationStatisticsChartsResponseStatus404 = Schemas.ErrorDetails;
export const GetApplicationStatisticsChartsResponseStatus500 = Schemas.ErrorDetails;
const GetApplicationStatisticsChartsSuccessSchemas = {
    "200": { schema: GetApplicationStatisticsChartsResponseStatus200, kind: "json" },
  } as const;
const GetApplicationStatisticsChartsErrorSchemas = {
    "400": { schema: GetApplicationStatisticsChartsResponseStatus400, kind: "json" },
    "401": { schema: GetApplicationStatisticsChartsResponseStatus401, kind: "json" },
    "404": { schema: GetApplicationStatisticsChartsResponseStatus404, kind: "json" },
    "500": { schema: GetApplicationStatisticsChartsResponseStatus500, kind: "json" },
  } as const;

export type GetApplicationStatisticsChartsSuccess = ResponseUnion<typeof GetApplicationStatisticsChartsSuccessSchemas>;
export type GetApplicationStatisticsChartsError = ResponseUnion<typeof GetApplicationStatisticsChartsErrorSchemas>;
export type GetApplicationStatisticsChartsResponse = GetApplicationStatisticsChartsSuccess | GetApplicationStatisticsChartsError;
export type GetApplicationStatisticsChartsFailure = OperationFailure<typeof GetApplicationStatisticsChartsErrorSchemas>;

const getApplicationStatisticsChartsOperation: OperationDescriptor<typeof GetApplicationStatisticsChartsSuccessSchemas, typeof GetApplicationStatisticsChartsErrorSchemas> = {
    name: "getApplicationStatisticsCharts",
    method: "GET",
    path: "/apps/{appId}/statistics/charts",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetApplicationStatisticsChartsInput,
    success: GetApplicationStatisticsChartsSuccessSchemas,
    error: GetApplicationStatisticsChartsErrorSchemas,
  };
export const GetApplicationUsageSummaryInput = z.object({
    path: z.object({
      appId: z.string()
    })
  });

export type GetApplicationUsageSummaryInput = z.infer<typeof GetApplicationUsageSummaryInput>;

export const GetApplicationUsageSummaryResponseStatus200 = Schemas.UsageSummary;
export const GetApplicationUsageSummaryResponseStatus401 = z.unknown();
export const GetApplicationUsageSummaryResponseStatus404 = Schemas.ErrorDetails;
export const GetApplicationUsageSummaryResponseStatus500 = Schemas.ErrorDetails;
const GetApplicationUsageSummarySuccessSchemas = {
    "200": { schema: GetApplicationUsageSummaryResponseStatus200, kind: "json" },
  } as const;
const GetApplicationUsageSummaryErrorSchemas = {
    "401": { schema: GetApplicationUsageSummaryResponseStatus401, kind: "empty" },
    "404": { schema: GetApplicationUsageSummaryResponseStatus404, kind: "json" },
    "500": { schema: GetApplicationUsageSummaryResponseStatus500, kind: "json" },
  } as const;

export type GetApplicationUsageSummarySuccess = ResponseUnion<typeof GetApplicationUsageSummarySuccessSchemas>;
export type GetApplicationUsageSummaryError = ResponseUnion<typeof GetApplicationUsageSummaryErrorSchemas>;
export type GetApplicationUsageSummaryResponse = GetApplicationUsageSummarySuccess | GetApplicationUsageSummaryError;
export type GetApplicationUsageSummaryFailure = OperationFailure<typeof GetApplicationUsageSummaryErrorSchemas>;

const getApplicationUsageSummaryOperation: OperationDescriptor<typeof GetApplicationUsageSummarySuccessSchemas, typeof GetApplicationUsageSummaryErrorSchemas> = {
    name: "getApplicationUsageSummary",
    method: "GET",
    path: "/apps/{appId}/summary",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetApplicationUsageSummaryInput,
    success: GetApplicationUsageSummarySuccessSchemas,
    error: GetApplicationUsageSummaryErrorSchemas,
  };
export const GetApplicationOverviewInput = z.object({
    path: z.object({
      appId: z.string()
    })
  });

export type GetApplicationOverviewInput = z.infer<typeof GetApplicationOverviewInput>;

export const GetApplicationOverviewResponseStatus200 = Schemas.Overview;
export const GetApplicationOverviewResponseStatus401 = z.unknown();
export const GetApplicationOverviewResponseStatus404 = Schemas.ErrorDetails;
export const GetApplicationOverviewResponseStatus500 = Schemas.ErrorDetails;
const GetApplicationOverviewSuccessSchemas = {
    "200": { schema: GetApplicationOverviewResponseStatus200, kind: "json" },
  } as const;
const GetApplicationOverviewErrorSchemas = {
    "401": { schema: GetApplicationOverviewResponseStatus401, kind: "empty" },
    "404": { schema: GetApplicationOverviewResponseStatus404, kind: "json" },
    "500": { schema: GetApplicationOverviewResponseStatus500, kind: "json" },
  } as const;

export type GetApplicationOverviewSuccess = ResponseUnion<typeof GetApplicationOverviewSuccessSchemas>;
export type GetApplicationOverviewError = ResponseUnion<typeof GetApplicationOverviewErrorSchemas>;
export type GetApplicationOverviewResponse = GetApplicationOverviewSuccess | GetApplicationOverviewError;
export type GetApplicationOverviewFailure = OperationFailure<typeof GetApplicationOverviewErrorSchemas>;

const getApplicationOverviewOperation: OperationDescriptor<typeof GetApplicationOverviewSuccessSchemas, typeof GetApplicationOverviewErrorSchemas> = {
    name: "getApplicationOverview",
    method: "GET",
    path: "/apps/{appId}/overview",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetApplicationOverviewInput,
    success: GetApplicationOverviewSuccessSchemas,
    error: GetApplicationOverviewErrorSchemas,
  };
export const ListApplicationsInput = z.object({
    query: z.object({
      nextCursor: z.string().optional(),
      limit: z.int().optional()
    }).optional()
  });

export type ListApplicationsInput = z.infer<typeof ListApplicationsInput>;

export const ListApplicationsResponseStatus200 = Schemas.ListApplicationsResponse;
export const ListApplicationsResponseStatus400 = Schemas.ErrorDetails;
export const ListApplicationsResponseStatus401 = Schemas.ProblemDetails;
export const ListApplicationsResponseStatus500 = Schemas.ErrorDetails;
const ListApplicationsSuccessSchemas = {
    "200": { schema: ListApplicationsResponseStatus200, kind: "json" },
  } as const;
const ListApplicationsErrorSchemas = {
    "400": { schema: ListApplicationsResponseStatus400, kind: "json" },
    "401": { schema: ListApplicationsResponseStatus401, kind: "json" },
    "500": { schema: ListApplicationsResponseStatus500, kind: "json" },
  } as const;

export type ListApplicationsSuccess = ResponseUnion<typeof ListApplicationsSuccessSchemas>;
export type ListApplicationsError = ResponseUnion<typeof ListApplicationsErrorSchemas>;
export type ListApplicationsResponse = ListApplicationsSuccess | ListApplicationsError;
export type ListApplicationsFailure = OperationFailure<typeof ListApplicationsErrorSchemas>;

const listApplicationsOperation: OperationDescriptor<typeof ListApplicationsSuccessSchemas, typeof ListApplicationsErrorSchemas> = {
    name: "listApplications",
    method: "GET",
    path: "/apps",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ListApplicationsInput,
    success: ListApplicationsSuccessSchemas,
    error: ListApplicationsErrorSchemas,
  };
export const AddApplicationInput = z.object({
    body: Schemas.AddApplicationRequest.optional()
  });

export type AddApplicationInput = z.infer<typeof AddApplicationInput>;

export const AddApplicationResponseStatus201 = Schemas.AddApplicationResponse;
export const AddApplicationResponseStatus400 = Schemas.ErrorDetails;
export const AddApplicationResponseStatus401 = Schemas.ProblemDetails;
export const AddApplicationResponseStatus403 = Schemas.ErrorDetails;
export const AddApplicationResponseStatus409 = Schemas.ErrorDetails;
export const AddApplicationResponseStatus422 = Schemas.ErrorDetails;
export const AddApplicationResponseStatus500 = Schemas.ErrorDetails;
const AddApplicationSuccessSchemas = {
    "201": { schema: AddApplicationResponseStatus201, kind: "json" },
  } as const;
const AddApplicationErrorSchemas = {
    "400": { schema: AddApplicationResponseStatus400, kind: "json" },
    "401": { schema: AddApplicationResponseStatus401, kind: "json" },
    "403": { schema: AddApplicationResponseStatus403, kind: "json" },
    "409": { schema: AddApplicationResponseStatus409, kind: "json" },
    "422": { schema: AddApplicationResponseStatus422, kind: "json" },
    "500": { schema: AddApplicationResponseStatus500, kind: "json" },
  } as const;

export type AddApplicationSuccess = ResponseUnion<typeof AddApplicationSuccessSchemas>;
export type AddApplicationError = ResponseUnion<typeof AddApplicationErrorSchemas>;
export type AddApplicationResponse = AddApplicationSuccess | AddApplicationError;
export type AddApplicationFailure = OperationFailure<typeof AddApplicationErrorSchemas>;

const addApplicationOperation: OperationDescriptor<typeof AddApplicationSuccessSchemas, typeof AddApplicationErrorSchemas> = {
    name: "addApplication",
    method: "POST",
    path: "/apps",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: AddApplicationInput,
    contentType: "application/json",
    success: AddApplicationSuccessSchemas,
    error: AddApplicationErrorSchemas,
  };
export const GetApplicationInput = z.object({
    path: z.object({
      appId: z.string()
    })
  });

export type GetApplicationInput = z.infer<typeof GetApplicationInput>;

export const GetApplicationResponseStatus200 = Schemas.Application;
export const GetApplicationResponseStatus401 = Schemas.ProblemDetails;
export const GetApplicationResponseStatus404 = Schemas.ErrorDetails;
export const GetApplicationResponseStatus500 = Schemas.ErrorDetails;
const GetApplicationSuccessSchemas = {
    "200": { schema: GetApplicationResponseStatus200, kind: "json" },
  } as const;
const GetApplicationErrorSchemas = {
    "401": { schema: GetApplicationResponseStatus401, kind: "json" },
    "404": { schema: GetApplicationResponseStatus404, kind: "json" },
    "500": { schema: GetApplicationResponseStatus500, kind: "json" },
  } as const;

export type GetApplicationSuccess = ResponseUnion<typeof GetApplicationSuccessSchemas>;
export type GetApplicationError = ResponseUnion<typeof GetApplicationErrorSchemas>;
export type GetApplicationResponse = GetApplicationSuccess | GetApplicationError;
export type GetApplicationFailure = OperationFailure<typeof GetApplicationErrorSchemas>;

const getApplicationOperation: OperationDescriptor<typeof GetApplicationSuccessSchemas, typeof GetApplicationErrorSchemas> = {
    name: "getApplication",
    method: "GET",
    path: "/apps/{appId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetApplicationInput,
    success: GetApplicationSuccessSchemas,
    error: GetApplicationErrorSchemas,
  };
export const UpdateApplicationInput = z.object({
    path: z.object({
      appId: z.string()
    }),
    body: Schemas.AddApplicationRequest.optional()
  });

export type UpdateApplicationInput = z.infer<typeof UpdateApplicationInput>;

export const UpdateApplicationResponseStatus200 = Schemas.AddApplicationResponse;
export const UpdateApplicationResponseStatus400 = Schemas.ErrorDetails;
export const UpdateApplicationResponseStatus401 = Schemas.ProblemDetails;
export const UpdateApplicationResponseStatus403 = Schemas.ErrorDetails;
export const UpdateApplicationResponseStatus404 = Schemas.ProblemDetails;
export const UpdateApplicationResponseStatus422 = Schemas.ErrorDetails;
export const UpdateApplicationResponseStatus500 = Schemas.ErrorDetails;
const UpdateApplicationSuccessSchemas = {
    "200": { schema: UpdateApplicationResponseStatus200, kind: "json" },
  } as const;
const UpdateApplicationErrorSchemas = {
    "400": { schema: UpdateApplicationResponseStatus400, kind: "json" },
    "401": { schema: UpdateApplicationResponseStatus401, kind: "json" },
    "403": { schema: UpdateApplicationResponseStatus403, kind: "json" },
    "404": { schema: UpdateApplicationResponseStatus404, kind: "json" },
    "422": { schema: UpdateApplicationResponseStatus422, kind: "json" },
    "500": { schema: UpdateApplicationResponseStatus500, kind: "json" },
  } as const;

export type UpdateApplicationSuccess = ResponseUnion<typeof UpdateApplicationSuccessSchemas>;
export type UpdateApplicationError = ResponseUnion<typeof UpdateApplicationErrorSchemas>;
export type UpdateApplicationResponse = UpdateApplicationSuccess | UpdateApplicationError;
export type UpdateApplicationFailure = OperationFailure<typeof UpdateApplicationErrorSchemas>;

const updateApplicationOperation: OperationDescriptor<typeof UpdateApplicationSuccessSchemas, typeof UpdateApplicationErrorSchemas> = {
    name: "updateApplication",
    method: "PUT",
    path: "/apps/{appId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: UpdateApplicationInput,
    contentType: "application/json",
    success: UpdateApplicationSuccessSchemas,
    error: UpdateApplicationErrorSchemas,
  };
export const PatchApplicationInput = z.object({
    path: z.object({
      appId: z.string()
    }),
    body: Schemas.PatchApplicationRequest.optional()
  });

export type PatchApplicationInput = z.infer<typeof PatchApplicationInput>;

export const PatchApplicationResponseStatus200 = Schemas.AddApplicationResponse;
export const PatchApplicationResponseStatus400 = Schemas.ErrorDetails;
export const PatchApplicationResponseStatus401 = Schemas.ProblemDetails;
export const PatchApplicationResponseStatus403 = Schemas.ErrorDetails;
export const PatchApplicationResponseStatus404 = Schemas.ProblemDetails;
export const PatchApplicationResponseStatus422 = Schemas.ErrorDetails;
export const PatchApplicationResponseStatus500 = Schemas.ErrorDetails;
const PatchApplicationSuccessSchemas = {
    "200": { schema: PatchApplicationResponseStatus200, kind: "json" },
  } as const;
const PatchApplicationErrorSchemas = {
    "400": { schema: PatchApplicationResponseStatus400, kind: "json" },
    "401": { schema: PatchApplicationResponseStatus401, kind: "json" },
    "403": { schema: PatchApplicationResponseStatus403, kind: "json" },
    "404": { schema: PatchApplicationResponseStatus404, kind: "json" },
    "422": { schema: PatchApplicationResponseStatus422, kind: "json" },
    "500": { schema: PatchApplicationResponseStatus500, kind: "json" },
  } as const;

export type PatchApplicationSuccess = ResponseUnion<typeof PatchApplicationSuccessSchemas>;
export type PatchApplicationError = ResponseUnion<typeof PatchApplicationErrorSchemas>;
export type PatchApplicationResponse = PatchApplicationSuccess | PatchApplicationError;
export type PatchApplicationFailure = OperationFailure<typeof PatchApplicationErrorSchemas>;

const patchApplicationOperation: OperationDescriptor<typeof PatchApplicationSuccessSchemas, typeof PatchApplicationErrorSchemas> = {
    name: "patchApplication",
    method: "PATCH",
    path: "/apps/{appId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PatchApplicationInput,
    contentType: "application/json",
    success: PatchApplicationSuccessSchemas,
    error: PatchApplicationErrorSchemas,
  };
export const DeleteApplicationInput = z.object({
    path: z.object({
      appId: z.string()
    })
  });

export type DeleteApplicationInput = z.infer<typeof DeleteApplicationInput>;

export const DeleteApplicationResponseStatus200 = z.undefined();
export const DeleteApplicationResponseStatus401 = Schemas.ProblemDetails;
export const DeleteApplicationResponseStatus403 = Schemas.ProblemDetails;
export const DeleteApplicationResponseStatus404 = Schemas.ProblemDetails;
export const DeleteApplicationResponseStatus500 = Schemas.ErrorDetails;
const DeleteApplicationSuccessSchemas = {
    "200": { schema: DeleteApplicationResponseStatus200, kind: "empty" },
  } as const;
const DeleteApplicationErrorSchemas = {
    "401": { schema: DeleteApplicationResponseStatus401, kind: "json" },
    "403": { schema: DeleteApplicationResponseStatus403, kind: "json" },
    "404": { schema: DeleteApplicationResponseStatus404, kind: "json" },
    "500": { schema: DeleteApplicationResponseStatus500, kind: "json" },
  } as const;

export type DeleteApplicationSuccess = ResponseUnion<typeof DeleteApplicationSuccessSchemas>;
export type DeleteApplicationError = ResponseUnion<typeof DeleteApplicationErrorSchemas>;
export type DeleteApplicationResponse = DeleteApplicationSuccess | DeleteApplicationError;
export type DeleteApplicationFailure = OperationFailure<typeof DeleteApplicationErrorSchemas>;

const deleteApplicationOperation: OperationDescriptor<typeof DeleteApplicationSuccessSchemas, typeof DeleteApplicationErrorSchemas> = {
    name: "deleteApplication",
    method: "DELETE",
    path: "/apps/{appId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeleteApplicationInput,
    success: DeleteApplicationSuccessSchemas,
    error: DeleteApplicationErrorSchemas,
  };
export const RestartApplicationInput = z.object({
    path: z.object({
      appId: z.string()
    })
  });

export type RestartApplicationInput = z.infer<typeof RestartApplicationInput>;

export const RestartApplicationResponseStatus200 = z.undefined();
export const RestartApplicationResponseStatus401 = Schemas.ProblemDetails;
export const RestartApplicationResponseStatus403 = Schemas.ProblemDetails;
export const RestartApplicationResponseStatus404 = Schemas.ErrorDetails;
export const RestartApplicationResponseStatus409 = Schemas.ErrorDetails;
export const RestartApplicationResponseStatus500 = Schemas.ErrorDetails;
const RestartApplicationSuccessSchemas = {
    "200": { schema: RestartApplicationResponseStatus200, kind: "empty" },
  } as const;
const RestartApplicationErrorSchemas = {
    "401": { schema: RestartApplicationResponseStatus401, kind: "json" },
    "403": { schema: RestartApplicationResponseStatus403, kind: "json" },
    "404": { schema: RestartApplicationResponseStatus404, kind: "json" },
    "409": { schema: RestartApplicationResponseStatus409, kind: "json" },
    "500": { schema: RestartApplicationResponseStatus500, kind: "json" },
  } as const;

export type RestartApplicationSuccess = ResponseUnion<typeof RestartApplicationSuccessSchemas>;
export type RestartApplicationError = ResponseUnion<typeof RestartApplicationErrorSchemas>;
export type RestartApplicationResponse = RestartApplicationSuccess | RestartApplicationError;
export type RestartApplicationFailure = OperationFailure<typeof RestartApplicationErrorSchemas>;

const restartApplicationOperation: OperationDescriptor<typeof RestartApplicationSuccessSchemas, typeof RestartApplicationErrorSchemas> = {
    name: "restartApplication",
    method: "POST",
    path: "/apps/{appId}/restart",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: RestartApplicationInput,
    success: RestartApplicationSuccessSchemas,
    error: RestartApplicationErrorSchemas,
  };
export const GetApplicationLogLabelValuesInput = z.object({
    path: z.object({
      appId: z.string(),
      labelId: Schemas.LogLabel
    }),
    query: z.object({
      from: Schemas.DateTime.optional(),
      to: Schemas.DateTime.optional()
    }).optional()
  });

export type GetApplicationLogLabelValuesInput = z.infer<typeof GetApplicationLogLabelValuesInput>;

export const GetApplicationLogLabelValuesResponseStatus200 = Schemas.GetApplicationLogLabelValuesResponse;
export const GetApplicationLogLabelValuesResponseStatus400 = Schemas.ErrorDetails;
export const GetApplicationLogLabelValuesResponseStatus401 = Schemas.ErrorDetails;
export const GetApplicationLogLabelValuesResponseStatus404 = Schemas.ErrorDetails;
export const GetApplicationLogLabelValuesResponseStatus429 = Schemas.ProblemDetails;
export const GetApplicationLogLabelValuesResponseStatus500 = Schemas.ErrorDetails;
const GetApplicationLogLabelValuesSuccessSchemas = {
    "200": { schema: GetApplicationLogLabelValuesResponseStatus200, kind: "json" },
  } as const;
const GetApplicationLogLabelValuesErrorSchemas = {
    "400": { schema: GetApplicationLogLabelValuesResponseStatus400, kind: "json" },
    "401": { schema: GetApplicationLogLabelValuesResponseStatus401, kind: "json" },
    "404": { schema: GetApplicationLogLabelValuesResponseStatus404, kind: "json" },
    "429": { schema: GetApplicationLogLabelValuesResponseStatus429, kind: "json" },
    "500": { schema: GetApplicationLogLabelValuesResponseStatus500, kind: "json" },
  } as const;

export type GetApplicationLogLabelValuesSuccess = ResponseUnion<typeof GetApplicationLogLabelValuesSuccessSchemas>;
export type GetApplicationLogLabelValuesError = ResponseUnion<typeof GetApplicationLogLabelValuesErrorSchemas>;
export type GetApplicationLogLabelValuesResponse = GetApplicationLogLabelValuesSuccess | GetApplicationLogLabelValuesError;
export type GetApplicationLogLabelValuesFailure = OperationFailure<typeof GetApplicationLogLabelValuesErrorSchemas>;

const getApplicationLogLabelValuesOperation: OperationDescriptor<typeof GetApplicationLogLabelValuesSuccessSchemas, typeof GetApplicationLogLabelValuesErrorSchemas> = {
    name: "getApplicationLogLabelValues",
    method: "GET",
    path: "/apps/{appId}/logs/labels/{labelId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetApplicationLogLabelValuesInput,
    success: GetApplicationLogLabelValuesSuccessSchemas,
    error: GetApplicationLogLabelValuesErrorSchemas,
  };
export const GetApplicationLogsInput = z.object({
    path: z.object({
      appId: z.string()
    }),
    query: z.object({
      from: Schemas.DateTime.optional(),
      to: Schemas.DateTime.optional(),
      pod: z.array(z.string()).optional(),
      container: z.array(z.string()).optional(),
      source: z.array(z.string()).optional(),
      search: z.string().optional(),
      region: z.array(z.string()).optional(),
      sort: Schemas.Sorting.optional(),
      orderBy: z.array(Schemas.LogLabel).optional(),
      limit: z.int().optional(),
      offset: z.int().optional()
    }).optional()
  });

export type GetApplicationLogsInput = z.infer<typeof GetApplicationLogsInput>;

export const GetApplicationLogsResponseStatus200 = Schemas.SearchApplicationLogsResponse;
export const GetApplicationLogsResponseStatus400 = Schemas.ErrorDetails;
export const GetApplicationLogsResponseStatus401 = Schemas.ErrorDetails;
export const GetApplicationLogsResponseStatus404 = Schemas.ErrorDetails;
export const GetApplicationLogsResponseStatus429 = Schemas.ProblemDetails;
export const GetApplicationLogsResponseStatus500 = Schemas.ErrorDetails;
const GetApplicationLogsSuccessSchemas = {
    "200": { schema: GetApplicationLogsResponseStatus200, kind: "json" },
  } as const;
const GetApplicationLogsErrorSchemas = {
    "400": { schema: GetApplicationLogsResponseStatus400, kind: "json" },
    "401": { schema: GetApplicationLogsResponseStatus401, kind: "json" },
    "404": { schema: GetApplicationLogsResponseStatus404, kind: "json" },
    "429": { schema: GetApplicationLogsResponseStatus429, kind: "json" },
    "500": { schema: GetApplicationLogsResponseStatus500, kind: "json" },
  } as const;

export type GetApplicationLogsSuccess = ResponseUnion<typeof GetApplicationLogsSuccessSchemas>;
export type GetApplicationLogsError = ResponseUnion<typeof GetApplicationLogsErrorSchemas>;
export type GetApplicationLogsResponse = GetApplicationLogsSuccess | GetApplicationLogsError;
export type GetApplicationLogsFailure = OperationFailure<typeof GetApplicationLogsErrorSchemas>;

const getApplicationLogsOperation: OperationDescriptor<typeof GetApplicationLogsSuccessSchemas, typeof GetApplicationLogsErrorSchemas> = {
    name: "getApplicationLogs",
    method: "GET",
    path: "/apps/{appId}/logs",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetApplicationLogsInput,
    success: GetApplicationLogsSuccessSchemas,
    error: GetApplicationLogsErrorSchemas,
  };
export const ListApplicationLogLabelsInput = z.object({
    path: z.object({
      appId: z.string()
    })
  });

export type ListApplicationLogLabelsInput = z.infer<typeof ListApplicationLogLabelsInput>;

export const ListApplicationLogLabelsResponseStatus200 = Schemas.ListApplicationLogLabelsResponse;
export const ListApplicationLogLabelsResponseStatus401 = Schemas.ErrorDetails;
export const ListApplicationLogLabelsResponseStatus404 = Schemas.ErrorDetails;
export const ListApplicationLogLabelsResponseStatus429 = Schemas.ProblemDetails;
export const ListApplicationLogLabelsResponseStatus500 = Schemas.ErrorDetails;
const ListApplicationLogLabelsSuccessSchemas = {
    "200": { schema: ListApplicationLogLabelsResponseStatus200, kind: "json" },
  } as const;
const ListApplicationLogLabelsErrorSchemas = {
    "401": { schema: ListApplicationLogLabelsResponseStatus401, kind: "json" },
    "404": { schema: ListApplicationLogLabelsResponseStatus404, kind: "json" },
    "429": { schema: ListApplicationLogLabelsResponseStatus429, kind: "json" },
    "500": { schema: ListApplicationLogLabelsResponseStatus500, kind: "json" },
  } as const;

export type ListApplicationLogLabelsSuccess = ResponseUnion<typeof ListApplicationLogLabelsSuccessSchemas>;
export type ListApplicationLogLabelsError = ResponseUnion<typeof ListApplicationLogLabelsErrorSchemas>;
export type ListApplicationLogLabelsResponse = ListApplicationLogLabelsSuccess | ListApplicationLogLabelsError;
export type ListApplicationLogLabelsFailure = OperationFailure<typeof ListApplicationLogLabelsErrorSchemas>;

const listApplicationLogLabelsOperation: OperationDescriptor<typeof ListApplicationLogLabelsSuccessSchemas, typeof ListApplicationLogLabelsErrorSchemas> = {
    name: "listApplicationLogLabels",
    method: "GET",
    path: "/apps/{appId}/logs/labels",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ListApplicationLogLabelsInput,
    success: ListApplicationLogLabelsSuccessSchemas,
    error: ListApplicationLogLabelsErrorSchemas,
  };
export const GetApplicationBySlugInput = z.object({
    path: z.object({
      slug: z.string()
    })
  });

export type GetApplicationBySlugInput = z.infer<typeof GetApplicationBySlugInput>;

export const GetApplicationBySlugResponseStatus200 = Schemas.Application;
export const GetApplicationBySlugResponseStatus401 = Schemas.ProblemDetails;
export const GetApplicationBySlugResponseStatus404 = Schemas.ErrorDetails;
export const GetApplicationBySlugResponseStatus500 = Schemas.ErrorDetails;
const GetApplicationBySlugSuccessSchemas = {
    "200": { schema: GetApplicationBySlugResponseStatus200, kind: "json" },
  } as const;
const GetApplicationBySlugErrorSchemas = {
    "401": { schema: GetApplicationBySlugResponseStatus401, kind: "json" },
    "404": { schema: GetApplicationBySlugResponseStatus404, kind: "json" },
    "500": { schema: GetApplicationBySlugResponseStatus500, kind: "json" },
  } as const;

export type GetApplicationBySlugSuccess = ResponseUnion<typeof GetApplicationBySlugSuccessSchemas>;
export type GetApplicationBySlugError = ResponseUnion<typeof GetApplicationBySlugErrorSchemas>;
export type GetApplicationBySlugResponse = GetApplicationBySlugSuccess | GetApplicationBySlugError;
export type GetApplicationBySlugFailure = OperationFailure<typeof GetApplicationBySlugErrorSchemas>;

const getApplicationBySlugOperation: OperationDescriptor<typeof GetApplicationBySlugSuccessSchemas, typeof GetApplicationBySlugErrorSchemas> = {
    name: "getApplicationBySlug",
    method: "GET",
    path: "/apps/by-slug/{slug}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetApplicationBySlugInput,
    success: GetApplicationBySlugSuccessSchemas,
    error: GetApplicationBySlugErrorSchemas,
  };
export const PostAppsAppIdExecInput = z.object({
    path: z.object({
      appId: z.string()
    }),
    body: Schemas.ExecSessionRequest.optional()
  });

export type PostAppsAppIdExecInput = z.infer<typeof PostAppsAppIdExecInput>;

export const PostAppsAppIdExecResponseStatus200 = Schemas.ExecSessionResponse;
export const PostAppsAppIdExecResponseStatus400 = Schemas.ErrorDetails;
export const PostAppsAppIdExecResponseStatus401 = Schemas.ProblemDetails;
export const PostAppsAppIdExecResponseStatus404 = Schemas.ErrorDetails;
export const PostAppsAppIdExecResponseStatus409 = Schemas.ErrorDetails;
const PostAppsAppIdExecSuccessSchemas = {
    "200": { schema: PostAppsAppIdExecResponseStatus200, kind: "json" },
  } as const;
const PostAppsAppIdExecErrorSchemas = {
    "400": { schema: PostAppsAppIdExecResponseStatus400, kind: "json" },
    "401": { schema: PostAppsAppIdExecResponseStatus401, kind: "json" },
    "404": { schema: PostAppsAppIdExecResponseStatus404, kind: "json" },
    "409": { schema: PostAppsAppIdExecResponseStatus409, kind: "json" },
  } as const;

export type PostAppsAppIdExecSuccess = ResponseUnion<typeof PostAppsAppIdExecSuccessSchemas>;
export type PostAppsAppIdExecError = ResponseUnion<typeof PostAppsAppIdExecErrorSchemas>;
export type PostAppsAppIdExecResponse = PostAppsAppIdExecSuccess | PostAppsAppIdExecError;
export type PostAppsAppIdExecFailure = OperationFailure<typeof PostAppsAppIdExecErrorSchemas>;

const postAppsAppIdExecOperation: OperationDescriptor<typeof PostAppsAppIdExecSuccessSchemas, typeof PostAppsAppIdExecErrorSchemas> = {
    name: "postAppsAppIdExec",
    method: "POST",
    path: "/apps/{appId}/exec",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PostAppsAppIdExecInput,
    contentType: "application/json",
    success: PostAppsAppIdExecSuccessSchemas,
    error: PostAppsAppIdExecErrorSchemas,
  };
export const GetApplicationAutoscalingInput = z.object({
    path: z.object({
      appId: z.string()
    })
  });

export type GetApplicationAutoscalingInput = z.infer<typeof GetApplicationAutoscalingInput>;

export const GetApplicationAutoscalingResponseStatus200 = Schemas.AutoscalingSettings;
export const GetApplicationAutoscalingResponseStatus401 = Schemas.ProblemDetails;
export const GetApplicationAutoscalingResponseStatus404 = Schemas.ErrorDetails;
export const GetApplicationAutoscalingResponseStatus500 = Schemas.ErrorDetails;
const GetApplicationAutoscalingSuccessSchemas = {
    "200": { schema: GetApplicationAutoscalingResponseStatus200, kind: "json" },
  } as const;
const GetApplicationAutoscalingErrorSchemas = {
    "401": { schema: GetApplicationAutoscalingResponseStatus401, kind: "json" },
    "404": { schema: GetApplicationAutoscalingResponseStatus404, kind: "json" },
    "500": { schema: GetApplicationAutoscalingResponseStatus500, kind: "json" },
  } as const;

export type GetApplicationAutoscalingSuccess = ResponseUnion<typeof GetApplicationAutoscalingSuccessSchemas>;
export type GetApplicationAutoscalingError = ResponseUnion<typeof GetApplicationAutoscalingErrorSchemas>;
export type GetApplicationAutoscalingResponse = GetApplicationAutoscalingSuccess | GetApplicationAutoscalingError;
export type GetApplicationAutoscalingFailure = OperationFailure<typeof GetApplicationAutoscalingErrorSchemas>;

const getApplicationAutoscalingOperation: OperationDescriptor<typeof GetApplicationAutoscalingSuccessSchemas, typeof GetApplicationAutoscalingErrorSchemas> = {
    name: "getApplicationAutoscaling",
    method: "GET",
    path: "/apps/{appId}/autoscaling",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetApplicationAutoscalingInput,
    success: GetApplicationAutoscalingSuccessSchemas,
    error: GetApplicationAutoscalingErrorSchemas,
  };
export const UpdateApplicationAutoscalingInput = z.object({
    path: z.object({
      appId: z.string()
    }),
    body: Schemas.AutoscalingSettings.optional()
  });

export type UpdateApplicationAutoscalingInput = z.infer<typeof UpdateApplicationAutoscalingInput>;

export const UpdateApplicationAutoscalingResponseStatus200 = z.undefined();
export const UpdateApplicationAutoscalingResponseStatus400 = Schemas.ErrorDetails;
export const UpdateApplicationAutoscalingResponseStatus401 = Schemas.ProblemDetails;
export const UpdateApplicationAutoscalingResponseStatus403 = Schemas.ErrorDetails;
export const UpdateApplicationAutoscalingResponseStatus404 = Schemas.ErrorDetails;
export const UpdateApplicationAutoscalingResponseStatus422 = Schemas.ErrorDetails;
export const UpdateApplicationAutoscalingResponseStatus500 = Schemas.ErrorDetails;
const UpdateApplicationAutoscalingSuccessSchemas = {
    "200": { schema: UpdateApplicationAutoscalingResponseStatus200, kind: "empty" },
  } as const;
const UpdateApplicationAutoscalingErrorSchemas = {
    "400": { schema: UpdateApplicationAutoscalingResponseStatus400, kind: "json" },
    "401": { schema: UpdateApplicationAutoscalingResponseStatus401, kind: "json" },
    "403": { schema: UpdateApplicationAutoscalingResponseStatus403, kind: "json" },
    "404": { schema: UpdateApplicationAutoscalingResponseStatus404, kind: "json" },
    "422": { schema: UpdateApplicationAutoscalingResponseStatus422, kind: "json" },
    "500": { schema: UpdateApplicationAutoscalingResponseStatus500, kind: "json" },
  } as const;

export type UpdateApplicationAutoscalingSuccess = ResponseUnion<typeof UpdateApplicationAutoscalingSuccessSchemas>;
export type UpdateApplicationAutoscalingError = ResponseUnion<typeof UpdateApplicationAutoscalingErrorSchemas>;
export type UpdateApplicationAutoscalingResponse = UpdateApplicationAutoscalingSuccess | UpdateApplicationAutoscalingError;
export type UpdateApplicationAutoscalingFailure = OperationFailure<typeof UpdateApplicationAutoscalingErrorSchemas>;

const updateApplicationAutoscalingOperation: OperationDescriptor<typeof UpdateApplicationAutoscalingSuccessSchemas, typeof UpdateApplicationAutoscalingErrorSchemas> = {
    name: "updateApplicationAutoscaling",
    method: "PUT",
    path: "/apps/{appId}/autoscaling",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: UpdateApplicationAutoscalingInput,
    contentType: "application/json",
    success: UpdateApplicationAutoscalingSuccessSchemas,
    error: UpdateApplicationAutoscalingErrorSchemas,
  };
export const ListContainerRegistriesResponseStatus200 = Schemas.ListContainerRegistriesResponse;
export const ListContainerRegistriesResponseStatus401 = Schemas.ProblemDetails;
export const ListContainerRegistriesResponseStatus500 = Schemas.ErrorDetails;
const ListContainerRegistriesSuccessSchemas = {
    "200": { schema: ListContainerRegistriesResponseStatus200, kind: "json" },
  } as const;
const ListContainerRegistriesErrorSchemas = {
    "401": { schema: ListContainerRegistriesResponseStatus401, kind: "json" },
    "500": { schema: ListContainerRegistriesResponseStatus500, kind: "json" },
  } as const;

export type ListContainerRegistriesSuccess = ResponseUnion<typeof ListContainerRegistriesSuccessSchemas>;
export type ListContainerRegistriesError = ResponseUnion<typeof ListContainerRegistriesErrorSchemas>;
export type ListContainerRegistriesResponse = ListContainerRegistriesSuccess | ListContainerRegistriesError;
export type ListContainerRegistriesFailure = OperationFailure<typeof ListContainerRegistriesErrorSchemas>;

const listContainerRegistriesOperation: OperationDescriptor<typeof ListContainerRegistriesSuccessSchemas, typeof ListContainerRegistriesErrorSchemas> = {
    name: "listContainerRegistries",
    method: "GET",
    path: "/registries",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    success: ListContainerRegistriesSuccessSchemas,
    error: ListContainerRegistriesErrorSchemas,
  };
export const AddContainerRegistryInput = z.object({
    body: Schemas.ContainerRegistryRequest.optional()
  });

export type AddContainerRegistryInput = z.infer<typeof AddContainerRegistryInput>;

export const AddContainerRegistryResponseStatus200 = Schemas.SaveContainerRegistryResult;
export const AddContainerRegistryResponseStatus400 = Schemas.ErrorDetails;
export const AddContainerRegistryResponseStatus401 = Schemas.ProblemDetails;
export const AddContainerRegistryResponseStatus500 = Schemas.ErrorDetails;
const AddContainerRegistrySuccessSchemas = {
    "200": { schema: AddContainerRegistryResponseStatus200, kind: "json" },
  } as const;
const AddContainerRegistryErrorSchemas = {
    "400": { schema: AddContainerRegistryResponseStatus400, kind: "json" },
    "401": { schema: AddContainerRegistryResponseStatus401, kind: "json" },
    "500": { schema: AddContainerRegistryResponseStatus500, kind: "json" },
  } as const;

export type AddContainerRegistrySuccess = ResponseUnion<typeof AddContainerRegistrySuccessSchemas>;
export type AddContainerRegistryError = ResponseUnion<typeof AddContainerRegistryErrorSchemas>;
export type AddContainerRegistryResponse = AddContainerRegistrySuccess | AddContainerRegistryError;
export type AddContainerRegistryFailure = OperationFailure<typeof AddContainerRegistryErrorSchemas>;

const addContainerRegistryOperation: OperationDescriptor<typeof AddContainerRegistrySuccessSchemas, typeof AddContainerRegistryErrorSchemas> = {
    name: "addContainerRegistry",
    method: "POST",
    path: "/registries",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: AddContainerRegistryInput,
    contentType: "application/json",
    success: AddContainerRegistrySuccessSchemas,
    error: AddContainerRegistryErrorSchemas,
  };
export const SearchForPublicContainerImagesInput = z.object({
    body: Schemas.SearchPublicContainerImagesRequest.optional()
  });

export type SearchForPublicContainerImagesInput = z.infer<typeof SearchForPublicContainerImagesInput>;

export const SearchForPublicContainerImagesResponseStatus200 = z.array(Schemas.ContainerImage);
export const SearchForPublicContainerImagesResponseStatus401 = Schemas.ProblemDetails;
export const SearchForPublicContainerImagesResponseStatus422 = Schemas.ErrorDetails;
export const SearchForPublicContainerImagesResponseStatus500 = Schemas.ErrorDetails;
const SearchForPublicContainerImagesSuccessSchemas = {
    "200": { schema: SearchForPublicContainerImagesResponseStatus200, kind: "json" },
  } as const;
const SearchForPublicContainerImagesErrorSchemas = {
    "401": { schema: SearchForPublicContainerImagesResponseStatus401, kind: "json" },
    "422": { schema: SearchForPublicContainerImagesResponseStatus422, kind: "json" },
    "500": { schema: SearchForPublicContainerImagesResponseStatus500, kind: "json" },
  } as const;

export type SearchForPublicContainerImagesSuccess = ResponseUnion<typeof SearchForPublicContainerImagesSuccessSchemas>;
export type SearchForPublicContainerImagesError = ResponseUnion<typeof SearchForPublicContainerImagesErrorSchemas>;
export type SearchForPublicContainerImagesResponse = SearchForPublicContainerImagesSuccess | SearchForPublicContainerImagesError;
export type SearchForPublicContainerImagesFailure = OperationFailure<typeof SearchForPublicContainerImagesErrorSchemas>;

const searchForPublicContainerImagesOperation: OperationDescriptor<typeof SearchForPublicContainerImagesSuccessSchemas, typeof SearchForPublicContainerImagesErrorSchemas> = {
    name: "searchForPublicContainerImages",
    method: "POST",
    path: "/registries/public-images/search",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: SearchForPublicContainerImagesInput,
    contentType: "application/json",
    success: SearchForPublicContainerImagesSuccessSchemas,
    error: SearchForPublicContainerImagesErrorSchemas,
  };
export const ListContainerImagesInput = z.object({
    body: Schemas.ListContainerImagesRequest.optional()
  });

export type ListContainerImagesInput = z.infer<typeof ListContainerImagesInput>;

export const ListContainerImagesResponseStatus200 = z.array(Schemas.ContainerImage);
export const ListContainerImagesResponseStatus401 = Schemas.ProblemDetails;
export const ListContainerImagesResponseStatus422 = Schemas.ErrorDetails;
export const ListContainerImagesResponseStatus500 = Schemas.ErrorDetails;
const ListContainerImagesSuccessSchemas = {
    "200": { schema: ListContainerImagesResponseStatus200, kind: "json" },
  } as const;
const ListContainerImagesErrorSchemas = {
    "401": { schema: ListContainerImagesResponseStatus401, kind: "json" },
    "422": { schema: ListContainerImagesResponseStatus422, kind: "json" },
    "500": { schema: ListContainerImagesResponseStatus500, kind: "json" },
  } as const;

export type ListContainerImagesSuccess = ResponseUnion<typeof ListContainerImagesSuccessSchemas>;
export type ListContainerImagesError = ResponseUnion<typeof ListContainerImagesErrorSchemas>;
export type ListContainerImagesResponse = ListContainerImagesSuccess | ListContainerImagesError;
export type ListContainerImagesFailure = OperationFailure<typeof ListContainerImagesErrorSchemas>;

const listContainerImagesOperation: OperationDescriptor<typeof ListContainerImagesSuccessSchemas, typeof ListContainerImagesErrorSchemas> = {
    name: "listContainerImages",
    method: "POST",
    path: "/registries/images",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ListContainerImagesInput,
    contentType: "application/json",
    success: ListContainerImagesSuccessSchemas,
    error: ListContainerImagesErrorSchemas,
  };
export const GetContainerRegistryInput = z.object({
    path: z.object({
      registryId: z.int()
    })
  });

export type GetContainerRegistryInput = z.infer<typeof GetContainerRegistryInput>;

export const GetContainerRegistryResponseStatus200 = Schemas.ContainerRegistry;
export const GetContainerRegistryResponseStatus401 = Schemas.ProblemDetails;
export const GetContainerRegistryResponseStatus404 = Schemas.ErrorDetails;
export const GetContainerRegistryResponseStatus500 = Schemas.ErrorDetails;
const GetContainerRegistrySuccessSchemas = {
    "200": { schema: GetContainerRegistryResponseStatus200, kind: "json" },
  } as const;
const GetContainerRegistryErrorSchemas = {
    "401": { schema: GetContainerRegistryResponseStatus401, kind: "json" },
    "404": { schema: GetContainerRegistryResponseStatus404, kind: "json" },
    "500": { schema: GetContainerRegistryResponseStatus500, kind: "json" },
  } as const;

export type GetContainerRegistrySuccess = ResponseUnion<typeof GetContainerRegistrySuccessSchemas>;
export type GetContainerRegistryError = ResponseUnion<typeof GetContainerRegistryErrorSchemas>;
export type GetContainerRegistryResponse = GetContainerRegistrySuccess | GetContainerRegistryError;
export type GetContainerRegistryFailure = OperationFailure<typeof GetContainerRegistryErrorSchemas>;

const getContainerRegistryOperation: OperationDescriptor<typeof GetContainerRegistrySuccessSchemas, typeof GetContainerRegistryErrorSchemas> = {
    name: "getContainerRegistry",
    method: "GET",
    path: "/registries/{registryId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetContainerRegistryInput,
    success: GetContainerRegistrySuccessSchemas,
    error: GetContainerRegistryErrorSchemas,
  };
export const UpdateContainerRegistryInput = z.object({
    path: z.object({
      registryId: z.int()
    }),
    body: Schemas.ContainerRegistryRequest.optional()
  });

export type UpdateContainerRegistryInput = z.infer<typeof UpdateContainerRegistryInput>;

export const UpdateContainerRegistryResponseStatus200 = Schemas.SaveContainerRegistryResult;
export const UpdateContainerRegistryResponseStatus400 = Schemas.ErrorDetails;
export const UpdateContainerRegistryResponseStatus401 = Schemas.ProblemDetails;
export const UpdateContainerRegistryResponseStatus404 = Schemas.ErrorDetails;
export const UpdateContainerRegistryResponseStatus500 = Schemas.ErrorDetails;
const UpdateContainerRegistrySuccessSchemas = {
    "200": { schema: UpdateContainerRegistryResponseStatus200, kind: "json" },
  } as const;
const UpdateContainerRegistryErrorSchemas = {
    "400": { schema: UpdateContainerRegistryResponseStatus400, kind: "json" },
    "401": { schema: UpdateContainerRegistryResponseStatus401, kind: "json" },
    "404": { schema: UpdateContainerRegistryResponseStatus404, kind: "json" },
    "500": { schema: UpdateContainerRegistryResponseStatus500, kind: "json" },
  } as const;

export type UpdateContainerRegistrySuccess = ResponseUnion<typeof UpdateContainerRegistrySuccessSchemas>;
export type UpdateContainerRegistryError = ResponseUnion<typeof UpdateContainerRegistryErrorSchemas>;
export type UpdateContainerRegistryResponse = UpdateContainerRegistrySuccess | UpdateContainerRegistryError;
export type UpdateContainerRegistryFailure = OperationFailure<typeof UpdateContainerRegistryErrorSchemas>;

const updateContainerRegistryOperation: OperationDescriptor<typeof UpdateContainerRegistrySuccessSchemas, typeof UpdateContainerRegistryErrorSchemas> = {
    name: "updateContainerRegistry",
    method: "PUT",
    path: "/registries/{registryId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: UpdateContainerRegistryInput,
    contentType: "application/json",
    success: UpdateContainerRegistrySuccessSchemas,
    error: UpdateContainerRegistryErrorSchemas,
  };
export const DeleteContainerRegistryInput = z.object({
    path: z.object({
      registryId: z.int()
    })
  });

export type DeleteContainerRegistryInput = z.infer<typeof DeleteContainerRegistryInput>;

export const DeleteContainerRegistryResponseStatus200 = Schemas.RemoveContainerRegistryResult;
export const DeleteContainerRegistryResponseStatus401 = Schemas.ProblemDetails;
export const DeleteContainerRegistryResponseStatus409 = Schemas.ErrorDetails;
export const DeleteContainerRegistryResponseStatus500 = Schemas.ErrorDetails;
const DeleteContainerRegistrySuccessSchemas = {
    "200": { schema: DeleteContainerRegistryResponseStatus200, kind: "json" },
  } as const;
const DeleteContainerRegistryErrorSchemas = {
    "401": { schema: DeleteContainerRegistryResponseStatus401, kind: "json" },
    "409": { schema: DeleteContainerRegistryResponseStatus409, kind: "json" },
    "500": { schema: DeleteContainerRegistryResponseStatus500, kind: "json" },
  } as const;

export type DeleteContainerRegistrySuccess = ResponseUnion<typeof DeleteContainerRegistrySuccessSchemas>;
export type DeleteContainerRegistryError = ResponseUnion<typeof DeleteContainerRegistryErrorSchemas>;
export type DeleteContainerRegistryResponse = DeleteContainerRegistrySuccess | DeleteContainerRegistryError;
export type DeleteContainerRegistryFailure = OperationFailure<typeof DeleteContainerRegistryErrorSchemas>;

const deleteContainerRegistryOperation: OperationDescriptor<typeof DeleteContainerRegistrySuccessSchemas, typeof DeleteContainerRegistryErrorSchemas> = {
    name: "deleteContainerRegistry",
    method: "DELETE",
    path: "/registries/{registryId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeleteContainerRegistryInput,
    success: DeleteContainerRegistrySuccessSchemas,
    error: DeleteContainerRegistryErrorSchemas,
  };
export const ListContainerImageTagsInput = z.object({
    body: Schemas.ListContainerImageTagsRequest.optional()
  });

export type ListContainerImageTagsInput = z.infer<typeof ListContainerImageTagsInput>;

export const ListContainerImageTagsResponseStatus200 = z.array(Schemas.ContainerImageTag);
export const ListContainerImageTagsResponseStatus401 = Schemas.ProblemDetails;
export const ListContainerImageTagsResponseStatus422 = Schemas.ErrorDetails;
export const ListContainerImageTagsResponseStatus500 = Schemas.ErrorDetails;
const ListContainerImageTagsSuccessSchemas = {
    "200": { schema: ListContainerImageTagsResponseStatus200, kind: "json" },
  } as const;
const ListContainerImageTagsErrorSchemas = {
    "401": { schema: ListContainerImageTagsResponseStatus401, kind: "json" },
    "422": { schema: ListContainerImageTagsResponseStatus422, kind: "json" },
    "500": { schema: ListContainerImageTagsResponseStatus500, kind: "json" },
  } as const;

export type ListContainerImageTagsSuccess = ResponseUnion<typeof ListContainerImageTagsSuccessSchemas>;
export type ListContainerImageTagsError = ResponseUnion<typeof ListContainerImageTagsErrorSchemas>;
export type ListContainerImageTagsResponse = ListContainerImageTagsSuccess | ListContainerImageTagsError;
export type ListContainerImageTagsFailure = OperationFailure<typeof ListContainerImageTagsErrorSchemas>;

const listContainerImageTagsOperation: OperationDescriptor<typeof ListContainerImageTagsSuccessSchemas, typeof ListContainerImageTagsErrorSchemas> = {
    name: "listContainerImageTags",
    method: "POST",
    path: "/registries/tags",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ListContainerImageTagsInput,
    contentType: "application/json",
    success: ListContainerImageTagsSuccessSchemas,
    error: ListContainerImageTagsErrorSchemas,
  };
export const ListContainerImageTagsPageInput = z.object({
    body: Schemas.ListContainerImageTagsPageRequest.optional()
  });

export type ListContainerImageTagsPageInput = z.infer<typeof ListContainerImageTagsPageInput>;

export const ListContainerImageTagsPageResponseStatus200 = Schemas.ListContainerImageTagsPageResponse;
export const ListContainerImageTagsPageResponseStatus400 = Schemas.ErrorDetails;
export const ListContainerImageTagsPageResponseStatus401 = Schemas.ProblemDetails;
export const ListContainerImageTagsPageResponseStatus422 = Schemas.ErrorDetails;
export const ListContainerImageTagsPageResponseStatus500 = Schemas.ErrorDetails;
const ListContainerImageTagsPageSuccessSchemas = {
    "200": { schema: ListContainerImageTagsPageResponseStatus200, kind: "json" },
  } as const;
const ListContainerImageTagsPageErrorSchemas = {
    "400": { schema: ListContainerImageTagsPageResponseStatus400, kind: "json" },
    "401": { schema: ListContainerImageTagsPageResponseStatus401, kind: "json" },
    "422": { schema: ListContainerImageTagsPageResponseStatus422, kind: "json" },
    "500": { schema: ListContainerImageTagsPageResponseStatus500, kind: "json" },
  } as const;

export type ListContainerImageTagsPageSuccess = ResponseUnion<typeof ListContainerImageTagsPageSuccessSchemas>;
export type ListContainerImageTagsPageError = ResponseUnion<typeof ListContainerImageTagsPageErrorSchemas>;
export type ListContainerImageTagsPageResponse = ListContainerImageTagsPageSuccess | ListContainerImageTagsPageError;
export type ListContainerImageTagsPageFailure = OperationFailure<typeof ListContainerImageTagsPageErrorSchemas>;

const listContainerImageTagsPageOperation: OperationDescriptor<typeof ListContainerImageTagsPageSuccessSchemas, typeof ListContainerImageTagsPageErrorSchemas> = {
    name: "listContainerImageTagsPage",
    method: "POST",
    path: "/registries/tags/paged",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ListContainerImageTagsPageInput,
    contentType: "application/json",
    success: ListContainerImageTagsPageSuccessSchemas,
    error: ListContainerImageTagsPageErrorSchemas,
  };
export const GetImageConfigInput = z.object({
    body: Schemas.ListContainerImageExposedPortsRequest.optional()
  });

export type GetImageConfigInput = z.infer<typeof GetImageConfigInput>;

export const GetImageConfigResponseStatus200 = Schemas.ImageConfig;
export const GetImageConfigResponseStatus401 = Schemas.ProblemDetails;
export const GetImageConfigResponseStatus500 = Schemas.ErrorDetails;
const GetImageConfigSuccessSchemas = {
    "200": { schema: GetImageConfigResponseStatus200, kind: "json" },
  } as const;
const GetImageConfigErrorSchemas = {
    "401": { schema: GetImageConfigResponseStatus401, kind: "json" },
    "500": { schema: GetImageConfigResponseStatus500, kind: "json" },
  } as const;

export type GetImageConfigSuccess = ResponseUnion<typeof GetImageConfigSuccessSchemas>;
export type GetImageConfigError = ResponseUnion<typeof GetImageConfigErrorSchemas>;
export type GetImageConfigResponse = GetImageConfigSuccess | GetImageConfigError;
export type GetImageConfigFailure = OperationFailure<typeof GetImageConfigErrorSchemas>;

const getImageConfigOperation: OperationDescriptor<typeof GetImageConfigSuccessSchemas, typeof GetImageConfigErrorSchemas> = {
    name: "getImageConfig",
    method: "POST",
    path: "/registries/image-config",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetImageConfigInput,
    contentType: "application/json",
    success: GetImageConfigSuccessSchemas,
    error: GetImageConfigErrorSchemas,
  };
export const GetContainerImageTagDigestInput = z.object({
    body: Schemas.GetContainerImageDigestByTagRequest.optional()
  });

export type GetContainerImageTagDigestInput = z.infer<typeof GetContainerImageTagDigestInput>;

export const GetContainerImageTagDigestResponseStatus200 = Schemas.ImageTagInfo;
export const GetContainerImageTagDigestResponseStatus401 = Schemas.ErrorDetails;
export const GetContainerImageTagDigestResponseStatus422 = Schemas.ErrorDetails;
export const GetContainerImageTagDigestResponseStatus500 = Schemas.ErrorDetails;
const GetContainerImageTagDigestSuccessSchemas = {
    "200": { schema: GetContainerImageTagDigestResponseStatus200, kind: "json" },
  } as const;
const GetContainerImageTagDigestErrorSchemas = {
    "401": { schema: GetContainerImageTagDigestResponseStatus401, kind: "json" },
    "422": { schema: GetContainerImageTagDigestResponseStatus422, kind: "json" },
    "500": { schema: GetContainerImageTagDigestResponseStatus500, kind: "json" },
  } as const;

export type GetContainerImageTagDigestSuccess = ResponseUnion<typeof GetContainerImageTagDigestSuccessSchemas>;
export type GetContainerImageTagDigestError = ResponseUnion<typeof GetContainerImageTagDigestErrorSchemas>;
export type GetContainerImageTagDigestResponse = GetContainerImageTagDigestSuccess | GetContainerImageTagDigestError;
export type GetContainerImageTagDigestFailure = OperationFailure<typeof GetContainerImageTagDigestErrorSchemas>;

const getContainerImageTagDigestOperation: OperationDescriptor<typeof GetContainerImageTagDigestSuccessSchemas, typeof GetContainerImageTagDigestErrorSchemas> = {
    name: "getContainerImageTagDigest",
    method: "POST",
    path: "/registries/digest",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetContainerImageTagDigestInput,
    contentType: "application/json",
    success: GetContainerImageTagDigestSuccessSchemas,
    error: GetContainerImageTagDigestErrorSchemas,
  };
export const GetContainerConfigSuggestionsInput = z.object({
    body: Schemas.GetContainerConfigSuggestionsRequest.optional()
  });

export type GetContainerConfigSuggestionsInput = z.infer<typeof GetContainerConfigSuggestionsInput>;

export const GetContainerConfigSuggestionsResponseStatus200 = Schemas.ContainerConfigSuggestions;
export const GetContainerConfigSuggestionsResponseStatus401 = Schemas.ProblemDetails;
export const GetContainerConfigSuggestionsResponseStatus422 = Schemas.ErrorDetails;
export const GetContainerConfigSuggestionsResponseStatus500 = Schemas.ErrorDetails;
const GetContainerConfigSuggestionsSuccessSchemas = {
    "200": { schema: GetContainerConfigSuggestionsResponseStatus200, kind: "json" },
  } as const;
const GetContainerConfigSuggestionsErrorSchemas = {
    "401": { schema: GetContainerConfigSuggestionsResponseStatus401, kind: "json" },
    "422": { schema: GetContainerConfigSuggestionsResponseStatus422, kind: "json" },
    "500": { schema: GetContainerConfigSuggestionsResponseStatus500, kind: "json" },
  } as const;

export type GetContainerConfigSuggestionsSuccess = ResponseUnion<typeof GetContainerConfigSuggestionsSuccessSchemas>;
export type GetContainerConfigSuggestionsError = ResponseUnion<typeof GetContainerConfigSuggestionsErrorSchemas>;
export type GetContainerConfigSuggestionsResponse = GetContainerConfigSuggestionsSuccess | GetContainerConfigSuggestionsError;
export type GetContainerConfigSuggestionsFailure = OperationFailure<typeof GetContainerConfigSuggestionsErrorSchemas>;

const getContainerConfigSuggestionsOperation: OperationDescriptor<typeof GetContainerConfigSuggestionsSuccessSchemas, typeof GetContainerConfigSuggestionsErrorSchemas> = {
    name: "getContainerConfigSuggestions",
    method: "POST",
    path: "/registries/config-suggestions",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetContainerConfigSuggestionsInput,
    contentType: "application/json",
    success: GetContainerConfigSuggestionsSuccessSchemas,
    error: GetContainerConfigSuggestionsErrorSchemas,
  };
export const FindContainerImageInput = z.object({
    body: Schemas.FindContainerImageRequest.optional()
  });

export type FindContainerImageInput = z.infer<typeof FindContainerImageInput>;

export const FindContainerImageResponseStatus200 = Schemas.FindContainerImageResponse;
export const FindContainerImageResponseStatus400 = Schemas.ErrorDetails;
export const FindContainerImageResponseStatus401 = Schemas.ErrorDetails;
export const FindContainerImageResponseStatus404 = Schemas.ErrorDetails;
export const FindContainerImageResponseStatus422 = Schemas.ErrorDetails;
export const FindContainerImageResponseStatus500 = Schemas.ErrorDetails;
const FindContainerImageSuccessSchemas = {
    "200": { schema: FindContainerImageResponseStatus200, kind: "json" },
  } as const;
const FindContainerImageErrorSchemas = {
    "400": { schema: FindContainerImageResponseStatus400, kind: "json" },
    "401": { schema: FindContainerImageResponseStatus401, kind: "json" },
    "404": { schema: FindContainerImageResponseStatus404, kind: "json" },
    "422": { schema: FindContainerImageResponseStatus422, kind: "json" },
    "500": { schema: FindContainerImageResponseStatus500, kind: "json" },
  } as const;

export type FindContainerImageSuccess = ResponseUnion<typeof FindContainerImageSuccessSchemas>;
export type FindContainerImageError = ResponseUnion<typeof FindContainerImageErrorSchemas>;
export type FindContainerImageResponse = FindContainerImageSuccess | FindContainerImageError;
export type FindContainerImageFailure = OperationFailure<typeof FindContainerImageErrorSchemas>;

const findContainerImageOperation: OperationDescriptor<typeof FindContainerImageSuccessSchemas, typeof FindContainerImageErrorSchemas> = {
    name: "findContainerImage",
    method: "POST",
    path: "/registries/images/find",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: FindContainerImageInput,
    contentType: "application/json",
    success: FindContainerImageSuccessSchemas,
    error: FindContainerImageErrorSchemas,
  };
export const SetContainerEnvironmentVariablesInput = z.object({
    path: z.object({
      appId: z.string(),
      containerId: z.string()
    }),
    body: z.record(z.string(), z.string()).optional()
  });

export type SetContainerEnvironmentVariablesInput = z.infer<typeof SetContainerEnvironmentVariablesInput>;

export const SetContainerEnvironmentVariablesResponseStatus200 = Schemas.ContainerTemplate;
export const SetContainerEnvironmentVariablesResponseStatus400 = Schemas.ErrorDetails;
export const SetContainerEnvironmentVariablesResponseStatus401 = Schemas.ProblemDetails;
export const SetContainerEnvironmentVariablesResponseStatus403 = Schemas.ErrorDetails;
export const SetContainerEnvironmentVariablesResponseStatus404 = Schemas.ErrorDetails;
export const SetContainerEnvironmentVariablesResponseStatus500 = Schemas.ErrorDetails;
const SetContainerEnvironmentVariablesSuccessSchemas = {
    "200": { schema: SetContainerEnvironmentVariablesResponseStatus200, kind: "json" },
  } as const;
const SetContainerEnvironmentVariablesErrorSchemas = {
    "400": { schema: SetContainerEnvironmentVariablesResponseStatus400, kind: "json" },
    "401": { schema: SetContainerEnvironmentVariablesResponseStatus401, kind: "json" },
    "403": { schema: SetContainerEnvironmentVariablesResponseStatus403, kind: "json" },
    "404": { schema: SetContainerEnvironmentVariablesResponseStatus404, kind: "json" },
    "500": { schema: SetContainerEnvironmentVariablesResponseStatus500, kind: "json" },
  } as const;

export type SetContainerEnvironmentVariablesSuccess = ResponseUnion<typeof SetContainerEnvironmentVariablesSuccessSchemas>;
export type SetContainerEnvironmentVariablesError = ResponseUnion<typeof SetContainerEnvironmentVariablesErrorSchemas>;
export type SetContainerEnvironmentVariablesResponse = SetContainerEnvironmentVariablesSuccess | SetContainerEnvironmentVariablesError;
export type SetContainerEnvironmentVariablesFailure = OperationFailure<typeof SetContainerEnvironmentVariablesErrorSchemas>;

const setContainerEnvironmentVariablesOperation: OperationDescriptor<typeof SetContainerEnvironmentVariablesSuccessSchemas, typeof SetContainerEnvironmentVariablesErrorSchemas> = {
    name: "setContainerEnvironmentVariables",
    method: "PUT",
    path: "/apps/{appId}/containers/{containerId}/env",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: SetContainerEnvironmentVariablesInput,
    contentType: "application/json",
    success: SetContainerEnvironmentVariablesSuccessSchemas,
    error: SetContainerEnvironmentVariablesErrorSchemas,
  };
export const GetApplicationContainerTemplateInput = z.object({
    path: z.object({
      appId: z.string(),
      containerId: z.string()
    })
  });

export type GetApplicationContainerTemplateInput = z.infer<typeof GetApplicationContainerTemplateInput>;

export const GetApplicationContainerTemplateResponseStatus200 = Schemas.ContainerTemplate;
export const GetApplicationContainerTemplateResponseStatus401 = Schemas.ProblemDetails;
export const GetApplicationContainerTemplateResponseStatus404 = Schemas.ErrorDetails;
export const GetApplicationContainerTemplateResponseStatus500 = Schemas.ErrorDetails;
const GetApplicationContainerTemplateSuccessSchemas = {
    "200": { schema: GetApplicationContainerTemplateResponseStatus200, kind: "json" },
  } as const;
const GetApplicationContainerTemplateErrorSchemas = {
    "401": { schema: GetApplicationContainerTemplateResponseStatus401, kind: "json" },
    "404": { schema: GetApplicationContainerTemplateResponseStatus404, kind: "json" },
    "500": { schema: GetApplicationContainerTemplateResponseStatus500, kind: "json" },
  } as const;

export type GetApplicationContainerTemplateSuccess = ResponseUnion<typeof GetApplicationContainerTemplateSuccessSchemas>;
export type GetApplicationContainerTemplateError = ResponseUnion<typeof GetApplicationContainerTemplateErrorSchemas>;
export type GetApplicationContainerTemplateResponse = GetApplicationContainerTemplateSuccess | GetApplicationContainerTemplateError;
export type GetApplicationContainerTemplateFailure = OperationFailure<typeof GetApplicationContainerTemplateErrorSchemas>;

const getApplicationContainerTemplateOperation: OperationDescriptor<typeof GetApplicationContainerTemplateSuccessSchemas, typeof GetApplicationContainerTemplateErrorSchemas> = {
    name: "getApplicationContainerTemplate",
    method: "GET",
    path: "/apps/{appId}/containers/{containerId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetApplicationContainerTemplateInput,
    success: GetApplicationContainerTemplateSuccessSchemas,
    error: GetApplicationContainerTemplateErrorSchemas,
  };
export const PatchApplicationContainerTemplateInput = z.object({
    path: z.object({
      appId: z.string(),
      containerId: z.string()
    }),
    body: Schemas.PatchContainerRequest.optional()
  });

export type PatchApplicationContainerTemplateInput = z.infer<typeof PatchApplicationContainerTemplateInput>;

export const PatchApplicationContainerTemplateResponseStatus200 = Schemas.ContainerTemplate;
export const PatchApplicationContainerTemplateResponseStatus400 = Schemas.ErrorDetails;
export const PatchApplicationContainerTemplateResponseStatus401 = Schemas.ProblemDetails;
export const PatchApplicationContainerTemplateResponseStatus403 = Schemas.ErrorDetails;
export const PatchApplicationContainerTemplateResponseStatus404 = Schemas.ErrorDetails;
export const PatchApplicationContainerTemplateResponseStatus500 = Schemas.ErrorDetails;
const PatchApplicationContainerTemplateSuccessSchemas = {
    "200": { schema: PatchApplicationContainerTemplateResponseStatus200, kind: "json" },
  } as const;
const PatchApplicationContainerTemplateErrorSchemas = {
    "400": { schema: PatchApplicationContainerTemplateResponseStatus400, kind: "json" },
    "401": { schema: PatchApplicationContainerTemplateResponseStatus401, kind: "json" },
    "403": { schema: PatchApplicationContainerTemplateResponseStatus403, kind: "json" },
    "404": { schema: PatchApplicationContainerTemplateResponseStatus404, kind: "json" },
    "500": { schema: PatchApplicationContainerTemplateResponseStatus500, kind: "json" },
  } as const;

export type PatchApplicationContainerTemplateSuccess = ResponseUnion<typeof PatchApplicationContainerTemplateSuccessSchemas>;
export type PatchApplicationContainerTemplateError = ResponseUnion<typeof PatchApplicationContainerTemplateErrorSchemas>;
export type PatchApplicationContainerTemplateResponse = PatchApplicationContainerTemplateSuccess | PatchApplicationContainerTemplateError;
export type PatchApplicationContainerTemplateFailure = OperationFailure<typeof PatchApplicationContainerTemplateErrorSchemas>;

const patchApplicationContainerTemplateOperation: OperationDescriptor<typeof PatchApplicationContainerTemplateSuccessSchemas, typeof PatchApplicationContainerTemplateErrorSchemas> = {
    name: "patchApplicationContainerTemplate",
    method: "PATCH",
    path: "/apps/{appId}/containers/{containerId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PatchApplicationContainerTemplateInput,
    contentType: "application/json",
    success: PatchApplicationContainerTemplateSuccessSchemas,
    error: PatchApplicationContainerTemplateErrorSchemas,
  };
export const DeleteApplicationContainerTemplateInput = z.object({
    path: z.object({
      appId: z.string(),
      containerId: z.string()
    })
  });

export type DeleteApplicationContainerTemplateInput = z.infer<typeof DeleteApplicationContainerTemplateInput>;

export const DeleteApplicationContainerTemplateResponseStatus200 = z.undefined();
export const DeleteApplicationContainerTemplateResponseStatus400 = Schemas.ErrorDetails;
export const DeleteApplicationContainerTemplateResponseStatus401 = Schemas.ProblemDetails;
export const DeleteApplicationContainerTemplateResponseStatus403 = Schemas.ErrorDetails;
export const DeleteApplicationContainerTemplateResponseStatus404 = Schemas.ErrorDetails;
export const DeleteApplicationContainerTemplateResponseStatus500 = Schemas.ErrorDetails;
const DeleteApplicationContainerTemplateSuccessSchemas = {
    "200": { schema: DeleteApplicationContainerTemplateResponseStatus200, kind: "empty" },
  } as const;
const DeleteApplicationContainerTemplateErrorSchemas = {
    "400": { schema: DeleteApplicationContainerTemplateResponseStatus400, kind: "json" },
    "401": { schema: DeleteApplicationContainerTemplateResponseStatus401, kind: "json" },
    "403": { schema: DeleteApplicationContainerTemplateResponseStatus403, kind: "json" },
    "404": { schema: DeleteApplicationContainerTemplateResponseStatus404, kind: "json" },
    "500": { schema: DeleteApplicationContainerTemplateResponseStatus500, kind: "json" },
  } as const;

export type DeleteApplicationContainerTemplateSuccess = ResponseUnion<typeof DeleteApplicationContainerTemplateSuccessSchemas>;
export type DeleteApplicationContainerTemplateError = ResponseUnion<typeof DeleteApplicationContainerTemplateErrorSchemas>;
export type DeleteApplicationContainerTemplateResponse = DeleteApplicationContainerTemplateSuccess | DeleteApplicationContainerTemplateError;
export type DeleteApplicationContainerTemplateFailure = OperationFailure<typeof DeleteApplicationContainerTemplateErrorSchemas>;

const deleteApplicationContainerTemplateOperation: OperationDescriptor<typeof DeleteApplicationContainerTemplateSuccessSchemas, typeof DeleteApplicationContainerTemplateErrorSchemas> = {
    name: "deleteApplicationContainerTemplate",
    method: "DELETE",
    path: "/apps/{appId}/containers/{containerId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeleteApplicationContainerTemplateInput,
    success: DeleteApplicationContainerTemplateSuccessSchemas,
    error: DeleteApplicationContainerTemplateErrorSchemas,
  };
export const AddApplicationContainerTemplateInput = z.object({
    path: z.object({
      appId: z.string()
    }),
    body: Schemas.AddContainerRequest.optional()
  });

export type AddApplicationContainerTemplateInput = z.infer<typeof AddApplicationContainerTemplateInput>;

export const AddApplicationContainerTemplateResponseStatus201 = Schemas.ContainerTemplate;
export const AddApplicationContainerTemplateResponseStatus400 = Schemas.ErrorDetails;
export const AddApplicationContainerTemplateResponseStatus401 = Schemas.ProblemDetails;
export const AddApplicationContainerTemplateResponseStatus403 = Schemas.ErrorDetails;
export const AddApplicationContainerTemplateResponseStatus404 = Schemas.ErrorDetails;
export const AddApplicationContainerTemplateResponseStatus500 = Schemas.ErrorDetails;
const AddApplicationContainerTemplateSuccessSchemas = {
    "201": { schema: AddApplicationContainerTemplateResponseStatus201, kind: "json" },
  } as const;
const AddApplicationContainerTemplateErrorSchemas = {
    "400": { schema: AddApplicationContainerTemplateResponseStatus400, kind: "json" },
    "401": { schema: AddApplicationContainerTemplateResponseStatus401, kind: "json" },
    "403": { schema: AddApplicationContainerTemplateResponseStatus403, kind: "json" },
    "404": { schema: AddApplicationContainerTemplateResponseStatus404, kind: "json" },
    "500": { schema: AddApplicationContainerTemplateResponseStatus500, kind: "json" },
  } as const;

export type AddApplicationContainerTemplateSuccess = ResponseUnion<typeof AddApplicationContainerTemplateSuccessSchemas>;
export type AddApplicationContainerTemplateError = ResponseUnion<typeof AddApplicationContainerTemplateErrorSchemas>;
export type AddApplicationContainerTemplateResponse = AddApplicationContainerTemplateSuccess | AddApplicationContainerTemplateError;
export type AddApplicationContainerTemplateFailure = OperationFailure<typeof AddApplicationContainerTemplateErrorSchemas>;

const addApplicationContainerTemplateOperation: OperationDescriptor<typeof AddApplicationContainerTemplateSuccessSchemas, typeof AddApplicationContainerTemplateErrorSchemas> = {
    name: "addApplicationContainerTemplate",
    method: "POST",
    path: "/apps/{appId}/containers",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: AddApplicationContainerTemplateInput,
    contentType: "application/json",
    success: AddApplicationContainerTemplateSuccessSchemas,
    error: AddApplicationContainerTemplateErrorSchemas,
  };
export const UpdateApplicationEndpointInput = z.object({
    path: z.object({
      appId: z.string(),
      endpointId: z.string()
    }),
    body: Schemas.EndpointRequest.optional()
  });

export type UpdateApplicationEndpointInput = z.infer<typeof UpdateApplicationEndpointInput>;

export const UpdateApplicationEndpointResponseStatus200 = z.undefined();
export const UpdateApplicationEndpointResponseStatus400 = Schemas.ErrorDetails;
export const UpdateApplicationEndpointResponseStatus401 = Schemas.ProblemDetails;
export const UpdateApplicationEndpointResponseStatus403 = Schemas.ErrorDetails;
export const UpdateApplicationEndpointResponseStatus404 = Schemas.ErrorDetails;
export const UpdateApplicationEndpointResponseStatus422 = Schemas.ErrorDetails;
export const UpdateApplicationEndpointResponseStatus500 = Schemas.ErrorDetails;
const UpdateApplicationEndpointSuccessSchemas = {
    "200": { schema: UpdateApplicationEndpointResponseStatus200, kind: "empty" },
  } as const;
const UpdateApplicationEndpointErrorSchemas = {
    "400": { schema: UpdateApplicationEndpointResponseStatus400, kind: "json" },
    "401": { schema: UpdateApplicationEndpointResponseStatus401, kind: "json" },
    "403": { schema: UpdateApplicationEndpointResponseStatus403, kind: "json" },
    "404": { schema: UpdateApplicationEndpointResponseStatus404, kind: "json" },
    "422": { schema: UpdateApplicationEndpointResponseStatus422, kind: "json" },
    "500": { schema: UpdateApplicationEndpointResponseStatus500, kind: "json" },
  } as const;

export type UpdateApplicationEndpointSuccess = ResponseUnion<typeof UpdateApplicationEndpointSuccessSchemas>;
export type UpdateApplicationEndpointError = ResponseUnion<typeof UpdateApplicationEndpointErrorSchemas>;
export type UpdateApplicationEndpointResponse = UpdateApplicationEndpointSuccess | UpdateApplicationEndpointError;
export type UpdateApplicationEndpointFailure = OperationFailure<typeof UpdateApplicationEndpointErrorSchemas>;

const updateApplicationEndpointOperation: OperationDescriptor<typeof UpdateApplicationEndpointSuccessSchemas, typeof UpdateApplicationEndpointErrorSchemas> = {
    name: "updateApplicationEndpoint",
    method: "PUT",
    path: "/apps/{appId}/endpoints/{endpointId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: UpdateApplicationEndpointInput,
    contentType: "application/json",
    success: UpdateApplicationEndpointSuccessSchemas,
    error: UpdateApplicationEndpointErrorSchemas,
  };
export const DeleteApplicationEndpointInput = z.object({
    path: z.object({
      appId: z.string(),
      endpointId: z.string()
    })
  });

export type DeleteApplicationEndpointInput = z.infer<typeof DeleteApplicationEndpointInput>;

export const DeleteApplicationEndpointResponseStatus200 = z.undefined();
export const DeleteApplicationEndpointResponseStatus401 = Schemas.ProblemDetails;
export const DeleteApplicationEndpointResponseStatus403 = Schemas.ErrorDetails;
export const DeleteApplicationEndpointResponseStatus404 = Schemas.ErrorDetails;
export const DeleteApplicationEndpointResponseStatus500 = Schemas.ErrorDetails;
const DeleteApplicationEndpointSuccessSchemas = {
    "200": { schema: DeleteApplicationEndpointResponseStatus200, kind: "empty" },
  } as const;
const DeleteApplicationEndpointErrorSchemas = {
    "401": { schema: DeleteApplicationEndpointResponseStatus401, kind: "json" },
    "403": { schema: DeleteApplicationEndpointResponseStatus403, kind: "json" },
    "404": { schema: DeleteApplicationEndpointResponseStatus404, kind: "json" },
    "500": { schema: DeleteApplicationEndpointResponseStatus500, kind: "json" },
  } as const;

export type DeleteApplicationEndpointSuccess = ResponseUnion<typeof DeleteApplicationEndpointSuccessSchemas>;
export type DeleteApplicationEndpointError = ResponseUnion<typeof DeleteApplicationEndpointErrorSchemas>;
export type DeleteApplicationEndpointResponse = DeleteApplicationEndpointSuccess | DeleteApplicationEndpointError;
export type DeleteApplicationEndpointFailure = OperationFailure<typeof DeleteApplicationEndpointErrorSchemas>;

const deleteApplicationEndpointOperation: OperationDescriptor<typeof DeleteApplicationEndpointSuccessSchemas, typeof DeleteApplicationEndpointErrorSchemas> = {
    name: "deleteApplicationEndpoint",
    method: "DELETE",
    path: "/apps/{appId}/endpoints/{endpointId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeleteApplicationEndpointInput,
    success: DeleteApplicationEndpointSuccessSchemas,
    error: DeleteApplicationEndpointErrorSchemas,
  };
export const ListApplicationEndpointsInput = z.object({
    path: z.object({
      appId: z.string()
    })
  });

export type ListApplicationEndpointsInput = z.infer<typeof ListApplicationEndpointsInput>;

export const ListApplicationEndpointsResponseStatus200 = Schemas.ListEndpointsResponse;
export const ListApplicationEndpointsResponseStatus401 = Schemas.ProblemDetails;
export const ListApplicationEndpointsResponseStatus404 = Schemas.ErrorDetails;
export const ListApplicationEndpointsResponseStatus500 = Schemas.ErrorDetails;
const ListApplicationEndpointsSuccessSchemas = {
    "200": { schema: ListApplicationEndpointsResponseStatus200, kind: "json" },
  } as const;
const ListApplicationEndpointsErrorSchemas = {
    "401": { schema: ListApplicationEndpointsResponseStatus401, kind: "json" },
    "404": { schema: ListApplicationEndpointsResponseStatus404, kind: "json" },
    "500": { schema: ListApplicationEndpointsResponseStatus500, kind: "json" },
  } as const;

export type ListApplicationEndpointsSuccess = ResponseUnion<typeof ListApplicationEndpointsSuccessSchemas>;
export type ListApplicationEndpointsError = ResponseUnion<typeof ListApplicationEndpointsErrorSchemas>;
export type ListApplicationEndpointsResponse = ListApplicationEndpointsSuccess | ListApplicationEndpointsError;
export type ListApplicationEndpointsFailure = OperationFailure<typeof ListApplicationEndpointsErrorSchemas>;

const listApplicationEndpointsOperation: OperationDescriptor<typeof ListApplicationEndpointsSuccessSchemas, typeof ListApplicationEndpointsErrorSchemas> = {
    name: "listApplicationEndpoints",
    method: "GET",
    path: "/apps/{appId}/endpoints",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ListApplicationEndpointsInput,
    success: ListApplicationEndpointsSuccessSchemas,
    error: ListApplicationEndpointsErrorSchemas,
  };
export const AddApplicationEndpointInput = z.object({
    path: z.object({
      appId: z.string(),
      containerId: z.string()
    }),
    body: Schemas.EndpointRequest.optional()
  });

export type AddApplicationEndpointInput = z.infer<typeof AddApplicationEndpointInput>;

export const AddApplicationEndpointResponseStatus201 = Schemas.SaveEndpointResponse;
export const AddApplicationEndpointResponseStatus400 = Schemas.ErrorDetails;
export const AddApplicationEndpointResponseStatus401 = Schemas.ProblemDetails;
export const AddApplicationEndpointResponseStatus403 = Schemas.ErrorDetails;
export const AddApplicationEndpointResponseStatus404 = Schemas.ErrorDetails;
export const AddApplicationEndpointResponseStatus422 = Schemas.ErrorDetails;
export const AddApplicationEndpointResponseStatus500 = Schemas.ErrorDetails;
const AddApplicationEndpointSuccessSchemas = {
    "201": { schema: AddApplicationEndpointResponseStatus201, kind: "json" },
  } as const;
const AddApplicationEndpointErrorSchemas = {
    "400": { schema: AddApplicationEndpointResponseStatus400, kind: "json" },
    "401": { schema: AddApplicationEndpointResponseStatus401, kind: "json" },
    "403": { schema: AddApplicationEndpointResponseStatus403, kind: "json" },
    "404": { schema: AddApplicationEndpointResponseStatus404, kind: "json" },
    "422": { schema: AddApplicationEndpointResponseStatus422, kind: "json" },
    "500": { schema: AddApplicationEndpointResponseStatus500, kind: "json" },
  } as const;

export type AddApplicationEndpointSuccess = ResponseUnion<typeof AddApplicationEndpointSuccessSchemas>;
export type AddApplicationEndpointError = ResponseUnion<typeof AddApplicationEndpointErrorSchemas>;
export type AddApplicationEndpointResponse = AddApplicationEndpointSuccess | AddApplicationEndpointError;
export type AddApplicationEndpointFailure = OperationFailure<typeof AddApplicationEndpointErrorSchemas>;

const addApplicationEndpointOperation: OperationDescriptor<typeof AddApplicationEndpointSuccessSchemas, typeof AddApplicationEndpointErrorSchemas> = {
    name: "addApplicationEndpoint",
    method: "POST",
    path: "/apps/{appId}/containers/{containerId}/endpoints",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: AddApplicationEndpointInput,
    contentType: "application/json",
    success: AddApplicationEndpointSuccessSchemas,
    error: AddApplicationEndpointErrorSchemas,
  };
export const GetLimitsResponseStatus200 = Schemas.UserLimits;
export const GetLimitsResponseStatus401 = Schemas.ProblemDetails;
export const GetLimitsResponseStatus404 = Schemas.ErrorDetails;
export const GetLimitsResponseStatus500 = Schemas.ErrorDetails;
const GetLimitsSuccessSchemas = {
    "200": { schema: GetLimitsResponseStatus200, kind: "json" },
  } as const;
const GetLimitsErrorSchemas = {
    "401": { schema: GetLimitsResponseStatus401, kind: "json" },
    "404": { schema: GetLimitsResponseStatus404, kind: "json" },
    "500": { schema: GetLimitsResponseStatus500, kind: "json" },
  } as const;

export type GetLimitsSuccess = ResponseUnion<typeof GetLimitsSuccessSchemas>;
export type GetLimitsError = ResponseUnion<typeof GetLimitsErrorSchemas>;
export type GetLimitsResponse = GetLimitsSuccess | GetLimitsError;
export type GetLimitsFailure = OperationFailure<typeof GetLimitsErrorSchemas>;

const getLimitsOperation: OperationDescriptor<typeof GetLimitsSuccessSchemas, typeof GetLimitsErrorSchemas> = {
    name: "getLimits",
    method: "GET",
    path: "/limits",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    success: GetLimitsSuccessSchemas,
    error: GetLimitsErrorSchemas,
  };
export const ListNodesInput = z.object({
    query: z.object({
      nextCursor: z.string().optional(),
      limit: z.int().optional()
    }).optional()
  });

export type ListNodesInput = z.infer<typeof ListNodesInput>;

export const ListNodesResponseStatus200 = Schemas.ListNodesResponse;
export const ListNodesResponseStatus500 = Schemas.ErrorDetails;
const ListNodesSuccessSchemas = {
    "200": { schema: ListNodesResponseStatus200, kind: "json" },
  } as const;
const ListNodesErrorSchemas = {
    "500": { schema: ListNodesResponseStatus500, kind: "json" },
  } as const;

export type ListNodesSuccess = ResponseUnion<typeof ListNodesSuccessSchemas>;
export type ListNodesError = ResponseUnion<typeof ListNodesErrorSchemas>;
export type ListNodesResponse = ListNodesSuccess | ListNodesError;
export type ListNodesFailure = OperationFailure<typeof ListNodesErrorSchemas>;

const listNodesOperation: OperationDescriptor<typeof ListNodesSuccessSchemas, typeof ListNodesErrorSchemas> = {
    name: "listNodes",
    method: "GET",
    path: "/nodes",
    baseUrl: "https://api.bunny.net/mc",
    input: ListNodesInput,
    success: ListNodesSuccessSchemas,
    error: ListNodesErrorSchemas,
  };
export const ListNodesPlainResponseStatus200 = z.array(z.string());
export const ListNodesPlainResponseStatus500 = Schemas.ErrorDetails;
const ListNodesPlainSuccessSchemas = {
    "200": { schema: ListNodesPlainResponseStatus200, kind: "json" },
  } as const;
const ListNodesPlainErrorSchemas = {
    "500": { schema: ListNodesPlainResponseStatus500, kind: "json" },
  } as const;

export type ListNodesPlainSuccess = ResponseUnion<typeof ListNodesPlainSuccessSchemas>;
export type ListNodesPlainError = ResponseUnion<typeof ListNodesPlainErrorSchemas>;
export type ListNodesPlainResponse = ListNodesPlainSuccess | ListNodesPlainError;
export type ListNodesPlainFailure = OperationFailure<typeof ListNodesPlainErrorSchemas>;

const listNodesPlainOperation: OperationDescriptor<typeof ListNodesPlainSuccessSchemas, typeof ListNodesPlainErrorSchemas> = {
    name: "listNodesPlain",
    method: "GET",
    path: "/nodes/plain",
    baseUrl: "https://api.bunny.net/mc",
    success: ListNodesPlainSuccessSchemas,
    error: ListNodesPlainErrorSchemas,
  };
export const RecreatePodInput = z.object({
    path: z.object({
      appId: z.string(),
      podId: z.string()
    })
  });

export type RecreatePodInput = z.infer<typeof RecreatePodInput>;

export const RecreatePodResponseStatus200 = z.undefined();
export const RecreatePodResponseStatus401 = Schemas.ProblemDetails;
export const RecreatePodResponseStatus403 = Schemas.ProblemDetails;
export const RecreatePodResponseStatus404 = Schemas.ErrorDetails;
export const RecreatePodResponseStatus409 = Schemas.ErrorDetails;
export const RecreatePodResponseStatus500 = Schemas.ErrorDetails;
const RecreatePodSuccessSchemas = {
    "200": { schema: RecreatePodResponseStatus200, kind: "empty" },
  } as const;
const RecreatePodErrorSchemas = {
    "401": { schema: RecreatePodResponseStatus401, kind: "json" },
    "403": { schema: RecreatePodResponseStatus403, kind: "json" },
    "404": { schema: RecreatePodResponseStatus404, kind: "json" },
    "409": { schema: RecreatePodResponseStatus409, kind: "json" },
    "500": { schema: RecreatePodResponseStatus500, kind: "json" },
  } as const;

export type RecreatePodSuccess = ResponseUnion<typeof RecreatePodSuccessSchemas>;
export type RecreatePodError = ResponseUnion<typeof RecreatePodErrorSchemas>;
export type RecreatePodResponse = RecreatePodSuccess | RecreatePodError;
export type RecreatePodFailure = OperationFailure<typeof RecreatePodErrorSchemas>;

const recreatePodOperation: OperationDescriptor<typeof RecreatePodSuccessSchemas, typeof RecreatePodErrorSchemas> = {
    name: "recreatePod",
    method: "POST",
    path: "/apps/{appId}/pods/{podId}/recreate",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: RecreatePodInput,
    success: RecreatePodSuccessSchemas,
    error: RecreatePodErrorSchemas,
  };
export const ListRegionsInput = z.object({
    query: z.object({
      gpuType: z.string().optional(),
      gpuCount: z.int().optional(),
      nextCursor: z.string().optional(),
      limit: z.int().optional()
    }).optional()
  });

export type ListRegionsInput = z.infer<typeof ListRegionsInput>;

export const ListRegionsResponseStatus200 = Schemas.ListRegionsResponse;
export const ListRegionsResponseStatus400 = Schemas.ErrorDetails;
export const ListRegionsResponseStatus401 = Schemas.ProblemDetails;
export const ListRegionsResponseStatus500 = Schemas.ErrorDetails;
const ListRegionsSuccessSchemas = {
    "200": { schema: ListRegionsResponseStatus200, kind: "json" },
  } as const;
const ListRegionsErrorSchemas = {
    "400": { schema: ListRegionsResponseStatus400, kind: "json" },
    "401": { schema: ListRegionsResponseStatus401, kind: "json" },
    "500": { schema: ListRegionsResponseStatus500, kind: "json" },
  } as const;

export type ListRegionsSuccess = ResponseUnion<typeof ListRegionsSuccessSchemas>;
export type ListRegionsError = ResponseUnion<typeof ListRegionsErrorSchemas>;
export type ListRegionsResponse = ListRegionsSuccess | ListRegionsError;
export type ListRegionsFailure = OperationFailure<typeof ListRegionsErrorSchemas>;

const listRegionsOperation: OperationDescriptor<typeof ListRegionsSuccessSchemas, typeof ListRegionsErrorSchemas> = {
    name: "listRegions",
    method: "GET",
    path: "/regions",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ListRegionsInput,
    success: ListRegionsSuccessSchemas,
    error: ListRegionsErrorSchemas,
  };
export const GetOptimalBaseRegionInput = z.object({
    query: z.object({
      cdnServerToken: z.string().optional(),
      gpuType: z.string().optional(),
      gpuCount: z.int().optional()
    }).optional()
  });

export type GetOptimalBaseRegionInput = z.infer<typeof GetOptimalBaseRegionInput>;

export const GetOptimalBaseRegionResponseStatus200 = Schemas.OptimalBaseRegionResponse;
export const GetOptimalBaseRegionResponseStatus401 = Schemas.ProblemDetails;
export const GetOptimalBaseRegionResponseStatus500 = Schemas.ErrorDetails;
const GetOptimalBaseRegionSuccessSchemas = {
    "200": { schema: GetOptimalBaseRegionResponseStatus200, kind: "json" },
  } as const;
const GetOptimalBaseRegionErrorSchemas = {
    "401": { schema: GetOptimalBaseRegionResponseStatus401, kind: "json" },
    "500": { schema: GetOptimalBaseRegionResponseStatus500, kind: "json" },
  } as const;

export type GetOptimalBaseRegionSuccess = ResponseUnion<typeof GetOptimalBaseRegionSuccessSchemas>;
export type GetOptimalBaseRegionError = ResponseUnion<typeof GetOptimalBaseRegionErrorSchemas>;
export type GetOptimalBaseRegionResponse = GetOptimalBaseRegionSuccess | GetOptimalBaseRegionError;
export type GetOptimalBaseRegionFailure = OperationFailure<typeof GetOptimalBaseRegionErrorSchemas>;

const getOptimalBaseRegionOperation: OperationDescriptor<typeof GetOptimalBaseRegionSuccessSchemas, typeof GetOptimalBaseRegionErrorSchemas> = {
    name: "getOptimalBaseRegion",
    method: "GET",
    path: "/regions/optimal",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetOptimalBaseRegionInput,
    success: GetOptimalBaseRegionSuccessSchemas,
    error: GetOptimalBaseRegionErrorSchemas,
  };
export const GetApplicationRegionSettingsInput = z.object({
    path: z.object({
      appId: z.string()
    })
  });

export type GetApplicationRegionSettingsInput = z.infer<typeof GetApplicationRegionSettingsInput>;

export const GetApplicationRegionSettingsResponseStatus200 = Schemas.RegionSettings;
export const GetApplicationRegionSettingsResponseStatus401 = Schemas.ProblemDetails;
export const GetApplicationRegionSettingsResponseStatus404 = Schemas.ErrorDetails;
export const GetApplicationRegionSettingsResponseStatus500 = Schemas.ErrorDetails;
const GetApplicationRegionSettingsSuccessSchemas = {
    "200": { schema: GetApplicationRegionSettingsResponseStatus200, kind: "json" },
  } as const;
const GetApplicationRegionSettingsErrorSchemas = {
    "401": { schema: GetApplicationRegionSettingsResponseStatus401, kind: "json" },
    "404": { schema: GetApplicationRegionSettingsResponseStatus404, kind: "json" },
    "500": { schema: GetApplicationRegionSettingsResponseStatus500, kind: "json" },
  } as const;

export type GetApplicationRegionSettingsSuccess = ResponseUnion<typeof GetApplicationRegionSettingsSuccessSchemas>;
export type GetApplicationRegionSettingsError = ResponseUnion<typeof GetApplicationRegionSettingsErrorSchemas>;
export type GetApplicationRegionSettingsResponse = GetApplicationRegionSettingsSuccess | GetApplicationRegionSettingsError;
export type GetApplicationRegionSettingsFailure = OperationFailure<typeof GetApplicationRegionSettingsErrorSchemas>;

const getApplicationRegionSettingsOperation: OperationDescriptor<typeof GetApplicationRegionSettingsSuccessSchemas, typeof GetApplicationRegionSettingsErrorSchemas> = {
    name: "getApplicationRegionSettings",
    method: "GET",
    path: "/apps/{appId}/region-settings",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetApplicationRegionSettingsInput,
    success: GetApplicationRegionSettingsSuccessSchemas,
    error: GetApplicationRegionSettingsErrorSchemas,
  };
export const UpdateApplicationRegionSettingsInput = z.object({
    path: z.object({
      appId: z.string()
    }),
    body: Schemas.UpdateRegionSettingsRequest.optional()
  });

export type UpdateApplicationRegionSettingsInput = z.infer<typeof UpdateApplicationRegionSettingsInput>;

export const UpdateApplicationRegionSettingsResponseStatus200 = z.undefined();
export const UpdateApplicationRegionSettingsResponseStatus400 = Schemas.ErrorDetails;
export const UpdateApplicationRegionSettingsResponseStatus401 = Schemas.ProblemDetails;
export const UpdateApplicationRegionSettingsResponseStatus403 = Schemas.ErrorDetails;
export const UpdateApplicationRegionSettingsResponseStatus404 = Schemas.ErrorDetails;
export const UpdateApplicationRegionSettingsResponseStatus422 = Schemas.ErrorDetails;
export const UpdateApplicationRegionSettingsResponseStatus500 = Schemas.ErrorDetails;
const UpdateApplicationRegionSettingsSuccessSchemas = {
    "200": { schema: UpdateApplicationRegionSettingsResponseStatus200, kind: "empty" },
  } as const;
const UpdateApplicationRegionSettingsErrorSchemas = {
    "400": { schema: UpdateApplicationRegionSettingsResponseStatus400, kind: "json" },
    "401": { schema: UpdateApplicationRegionSettingsResponseStatus401, kind: "json" },
    "403": { schema: UpdateApplicationRegionSettingsResponseStatus403, kind: "json" },
    "404": { schema: UpdateApplicationRegionSettingsResponseStatus404, kind: "json" },
    "422": { schema: UpdateApplicationRegionSettingsResponseStatus422, kind: "json" },
    "500": { schema: UpdateApplicationRegionSettingsResponseStatus500, kind: "json" },
  } as const;

export type UpdateApplicationRegionSettingsSuccess = ResponseUnion<typeof UpdateApplicationRegionSettingsSuccessSchemas>;
export type UpdateApplicationRegionSettingsError = ResponseUnion<typeof UpdateApplicationRegionSettingsErrorSchemas>;
export type UpdateApplicationRegionSettingsResponse = UpdateApplicationRegionSettingsSuccess | UpdateApplicationRegionSettingsError;
export type UpdateApplicationRegionSettingsFailure = OperationFailure<typeof UpdateApplicationRegionSettingsErrorSchemas>;

const updateApplicationRegionSettingsOperation: OperationDescriptor<typeof UpdateApplicationRegionSettingsSuccessSchemas, typeof UpdateApplicationRegionSettingsErrorSchemas> = {
    name: "updateApplicationRegionSettings",
    method: "PUT",
    path: "/apps/{appId}/region-settings",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: UpdateApplicationRegionSettingsInput,
    contentType: "application/json",
    success: UpdateApplicationRegionSettingsSuccessSchemas,
    error: UpdateApplicationRegionSettingsErrorSchemas,
  };
export const UpdateVolumeInput = z.object({
    path: z.object({
      appId: z.string(),
      volumeId: z.string()
    }),
    body: Schemas.PatchVolumeRequest.optional()
  });

export type UpdateVolumeInput = z.infer<typeof UpdateVolumeInput>;

export const UpdateVolumeResponseStatus200 = Schemas.UpdateVolumeResponse;
export const UpdateVolumeResponseStatus400 = Schemas.ErrorDetails;
export const UpdateVolumeResponseStatus401 = Schemas.ProblemDetails;
export const UpdateVolumeResponseStatus404 = Schemas.ErrorDetails;
export const UpdateVolumeResponseStatus500 = Schemas.ErrorDetails;
const UpdateVolumeSuccessSchemas = {
    "200": { schema: UpdateVolumeResponseStatus200, kind: "json" },
  } as const;
const UpdateVolumeErrorSchemas = {
    "400": { schema: UpdateVolumeResponseStatus400, kind: "json" },
    "401": { schema: UpdateVolumeResponseStatus401, kind: "json" },
    "404": { schema: UpdateVolumeResponseStatus404, kind: "json" },
    "500": { schema: UpdateVolumeResponseStatus500, kind: "json" },
  } as const;

export type UpdateVolumeSuccess = ResponseUnion<typeof UpdateVolumeSuccessSchemas>;
export type UpdateVolumeError = ResponseUnion<typeof UpdateVolumeErrorSchemas>;
export type UpdateVolumeResponse = UpdateVolumeSuccess | UpdateVolumeError;
export type UpdateVolumeFailure = OperationFailure<typeof UpdateVolumeErrorSchemas>;

const updateVolumeOperation: OperationDescriptor<typeof UpdateVolumeSuccessSchemas, typeof UpdateVolumeErrorSchemas> = {
    name: "updateVolume",
    method: "PATCH",
    path: "/apps/{appId}/volumes/{volumeId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: UpdateVolumeInput,
    contentType: "application/json",
    success: UpdateVolumeSuccessSchemas,
    error: UpdateVolumeErrorSchemas,
  };
export const DeleteAllVolumeInstancesInput = z.object({
    path: z.object({
      appId: z.string(),
      volumeId: z.string()
    })
  });

export type DeleteAllVolumeInstancesInput = z.infer<typeof DeleteAllVolumeInstancesInput>;

export const DeleteAllVolumeInstancesResponseStatus200 = Schemas.DeleteAllVolumeInstancesResponse;
export const DeleteAllVolumeInstancesResponseStatus400 = Schemas.ErrorDetails;
export const DeleteAllVolumeInstancesResponseStatus401 = Schemas.ProblemDetails;
export const DeleteAllVolumeInstancesResponseStatus404 = Schemas.ErrorDetails;
export const DeleteAllVolumeInstancesResponseStatus500 = Schemas.ErrorDetails;
const DeleteAllVolumeInstancesSuccessSchemas = {
    "200": { schema: DeleteAllVolumeInstancesResponseStatus200, kind: "json" },
  } as const;
const DeleteAllVolumeInstancesErrorSchemas = {
    "400": { schema: DeleteAllVolumeInstancesResponseStatus400, kind: "json" },
    "401": { schema: DeleteAllVolumeInstancesResponseStatus401, kind: "json" },
    "404": { schema: DeleteAllVolumeInstancesResponseStatus404, kind: "json" },
    "500": { schema: DeleteAllVolumeInstancesResponseStatus500, kind: "json" },
  } as const;

export type DeleteAllVolumeInstancesSuccess = ResponseUnion<typeof DeleteAllVolumeInstancesSuccessSchemas>;
export type DeleteAllVolumeInstancesError = ResponseUnion<typeof DeleteAllVolumeInstancesErrorSchemas>;
export type DeleteAllVolumeInstancesResponse = DeleteAllVolumeInstancesSuccess | DeleteAllVolumeInstancesError;
export type DeleteAllVolumeInstancesFailure = OperationFailure<typeof DeleteAllVolumeInstancesErrorSchemas>;

const deleteAllVolumeInstancesOperation: OperationDescriptor<typeof DeleteAllVolumeInstancesSuccessSchemas, typeof DeleteAllVolumeInstancesErrorSchemas> = {
    name: "deleteAllVolumeInstances",
    method: "DELETE",
    path: "/apps/{appId}/volumes/{volumeId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeleteAllVolumeInstancesInput,
    success: DeleteAllVolumeInstancesSuccessSchemas,
    error: DeleteAllVolumeInstancesErrorSchemas,
  };
export const SetVolumeMountsInput = z.object({
    path: z.object({
      appId: z.string(),
      volumeId: z.string()
    }),
    body: Schemas.SetVolumeMountsRequest
  });

export type SetVolumeMountsInput = z.infer<typeof SetVolumeMountsInput>;

export const SetVolumeMountsResponseStatus200 = Schemas.SetVolumeMountsResponse;
export const SetVolumeMountsResponseStatus400 = Schemas.ErrorDetails;
export const SetVolumeMountsResponseStatus401 = Schemas.ProblemDetails;
export const SetVolumeMountsResponseStatus404 = Schemas.ErrorDetails;
export const SetVolumeMountsResponseStatus500 = Schemas.ErrorDetails;
const SetVolumeMountsSuccessSchemas = {
    "200": { schema: SetVolumeMountsResponseStatus200, kind: "json" },
  } as const;
const SetVolumeMountsErrorSchemas = {
    "400": { schema: SetVolumeMountsResponseStatus400, kind: "json" },
    "401": { schema: SetVolumeMountsResponseStatus401, kind: "json" },
    "404": { schema: SetVolumeMountsResponseStatus404, kind: "json" },
    "500": { schema: SetVolumeMountsResponseStatus500, kind: "json" },
  } as const;

export type SetVolumeMountsSuccess = ResponseUnion<typeof SetVolumeMountsSuccessSchemas>;
export type SetVolumeMountsError = ResponseUnion<typeof SetVolumeMountsErrorSchemas>;
export type SetVolumeMountsResponse = SetVolumeMountsSuccess | SetVolumeMountsError;
export type SetVolumeMountsFailure = OperationFailure<typeof SetVolumeMountsErrorSchemas>;

const setVolumeMountsOperation: OperationDescriptor<typeof SetVolumeMountsSuccessSchemas, typeof SetVolumeMountsErrorSchemas> = {
    name: "setVolumeMounts",
    method: "PUT",
    path: "/apps/{appId}/volumes/{volumeId}/mounts",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: SetVolumeMountsInput,
    contentType: "application/json",
    success: SetVolumeMountsSuccessSchemas,
    error: SetVolumeMountsErrorSchemas,
  };
export const ListVolumesInput = z.object({
    path: z.object({
      appId: z.string()
    })
  });

export type ListVolumesInput = z.infer<typeof ListVolumesInput>;

export const ListVolumesResponseStatus200 = Schemas.ListVolumesResponse;
export const ListVolumesResponseStatus401 = Schemas.ProblemDetails;
export const ListVolumesResponseStatus500 = Schemas.ErrorDetails;
const ListVolumesSuccessSchemas = {
    "200": { schema: ListVolumesResponseStatus200, kind: "json" },
  } as const;
const ListVolumesErrorSchemas = {
    "401": { schema: ListVolumesResponseStatus401, kind: "json" },
    "500": { schema: ListVolumesResponseStatus500, kind: "json" },
  } as const;

export type ListVolumesSuccess = ResponseUnion<typeof ListVolumesSuccessSchemas>;
export type ListVolumesError = ResponseUnion<typeof ListVolumesErrorSchemas>;
export type ListVolumesResponse = ListVolumesSuccess | ListVolumesError;
export type ListVolumesFailure = OperationFailure<typeof ListVolumesErrorSchemas>;

const listVolumesOperation: OperationDescriptor<typeof ListVolumesSuccessSchemas, typeof ListVolumesErrorSchemas> = {
    name: "listVolumes",
    method: "GET",
    path: "/apps/{appId}/volumes",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ListVolumesInput,
    success: ListVolumesSuccessSchemas,
    error: ListVolumesErrorSchemas,
  };
export const DetachVolumeInput = z.object({
    path: z.object({
      appId: z.string(),
      volumeId: z.string()
    })
  });

export type DetachVolumeInput = z.infer<typeof DetachVolumeInput>;

export const DetachVolumeResponseStatus200 = Schemas.DetachVolumeResponse;
export const DetachVolumeResponseStatus401 = Schemas.ProblemDetails;
export const DetachVolumeResponseStatus404 = Schemas.ErrorDetails;
export const DetachVolumeResponseStatus500 = Schemas.ErrorDetails;
const DetachVolumeSuccessSchemas = {
    "200": { schema: DetachVolumeResponseStatus200, kind: "json" },
  } as const;
const DetachVolumeErrorSchemas = {
    "401": { schema: DetachVolumeResponseStatus401, kind: "json" },
    "404": { schema: DetachVolumeResponseStatus404, kind: "json" },
    "500": { schema: DetachVolumeResponseStatus500, kind: "json" },
  } as const;

export type DetachVolumeSuccess = ResponseUnion<typeof DetachVolumeSuccessSchemas>;
export type DetachVolumeError = ResponseUnion<typeof DetachVolumeErrorSchemas>;
export type DetachVolumeResponse = DetachVolumeSuccess | DetachVolumeError;
export type DetachVolumeFailure = OperationFailure<typeof DetachVolumeErrorSchemas>;

const detachVolumeOperation: OperationDescriptor<typeof DetachVolumeSuccessSchemas, typeof DetachVolumeErrorSchemas> = {
    name: "detachVolume",
    method: "POST",
    path: "/apps/{appId}/volumes/{volumeId}/detach",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DetachVolumeInput,
    success: DetachVolumeSuccessSchemas,
    error: DetachVolumeErrorSchemas,
  };
export const DeleteVolumeInstanceInput = z.object({
    path: z.object({
      appId: z.string(),
      volumeId: z.string(),
      instanceId: z.string()
    })
  });

export type DeleteVolumeInstanceInput = z.infer<typeof DeleteVolumeInstanceInput>;

export const DeleteVolumeInstanceResponseStatus200 = Schemas.DeleteVolumeInstanceResponse;
export const DeleteVolumeInstanceResponseStatus400 = Schemas.ErrorDetails;
export const DeleteVolumeInstanceResponseStatus401 = z.unknown();
export const DeleteVolumeInstanceResponseStatus404 = Schemas.ErrorDetails;
export const DeleteVolumeInstanceResponseStatus500 = Schemas.ErrorDetails;
const DeleteVolumeInstanceSuccessSchemas = {
    "200": { schema: DeleteVolumeInstanceResponseStatus200, kind: "json" },
  } as const;
const DeleteVolumeInstanceErrorSchemas = {
    "400": { schema: DeleteVolumeInstanceResponseStatus400, kind: "json" },
    "401": { schema: DeleteVolumeInstanceResponseStatus401, kind: "empty" },
    "404": { schema: DeleteVolumeInstanceResponseStatus404, kind: "json" },
    "500": { schema: DeleteVolumeInstanceResponseStatus500, kind: "json" },
  } as const;

export type DeleteVolumeInstanceSuccess = ResponseUnion<typeof DeleteVolumeInstanceSuccessSchemas>;
export type DeleteVolumeInstanceError = ResponseUnion<typeof DeleteVolumeInstanceErrorSchemas>;
export type DeleteVolumeInstanceResponse = DeleteVolumeInstanceSuccess | DeleteVolumeInstanceError;
export type DeleteVolumeInstanceFailure = OperationFailure<typeof DeleteVolumeInstanceErrorSchemas>;

const deleteVolumeInstanceOperation: OperationDescriptor<typeof DeleteVolumeInstanceSuccessSchemas, typeof DeleteVolumeInstanceErrorSchemas> = {
    name: "deleteVolumeInstance",
    method: "DELETE",
    path: "/apps/{appId}/volumes/{volumeId}/instances/{instanceId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeleteVolumeInstanceInput,
    success: DeleteVolumeInstanceSuccessSchemas,
    error: DeleteVolumeInstanceErrorSchemas,
  };
export const ListLogForwardingConfigurationsResponseStatus200 = Schemas.ListLogForwardingResponse;
export const ListLogForwardingConfigurationsResponseStatus401 = z.unknown();
export const ListLogForwardingConfigurationsResponseStatus500 = z.unknown();
const ListLogForwardingConfigurationsSuccessSchemas = {
    "200": { schema: ListLogForwardingConfigurationsResponseStatus200, kind: "json" },
  } as const;
const ListLogForwardingConfigurationsErrorSchemas = {
    "401": { schema: ListLogForwardingConfigurationsResponseStatus401, kind: "empty" },
    "500": { schema: ListLogForwardingConfigurationsResponseStatus500, kind: "empty" },
  } as const;

export type ListLogForwardingConfigurationsSuccess = ResponseUnion<typeof ListLogForwardingConfigurationsSuccessSchemas>;
export type ListLogForwardingConfigurationsError = ResponseUnion<typeof ListLogForwardingConfigurationsErrorSchemas>;
export type ListLogForwardingConfigurationsResponse = ListLogForwardingConfigurationsSuccess | ListLogForwardingConfigurationsError;
export type ListLogForwardingConfigurationsFailure = OperationFailure<typeof ListLogForwardingConfigurationsErrorSchemas>;

const listLogForwardingConfigurationsOperation: OperationDescriptor<typeof ListLogForwardingConfigurationsSuccessSchemas, typeof ListLogForwardingConfigurationsErrorSchemas> = {
    name: "listLogForwardingConfigurations",
    method: "GET",
    path: "/log/forwarding",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    success: ListLogForwardingConfigurationsSuccessSchemas,
    error: ListLogForwardingConfigurationsErrorSchemas,
  };
export const CreateLogForwardingConfigurationInput = z.object({
    body: Schemas.CreateLogForwardingRequest
  });

export type CreateLogForwardingConfigurationInput = z.infer<typeof CreateLogForwardingConfigurationInput>;

export const CreateLogForwardingConfigurationResponseStatus201 = Schemas.LogForwardingConfiguration;
export const CreateLogForwardingConfigurationResponseStatus400 = z.unknown();
export const CreateLogForwardingConfigurationResponseStatus401 = z.unknown();
export const CreateLogForwardingConfigurationResponseStatus500 = z.unknown();
const CreateLogForwardingConfigurationSuccessSchemas = {
    "201": { schema: CreateLogForwardingConfigurationResponseStatus201, kind: "json" },
  } as const;
const CreateLogForwardingConfigurationErrorSchemas = {
    "400": { schema: CreateLogForwardingConfigurationResponseStatus400, kind: "empty" },
    "401": { schema: CreateLogForwardingConfigurationResponseStatus401, kind: "empty" },
    "500": { schema: CreateLogForwardingConfigurationResponseStatus500, kind: "empty" },
  } as const;

export type CreateLogForwardingConfigurationSuccess = ResponseUnion<typeof CreateLogForwardingConfigurationSuccessSchemas>;
export type CreateLogForwardingConfigurationError = ResponseUnion<typeof CreateLogForwardingConfigurationErrorSchemas>;
export type CreateLogForwardingConfigurationResponse = CreateLogForwardingConfigurationSuccess | CreateLogForwardingConfigurationError;
export type CreateLogForwardingConfigurationFailure = OperationFailure<typeof CreateLogForwardingConfigurationErrorSchemas>;

const createLogForwardingConfigurationOperation: OperationDescriptor<typeof CreateLogForwardingConfigurationSuccessSchemas, typeof CreateLogForwardingConfigurationErrorSchemas> = {
    name: "createLogForwardingConfiguration",
    method: "POST",
    path: "/log/forwarding",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: CreateLogForwardingConfigurationInput,
    contentType: "application/json",
    success: CreateLogForwardingConfigurationSuccessSchemas,
    error: CreateLogForwardingConfigurationErrorSchemas,
  };
export const GetLogForwardingConfigurationInput = z.object({
    path: z.object({
      appId: z.string()
    })
  });

export type GetLogForwardingConfigurationInput = z.infer<typeof GetLogForwardingConfigurationInput>;

export const GetLogForwardingConfigurationResponseStatus200 = Schemas.LogForwardingConfiguration;
export const GetLogForwardingConfigurationResponseStatus401 = z.unknown();
export const GetLogForwardingConfigurationResponseStatus404 = z.unknown();
export const GetLogForwardingConfigurationResponseStatus500 = z.unknown();
const GetLogForwardingConfigurationSuccessSchemas = {
    "200": { schema: GetLogForwardingConfigurationResponseStatus200, kind: "json" },
  } as const;
const GetLogForwardingConfigurationErrorSchemas = {
    "401": { schema: GetLogForwardingConfigurationResponseStatus401, kind: "empty" },
    "404": { schema: GetLogForwardingConfigurationResponseStatus404, kind: "empty" },
    "500": { schema: GetLogForwardingConfigurationResponseStatus500, kind: "empty" },
  } as const;

export type GetLogForwardingConfigurationSuccess = ResponseUnion<typeof GetLogForwardingConfigurationSuccessSchemas>;
export type GetLogForwardingConfigurationError = ResponseUnion<typeof GetLogForwardingConfigurationErrorSchemas>;
export type GetLogForwardingConfigurationResponse = GetLogForwardingConfigurationSuccess | GetLogForwardingConfigurationError;
export type GetLogForwardingConfigurationFailure = OperationFailure<typeof GetLogForwardingConfigurationErrorSchemas>;

const getLogForwardingConfigurationOperation: OperationDescriptor<typeof GetLogForwardingConfigurationSuccessSchemas, typeof GetLogForwardingConfigurationErrorSchemas> = {
    name: "getLogForwardingConfiguration",
    method: "GET",
    path: "/log/forwarding/{appId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetLogForwardingConfigurationInput,
    success: GetLogForwardingConfigurationSuccessSchemas,
    error: GetLogForwardingConfigurationErrorSchemas,
  };
export const UpdateLogForwardingConfigurationInput = z.object({
    path: z.object({
      appId: z.string()
    }),
    body: Schemas.CreateLogForwardingRequest
  });

export type UpdateLogForwardingConfigurationInput = z.infer<typeof UpdateLogForwardingConfigurationInput>;

export const UpdateLogForwardingConfigurationResponseStatus200 = Schemas.LogForwardingConfiguration;
export const UpdateLogForwardingConfigurationResponseStatus400 = z.unknown();
export const UpdateLogForwardingConfigurationResponseStatus403 = z.unknown();
export const UpdateLogForwardingConfigurationResponseStatus404 = z.unknown();
export const UpdateLogForwardingConfigurationResponseStatus500 = z.unknown();
const UpdateLogForwardingConfigurationSuccessSchemas = {
    "200": { schema: UpdateLogForwardingConfigurationResponseStatus200, kind: "json" },
  } as const;
const UpdateLogForwardingConfigurationErrorSchemas = {
    "400": { schema: UpdateLogForwardingConfigurationResponseStatus400, kind: "empty" },
    "403": { schema: UpdateLogForwardingConfigurationResponseStatus403, kind: "empty" },
    "404": { schema: UpdateLogForwardingConfigurationResponseStatus404, kind: "empty" },
    "500": { schema: UpdateLogForwardingConfigurationResponseStatus500, kind: "empty" },
  } as const;

export type UpdateLogForwardingConfigurationSuccess = ResponseUnion<typeof UpdateLogForwardingConfigurationSuccessSchemas>;
export type UpdateLogForwardingConfigurationError = ResponseUnion<typeof UpdateLogForwardingConfigurationErrorSchemas>;
export type UpdateLogForwardingConfigurationResponse = UpdateLogForwardingConfigurationSuccess | UpdateLogForwardingConfigurationError;
export type UpdateLogForwardingConfigurationFailure = OperationFailure<typeof UpdateLogForwardingConfigurationErrorSchemas>;

const updateLogForwardingConfigurationOperation: OperationDescriptor<typeof UpdateLogForwardingConfigurationSuccessSchemas, typeof UpdateLogForwardingConfigurationErrorSchemas> = {
    name: "updateLogForwardingConfiguration",
    method: "PUT",
    path: "/log/forwarding/{appId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: UpdateLogForwardingConfigurationInput,
    contentType: "application/json",
    success: UpdateLogForwardingConfigurationSuccessSchemas,
    error: UpdateLogForwardingConfigurationErrorSchemas,
  };
export const DeleteLogForwardingConfigurationInput = z.object({
    path: z.object({
      appId: z.string()
    })
  });

export type DeleteLogForwardingConfigurationInput = z.infer<typeof DeleteLogForwardingConfigurationInput>;

export const DeleteLogForwardingConfigurationResponseStatus204 = z.undefined();
export const DeleteLogForwardingConfigurationResponseStatus401 = z.unknown();
export const DeleteLogForwardingConfigurationResponseStatus404 = z.unknown();
export const DeleteLogForwardingConfigurationResponseStatus500 = z.unknown();
const DeleteLogForwardingConfigurationSuccessSchemas = {
    "204": { schema: DeleteLogForwardingConfigurationResponseStatus204, kind: "empty" },
  } as const;
const DeleteLogForwardingConfigurationErrorSchemas = {
    "401": { schema: DeleteLogForwardingConfigurationResponseStatus401, kind: "empty" },
    "404": { schema: DeleteLogForwardingConfigurationResponseStatus404, kind: "empty" },
    "500": { schema: DeleteLogForwardingConfigurationResponseStatus500, kind: "empty" },
  } as const;

export type DeleteLogForwardingConfigurationSuccess = ResponseUnion<typeof DeleteLogForwardingConfigurationSuccessSchemas>;
export type DeleteLogForwardingConfigurationError = ResponseUnion<typeof DeleteLogForwardingConfigurationErrorSchemas>;
export type DeleteLogForwardingConfigurationResponse = DeleteLogForwardingConfigurationSuccess | DeleteLogForwardingConfigurationError;
export type DeleteLogForwardingConfigurationFailure = OperationFailure<typeof DeleteLogForwardingConfigurationErrorSchemas>;

const deleteLogForwardingConfigurationOperation: OperationDescriptor<typeof DeleteLogForwardingConfigurationSuccessSchemas, typeof DeleteLogForwardingConfigurationErrorSchemas> = {
    name: "deleteLogForwardingConfiguration",
    method: "DELETE",
    path: "/log/forwarding/{appId}",
    baseUrl: "https://api.bunny.net/mc",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeleteLogForwardingConfigurationInput,
    success: DeleteLogForwardingConfigurationSuccessSchemas,
    error: DeleteLogForwardingConfigurationErrorSchemas,
  };
/**
 * The operations of `BunnyMagicContainers`, one method per spec operation. Each
 * resolves with `{ status, value }` and rejects with the operation's own
 * `*Failure` (a typed `BunnyResponseError`) or a `BunnyClientError`.
 */
export interface BunnyMagicContainers {
  readonly deployApplication: (input: DeployApplicationInput) => Promise<DeployApplicationSuccess>
  readonly undeployApplication: (input: UndeployApplicationInput) => Promise<UndeployApplicationSuccess>
  readonly getApplicationStatistics: (input: GetApplicationStatisticsInput) => Promise<GetApplicationStatisticsSuccess>
  readonly getApplicationStatisticsCharts: (input: GetApplicationStatisticsChartsInput) => Promise<GetApplicationStatisticsChartsSuccess>
  readonly getApplicationUsageSummary: (input: GetApplicationUsageSummaryInput) => Promise<GetApplicationUsageSummarySuccess>
  readonly getApplicationOverview: (input: GetApplicationOverviewInput) => Promise<GetApplicationOverviewSuccess>
  readonly listApplications: (input: ListApplicationsInput) => Promise<ListApplicationsSuccess>
  readonly addApplication: (input: AddApplicationInput) => Promise<AddApplicationSuccess>
  readonly getApplication: (input: GetApplicationInput) => Promise<GetApplicationSuccess>
  readonly updateApplication: (input: UpdateApplicationInput) => Promise<UpdateApplicationSuccess>
  readonly patchApplication: (input: PatchApplicationInput) => Promise<PatchApplicationSuccess>
  readonly deleteApplication: (input: DeleteApplicationInput) => Promise<DeleteApplicationSuccess>
  readonly restartApplication: (input: RestartApplicationInput) => Promise<RestartApplicationSuccess>
  readonly getApplicationLogLabelValues: (input: GetApplicationLogLabelValuesInput) => Promise<GetApplicationLogLabelValuesSuccess>
  readonly getApplicationLogs: (input: GetApplicationLogsInput) => Promise<GetApplicationLogsSuccess>
  readonly listApplicationLogLabels: (input: ListApplicationLogLabelsInput) => Promise<ListApplicationLogLabelsSuccess>
  readonly getApplicationBySlug: (input: GetApplicationBySlugInput) => Promise<GetApplicationBySlugSuccess>
  readonly postAppsAppIdExec: (input: PostAppsAppIdExecInput) => Promise<PostAppsAppIdExecSuccess>
  readonly getApplicationAutoscaling: (input: GetApplicationAutoscalingInput) => Promise<GetApplicationAutoscalingSuccess>
  readonly updateApplicationAutoscaling: (input: UpdateApplicationAutoscalingInput) => Promise<UpdateApplicationAutoscalingSuccess>
  readonly listContainerRegistries: () => Promise<ListContainerRegistriesSuccess>
  readonly addContainerRegistry: (input: AddContainerRegistryInput) => Promise<AddContainerRegistrySuccess>
  readonly searchForPublicContainerImages: (input: SearchForPublicContainerImagesInput) => Promise<SearchForPublicContainerImagesSuccess>
  readonly listContainerImages: (input: ListContainerImagesInput) => Promise<ListContainerImagesSuccess>
  readonly getContainerRegistry: (input: GetContainerRegistryInput) => Promise<GetContainerRegistrySuccess>
  readonly updateContainerRegistry: (input: UpdateContainerRegistryInput) => Promise<UpdateContainerRegistrySuccess>
  readonly deleteContainerRegistry: (input: DeleteContainerRegistryInput) => Promise<DeleteContainerRegistrySuccess>
  readonly listContainerImageTags: (input: ListContainerImageTagsInput) => Promise<ListContainerImageTagsSuccess>
  readonly listContainerImageTagsPage: (input: ListContainerImageTagsPageInput) => Promise<ListContainerImageTagsPageSuccess>
  readonly getImageConfig: (input: GetImageConfigInput) => Promise<GetImageConfigSuccess>
  readonly getContainerImageTagDigest: (input: GetContainerImageTagDigestInput) => Promise<GetContainerImageTagDigestSuccess>
  readonly getContainerConfigSuggestions: (input: GetContainerConfigSuggestionsInput) => Promise<GetContainerConfigSuggestionsSuccess>
  readonly findContainerImage: (input: FindContainerImageInput) => Promise<FindContainerImageSuccess>
  readonly setContainerEnvironmentVariables: (input: SetContainerEnvironmentVariablesInput) => Promise<SetContainerEnvironmentVariablesSuccess>
  readonly getApplicationContainerTemplate: (input: GetApplicationContainerTemplateInput) => Promise<GetApplicationContainerTemplateSuccess>
  readonly patchApplicationContainerTemplate: (input: PatchApplicationContainerTemplateInput) => Promise<PatchApplicationContainerTemplateSuccess>
  readonly deleteApplicationContainerTemplate: (input: DeleteApplicationContainerTemplateInput) => Promise<DeleteApplicationContainerTemplateSuccess>
  readonly addApplicationContainerTemplate: (input: AddApplicationContainerTemplateInput) => Promise<AddApplicationContainerTemplateSuccess>
  readonly updateApplicationEndpoint: (input: UpdateApplicationEndpointInput) => Promise<UpdateApplicationEndpointSuccess>
  readonly deleteApplicationEndpoint: (input: DeleteApplicationEndpointInput) => Promise<DeleteApplicationEndpointSuccess>
  readonly listApplicationEndpoints: (input: ListApplicationEndpointsInput) => Promise<ListApplicationEndpointsSuccess>
  readonly addApplicationEndpoint: (input: AddApplicationEndpointInput) => Promise<AddApplicationEndpointSuccess>
  readonly getLimits: () => Promise<GetLimitsSuccess>
  readonly listNodes: (input: ListNodesInput) => Promise<ListNodesSuccess>
  readonly listNodesPlain: () => Promise<ListNodesPlainSuccess>
  readonly recreatePod: (input: RecreatePodInput) => Promise<RecreatePodSuccess>
  readonly listRegions: (input: ListRegionsInput) => Promise<ListRegionsSuccess>
  readonly getOptimalBaseRegion: (input: GetOptimalBaseRegionInput) => Promise<GetOptimalBaseRegionSuccess>
  readonly getApplicationRegionSettings: (input: GetApplicationRegionSettingsInput) => Promise<GetApplicationRegionSettingsSuccess>
  readonly updateApplicationRegionSettings: (input: UpdateApplicationRegionSettingsInput) => Promise<UpdateApplicationRegionSettingsSuccess>
  readonly updateVolume: (input: UpdateVolumeInput) => Promise<UpdateVolumeSuccess>
  readonly deleteAllVolumeInstances: (input: DeleteAllVolumeInstancesInput) => Promise<DeleteAllVolumeInstancesSuccess>
  readonly setVolumeMounts: (input: SetVolumeMountsInput) => Promise<SetVolumeMountsSuccess>
  readonly listVolumes: (input: ListVolumesInput) => Promise<ListVolumesSuccess>
  readonly detachVolume: (input: DetachVolumeInput) => Promise<DetachVolumeSuccess>
  readonly deleteVolumeInstance: (input: DeleteVolumeInstanceInput) => Promise<DeleteVolumeInstanceSuccess>
  readonly listLogForwardingConfigurations: () => Promise<ListLogForwardingConfigurationsSuccess>
  readonly createLogForwardingConfiguration: (input: CreateLogForwardingConfigurationInput) => Promise<CreateLogForwardingConfigurationSuccess>
  readonly getLogForwardingConfiguration: (input: GetLogForwardingConfigurationInput) => Promise<GetLogForwardingConfigurationSuccess>
  readonly updateLogForwardingConfiguration: (input: UpdateLogForwardingConfigurationInput) => Promise<UpdateLogForwardingConfigurationSuccess>
  readonly deleteLogForwardingConfiguration: (input: DeleteLogForwardingConfigurationInput) => Promise<DeleteLogForwardingConfigurationSuccess>
}
/**
 * Create a `BunnyMagicContainers` client over `fetch` with the API key or a bearer token. Pass `baseUrl` to target
 * another host than the spec's, and `fetch` to supply your own transport.
 */
export const createBunnyMagicContainers = (options: ClientOptions & ({ readonly accessKey: string; readonly bearerToken?: never } | { readonly bearerToken: string; readonly accessKey?: never })): BunnyMagicContainers => {
  const ctx = createContext(options)
  return {
    deployApplication: (input) => executeOperation(ctx, deployApplicationOperation, input),
    undeployApplication: (input) => executeOperation(ctx, undeployApplicationOperation, input),
    getApplicationStatistics: (input) => executeOperation(ctx, getApplicationStatisticsOperation, input),
    getApplicationStatisticsCharts: (input) => executeOperation(ctx, getApplicationStatisticsChartsOperation, input),
    getApplicationUsageSummary: (input) => executeOperation(ctx, getApplicationUsageSummaryOperation, input),
    getApplicationOverview: (input) => executeOperation(ctx, getApplicationOverviewOperation, input),
    listApplications: (input) => executeOperation(ctx, listApplicationsOperation, input),
    addApplication: (input) => executeOperation(ctx, addApplicationOperation, input),
    getApplication: (input) => executeOperation(ctx, getApplicationOperation, input),
    updateApplication: (input) => executeOperation(ctx, updateApplicationOperation, input),
    patchApplication: (input) => executeOperation(ctx, patchApplicationOperation, input),
    deleteApplication: (input) => executeOperation(ctx, deleteApplicationOperation, input),
    restartApplication: (input) => executeOperation(ctx, restartApplicationOperation, input),
    getApplicationLogLabelValues: (input) => executeOperation(ctx, getApplicationLogLabelValuesOperation, input),
    getApplicationLogs: (input) => executeOperation(ctx, getApplicationLogsOperation, input),
    listApplicationLogLabels: (input) => executeOperation(ctx, listApplicationLogLabelsOperation, input),
    getApplicationBySlug: (input) => executeOperation(ctx, getApplicationBySlugOperation, input),
    postAppsAppIdExec: (input) => executeOperation(ctx, postAppsAppIdExecOperation, input),
    getApplicationAutoscaling: (input) => executeOperation(ctx, getApplicationAutoscalingOperation, input),
    updateApplicationAutoscaling: (input) => executeOperation(ctx, updateApplicationAutoscalingOperation, input),
    listContainerRegistries: () => executeOperation(ctx, listContainerRegistriesOperation, undefined),
    addContainerRegistry: (input) => executeOperation(ctx, addContainerRegistryOperation, input),
    searchForPublicContainerImages: (input) => executeOperation(ctx, searchForPublicContainerImagesOperation, input),
    listContainerImages: (input) => executeOperation(ctx, listContainerImagesOperation, input),
    getContainerRegistry: (input) => executeOperation(ctx, getContainerRegistryOperation, input),
    updateContainerRegistry: (input) => executeOperation(ctx, updateContainerRegistryOperation, input),
    deleteContainerRegistry: (input) => executeOperation(ctx, deleteContainerRegistryOperation, input),
    listContainerImageTags: (input) => executeOperation(ctx, listContainerImageTagsOperation, input),
    listContainerImageTagsPage: (input) => executeOperation(ctx, listContainerImageTagsPageOperation, input),
    getImageConfig: (input) => executeOperation(ctx, getImageConfigOperation, input),
    getContainerImageTagDigest: (input) => executeOperation(ctx, getContainerImageTagDigestOperation, input),
    getContainerConfigSuggestions: (input) => executeOperation(ctx, getContainerConfigSuggestionsOperation, input),
    findContainerImage: (input) => executeOperation(ctx, findContainerImageOperation, input),
    setContainerEnvironmentVariables: (input) => executeOperation(ctx, setContainerEnvironmentVariablesOperation, input),
    getApplicationContainerTemplate: (input) => executeOperation(ctx, getApplicationContainerTemplateOperation, input),
    patchApplicationContainerTemplate: (input) => executeOperation(ctx, patchApplicationContainerTemplateOperation, input),
    deleteApplicationContainerTemplate: (input) => executeOperation(ctx, deleteApplicationContainerTemplateOperation, input),
    addApplicationContainerTemplate: (input) => executeOperation(ctx, addApplicationContainerTemplateOperation, input),
    updateApplicationEndpoint: (input) => executeOperation(ctx, updateApplicationEndpointOperation, input),
    deleteApplicationEndpoint: (input) => executeOperation(ctx, deleteApplicationEndpointOperation, input),
    listApplicationEndpoints: (input) => executeOperation(ctx, listApplicationEndpointsOperation, input),
    addApplicationEndpoint: (input) => executeOperation(ctx, addApplicationEndpointOperation, input),
    getLimits: () => executeOperation(ctx, getLimitsOperation, undefined),
    listNodes: (input) => executeOperation(ctx, listNodesOperation, input),
    listNodesPlain: () => executeOperation(ctx, listNodesPlainOperation, undefined),
    recreatePod: (input) => executeOperation(ctx, recreatePodOperation, input),
    listRegions: (input) => executeOperation(ctx, listRegionsOperation, input),
    getOptimalBaseRegion: (input) => executeOperation(ctx, getOptimalBaseRegionOperation, input),
    getApplicationRegionSettings: (input) => executeOperation(ctx, getApplicationRegionSettingsOperation, input),
    updateApplicationRegionSettings: (input) => executeOperation(ctx, updateApplicationRegionSettingsOperation, input),
    updateVolume: (input) => executeOperation(ctx, updateVolumeOperation, input),
    deleteAllVolumeInstances: (input) => executeOperation(ctx, deleteAllVolumeInstancesOperation, input),
    setVolumeMounts: (input) => executeOperation(ctx, setVolumeMountsOperation, input),
    listVolumes: (input) => executeOperation(ctx, listVolumesOperation, input),
    detachVolume: (input) => executeOperation(ctx, detachVolumeOperation, input),
    deleteVolumeInstance: (input) => executeOperation(ctx, deleteVolumeInstanceOperation, input),
    listLogForwardingConfigurations: () => executeOperation(ctx, listLogForwardingConfigurationsOperation, undefined),
    createLogForwardingConfiguration: (input) => executeOperation(ctx, createLogForwardingConfigurationOperation, input),
    getLogForwardingConfiguration: (input) => executeOperation(ctx, getLogForwardingConfigurationOperation, input),
    updateLogForwardingConfiguration: (input) => executeOperation(ctx, updateLogForwardingConfigurationOperation, input),
    deleteLogForwardingConfiguration: (input) => executeOperation(ctx, deleteLogForwardingConfigurationOperation, input),
  }
}
