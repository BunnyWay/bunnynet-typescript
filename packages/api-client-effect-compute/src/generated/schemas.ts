import { Schema } from "effect";

/**
 * `date-time` values: an ISO string on the wire, a `Date` in memory.
 * A date-time written without a zone (`2026-11-18T10:00:00`) is read as UTC,
 * where `new Date` reads local time: Bunny's API writes some that way and
 * means UTC. Every other string is parsed as `new Date` parses it.
 */
export const DateTimeZ = Schema.transform(Schema.String, Schema.ValidDateFromSelf, {
  strict: true,
  decode: (value) => new Date(/^\d{4}-\d{2}-\d{2}[Tt]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/.test(value) ? `${value}Z` : value),
  encode: (date) => date.toISOString(),
}).annotations({
  identifier: "DateTimeZ",
  description: "a string to be decoded into a Date",
});

export const EdgeScriptTypes = Schema.Literal(0, 1, 2);

export type EdgeScriptTypes = typeof EdgeScriptTypes.Type;

export const DeployConfigurationModel = Schema.Struct({
    Branch: Schema.optional(Schema.NullOr(Schema.String)),
    InstallCommand: Schema.optional(Schema.NullOr(Schema.String)),
    BuildCommand: Schema.optional(Schema.NullOr(Schema.String)),
    EntryFile: Schema.optional(Schema.NullOr(Schema.String)),
    CreateWorkflow: Schema.optional(Schema.Boolean)
  });

export type DeployConfigurationModel = typeof DeployConfigurationModel.Type;

export const SourceCodeRepositorySettingsModel = Schema.Struct({
    Id: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Private: Schema.optional(Schema.Boolean),
    TemplateUrl: Schema.optional(Schema.NullOr(Schema.String))
  });

export type SourceCodeRepositorySettingsModel = typeof SourceCodeRepositorySettingsModel.Type;

export const SourceCodeIntegrationModel = Schema.Struct({
    IntegrationId: Schema.optional(Schema.Number.pipe(Schema.int())),
    RepositorySettings: Schema.optional(Schema.NullOr(Schema.Union(SourceCodeRepositorySettingsModel))),
    DeployConfiguration: Schema.optional(Schema.NullOr(Schema.Union(DeployConfigurationModel)))
  });

export type SourceCodeIntegrationModel = typeof SourceCodeIntegrationModel.Type;

export const AddEdgeScriptModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Code: Schema.optional(Schema.NullOr(Schema.String)),
    ScriptType: Schema.optional(Schema.Union(EdgeScriptTypes)),
    CreateLinkedPullZone: Schema.optional(Schema.Boolean),
    LinkedPullZoneName: Schema.optional(Schema.NullOr(Schema.String)),
    Integration: Schema.optional(Schema.NullOr(Schema.Union(SourceCodeIntegrationModel)))
  });

export type AddEdgeScriptModel = typeof AddEdgeScriptModel.Type;

export const AddEdgeScriptVariableModel = Schema.Struct({
    Name: Schema.String,
    Required: Schema.Boolean,
    DefaultValue: Schema.optional(Schema.NullOr(Schema.String))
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

export const EdgeScriptLogEntry = Schema.Struct({
    logId: Schema.optional(Schema.String),
    timestamp: Schema.optional(Schema.Number.pipe(Schema.int())),
    log: Schema.optional(Schema.String),
    labels: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.String }))
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));

export type EdgeScriptLogEntry = typeof EdgeScriptLogEntry.Type;

export const EdgeScriptLogsResponse = Schema.Struct({
    logs: Schema.optional(Schema.Array(EdgeScriptLogEntry)),
    hasMoreData: Schema.optional(Schema.Boolean),
    continuationToken: Schema.optional(Schema.String),
    startToken: Schema.optional(Schema.String)
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));

export type EdgeScriptLogsResponse = typeof EdgeScriptLogsResponse.Type;

export const EdgeScriptVariableModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Required: Schema.optional(Schema.Boolean),
    DefaultValue: Schema.optional(Schema.NullOr(Schema.String))
  });

export type EdgeScriptVariableModel = typeof EdgeScriptVariableModel.Type;

export const LinkedPullZone = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    PullZoneName: Schema.optional(Schema.NullOr(Schema.String)),
    DefaultHostname: Schema.optional(Schema.NullOr(Schema.String))
  });

export type LinkedPullZone = typeof LinkedPullZone.Type;

export const EdgeScriptModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    LastModified: Schema.optional(DateTimeZ),
    ScriptType: Schema.optional(Schema.Union(EdgeScriptTypes)),
    CurrentReleaseId: Schema.optional(Schema.Number.pipe(Schema.int())),
    EdgeScriptVariables: Schema.optional(Schema.NullOr(Schema.Array(EdgeScriptVariableModel))),
    Deleted: Schema.optional(Schema.Boolean),
    LinkedPullZones: Schema.optional(Schema.NullOr(Schema.Array(LinkedPullZone))),
    Integration: Schema.optional(Schema.NullOr(Schema.Union(SourceCodeIntegrationModel))),
    DefaultHostname: Schema.optional(Schema.NullOr(Schema.String)),
    SystemHostname: Schema.optional(Schema.NullOr(Schema.String)),
    DeploymentKey: Schema.optional(Schema.NullOr(Schema.String)),
    RepositoryId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    IntegrationId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    MonthlyCost: Schema.optional(Schema.Number),
    MonthlyRequestCount: Schema.optional(Schema.Number.pipe(Schema.int())),
    MonthlyCpuTime: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type EdgeScriptModel = typeof EdgeScriptModel.Type;

export const EdgeScriptReleaseStatus = Schema.Literal(0, 1);

export type EdgeScriptReleaseStatus = typeof EdgeScriptReleaseStatus.Type;

export const EdgeScriptReleaseModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Deleted: Schema.optional(Schema.Boolean),
    Code: Schema.optional(Schema.NullOr(Schema.String)),
    Uuid: Schema.optional(Schema.NullOr(Schema.String)),
    Note: Schema.optional(Schema.NullOr(Schema.String)),
    Author: Schema.optional(Schema.NullOr(Schema.String)),
    AuthorEmail: Schema.optional(Schema.NullOr(Schema.String)),
    CommitSha: Schema.optional(Schema.NullOr(Schema.String)),
    Source: Schema.optional(Schema.NullOr(Schema.String)),
    Status: Schema.optional(Schema.Union(EdgeScriptReleaseStatus)),
    DateReleased: Schema.optional(DateTimeZ),
    DatePublished: Schema.optional(DateTimeZ)
  });

export type EdgeScriptReleaseModel = typeof EdgeScriptReleaseModel.Type;

export const EdgeScriptSecretModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    LastModified: Schema.optional(DateTimeZ)
  });

export type EdgeScriptSecretModel = typeof EdgeScriptSecretModel.Type;

export const EdgeScriptStatisticsModel = Schema.Struct({
    TotalRequestsServed: Schema.optional(Schema.Number.pipe(Schema.int())),
    TotalCpuUsed: Schema.optional(Schema.Number),
    TotalMonthlyCost: Schema.optional(Schema.Number),
    AverageCpuTimePerExecution: Schema.optional(Schema.Number),
    RequestsServedChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    AverageCpuTimeChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    TotalCpuTimeChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number })))
  });

export type EdgeScriptStatisticsModel = typeof EdgeScriptStatisticsModel.Type;

export const EdgeScriptTypes2 = Schema.Literal(0, 1, 2);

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
    Items: Schema.optional(Schema.NullOr(Schema.Array(EdgeScriptModel))),
    CurrentPage: Schema.optional(Schema.Number.pipe(Schema.int())),
    TotalItems: Schema.optional(Schema.Number.pipe(Schema.int())),
    HasMoreItems: Schema.optional(Schema.Boolean)
  });

export type PaginationListModelOfEdgeScriptModel = typeof PaginationListModelOfEdgeScriptModel.Type;

export const PaginationListModelOfEdgeScriptReleaseModel = Schema.Struct({
    Items: Schema.optional(Schema.NullOr(Schema.Array(EdgeScriptReleaseModel))),
    CurrentPage: Schema.optional(Schema.Number.pipe(Schema.int())),
    TotalItems: Schema.optional(Schema.Number.pipe(Schema.int())),
    HasMoreItems: Schema.optional(Schema.Boolean)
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
    ScriptType: Schema.optional(Schema.Union(EdgeScriptTypes)),
    Integration: Schema.optional(Schema.NullOr(Schema.Union(SourceCodeIntegrationModel)))
  });

export type UpdateEdgeScriptModel = typeof UpdateEdgeScriptModel.Type;

export const UpdateEdgeScriptVariableModel = Schema.Struct({
    DefaultValue: Schema.optional(Schema.NullOr(Schema.String)),
    Required: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type UpdateEdgeScriptVariableModel = typeof UpdateEdgeScriptVariableModel.Type;

export const UpsertEdgeScriptVariableModel = Schema.Struct({
    Name: Schema.String,
    Required: Schema.optional(Schema.NullOr(Schema.Boolean)),
    DefaultValue: Schema.optional(Schema.NullOr(Schema.String))
  });

export type UpsertEdgeScriptVariableModel = typeof UpsertEdgeScriptVariableModel.Type;
