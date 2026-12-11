import { z } from "zod";
/**
 * `date-time` / `date` values: an ISO string on the wire, a `Date` in memory.
 * `z.decode` parses, `z.encode` serializes; the clients encode inputs with it.
 * A date-time written without a zone (`2026-11-18T10:00:00`) is read as UTC,
 * where `new Date` reads local time: Bunny's API writes some that way and
 * means UTC. Every other string is parsed as `new Date` parses it.
 */
export const DateTime = z.codec(z.string(), z.date(), {
  decode: (value, ctx) => {
    const date = new Date(/^\d{4}-\d{2}-\d{2}[Tt]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/.test(value) ? `${value}Z` : value);
    if (Number.isNaN(date.getTime())) {
      ctx.issues.push({
        code: "invalid_format",
        format: "date-time",
        input: value,
        message: `Invalid date: ${value}`,
      });
      return z.NEVER;
    }
    return date;
  },
  encode: (date) => date.toISOString(),
});
export const EdgeScriptTypes = z.literal([0, 1, 2]);

export type EdgeScriptTypes = z.infer<typeof EdgeScriptTypes>;

export const DeployConfigurationModel = z.object({
    Branch: z.string().nullable().optional(),
    InstallCommand: z.string().nullable().optional(),
    BuildCommand: z.string().nullable().optional(),
    EntryFile: z.string().nullable().optional(),
    CreateWorkflow: z.boolean().optional()
  });

export type DeployConfigurationModel = z.infer<typeof DeployConfigurationModel>;

export const SourceCodeRepositorySettingsModel = z.object({
    Id: z.int().nullable().optional(),
    Name: z.string().nullable().optional(),
    Private: z.boolean().optional(),
    TemplateUrl: z.string().nullable().optional()
  });

export type SourceCodeRepositorySettingsModel = z.infer<typeof SourceCodeRepositorySettingsModel>;

export const SourceCodeIntegrationModel = z.object({
    IntegrationId: z.int().optional(),
    RepositorySettings: SourceCodeRepositorySettingsModel.nullable().optional(),
    DeployConfiguration: DeployConfigurationModel.nullable().optional()
  });

export type SourceCodeIntegrationModel = z.infer<typeof SourceCodeIntegrationModel>;

export const AddEdgeScriptModel = z.object({
    Name: z.string().nullable().optional(),
    Code: z.string().nullable().optional(),
    ScriptType: EdgeScriptTypes.optional(),
    CreateLinkedPullZone: z.boolean().optional(),
    LinkedPullZoneName: z.string().nullable().optional(),
    Integration: SourceCodeIntegrationModel.nullable().optional()
  });

export type AddEdgeScriptModel = z.infer<typeof AddEdgeScriptModel>;

export const AddEdgeScriptVariableModel = z.object({
    Name: z.string(),
    Required: z.boolean(),
    DefaultValue: z.string().nullable().optional()
  });

export type AddEdgeScriptVariableModel = z.infer<typeof AddEdgeScriptVariableModel>;

export const ApiErrorData = z.object({
    ErrorKey: z.string().nullable().optional(),
    Field: z.string().nullable().optional(),
    Message: z.string().nullable().optional()
  });

export type ApiErrorData = z.infer<typeof ApiErrorData>;

export const EdgeScriptAddSecretModel = z.object({
    Name: z.string(),
    Secret: z.string().nullable().optional()
  });

export type EdgeScriptAddSecretModel = z.infer<typeof EdgeScriptAddSecretModel>;

export const EdgeScriptCodeModel = z.object({
    Code: z.string().nullable().optional(),
    LastModified: DateTime.optional()
  });

export type EdgeScriptCodeModel = z.infer<typeof EdgeScriptCodeModel>;

export const EdgeScriptLogEntry = z.looseObject({
    logId: z.string().optional(),
    timestamp: z.int().optional(),
    log: z.string().optional(),
    labels: z.record(z.string(), z.string()).optional()
  });

export type EdgeScriptLogEntry = z.infer<typeof EdgeScriptLogEntry>;

export const EdgeScriptLogsResponse = z.looseObject({
    logs: z.array(EdgeScriptLogEntry).optional(),
    hasMoreData: z.boolean().optional(),
    continuationToken: z.string().optional(),
    startToken: z.string().optional()
  });

export type EdgeScriptLogsResponse = z.infer<typeof EdgeScriptLogsResponse>;

export const EdgeScriptVariableModel = z.object({
    Id: z.int().optional(),
    Name: z.string().nullable().optional(),
    Required: z.boolean().optional(),
    DefaultValue: z.string().nullable().optional()
  });

export type EdgeScriptVariableModel = z.infer<typeof EdgeScriptVariableModel>;

export const LinkedPullZone = z.object({
    Id: z.int().optional(),
    PullZoneName: z.string().nullable().optional(),
    DefaultHostname: z.string().nullable().optional()
  });

export type LinkedPullZone = z.infer<typeof LinkedPullZone>;

export const EdgeScriptModel = z.object({
    Id: z.int().optional(),
    Name: z.string().nullable().optional(),
    LastModified: DateTime.optional(),
    ScriptType: EdgeScriptTypes.optional(),
    CurrentReleaseId: z.int().optional(),
    EdgeScriptVariables: z.array(EdgeScriptVariableModel).nullable().optional(),
    Deleted: z.boolean().optional(),
    LinkedPullZones: z.array(LinkedPullZone).nullable().optional(),
    Integration: SourceCodeIntegrationModel.nullable().optional(),
    DefaultHostname: z.string().nullable().optional(),
    SystemHostname: z.string().nullable().optional(),
    DeploymentKey: z.string().nullable().optional(),
    RepositoryId: z.int().nullable().optional(),
    IntegrationId: z.int().nullable().optional(),
    MonthlyCost: z.number().optional(),
    MonthlyRequestCount: z.int().optional(),
    MonthlyCpuTime: z.int().optional()
  });

export type EdgeScriptModel = z.infer<typeof EdgeScriptModel>;

export const EdgeScriptReleaseStatus = z.literal([0, 1]);

export type EdgeScriptReleaseStatus = z.infer<typeof EdgeScriptReleaseStatus>;

export const EdgeScriptReleaseModel = z.object({
    Id: z.int().optional(),
    Deleted: z.boolean().optional(),
    Code: z.string().nullable().optional(),
    Uuid: z.string().nullable().optional(),
    Note: z.string().nullable().optional(),
    Author: z.string().nullable().optional(),
    AuthorEmail: z.string().nullable().optional(),
    CommitSha: z.string().nullable().optional(),
    Source: z.string().nullable().optional(),
    Status: EdgeScriptReleaseStatus.optional(),
    DateReleased: DateTime.optional(),
    DatePublished: DateTime.optional()
  });

export type EdgeScriptReleaseModel = z.infer<typeof EdgeScriptReleaseModel>;

export const EdgeScriptSecretModel = z.object({
    Id: z.int().optional(),
    Name: z.string().nullable().optional(),
    LastModified: DateTime.optional()
  });

export type EdgeScriptSecretModel = z.infer<typeof EdgeScriptSecretModel>;

export const EdgeScriptStatisticsModel = z.object({
    TotalRequestsServed: z.int().optional(),
    TotalCpuUsed: z.number().optional(),
    TotalMonthlyCost: z.number().optional(),
    AverageCpuTimePerExecution: z.number().optional(),
    RequestsServedChart: z.record(z.string(), z.number()).nullable().optional(),
    AverageCpuTimeChart: z.record(z.string(), z.number()).nullable().optional(),
    TotalCpuTimeChart: z.record(z.string(), z.number()).nullable().optional()
  });

export type EdgeScriptStatisticsModel = z.infer<typeof EdgeScriptStatisticsModel>;

export const EdgeScriptTypes2 = z.literal([0, 1, 2]);

export type EdgeScriptTypes2 = z.infer<typeof EdgeScriptTypes2>;

export const EdgeScriptUpdateSecretModel = z.object({
    Secret: z.string().nullable().optional()
  });

export type EdgeScriptUpdateSecretModel = z.infer<typeof EdgeScriptUpdateSecretModel>;

export const EdgeScriptUpsertSecretModel = z.object({
    Name: z.string().nullable().optional(),
    Secret: z.string().nullable().optional()
  });

export type EdgeScriptUpsertSecretModel = z.infer<typeof EdgeScriptUpsertSecretModel>;

export const ListEdgeScriptSecretsModel = z.object({
    Secrets: z.array(EdgeScriptSecretModel).nullable().optional()
  });

export type ListEdgeScriptSecretsModel = z.infer<typeof ListEdgeScriptSecretsModel>;

export const PaginationListModelOfEdgeScriptModel = z.object({
    Items: z.array(EdgeScriptModel).nullable().optional(),
    CurrentPage: z.int().optional(),
    TotalItems: z.int().optional(),
    HasMoreItems: z.boolean().optional()
  });

export type PaginationListModelOfEdgeScriptModel = z.infer<typeof PaginationListModelOfEdgeScriptModel>;

export const PaginationListModelOfEdgeScriptReleaseModel = z.object({
    Items: z.array(EdgeScriptReleaseModel).nullable().optional(),
    CurrentPage: z.int().optional(),
    TotalItems: z.int().optional(),
    HasMoreItems: z.boolean().optional()
  });

export type PaginationListModelOfEdgeScriptReleaseModel = z.infer<typeof PaginationListModelOfEdgeScriptReleaseModel>;

export const PublishEdgeScriptModel = z.object({
    Note: z.string().nullable().optional()
  });

export type PublishEdgeScriptModel = z.infer<typeof PublishEdgeScriptModel>;

export const UpdateEdgeScriptCodeModel = z.object({
    Code: z.string().nullable().optional()
  });

export type UpdateEdgeScriptCodeModel = z.infer<typeof UpdateEdgeScriptCodeModel>;

export const UpdateEdgeScriptModel = z.object({
    Name: z.string().nullable().optional(),
    ScriptType: EdgeScriptTypes.optional(),
    Integration: SourceCodeIntegrationModel.nullable().optional()
  });

export type UpdateEdgeScriptModel = z.infer<typeof UpdateEdgeScriptModel>;

export const UpdateEdgeScriptVariableModel = z.object({
    DefaultValue: z.string().nullable().optional(),
    Required: z.boolean().nullable().optional()
  });

export type UpdateEdgeScriptVariableModel = z.infer<typeof UpdateEdgeScriptVariableModel>;

export const UpsertEdgeScriptVariableModel = z.object({
    Name: z.string(),
    Required: z.boolean().nullable().optional(),
    DefaultValue: z.string().nullable().optional()
  });

export type UpsertEdgeScriptVariableModel = z.infer<typeof UpsertEdgeScriptVariableModel>;
