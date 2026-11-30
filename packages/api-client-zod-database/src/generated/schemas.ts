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
export const ActiveStatsV3Response = z.looseObject({
    ActiveDb: z.int(),
    TotalDb: z.int(),
    TotalDbSize: z.string()
  });

export type ActiveStatsV3Response = z.infer<typeof ActiveStatsV3Response>;

export const AuthorizationV3 = z.literal(["full-access", "read-only"]);

export type AuthorizationV3 = z.infer<typeof AuthorizationV3>;

export const CDNServerTokenV3 = z.string();

export type CDNServerTokenV3 = z.infer<typeof CDNServerTokenV3>;

export const ChartUnit = z.literal(["NoUnit", "milliseconds", "megabyte"]);

export type ChartUnit = z.infer<typeof ChartUnit>;

export const Datapoint = z.tuple([DateTime, z.number()]);

export type Datapoint = z.infer<typeof Datapoint>;

export const ChartV3 = z.looseObject({
    Unit: ChartUnit,
    Data: z.array(Datapoint)
  });

export type ChartV3 = z.infer<typeof ChartV3>;

export const CountryV3 = z.looseObject({
    Alpha2: z.string()
  });

export type CountryV3 = z.infer<typeof CountryV3>;

export const PossibleRegion = z.literal(["AMS", "ASB", "AT", "BE", "BO", "BR", "BU", "CA", "CO", "CZ", "DE", "DEN", "DK", "ES", "FR", "GA", "GR", "HK", "HR", "ID", "IL", "ISR", "IT", "JH", "JP", "LA", "MI", "MX", "MY", "NG", "NY", "PH", "PL", "SE", "SG", "SIL", "SYD", "TH", "TR", "TX", "UK", "WA"]);

export type PossibleRegion = z.infer<typeof PossibleRegion>;

export const CreateDatabaseV3Payload = z.object({
    Name: z.string(),
    StorageRegion: z.string(),
    PrimaryRegions: z.array(PossibleRegion),
    ReplicasRegions: z.array(PossibleRegion)
  });

export type CreateDatabaseV3Payload = z.infer<typeof CreateDatabaseV3Payload>;

export const DatabaseId = z.string();

export type DatabaseId = z.infer<typeof DatabaseId>;

export const CreateDatabaseV3Response = z.looseObject({
    DbId: DatabaseId
  });

export type CreateDatabaseV3Response = z.infer<typeof CreateDatabaseV3Response>;

export const DatabaseV3 = z.looseObject({
    Name: z.string(),
    Id: DatabaseId,
    Url: z.string(),
    BlockReads: z.boolean(),
    BlockWrites: z.boolean(),
    SizeMaxBytes: z.int(),
    CurrentSizeBytes: z.int(),
    StorageRegion: z.string(),
    PrimaryRegions: z.array(PossibleRegion),
    ReplicasRegions: z.array(PossibleRegion)
  });

export type DatabaseV3 = z.infer<typeof DatabaseV3>;

export const DeletedDatabaseV3Response = z.looseObject({
    DbId: DatabaseId
  });

export type DeletedDatabaseV3Response = z.infer<typeof DeletedDatabaseV3Response>;

export const GenerateTokenDatabaseV3Payload = z.object({
    ExpiresAt: DateTime.nullable().optional(),
    Authorization: AuthorizationV3
  });

export type GenerateTokenDatabaseV3Payload = z.infer<typeof GenerateTokenDatabaseV3Payload>;

export const GenerateTokenDatabaseV3Response = z.looseObject({
    Token: z.string(),
    ExpiresAt: DateTime.nullable().optional()
  });

export type GenerateTokenDatabaseV3Response = z.infer<typeof GenerateTokenDatabaseV3Response>;

export const LatencySeriesV3 = z.looseObject({
    Data: z.array(Datapoint)
  });

export type LatencySeriesV3 = z.infer<typeof LatencySeriesV3>;

export const LatencyChartV3 = z.looseObject({
    Unit: ChartUnit,
    Data: z.record(z.string(), LatencySeriesV3)
  });

export type LatencyChartV3 = z.infer<typeof LatencyChartV3>;

export const LimitsV3Response = z.looseObject({
    CurrentDatabases: z.int(),
    MaxDatabases: z.int()
  });

export type LimitsV3Response = z.infer<typeof LimitsV3Response>;

export const RegionGroups = z.literal(["EU", "NA", "SA", "AF", "ASIA", "OC"]);

export type RegionGroups = z.infer<typeof RegionGroups>;

export const RegionV3 = z.looseObject({
    Id: PossibleRegion,
    Name: z.string(),
    Latitude: z.number(),
    Longitude: z.number(),
    Group: RegionGroups,
    Country: CountryV3
  });

export type RegionV3 = z.infer<typeof RegionV3>;

export const StorageRegionV3 = z.looseObject({
    Id: z.string(),
    Name: z.string(),
    Group: RegionGroups
  });

export type StorageRegionV3 = z.infer<typeof StorageRegionV3>;

export const ListConfigV3Response = z.looseObject({
    StorageRegionAvailable: z.array(StorageRegionV3),
    PrimaryRegions: z.array(RegionV3),
    ReplicaRegions: z.array(RegionV3)
  });

export type ListConfigV3Response = z.infer<typeof ListConfigV3Response>;

export const ListDatabaseV3Response = z.looseObject({
    Items: z.array(DatabaseV3),
    CurrentPage: z.int(),
    TotalItems: z.int(),
    HasMoreItems: z.boolean()
  });

export type ListDatabaseV3Response = z.infer<typeof ListDatabaseV3Response>;

export const LiveMetricsDatabasesV3Payload = z.object({
    DbIds: z.array(DatabaseId)
  });

export type LiveMetricsDatabasesV3Payload = z.infer<typeof LiveMetricsDatabasesV3Payload>;

export const LiveStatusV3 = z.union([z.looseObject({
    State: z.literal("Live"),
    Metadata: z.looseObject({
      Main: PossibleRegion,
      Replicas: z.array(PossibleRegion)
    })
  }), z.looseObject({
    State: z.literal("ReplicaOnly")
  }), z.looseObject({
    State: z.literal("Offline")
  })]);

export type LiveStatusV3 = z.infer<typeof LiveStatusV3>;

export const LiveMetricsDatabasesV3Response = z.looseObject({
    LiveMetrics: z.record(z.string(), LiveStatusV3)
  });

export type LiveMetricsDatabasesV3Response = z.infer<typeof LiveMetricsDatabasesV3Response>;

export const OptimalConfigV3Response = z.looseObject({
    StorageRegion: StorageRegionV3,
    PrimaryRegions: z.array(RegionV3),
    ReplicaRegions: z.array(RegionV3)
  });

export type OptimalConfigV3Response = z.infer<typeof OptimalConfigV3Response>;

export const OptimalSingleConfigV3Response = z.looseObject({
    StorageRegion: StorageRegionV3,
    Region: z.union([RegionV3, z.null()]).optional()
  });

export type OptimalSingleConfigV3Response = z.infer<typeof OptimalSingleConfigV3Response>;

export const PageLimit = z.int();

export type PageLimit = z.infer<typeof PageLimit>;

export const Problem = z.looseObject({
    title: z.string(),
    type: z.string(),
    status: z.int(),
    detail: z.string().nullable().optional(),
    instance: z.string().nullable().optional(),
    details: z.unknown().optional()
  });

export type Problem = z.infer<typeof Problem>;

export const ReadDatabaseV3Response = z.looseObject({
    Db: DatabaseV3
  });

export type ReadDatabaseV3Response = z.infer<typeof ReadDatabaseV3Response>;

export const StatsDatabaseV3Response = z.looseObject({
    RowReadCount: ChartV3,
    RowWriteCount: ChartV3,
    DelegatedWriteRequests: ChartV3,
    Storage: ChartV3,
    Latency: LatencyChartV3,
    QueryCount: ChartV3
  });

export type StatsDatabaseV3Response = z.infer<typeof StatsDatabaseV3Response>;

export const UpdateDatabaseV3Payload = z.object({
    PrimaryRegions: z.array(PossibleRegion).nullable().optional(),
    ReplicasRegions: z.array(PossibleRegion).nullable().optional()
  });

export type UpdateDatabaseV3Payload = z.infer<typeof UpdateDatabaseV3Payload>;

export const UpdateDatabaseV3Response = z.looseObject({
    Db: DatabaseV3
  });

export type UpdateDatabaseV3Response = z.infer<typeof UpdateDatabaseV3Response>;

export const UsageDatabaseV3Response = z.looseObject({
    RowsRead: z.int(),
    RowsWritten: z.int(),
    AvgLatencyMs: z.number()
  });

export type UsageDatabaseV3Response = z.infer<typeof UsageDatabaseV3Response>;
