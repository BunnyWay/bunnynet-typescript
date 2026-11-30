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

export const ActiveStatsV3Response = Schema.StructWithRest(Schema.Struct({
    ActiveDb: Schema.Int,
    TotalDb: Schema.Int,
    TotalDbSize: Schema.String
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type ActiveStatsV3Response = typeof ActiveStatsV3Response.Type;

export const AuthorizationV3 = Schema.Literals(["full-access", "read-only"]);

export type AuthorizationV3 = typeof AuthorizationV3.Type;

export const CDNServerTokenV3 = Schema.String;

export type CDNServerTokenV3 = typeof CDNServerTokenV3.Type;

export const ChartUnit = Schema.Literals(["NoUnit", "milliseconds", "megabyte"]);

export type ChartUnit = typeof ChartUnit.Type;

export const Datapoint = Schema.Tuple([DateTimeZ, Schema.Number]);

export type Datapoint = typeof Datapoint.Type;

export const ChartV3 = Schema.StructWithRest(Schema.Struct({
    Unit: ChartUnit,
    Data: Schema.Array(Datapoint)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type ChartV3 = typeof ChartV3.Type;

export const CountryV3 = Schema.StructWithRest(Schema.Struct({
    Alpha2: Schema.String
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type CountryV3 = typeof CountryV3.Type;

export const PossibleRegion = Schema.Literals(["AMS", "ASB", "AT", "BE", "BO", "BR", "BU", "CA", "CO", "CZ", "DE", "DEN", "DK", "ES", "FR", "GA", "GR", "HK", "HR", "ID", "IL", "ISR", "IT", "JH", "JP", "LA", "MI", "MX", "MY", "NG", "NY", "PH", "PL", "SE", "SG", "SIL", "SYD", "TH", "TR", "TX", "UK", "WA"]);

export type PossibleRegion = typeof PossibleRegion.Type;

export const CreateDatabaseV3Payload = Schema.Struct({
    Name: Schema.String,
    StorageRegion: Schema.String,
    PrimaryRegions: Schema.Array(PossibleRegion),
    ReplicasRegions: Schema.Array(PossibleRegion)
  });

export type CreateDatabaseV3Payload = typeof CreateDatabaseV3Payload.Type;

export const DatabaseId = Schema.String;

export type DatabaseId = typeof DatabaseId.Type;

export const CreateDatabaseV3Response = Schema.StructWithRest(Schema.Struct({
    DbId: DatabaseId
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type CreateDatabaseV3Response = typeof CreateDatabaseV3Response.Type;

export const DatabaseV3 = Schema.StructWithRest(Schema.Struct({
    Name: Schema.String,
    Id: DatabaseId,
    Url: Schema.String,
    BlockReads: Schema.Boolean,
    BlockWrites: Schema.Boolean,
    SizeMaxBytes: Schema.Int,
    CurrentSizeBytes: Schema.Int,
    StorageRegion: Schema.String,
    PrimaryRegions: Schema.Array(PossibleRegion),
    ReplicasRegions: Schema.Array(PossibleRegion)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type DatabaseV3 = typeof DatabaseV3.Type;

export const DeletedDatabaseV3Response = Schema.StructWithRest(Schema.Struct({
    DbId: DatabaseId
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type DeletedDatabaseV3Response = typeof DeletedDatabaseV3Response.Type;

export const GenerateTokenDatabaseV3Payload = Schema.Struct({
    ExpiresAt: Schema.optional(Schema.NullOr(DateTimeZ)),
    Authorization: AuthorizationV3
  });

export type GenerateTokenDatabaseV3Payload = typeof GenerateTokenDatabaseV3Payload.Type;

export const GenerateTokenDatabaseV3Response = Schema.StructWithRest(Schema.Struct({
    Token: Schema.String,
    ExpiresAt: Schema.optional(Schema.NullOr(DateTimeZ))
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type GenerateTokenDatabaseV3Response = typeof GenerateTokenDatabaseV3Response.Type;

export const LatencySeriesV3 = Schema.StructWithRest(Schema.Struct({
    Data: Schema.Array(Datapoint)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type LatencySeriesV3 = typeof LatencySeriesV3.Type;

export const LatencyChartV3 = Schema.StructWithRest(Schema.Struct({
    Unit: ChartUnit,
    Data: Schema.Record(Schema.String, LatencySeriesV3)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type LatencyChartV3 = typeof LatencyChartV3.Type;

export const LimitsV3Response = Schema.StructWithRest(Schema.Struct({
    CurrentDatabases: Schema.Int,
    MaxDatabases: Schema.Int
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type LimitsV3Response = typeof LimitsV3Response.Type;

export const RegionGroups = Schema.Literals(["EU", "NA", "SA", "AF", "ASIA", "OC"]);

export type RegionGroups = typeof RegionGroups.Type;

export const RegionV3 = Schema.StructWithRest(Schema.Struct({
    Id: PossibleRegion,
    Name: Schema.String,
    Latitude: Schema.Number,
    Longitude: Schema.Number,
    Group: RegionGroups,
    Country: CountryV3
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type RegionV3 = typeof RegionV3.Type;

export const StorageRegionV3 = Schema.StructWithRest(Schema.Struct({
    Id: Schema.String,
    Name: Schema.String,
    Group: RegionGroups
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type StorageRegionV3 = typeof StorageRegionV3.Type;

export const ListConfigV3Response = Schema.StructWithRest(Schema.Struct({
    StorageRegionAvailable: Schema.Array(StorageRegionV3),
    PrimaryRegions: Schema.Array(RegionV3),
    ReplicaRegions: Schema.Array(RegionV3)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type ListConfigV3Response = typeof ListConfigV3Response.Type;

export const ListDatabaseV3Response = Schema.StructWithRest(Schema.Struct({
    Items: Schema.Array(DatabaseV3),
    CurrentPage: Schema.Int,
    TotalItems: Schema.Int,
    HasMoreItems: Schema.Boolean
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type ListDatabaseV3Response = typeof ListDatabaseV3Response.Type;

export const LiveMetricsDatabasesV3Payload = Schema.Struct({
    DbIds: Schema.Array(DatabaseId)
  });

export type LiveMetricsDatabasesV3Payload = typeof LiveMetricsDatabasesV3Payload.Type;

export const LiveStatusV3 = Schema.Union([Schema.StructWithRest(Schema.Struct({
    State: Schema.Literal("Live"),
    Metadata: Schema.StructWithRest(Schema.Struct({
      Main: PossibleRegion,
      Replicas: Schema.Array(PossibleRegion)
    }), [Schema.Record(Schema.String, Schema.Unknown)])
  }), [Schema.Record(Schema.String, Schema.Unknown)]), Schema.StructWithRest(Schema.Struct({
    State: Schema.Literal("ReplicaOnly")
  }), [Schema.Record(Schema.String, Schema.Unknown)]), Schema.StructWithRest(Schema.Struct({
    State: Schema.Literal("Offline")
  }), [Schema.Record(Schema.String, Schema.Unknown)])]);

export type LiveStatusV3 = typeof LiveStatusV3.Type;

export const LiveMetricsDatabasesV3Response = Schema.StructWithRest(Schema.Struct({
    LiveMetrics: Schema.Record(Schema.String, LiveStatusV3)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type LiveMetricsDatabasesV3Response = typeof LiveMetricsDatabasesV3Response.Type;

export const OptimalConfigV3Response = Schema.StructWithRest(Schema.Struct({
    StorageRegion: StorageRegionV3,
    PrimaryRegions: Schema.Array(RegionV3),
    ReplicaRegions: Schema.Array(RegionV3)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type OptimalConfigV3Response = typeof OptimalConfigV3Response.Type;

export const OptimalSingleConfigV3Response = Schema.StructWithRest(Schema.Struct({
    StorageRegion: StorageRegionV3,
    Region: Schema.optional(Schema.Union([RegionV3, Schema.Null]))
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type OptimalSingleConfigV3Response = typeof OptimalSingleConfigV3Response.Type;

export const PageLimit = Schema.Int;

export type PageLimit = typeof PageLimit.Type;

export const Problem = Schema.StructWithRest(Schema.Struct({
    title: Schema.String,
    type: Schema.String,
    status: Schema.Int,
    detail: Schema.optional(Schema.NullOr(Schema.String)),
    instance: Schema.optional(Schema.NullOr(Schema.String)),
    details: Schema.optional(Schema.Unknown)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type Problem = typeof Problem.Type;

export const ReadDatabaseV3Response = Schema.StructWithRest(Schema.Struct({
    Db: DatabaseV3
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type ReadDatabaseV3Response = typeof ReadDatabaseV3Response.Type;

export const StatsDatabaseV3Response = Schema.StructWithRest(Schema.Struct({
    RowReadCount: ChartV3,
    RowWriteCount: ChartV3,
    DelegatedWriteRequests: ChartV3,
    Storage: ChartV3,
    Latency: LatencyChartV3,
    QueryCount: ChartV3
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type StatsDatabaseV3Response = typeof StatsDatabaseV3Response.Type;

export const UpdateDatabaseV3Payload = Schema.Struct({
    PrimaryRegions: Schema.optional(Schema.NullOr(Schema.Array(PossibleRegion))),
    ReplicasRegions: Schema.optional(Schema.NullOr(Schema.Array(PossibleRegion)))
  });

export type UpdateDatabaseV3Payload = typeof UpdateDatabaseV3Payload.Type;

export const UpdateDatabaseV3Response = Schema.StructWithRest(Schema.Struct({
    Db: DatabaseV3
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type UpdateDatabaseV3Response = typeof UpdateDatabaseV3Response.Type;

export const UsageDatabaseV3Response = Schema.StructWithRest(Schema.Struct({
    RowsRead: Schema.Int,
    RowsWritten: Schema.Int,
    AvgLatencyMs: Schema.Number
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type UsageDatabaseV3Response = typeof UsageDatabaseV3Response.Type;
