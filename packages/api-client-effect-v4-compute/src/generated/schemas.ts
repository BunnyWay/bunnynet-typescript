import { Schema, SchemaTransformation } from "effect";

/**
 * `date-time` values: an ISO string on the wire, a `Date` in memory.
 * A date-time written without a zone (`2026-11-18T10:00:00`) is read as UTC,
 * where `new Date` reads local time: Bunny's API writes some that way and
 * means UTC. Every other string is parsed as `new Date` parses it.
 */
export const DateTimeZ = Schema.String.pipe(
  Schema.decodeTo(
    Schema.Date,
    SchemaTransformation.transform({
      decode: (value) => new Date(/^\d{4}-\d{2}-\d{2}[Tt]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/.test(value) ? `${value}Z` : value),
      encode: (date) => date.toISOString(),
    }),
  ),
);

export const EdgeScriptTypes = Schema.Literals([0, 1, 2]);

export type EdgeScriptTypes = typeof EdgeScriptTypes.Type;

export const DeployConfigurationModel = Schema.Struct({
    Branch: Schema.optional(Schema.NullOr(Schema.String)),
    BuildCommand: Schema.optional(Schema.NullOr(Schema.String)),
    CreateWorkflow: Schema.optional(Schema.Boolean),
    EntryFile: Schema.optional(Schema.NullOr(Schema.String)),
    InstallCommand: Schema.optional(Schema.NullOr(Schema.String))
  });

export type DeployConfigurationModel = typeof DeployConfigurationModel.Type;

export const SourceCodeRepositorySettingsModel = Schema.Struct({
    Id: Schema.optional(Schema.NullOr(Schema.Int)),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Private: Schema.optional(Schema.Boolean),
    TemplateUrl: Schema.optional(Schema.NullOr(Schema.String))
  });

export type SourceCodeRepositorySettingsModel = typeof SourceCodeRepositorySettingsModel.Type;

export const SourceCodeIntegrationModel = Schema.Struct({
    DeployConfiguration: Schema.optional(Schema.NullOr(Schema.Union([DeployConfigurationModel]))),
    IntegrationId: Schema.optional(Schema.Int),
    RepositorySettings: Schema.optional(Schema.NullOr(Schema.Union([SourceCodeRepositorySettingsModel])))
  });

export type SourceCodeIntegrationModel = typeof SourceCodeIntegrationModel.Type;

export const AddEdgeScriptModel = Schema.Struct({
    Code: Schema.optional(Schema.NullOr(Schema.String)),
    CreateLinkedPullZone: Schema.optional(Schema.Boolean),
    Integration: Schema.optional(Schema.NullOr(Schema.Union([SourceCodeIntegrationModel]))),
    LinkedPullZoneName: Schema.optional(Schema.NullOr(Schema.String)),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    ScriptType: Schema.optional(Schema.Union([EdgeScriptTypes]))
  });

export type AddEdgeScriptModel = typeof AddEdgeScriptModel.Type;

export const AddEdgeScriptVariableModel = Schema.Struct({
    DefaultValue: Schema.optional(Schema.NullOr(Schema.String)),
    Name: Schema.String,
    Required: Schema.Boolean
  });

export type AddEdgeScriptVariableModel = typeof AddEdgeScriptVariableModel.Type;

export const ApiErrorData = Schema.Struct({
    ErrorKey: Schema.optional(Schema.NullOr(Schema.String)),
    Field: Schema.optional(Schema.NullOr(Schema.String)),
    Message: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ApiErrorData = typeof ApiErrorData.Type;

export const EdgeScriptAddSecretModel = Schema.Struct({
    Name: Schema.String,
    Secret: Schema.optional(Schema.NullOr(Schema.String))
  });

export type EdgeScriptAddSecretModel = typeof EdgeScriptAddSecretModel.Type;

export const EdgeScriptCodeModel = Schema.Struct({
    Code: Schema.optional(Schema.NullOr(Schema.String)),
    LastModified: Schema.optional(DateTimeZ)
  });

export type EdgeScriptCodeModel = typeof EdgeScriptCodeModel.Type;

export const EdgeScriptVariableModel = Schema.Struct({
    DefaultValue: Schema.optional(Schema.NullOr(Schema.String)),
    Id: Schema.optional(Schema.Int),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Required: Schema.optional(Schema.Boolean)
  });

export type EdgeScriptVariableModel = typeof EdgeScriptVariableModel.Type;

export const LinkedPullZone = Schema.Struct({
    DefaultHostname: Schema.optional(Schema.NullOr(Schema.String)),
    Id: Schema.optional(Schema.Int),
    PullZoneName: Schema.optional(Schema.NullOr(Schema.String))
  });

export type LinkedPullZone = typeof LinkedPullZone.Type;

export const EdgeScriptModel = Schema.Struct({
    CurrentReleaseId: Schema.optional(Schema.Int),
    DefaultHostname: Schema.optional(Schema.NullOr(Schema.String)),
    Deleted: Schema.optional(Schema.Boolean),
    DeploymentKey: Schema.optional(Schema.NullOr(Schema.String)),
    EdgeScriptVariables: Schema.optional(Schema.NullOr(Schema.Array(EdgeScriptVariableModel))),
    Id: Schema.optional(Schema.Int),
    Integration: Schema.optional(Schema.NullOr(Schema.Union([SourceCodeIntegrationModel]))),
    IntegrationId: Schema.optional(Schema.NullOr(Schema.Int)),
    LastModified: Schema.optional(DateTimeZ),
    LinkedPullZones: Schema.optional(Schema.NullOr(Schema.Array(LinkedPullZone))),
    MonthlyCost: Schema.optional(Schema.Number),
    MonthlyCpuTime: Schema.optional(Schema.Int),
    MonthlyRequestCount: Schema.optional(Schema.Int),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    RepositoryId: Schema.optional(Schema.NullOr(Schema.Int)),
    ScriptType: Schema.optional(Schema.Union([EdgeScriptTypes])),
    SystemHostname: Schema.optional(Schema.NullOr(Schema.String))
  });

export type EdgeScriptModel = typeof EdgeScriptModel.Type;

export const EdgeScriptReleaseStatus = Schema.Literals([0, 1]);

export type EdgeScriptReleaseStatus = typeof EdgeScriptReleaseStatus.Type;

export const EdgeScriptReleaseModel = Schema.Struct({
    Author: Schema.optional(Schema.NullOr(Schema.String)),
    AuthorEmail: Schema.optional(Schema.NullOr(Schema.String)),
    Code: Schema.optional(Schema.NullOr(Schema.String)),
    CommitSha: Schema.optional(Schema.NullOr(Schema.String)),
    DatePublished: Schema.optional(DateTimeZ),
    DateReleased: Schema.optional(DateTimeZ),
    Deleted: Schema.optional(Schema.Boolean),
    Id: Schema.optional(Schema.Int),
    Note: Schema.optional(Schema.NullOr(Schema.String)),
    Status: Schema.optional(Schema.Union([EdgeScriptReleaseStatus])),
    Uuid: Schema.optional(Schema.NullOr(Schema.String))
  });

export type EdgeScriptReleaseModel = typeof EdgeScriptReleaseModel.Type;

export const EdgeScriptSecretModel = Schema.Struct({
    Id: Schema.optional(Schema.Int),
    LastModified: Schema.optional(DateTimeZ),
    Name: Schema.optional(Schema.NullOr(Schema.String))
  });

export type EdgeScriptSecretModel = typeof EdgeScriptSecretModel.Type;

export const EdgeScriptStatisticsModel = Schema.Struct({
    AverageCpuTimeChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    AverageCpuTimePerExecution: Schema.optional(Schema.Number),
    RequestsServedChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    TotalCpuTimeChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    TotalCpuUsed: Schema.optional(Schema.Number),
    TotalMonthlyCost: Schema.optional(Schema.Number),
    TotalRequestsServed: Schema.optional(Schema.Int)
  });

export type EdgeScriptStatisticsModel = typeof EdgeScriptStatisticsModel.Type;

export const EdgeScriptTypes2 = Schema.Literals([0, 1, 2]);

export type EdgeScriptTypes2 = typeof EdgeScriptTypes2.Type;

export const EdgeScriptUpdateSecretModel = Schema.Struct({
    Secret: Schema.optional(Schema.NullOr(Schema.String))
  });

export type EdgeScriptUpdateSecretModel = typeof EdgeScriptUpdateSecretModel.Type;

export const EdgeScriptUpsertSecretModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Secret: Schema.optional(Schema.NullOr(Schema.String))
  });

export type EdgeScriptUpsertSecretModel = typeof EdgeScriptUpsertSecretModel.Type;

export const ListEdgeScriptSecretsModel = Schema.Struct({
    Secrets: Schema.optional(Schema.NullOr(Schema.Array(EdgeScriptSecretModel)))
  });

export type ListEdgeScriptSecretsModel = typeof ListEdgeScriptSecretsModel.Type;

export const PaginationListModelOfEdgeScriptModel = Schema.Struct({
    CurrentPage: Schema.optional(Schema.Int),
    HasMoreItems: Schema.optional(Schema.Boolean),
    Items: Schema.optional(Schema.NullOr(Schema.Array(EdgeScriptModel))),
    TotalItems: Schema.optional(Schema.Int)
  });

export type PaginationListModelOfEdgeScriptModel = typeof PaginationListModelOfEdgeScriptModel.Type;

export const PaginationListModelOfEdgeScriptReleaseModel = Schema.Struct({
    CurrentPage: Schema.optional(Schema.Int),
    HasMoreItems: Schema.optional(Schema.Boolean),
    Items: Schema.optional(Schema.NullOr(Schema.Array(EdgeScriptReleaseModel))),
    TotalItems: Schema.optional(Schema.Int)
  });

export type PaginationListModelOfEdgeScriptReleaseModel = typeof PaginationListModelOfEdgeScriptReleaseModel.Type;

export const PublishEdgeScriptModel = Schema.Struct({
    Note: Schema.optional(Schema.NullOr(Schema.String))
  });

export type PublishEdgeScriptModel = typeof PublishEdgeScriptModel.Type;

export const UpdateEdgeScriptCodeModel = Schema.Struct({
    Code: Schema.optional(Schema.NullOr(Schema.String))
  });

export type UpdateEdgeScriptCodeModel = typeof UpdateEdgeScriptCodeModel.Type;

export const UpdateEdgeScriptModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    ScriptType: Schema.optional(Schema.Union([EdgeScriptTypes]))
  });

export type UpdateEdgeScriptModel = typeof UpdateEdgeScriptModel.Type;

export const UpdateEdgeScriptVariableModel = Schema.Struct({
    DefaultValue: Schema.optional(Schema.NullOr(Schema.String)),
    Required: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type UpdateEdgeScriptVariableModel = typeof UpdateEdgeScriptVariableModel.Type;

export const UpsertEdgeScriptVariableModel = Schema.Struct({
    DefaultValue: Schema.optional(Schema.NullOr(Schema.String)),
    Name: Schema.String,
    Required: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type UpsertEdgeScriptVariableModel = typeof UpsertEdgeScriptVariableModel.Type;
