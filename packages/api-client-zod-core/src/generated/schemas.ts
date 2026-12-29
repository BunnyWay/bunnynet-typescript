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
export const AcceleratedStatus = z.literal([0, 1, 2, 3, 4]);

export type AcceleratedStatus = z.infer<typeof AcceleratedStatus>;

export const AddAllowedReferrerRequestModel = z.object({
    Hostname: z.string()
  });

export type AddAllowedReferrerRequestModel = z.infer<typeof AddAllowedReferrerRequestModel>;

export const AddBlockedIpRequestModel = z.object({
    BlockedIp: z.string()
  });

export type AddBlockedIpRequestModel = z.infer<typeof AddBlockedIpRequestModel>;

export const AddBlockedReferrerRequestModel = z.object({
    Hostname: z.string()
  });

export type AddBlockedReferrerRequestModel = z.infer<typeof AddBlockedReferrerRequestModel>;

export const AddCertificateRequestModel = z.object({
    Hostname: z.string(),
    Certificate: z.string(),
    CertificateKey: z.string()
  });

export type AddCertificateRequestModel = z.infer<typeof AddCertificateRequestModel>;

export const DnsMonitoringType = z.literal([0, 1, 2, 3]);

export type DnsMonitoringType = z.infer<typeof DnsMonitoringType>;

export const DnsRecordEnviromentalVariableModel = z.object({
    Name: z.string().nullable().optional(),
    Value: z.string().nullable().optional()
  });

export type DnsRecordEnviromentalVariableModel = z.infer<typeof DnsRecordEnviromentalVariableModel>;

export const DnsRecordTypes = z.literal([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);

export type DnsRecordTypes = z.infer<typeof DnsRecordTypes>;

export const DnsSmartRoutingType = z.literal([0, 1, 2]);

export type DnsSmartRoutingType = z.infer<typeof DnsSmartRoutingType>;

export const AddDnsRecordModel = z.object({
    Type: DnsRecordTypes.nullable().optional(),
    Ttl: z.int().nullable().optional(),
    Value: z.string().nullable().optional(),
    Name: z.string().nullable().optional(),
    Weight: z.int().nullable().optional(),
    Priority: z.int().nullable().optional(),
    Flags: z.int().nullable().optional(),
    Tag: z.string().nullable().optional(),
    Port: z.int().nullable().optional(),
    PullZoneId: z.int().nullable().optional(),
    ScriptId: z.int().nullable().optional(),
    Accelerated: z.boolean().nullable().optional(),
    MonitorType: DnsMonitoringType.nullable().optional(),
    GeolocationLatitude: z.number().nullable().optional(),
    GeolocationLongitude: z.number().nullable().optional(),
    LatencyZone: z.string().nullable().optional(),
    SmartRoutingType: DnsSmartRoutingType.nullable().optional(),
    Disabled: z.boolean().nullable().optional(),
    EnviromentalVariables: z.array(DnsRecordEnviromentalVariableModel).nullable().optional(),
    Comment: z.string().nullable().optional(),
    AutoSslIssuance: z.boolean().nullable().optional()
  });

export type AddDnsRecordModel = z.infer<typeof AddDnsRecordModel>;

export const AddHostnameRequestModel = z.object({
    Hostname: z.string()
  });

export type AddHostnameRequestModel = z.infer<typeof AddHostnameRequestModel>;

export const PullZoneTagModel = z.object({
    Key: z.string().nullable().optional(),
    Value: z.string().nullable().optional()
  });

export type PullZoneTagModel = z.infer<typeof PullZoneTagModel>;

export const AddPullZoneTagsModel = z.object({
    Tags: z.array(PullZoneTagModel).nullable().optional()
  });

export type AddPullZoneTagsModel = z.infer<typeof AddPullZoneTagsModel>;

export const ApiErrorData = z.object({
    ErrorKey: z.string().nullable().optional(),
    Field: z.string().nullable().optional(),
    Message: z.string().nullable().optional()
  });

export type ApiErrorData = z.infer<typeof ApiErrorData>;

export const ApiKeyModel = z.object({
    Id: z.int().optional(),
    Key: z.string().nullable().optional(),
    Roles: z.array(z.string()).nullable().optional()
  });

export type ApiKeyModel = z.infer<typeof ApiKeyModel>;

export const AppleFairPlayDrm = z.object({
    Enabled: z.boolean().optional(),
    CertificateId: z.int().nullable().optional(),
    CertificateExpirationDate: DateTime.nullable().optional(),
    Provider: z.string().nullable().optional()
  });

export type AppleFairPlayDrm = z.infer<typeof AppleFairPlayDrm>;

export const AppleFairPlayDrmUpdateModel = z.object({
    Enabled: z.boolean().nullable().optional()
  });

export type AppleFairPlayDrmUpdateModel = z.infer<typeof AppleFairPlayDrmUpdateModel>;

export const AppliedPricingType = z.literal([0, 1, 2]);

export type AppliedPricingType = z.infer<typeof AppliedPricingType>;

export const BillingAffiliateDetailsModel = z.object({
    AffiliateBalance: z.number().optional(),
    AffiliateUrl: z.string().nullable().optional(),
    ClaimBonusPercentage: z.number().optional(),
    MinimumPayoutAmount: z.number().optional(),
    AffiliateClicksChart: z.record(z.string(), z.int()).nullable().optional(),
    AffiliateSignupsChart: z.record(z.string(), z.int()).nullable().optional(),
    AffiliateConversionsChart: z.record(z.string(), z.int()).nullable().optional()
  });

export type BillingAffiliateDetailsModel = z.infer<typeof BillingAffiliateDetailsModel>;

export const BillingRecordType = z.literal([0, 1, 2, 3, 4, 5, 6, 7]);

export type BillingRecordType = z.infer<typeof BillingRecordType>;

export const BillingRecordModel = z.object({
    Id: z.int().optional(),
    PaymentId: z.string().nullable().optional(),
    Amount: z.number().optional(),
    Payer: z.string().nullable().optional(),
    Timestamp: DateTime.optional(),
    Type: BillingRecordType.optional(),
    InvoiceAvailable: z.boolean().optional(),
    DocumentDownloadUrl: z.string().nullable().optional(),
    DetailedDocumentDownloadUrl: z.string().nullable().optional()
  });

export type BillingRecordModel = z.infer<typeof BillingRecordModel>;

export const BillingSavedPaymentMethod = z.object({
    Token: z.string().nullable().optional(),
    ImageUrl: z.string().nullable().optional(),
    ExpirationDate: z.string().nullable().optional(),
    LastFour: z.string().nullable().optional(),
    Email: z.string().nullable().optional()
  });

export type BillingSavedPaymentMethod = z.infer<typeof BillingSavedPaymentMethod>;

export const UsageBreakdown = z.object({
    Usage: z.number().optional(),
    TotalUnits: z.number().optional(),
    MeasuringUnit: z.string().nullable().optional()
  });

export type UsageBreakdown = z.infer<typeof UsageBreakdown>;

export const BillingModel = z.object({
    Balance: z.number().optional(),
    ThisMonthCharges: z.number().optional(),
    LastRechargeBalance: z.number().optional(),
    AvailableBalance: z.number().optional(),
    CouponBalance: z.number().optional(),
    MonthlyCouponUsage: z.number().optional(),
    BillingRecords: z.array(BillingRecordModel).nullable().optional(),
    BillingHistoryChart: z.record(z.string(), z.int()).nullable().optional(),
    MonthlyChargesEUTraffic: z.number().optional(),
    MonthlyChargesUSTraffic: z.number().optional(),
    MonthlyChargesASIATraffic: z.number().optional(),
    MonthlyChargesAFTraffic: z.number().optional(),
    MonthlyChargesSATraffic: z.number().optional(),
    MonthlyChargesStorage: z.number().optional(),
    MonthlyChargesDNS: z.number().optional(),
    MonthlyChargesOptimizer: z.number().optional(),
    MonthlyChargesTranscribe: z.number().optional(),
    MonthlyChargesPremiumEncoding: z.number().optional(),
    MonthlyChargesExtraPullZones: z.number().optional(),
    MonthlyChargesExtraStorageZones: z.number().optional(),
    MonthlyChargesExtraDnsZones: z.number().optional(),
    MonthlyChargesExtraVideoLibraries: z.number().optional(),
    MonthlyChargesScripting: z.number().optional(),
    MonthlyChargesScriptingRequests: z.number().optional(),
    MonthlyChargesScriptingCpu: z.number().optional(),
    MonthlyChargesDrm: z.number().optional(),
    MonthlyChargesMagicContainers: z.number().optional(),
    MonthlyMcCpu: UsageBreakdown.nullable().optional(),
    MonthlyMcMemory: UsageBreakdown.nullable().optional(),
    MonthlyMcIp: UsageBreakdown.nullable().optional(),
    MonthlyMcIngressTraffic: UsageBreakdown.nullable().optional(),
    MonthlyMcEgressTraffic: UsageBreakdown.nullable().optional(),
    MonthlyMcVolumes: UsageBreakdown.nullable().optional(),
    MonthlyChargesShield: z.number().optional(),
    MonthlyChargesTaxes: z.number().optional(),
    MonthlyChargesWebSockets: z.number().optional(),
    MonthlyChargesDB: z.number().optional(),
    MonthlyChargesLoadBalancer: z.number().optional(),
    MonthlyDBWrites: UsageBreakdown.nullable().optional(),
    MonthlyDBReads: UsageBreakdown.nullable().optional(),
    MonthlyDBStorage: UsageBreakdown.nullable().optional(),
    MonthlyDBReplica: UsageBreakdown.nullable().optional(),
    MonthlyChargesAiGateway: z.number().optional(),
    MonthlyAiGatewayInputTokens: UsageBreakdown.nullable().optional(),
    MonthlyAiGatewayOutputTokens: UsageBreakdown.nullable().optional(),
    MonthlyAiGatewayCachedTokens: UsageBreakdown.nullable().optional(),
    MonthlyAiGatewayOtherCharges: UsageBreakdown.nullable().optional(),
    MonthlyBandwidthUsed: z.int().optional(),
    MonthlyDnsSmartQueriesServed: z.int().optional(),
    MonthlyDnsNormalQueriesServed: z.int().optional(),
    MonthlyTranscriptionMinutes: z.int().optional(),
    MonthlyPremiumEncodingBillableMinutes: z.int().optional(),
    MonthlyDRMLicensesIssued: z.int().optional(),
    MonthlyScriptingRequests: z.int().optional(),
    MonthlyScriptingCpuTime: z.int().optional(),
    BillingEnabled: z.boolean().optional(),
    MinimumMonthlyCommit: z.number().optional(),
    VATRate: z.number().optional(),
    NextMonthVATRate: z.number().optional(),
    AutomaticPaymentImageUrl: z.string().nullable().optional(),
    AutomaticPaymentCardType: z.string().nullable().optional(),
    AutomaticPaymentIdentifier: z.string().nullable().optional(),
    AutomaticPaymentAmount: z.number().optional(),
    AutomaticRechargeTreshold: z.number().optional(),
    AutomaticRechargeEnabled: z.boolean().optional(),
    AutomaticPaymentFailureCount: z.int().optional(),
    SavedPaymentMethods: z.array(BillingSavedPaymentMethod).nullable().optional(),
    EUUSDiscount: z.int().optional(),
    SouthAmericaDiscount: z.int().optional(),
    AfricaDiscount: z.int().optional(),
    AsiaOceaniaDiscount: z.int().optional(),
    OptimizerMonthlyPrice: z.number().optional(),
    DrmBaseMonthlyPrice: z.number().optional(),
    DrmCostPerLicense: z.number().nullable().optional()
  });

export type BillingModel = z.infer<typeof BillingModel>;

export const BillingSummaryItem = z.object({
    PullZoneId: z.int().optional(),
    MonthlyUsage: z.number().optional(),
    MonthlyBandwidthUsed: z.int().optional()
  });

export type BillingSummaryItem = z.infer<typeof BillingSummaryItem>;

export const BunnyAiImageBlueprintModel = z.object({
    Name: z.string().nullable().optional(),
    Properties: z.record(z.string(), z.string()).nullable().optional()
  });

export type BunnyAiImageBlueprintModel = z.infer<typeof BunnyAiImageBlueprintModel>;

export const CertificateProvisionType = z.literal([0, 1, 2, 3, 4]);

export type CertificateProvisionType = z.infer<typeof CertificateProvisionType>;

export const CloseAccountRequestModel = z.object({
    Password: z.string().nullable().optional(),
    Reason: z.string().nullable().optional()
  });

export type CloseAccountRequestModel = z.infer<typeof CloseAccountRequestModel>;

export const CloseAccountResponseModel = z.object({
    Success: z.boolean().optional(),
    Message: z.string().nullable().optional()
  });

export type CloseAccountResponseModel = z.infer<typeof CloseAccountResponseModel>;

export const CopyScopedApiKeyRequest = z.object({
    Name: z.string(),
    Description: z.string().nullable().optional(),
    ValidIps: z.array(z.string()).nullable().optional(),
    Expiry: DateTime.nullable().optional(),
    Permissions: z.array(z.string()).nullable().optional(),
    Resources: z.record(z.string(), z.array(z.string())).nullable().optional(),
    GlobalAllow: z.boolean().nullable().optional()
  });

export type CopyScopedApiKeyRequest = z.infer<typeof CopyScopedApiKeyRequest>;

export const CountryModel = z.object({
    Name: z.string().nullable().optional(),
    IsoCode: z.string().nullable().optional(),
    IsEU: z.boolean().optional(),
    TaxRate: z.number().optional(),
    TaxPrefix: z.string().nullable().optional(),
    FlagUrl: z.string().nullable().optional(),
    PopList: z.array(z.string()).nullable().optional()
  });

export type CountryModel = z.infer<typeof CountryModel>;

export const CreateScopedApiKeyRequest = z.object({
    Name: z.string(),
    Description: z.string().nullable().optional(),
    ValidIps: z.array(z.string()).nullable().optional(),
    Expiry: DateTime.nullable().optional(),
    Permissions: z.array(z.string()).nullable().optional(),
    Resources: z.record(z.string(), z.array(z.string())).nullable().optional(),
    GlobalAllow: z.boolean().optional()
  });

export type CreateScopedApiKeyRequest = z.infer<typeof CreateScopedApiKeyRequest>;

export const CreateScopedApiKeyResponse = z.object({
    Id: z.string().nullable().optional(),
    Key: z.string().nullable().optional()
  });

export type CreateScopedApiKeyResponse = z.infer<typeof CreateScopedApiKeyResponse>;

export const DnsMonitoringStatus = z.literal([0, 1, 2]);

export type DnsMonitoringStatus = z.infer<typeof DnsMonitoringStatus>;

export const DnsRecordGeoLocationInfo = z.object({
    Country: z.string().nullable().optional(),
    City: z.string().nullable().optional(),
    Latitude: z.number().optional(),
    Longitude: z.number().optional()
  });

export type DnsRecordGeoLocationInfo = z.infer<typeof DnsRecordGeoLocationInfo>;

export const GeoDnsLocationModel = z.object({
    CountryCode: z.string().nullable().optional(),
    Country: z.string().nullable().optional(),
    ASN: z.int().optional(),
    OrganizationName: z.string().nullable().optional(),
    City: z.string().nullable().optional()
  });

export type GeoDnsLocationModel = z.infer<typeof GeoDnsLocationModel>;

export const DnsRecordModel = z.object({
    Id: z.int().optional(),
    Type: DnsRecordTypes.optional(),
    Ttl: z.int().optional(),
    Value: z.string().nullable().optional(),
    Name: z.string().nullable().optional(),
    Weight: z.int().optional(),
    Priority: z.int().optional(),
    Port: z.int().optional(),
    Flags: z.int().optional(),
    Tag: z.string().nullable().optional(),
    Accelerated: z.boolean().optional(),
    AcceleratedPullZoneId: z.int().optional(),
    LinkName: z.string().nullable().optional(),
    IPGeoLocationInfo: GeoDnsLocationModel.nullable().optional(),
    GeolocationInfo: DnsRecordGeoLocationInfo.nullable().optional(),
    MonitorStatus: DnsMonitoringStatus.optional(),
    MonitorType: DnsMonitoringType.optional(),
    GeolocationLatitude: z.number().optional(),
    GeolocationLongitude: z.number().optional(),
    EnviromentalVariables: z.array(DnsRecordEnviromentalVariableModel).nullable().optional(),
    LatencyZone: z.string().nullable().optional(),
    SmartRoutingType: DnsSmartRoutingType.optional(),
    Disabled: z.boolean().optional(),
    Comment: z.string().nullable().optional(),
    AutoSslIssuance: z.boolean().optional(),
    AccelerationStatus: AcceleratedStatus.optional()
  });

export type DnsRecordModel = z.infer<typeof DnsRecordModel>;

export const DnsRecordTypes2 = z.literal([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);

export type DnsRecordTypes2 = z.infer<typeof DnsRecordTypes2>;

export const DnsSecDsRecordModel = z.object({
    Enabled: z.boolean().optional(),
    DsRecord: z.string().nullable().optional(),
    Digest: z.string().nullable().optional(),
    DigestType: z.string().nullable().optional(),
    Algorithm: z.int().optional(),
    PublicKey: z.string().nullable().optional(),
    KeyTag: z.int().optional(),
    Flags: z.int().optional(),
    DsConfigured: z.boolean().optional()
  });

export type DnsSecDsRecordModel = z.infer<typeof DnsSecDsRecordModel>;

export const DnsViewType = z.literal([0, 1]);

export type DnsViewType = z.infer<typeof DnsViewType>;

export const DnsZoneAddModel = z.object({
    Domain: z.string(),
    Records: z.array(AddDnsRecordModel).nullable().optional()
  });

export type DnsZoneAddModel = z.infer<typeof DnsZoneAddModel>;

export const DnsZoneDiscoveredRecordType = z.literal([0, 1, 2, 3, 4, 8, 9, 10, 12, 13, 14, 15, 16]);

export type DnsZoneDiscoveredRecordType = z.infer<typeof DnsZoneDiscoveredRecordType>;

export const DnsZoneDiscoveredRecordModel = z.object({
    Name: z.string().nullable().optional(),
    Type: DnsZoneDiscoveredRecordType.nullable().optional(),
    Ttl: z.int().nullable().optional(),
    Value: z.string().nullable().optional(),
    Priority: z.int().nullable().optional(),
    Weight: z.int().nullable().optional(),
    Port: z.int().nullable().optional(),
    IsProxied: z.boolean().optional()
  });

export type DnsZoneDiscoveredRecordModel = z.infer<typeof DnsZoneDiscoveredRecordModel>;

export const DnsZoneImportResultModel = z.object({
    RecordsSuccessful: z.int().optional(),
    RecordsFailed: z.int().optional(),
    RecordsSkipped: z.int().optional()
  });

export type DnsZoneImportResultModel = z.infer<typeof DnsZoneImportResultModel>;

export const LogAnonymizationType = z.literal([0, 1]);

export type LogAnonymizationType = z.infer<typeof LogAnonymizationType>;

export const PrivateKeyType = z.literal([0, 1]);

export type PrivateKeyType = z.infer<typeof PrivateKeyType>;

export const DnsZoneModel = z.object({
    Id: z.int().optional(),
    Domain: z.string().nullable().optional(),
    Records: z.array(DnsRecordModel).nullable().optional(),
    DateModified: DateTime.optional(),
    DateCreated: DateTime.optional(),
    NameserversDetected: z.boolean().optional(),
    CustomNameserversEnabled: z.boolean().optional(),
    Nameserver1: z.string().nullable().optional(),
    Nameserver2: z.string().nullable().optional(),
    SoaEmail: z.string().nullable().optional(),
    NameserversNextCheck: DateTime.optional(),
    LoggingEnabled: z.boolean().optional(),
    LoggingIPAnonymizationEnabled: z.boolean().optional(),
    LogAnonymizationType: LogAnonymizationType.nullable().optional(),
    DnsSecEnabled: z.boolean().optional(),
    CertificateKeyType: PrivateKeyType.optional()
  });

export type DnsZoneModel = z.infer<typeof DnsZoneModel>;

export const DnsZoneScanJobStatus = z.literal([0, 1, 2, 3]);

export type DnsZoneScanJobStatus = z.infer<typeof DnsZoneScanJobStatus>;

export const DnsZoneRecordScanJobResponse = z.object({
    JobId: z.string().optional(),
    ZoneId: z.int().nullable().optional(),
    Domain: z.string().nullable().optional(),
    AccountId: z.string().nullable().optional(),
    Status: DnsZoneScanJobStatus.optional(),
    CreatedAt: DateTime.optional(),
    CompletedAt: DateTime.nullable().optional(),
    Records: z.array(DnsZoneDiscoveredRecordModel).nullable().optional(),
    Error: z.string().nullable().optional()
  });

export type DnsZoneRecordScanJobResponse = z.infer<typeof DnsZoneRecordScanJobResponse>;

export const DnsZoneRecordScanTriggerResponse = z.object({
    JobId: z.string().optional(),
    Status: DnsZoneScanJobStatus.optional()
  });

export type DnsZoneRecordScanTriggerResponse = z.infer<typeof DnsZoneRecordScanTriggerResponse>;

export const DnsZoneStatisticsModel = z.object({
    TotalQueriesServed: z.int().optional(),
    QueriesServedChart: z.record(z.string(), z.number()).nullable().optional(),
    NormalQueriesServedChart: z.record(z.string(), z.number()).nullable().optional(),
    SmartQueriesServedChart: z.record(z.string(), z.number()).nullable().optional(),
    QueriesByTypeChart: z.record(z.string(), z.int()).nullable().optional()
  });

export type DnsZoneStatisticsModel = z.infer<typeof DnsZoneStatisticsModel>;

export const DrmVersion = z.literal([0, 1, 2]);

export type DrmVersion = z.infer<typeof DrmVersion>;

export const EdgeRuleActionType = z.literal([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37]);

export type EdgeRuleActionType = z.infer<typeof EdgeRuleActionType>;

export const EdgeRuleV2ActionModel = z.object({
    ActionType: EdgeRuleActionType.optional(),
    ActionParameter1: z.string().nullable().optional(),
    ActionParameter2: z.string().nullable().optional(),
    ActionParameter3: z.string().nullable().optional()
  });

export type EdgeRuleV2ActionModel = z.infer<typeof EdgeRuleV2ActionModel>;

export const PatternMatchingTypes = z.literal([0, 1, 2]);

export type PatternMatchingTypes = z.infer<typeof PatternMatchingTypes>;

export const TriggerTypes = z.literal([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);

export type TriggerTypes = z.infer<typeof TriggerTypes>;

export const Trigger = z.object({
    Type: TriggerTypes.optional(),
    PatternMatches: z.array(z.string()).nullable().optional(),
    PatternMatchingType: PatternMatchingTypes.optional(),
    Parameter1: z.string().nullable().optional()
  });

export type Trigger = z.infer<typeof Trigger>;

export const TriggerMatchingTypes = z.literal([0, 1, 2]);

export type TriggerMatchingTypes = z.infer<typeof TriggerMatchingTypes>;

export const EdgeRuleV2Model = z.object({
    Guid: z.string().nullable().optional(),
    ActionType: EdgeRuleActionType.optional(),
    ActionParameter1: z.string().nullable().optional(),
    ActionParameter2: z.string().nullable().optional(),
    ActionParameter3: z.string().nullable().optional(),
    Triggers: z.array(Trigger).nullable().optional(),
    ExtraActions: z.array(EdgeRuleV2ActionModel).nullable().optional(),
    TriggerMatchingType: TriggerMatchingTypes.optional(),
    Description: z.string().nullable().optional(),
    Enabled: z.boolean().optional(),
    OrderIndex: z.int().optional(),
    ReadOnly: z.boolean().optional()
  });

export type EdgeRuleV2Model = z.infer<typeof EdgeRuleV2Model>;

export const EncodingTier = z.literal([0, 1]);

export type EncodingTier = z.infer<typeof EncodingTier>;

export const ExecutionPhase = z.literal([0, 1, 2, 3]);

export type ExecutionPhase = z.infer<typeof ExecutionPhase>;

export const ExternalDnsCertificateRequest = z.object({
    Hostname: z.string()
  });

export type ExternalDnsCertificateRequest = z.infer<typeof ExternalDnsCertificateRequest>;

export const ExternalHttpCertificateRequest = z.object({
    Hostname: z.string()
  });

export type ExternalHttpCertificateRequest = z.infer<typeof ExternalHttpCertificateRequest>;

export const ForceSSLRequestModel = z.object({
    Hostname: z.string(),
    ForceSSL: z.boolean()
  });

export type ForceSSLRequestModel = z.infer<typeof ForceSSLRequestModel>;

export const ScopedResourceNameResponse = z.object({
    Id: z.string().nullable().optional(),
    Name: z.string().nullable().optional()
  });

export type ScopedResourceNameResponse = z.infer<typeof ScopedResourceNameResponse>;

export const GetScopedApiKeyResponse = z.object({
    Id: z.string().nullable().optional(),
    Name: z.string().nullable().optional(),
    Description: z.string().nullable().optional(),
    ValidIps: z.array(z.string()).nullable().optional(),
    Expiry: DateTime.nullable().optional(),
    Permissions: z.array(z.string()).nullable().optional(),
    Resources: z.record(z.string(), z.array(ScopedResourceNameResponse)).nullable().optional(),
    OwnerId: z.string().nullable().optional(),
    GlobalAllow: z.boolean().optional()
  });

export type GetScopedApiKeyResponse = z.infer<typeof GetScopedApiKeyResponse>;

export const UserAuditLog = z.object({
    Timestamp: DateTime.optional(),
    Product: z.string().nullable().optional(),
    ResourceType: z.string().nullable().optional(),
    ResourceId: z.string().nullable().optional(),
    ResourceOwner: z.string().nullable().optional(),
    Action: z.string().nullable().optional(),
    ActorId: z.string().nullable().optional(),
    ActorType: z.string().nullable().optional(),
    Diff: z.string().nullable().optional()
  });

export type UserAuditLog = z.infer<typeof UserAuditLog>;

export const GetUserAuditLogResponse = z.object({
    Logs: z.array(UserAuditLog).nullable().optional(),
    HasMoreData: z.boolean().optional(),
    ContinuationToken: z.string().nullable().optional(),
    StartToken: z.string().nullable().optional()
  });

export type GetUserAuditLogResponse = z.infer<typeof GetUserAuditLogResponse>;

export const WidevineMinClientSecurityLevel = z.literal([0, 1, 2, 3]);

export type WidevineMinClientSecurityLevel = z.infer<typeof WidevineMinClientSecurityLevel>;

export const GoogleWidevineDrm = z.object({
    Enabled: z.boolean().optional(),
    CertificateId: z.int().nullable().optional(),
    CertificateExpirationDate: DateTime.nullable().optional(),
    Provider: z.string().nullable().optional(),
    SdOnlyForL3: z.boolean().optional(),
    MinClientSecurityLevel: WidevineMinClientSecurityLevel.nullable().optional()
  });

export type GoogleWidevineDrm = z.infer<typeof GoogleWidevineDrm>;

export const GoogleWidevineDrmUpdateModel = z.object({
    Enabled: z.boolean().nullable().optional(),
    SdOnlyForL3: z.boolean().nullable().optional(),
    MinClientSecurityLevel: WidevineMinClientSecurityLevel.nullable().optional()
  });

export type GoogleWidevineDrmUpdateModel = z.infer<typeof GoogleWidevineDrmUpdateModel>;

export const HealthCheckSettings = z.object({
    Enabled: z.boolean().nullable().optional(),
    Path: z.string().nullable().optional()
  });

export type HealthCheckSettings = z.infer<typeof HealthCheckSettings>;

export const HealthStatus = z.literal([0, 1]);

export type HealthStatus = z.infer<typeof HealthStatus>;

export const HostnameModel = z.object({
    Id: z.int().optional(),
    Value: z.string().nullable().optional(),
    ForceSSL: z.boolean().optional(),
    IsSystemHostname: z.boolean().optional(),
    IsManagedHostname: z.boolean().optional(),
    HasCertificate: z.boolean().optional(),
    Certificate: z.string().nullable().optional(),
    CertificateKey: z.string().nullable().optional(),
    CertificateKeyType: PrivateKeyType.optional(),
    CertificateProvisionType: CertificateProvisionType.optional()
  });

export type HostnameModel = z.infer<typeof HostnameModel>;

export const IpFamilyPolicy = z.literal([0, 1, 2, 3]);

export type IpFamilyPolicy = z.infer<typeof IpFamilyPolicy>;

export const IssueWildcardCertificateRequestModel = z.object({
    Domain: z.string().nullable().optional()
  });

export type IssueWildcardCertificateRequestModel = z.infer<typeof IssueWildcardCertificateRequestModel>;

export const LoadBalancerAccountSummaryModel = z.object({
    LoadBalancerId: z.int().optional(),
    TotalRequests: z.number().optional(),
    TotalTraffic: z.number().optional(),
    AttachedPullZoneCount: z.int().optional()
  });

export type LoadBalancerAccountSummaryModel = z.infer<typeof LoadBalancerAccountSummaryModel>;

export const LoadBalancerAttachedZoneModel = z.object({
    PullZoneId: z.int().optional(),
    Hostname: z.string().nullable().optional(),
    TrafficServed: z.number().optional()
  });

export type LoadBalancerAttachedZoneModel = z.infer<typeof LoadBalancerAttachedZoneModel>;

export const MagicContainersOriginModel = z.object({
    AppId: z.string().nullable().optional(),
    EndPointId: z.string().nullable().optional()
  });

export type MagicContainersOriginModel = z.infer<typeof MagicContainersOriginModel>;

export const OriginType = z.literal([0, 1, 2, 3]);

export type OriginType = z.infer<typeof OriginType>;

export const StandardOriginModel = z.object({
    OriginUrl: z.string().nullable().optional(),
    HostHeader: z.string().nullable().optional(),
    VerifySsl: z.boolean().nullable().optional()
  });

export type StandardOriginModel = z.infer<typeof StandardOriginModel>;

export const LoadBalancerOriginCreateModel = z.object({
    Name: z.string().nullable().optional(),
    Weight: z.int().nullable().optional(),
    Enabled: z.boolean().nullable().optional(),
    OriginType: OriginType.nullable().optional(),
    EdgeScriptId: z.int().nullable().optional(),
    StorageZoneId: z.int().nullable().optional(),
    StandardOrigin: StandardOriginModel.nullable().optional(),
    MagicContainersOrigin: MagicContainersOriginModel.nullable().optional()
  });

export type LoadBalancerOriginCreateModel = z.infer<typeof LoadBalancerOriginCreateModel>;

export const LoadBalancerOriginFailuresSeriesModel = z.object({
    OriginId: z.int().optional(),
    OriginName: z.string().nullable().optional(),
    StatusCode: z.string().nullable().optional(),
    Values: z.record(z.string(), z.number()).nullable().optional()
  });

export type LoadBalancerOriginFailuresSeriesModel = z.infer<typeof LoadBalancerOriginFailuresSeriesModel>;

export const LoadBalancerOriginModel = z.object({
    Id: z.int().optional(),
    Name: z.string().nullable().optional(),
    Weight: z.int().optional(),
    Enabled: z.boolean().optional(),
    HealthStatus: HealthStatus.optional(),
    OriginType: OriginType.optional(),
    EdgeScriptId: z.int().nullable().optional(),
    StorageZoneId: z.int().nullable().optional(),
    StandardOrigin: StandardOriginModel.nullable().optional(),
    MagicContainersOrigin: MagicContainersOriginModel.nullable().optional()
  });

export type LoadBalancerOriginModel = z.infer<typeof LoadBalancerOriginModel>;

export const OriginLoadBalancingMethod = z.literal([0, 1, 2, 3]);

export type OriginLoadBalancingMethod = z.infer<typeof OriginLoadBalancingMethod>;

export const LoadBalancerOriginGroupModel = z.object({
    Id: z.int().optional(),
    Name: z.string().nullable().optional(),
    Enabled: z.boolean().optional(),
    Latitude: z.number().optional(),
    Longitude: z.number().optional(),
    Weight: z.int().optional(),
    Priority: z.int().optional(),
    OriginLoadBalancingMethod: OriginLoadBalancingMethod.optional(),
    Origins: z.array(LoadBalancerOriginModel).nullable().optional(),
    HealthCheckSettings: HealthCheckSettings.nullable().optional()
  });

export type LoadBalancerOriginGroupModel = z.infer<typeof LoadBalancerOriginGroupModel>;

export const LoadBalancerOriginGroupRequestsSeriesModel = z.object({
    OriginGroupId: z.int().optional(),
    OriginGroupName: z.string().nullable().optional(),
    Values: z.record(z.string(), z.number()).nullable().optional()
  });

export type LoadBalancerOriginGroupRequestsSeriesModel = z.infer<typeof LoadBalancerOriginGroupRequestsSeriesModel>;

export const LoadBalancerOriginLatencySeriesModel = z.object({
    OriginId: z.int().optional(),
    OriginName: z.string().nullable().optional(),
    Percentile: z.int().optional(),
    Values: z.record(z.string(), z.number()).nullable().optional()
  });

export type LoadBalancerOriginLatencySeriesModel = z.infer<typeof LoadBalancerOriginLatencySeriesModel>;

export const LoadBalancerOriginRequestsSeriesModel = z.object({
    OriginId: z.int().optional(),
    OriginName: z.string().nullable().optional(),
    Values: z.record(z.string(), z.number()).nullable().optional()
  });

export type LoadBalancerOriginRequestsSeriesModel = z.infer<typeof LoadBalancerOriginRequestsSeriesModel>;

export const LoadBalancerPricingTierModel = z.object({
    ThresholdFromMillions: z.int().optional(),
    ThresholdToMillions: z.int().nullable().optional(),
    PricePerMillion: z.number().optional()
  });

export type LoadBalancerPricingTierModel = z.infer<typeof LoadBalancerPricingTierModel>;

export const LoadBalancerStickySessionType = z.literal([0, 1]);

export type LoadBalancerStickySessionType = z.infer<typeof LoadBalancerStickySessionType>;

export const OriginGroupLoadBalancingMethod = z.literal([0, 1, 2, 3]);

export type OriginGroupLoadBalancingMethod = z.infer<typeof OriginGroupLoadBalancingMethod>;

export const LoadBalancerProfileModel = z.object({
    LoadBalancerId: z.int().optional(),
    Name: z.string().nullable().optional(),
    OriginGroupLoadBalancingMethod: OriginGroupLoadBalancingMethod.optional(),
    StickySessionType: LoadBalancerStickySessionType.optional(),
    OriginGroups: z.array(LoadBalancerOriginGroupModel).nullable().optional()
  });

export type LoadBalancerProfileModel = z.infer<typeof LoadBalancerProfileModel>;

export const LoadBalancerSettingsModel = z.object({
    Name: z.string().nullable().optional(),
    StickySessionType: LoadBalancerStickySessionType.nullable().optional(),
    OriginGroupLoadBalancingMethod: OriginGroupLoadBalancingMethod.nullable().optional()
  });

export type LoadBalancerSettingsModel = z.infer<typeof LoadBalancerSettingsModel>;

export const LoadBalancerStatisticsSummaryModel = z.object({
    TotalRequests: z.number().optional(),
    TotalTraffic: z.number().optional(),
    AverageOriginRttMs: z.number().optional(),
    AllOriginsExhausted: z.number().optional(),
    OriginErrorsServed: z.number().optional(),
    HealthyResponsesServed: z.number().optional(),
    FailoverCapped: z.number().optional(),
    AverageRetryDepth: z.number().optional(),
    StickySessionHits: z.number().optional(),
    RequestsByMethod: z.record(z.string(), z.number()).nullable().optional()
  });

export type LoadBalancerStatisticsSummaryModel = z.infer<typeof LoadBalancerStatisticsSummaryModel>;

export const LoadBalancerStatisticsModel = z.object({
    Summary: LoadBalancerStatisticsSummaryModel.nullable().optional(),
    RequestsByOrigin: z.array(LoadBalancerOriginRequestsSeriesModel).nullable().optional(),
    RequestsByOriginGroup: z.array(LoadBalancerOriginGroupRequestsSeriesModel).nullable().optional(),
    TrafficByOrigin: z.array(LoadBalancerOriginRequestsSeriesModel).nullable().optional(),
    OriginLatency: z.array(LoadBalancerOriginLatencySeriesModel).nullable().optional(),
    OriginFailures: z.array(LoadBalancerOriginFailuresSeriesModel).nullable().optional()
  });

export type LoadBalancerStatisticsModel = z.infer<typeof LoadBalancerStatisticsModel>;

export const LoadBalancerUsageModel = z.object({
    LoadBalancerId: z.int().optional(),
    PeriodStart: DateTime.optional(),
    PeriodEnd: DateTime.optional(),
    ResetsAt: DateTime.optional(),
    CurrentRequests: z.int().optional(),
    IncludedRequests: z.int().optional(),
    MonthlyFee: z.number().nullable().optional(),
    Tiers: z.array(LoadBalancerPricingTierModel).nullable().optional()
  });

export type LoadBalancerUsageModel = z.infer<typeof LoadBalancerUsageModel>;

export const LogOrdering = z.literal(["Ascending", "Descending"]);

export type LogOrdering = z.infer<typeof LogOrdering>;

export const OptimizerClassModel = z.object({
    Name: z.string().nullable().optional(),
    Properties: z.record(z.string(), z.string()).nullable().optional()
  });

export type OptimizerClassModel = z.infer<typeof OptimizerClassModel>;

export const OptimizerHtmlToMarkdownType = z.literal([0, 1, 2]);

export type OptimizerHtmlToMarkdownType = z.infer<typeof OptimizerHtmlToMarkdownType>;

export const OptimizerStatisticsModel = z.object({
    RequestsOptimizedChart: z.record(z.string(), z.int()).nullable().optional(),
    AverageCompressionChart: z.record(z.string(), z.int()).nullable().optional(),
    TrafficSavedChart: z.record(z.string(), z.int()).nullable().optional(),
    AverageProcessingTimeChart: z.record(z.string(), z.int()).nullable().optional(),
    TotalRequestsOptimized: z.number().optional(),
    TotalTrafficSaved: z.number().optional(),
    AverageProcessingTime: z.number().optional(),
    AverageCompressionRatio: z.number().optional()
  });

export type OptimizerStatisticsModel = z.infer<typeof OptimizerStatisticsModel>;

export const OptimizerWatermarkPosition = z.literal([0, 1, 2, 3, 4, 5]);

export type OptimizerWatermarkPosition = z.infer<typeof OptimizerWatermarkPosition>;

export const OriginGroupCreateModel = z.object({
    Name: z.string().nullable().optional(),
    Enabled: z.boolean().nullable().optional(),
    HealthCheckSettings: HealthCheckSettings.nullable().optional(),
    OriginLoadBalancingMethod: OriginLoadBalancingMethod.nullable().optional(),
    Latitude: z.number().nullable().optional(),
    Longitude: z.number().nullable().optional(),
    Weight: z.int().nullable().optional(),
    Priority: z.int().nullable().optional()
  });

export type OriginGroupCreateModel = z.infer<typeof OriginGroupCreateModel>;

export const OriginShieldConcurrencyStatisticsModel = z.object({
    ConcurrentRequestsChart: z.record(z.string(), z.int()).nullable().optional(),
    QueuedRequestsChart: z.record(z.string(), z.int()).nullable().optional()
  });

export type OriginShieldConcurrencyStatisticsModel = z.infer<typeof OriginShieldConcurrencyStatisticsModel>;

export const PaginationListModelOfApiKeyModel = z.object({
    Items: z.array(ApiKeyModel).nullable().optional(),
    CurrentPage: z.int().optional(),
    TotalItems: z.int().optional(),
    HasMoreItems: z.boolean().optional()
  });

export type PaginationListModelOfApiKeyModel = z.infer<typeof PaginationListModelOfApiKeyModel>;

export const PaginationListModelOfDnsRecordModel = z.object({
    Items: z.array(DnsRecordModel).nullable().optional(),
    CurrentPage: z.int().optional(),
    TotalItems: z.int().optional(),
    HasMoreItems: z.boolean().optional()
  });

export type PaginationListModelOfDnsRecordModel = z.infer<typeof PaginationListModelOfDnsRecordModel>;

export const PaginationListModelOfDnsZoneModel = z.object({
    Items: z.array(DnsZoneModel).nullable().optional(),
    CurrentPage: z.int().optional(),
    TotalItems: z.int().optional(),
    HasMoreItems: z.boolean().optional()
  });

export type PaginationListModelOfDnsZoneModel = z.infer<typeof PaginationListModelOfDnsZoneModel>;

export const PaginationListModelOfGetScopedApiKeyResponse = z.object({
    Items: z.array(GetScopedApiKeyResponse).nullable().optional(),
    CurrentPage: z.int().optional(),
    TotalItems: z.int().optional(),
    HasMoreItems: z.boolean().optional()
  });

export type PaginationListModelOfGetScopedApiKeyResponse = z.infer<typeof PaginationListModelOfGetScopedApiKeyResponse>;

export const PermaCacheType = z.literal([0, 1]);

export type PermaCacheType = z.infer<typeof PermaCacheType>;

export const PreloadingScreenTheme = z.literal([0, 1]);

export type PreloadingScreenTheme = z.infer<typeof PreloadingScreenTheme>;

export const PullZoneLogFormat = z.literal([0, 1]);

export type PullZoneLogFormat = z.infer<typeof PullZoneLogFormat>;

export const PullZoneLogForwarderProtocolType = z.literal([0, 1, 2, 3]);

export type PullZoneLogForwarderProtocolType = z.infer<typeof PullZoneLogForwarderProtocolType>;

export const PullZoneOriginType = z.literal([0, 1, 2, 3, 4, 5, 6, 8]);

export type PullZoneOriginType = z.infer<typeof PullZoneOriginType>;

export const PullZoneType = z.literal([0, 1]);

export type PullZoneType = z.infer<typeof PullZoneType>;

export const ShieldDDosProtectionType = z.literal([0, 1, 2]);

export type ShieldDDosProtectionType = z.infer<typeof ShieldDDosProtectionType>;

export const StickySessionType = z.literal([0, 1]);

export type StickySessionType = z.infer<typeof StickySessionType>;

export const TlsSecurityLevelType = z.literal([0, 1, 2]);

export type TlsSecurityLevelType = z.infer<typeof TlsSecurityLevelType>;

export const PullZoneModel = z.object({
    Id: z.int().optional(),
    Name: z.string().nullable().optional(),
    OriginUrl: z.string().nullable().optional(),
    Enabled: z.boolean().optional(),
    Suspended: z.boolean().optional(),
    Hostnames: z.array(HostnameModel).nullable().optional(),
    StorageZoneId: z.int().optional(),
    EdgeScriptId: z.int().optional(),
    EdgeScriptExecutionPhase: ExecutionPhase.optional(),
    MiddlewareScriptId: z.int().nullable().optional(),
    MagicContainersAppId: z.string().nullable().optional(),
    MagicContainersEndpointId: z.string().nullable().optional(),
    AllowedReferrers: z.array(z.string()).nullable().optional(),
    BlockedReferrers: z.array(z.string()).nullable().optional(),
    BlockedIps: z.array(z.string()).nullable().optional(),
    EnableGeoZoneUS: z.boolean().optional(),
    EnableGeoZoneEU: z.boolean().optional(),
    EnableGeoZoneASIA: z.boolean().optional(),
    EnableGeoZoneSA: z.boolean().optional(),
    EnableGeoZoneAF: z.boolean().optional(),
    IpFamilyPolicy: IpFamilyPolicy.optional(),
    ZoneSecurityEnabled: z.boolean().optional(),
    ZoneSecurityKey: z.string().nullable().optional(),
    ZoneSecurityIncludeHashRemoteIP: z.boolean().optional(),
    IgnoreQueryStrings: z.boolean().optional(),
    MonthlyBandwidthLimit: z.int().optional(),
    MonthlyBandwidthUsed: z.int().optional(),
    MonthlyCharges: z.number().optional(),
    AddHostHeader: z.boolean().optional(),
    OriginHostHeader: z.string().nullable().optional(),
    Type: PullZoneType.optional(),
    AccessControlOriginHeaderExtensions: z.array(z.string()).nullable().optional(),
    EnableAccessControlOriginHeader: z.boolean().optional(),
    DisableCookies: z.boolean().optional(),
    BudgetRedirectedCountries: z.array(z.string()).nullable().optional(),
    BlockedCountries: z.array(z.string()).nullable().optional(),
    EnableOriginShield: z.boolean().optional(),
    CacheControlMaxAgeOverride: z.int().optional(),
    CacheControlPublicMaxAgeOverride: z.int().optional(),
    BurstSize: z.int().optional(),
    RequestLimit: z.int().optional(),
    BlockRootPathAccess: z.boolean().optional(),
    BlockPostRequests: z.boolean().optional(),
    LimitRatePerSecond: z.number().optional(),
    LimitRateAfter: z.number().optional(),
    ConnectionLimitPerIPCount: z.int().optional(),
    PriceOverride: z.number().optional(),
    OptimizerPricing: z.number().optional(),
    AddCanonicalHeader: z.boolean().optional(),
    EnableLogging: z.boolean().optional(),
    EnableCacheSlice: z.boolean().optional(),
    EnableSmartCache: z.boolean().optional(),
    EdgeRules: z.array(EdgeRuleV2Model).nullable().optional(),
    EnableWebPVary: z.boolean().optional(),
    EnableAvifVary: z.boolean().optional(),
    EnableCountryCodeVary: z.boolean().optional(),
    EnableCountryStateCodeVary: z.boolean().optional(),
    EnableMobileVary: z.boolean().optional(),
    EnableCookieVary: z.boolean().optional(),
    CookieVaryParameters: z.array(z.string()).nullable().optional(),
    EnableHostnameVary: z.boolean().optional(),
    CnameDomain: z.string().nullable().optional(),
    AWSSigningEnabled: z.boolean().optional(),
    AWSSigningKey: z.string().nullable().optional(),
    AWSSigningSecret: z.string().nullable().optional(),
    AWSSigningRegionName: z.string().nullable().optional(),
    LoggingIPAnonymizationEnabled: z.boolean().optional(),
    EnableTLS1: z.boolean().optional(),
    EnableTLS1_1: z.boolean().optional(),
    TlsSecurityLevel: TlsSecurityLevelType.optional(),
    VerifyOriginSSL: z.boolean().optional(),
    ErrorPageEnableCustomCode: z.boolean().optional(),
    ErrorPageCustomCode: z.string().nullable().optional(),
    ErrorPageEnableStatuspageWidget: z.boolean().optional(),
    ErrorPageStatuspageCode: z.string().nullable().optional(),
    ErrorPageWhitelabel: z.boolean().optional(),
    OriginShieldZoneCode: z.string().nullable().optional(),
    LogForwardingEnabled: z.boolean().optional(),
    LogForwardingHostname: z.string().nullable().optional(),
    LogForwardingPort: z.int().optional(),
    LogForwardingToken: z.string().nullable().optional(),
    LogForwardingProtocol: PullZoneLogForwarderProtocolType.optional(),
    LoggingSaveToStorage: z.boolean().optional(),
    LoggingStorageZoneId: z.int().optional(),
    FollowRedirects: z.boolean().optional(),
    VideoLibraryId: z.int().optional(),
    DnsRecordId: z.int().optional(),
    DnsZoneId: z.int().optional(),
    DnsRecordValue: z.string().nullable().optional(),
    OptimizerEnabled: z.boolean().optional(),
    OptimizerTunnelEnabled: z.boolean().optional(),
    OptimizerTunnelActiveProbingEnabled: z.boolean().optional(),
    OptimizerDesktopMaxWidth: z.int().optional(),
    OptimizerMobileMaxWidth: z.int().optional(),
    OptimizerImageQuality: z.int().optional(),
    OptimizerMobileImageQuality: z.int().optional(),
    OptimizerEnableWebP: z.boolean().optional(),
    OptimizerPrerenderHtml: z.boolean().optional(),
    OptimizerHtmlToMarkdown: OptimizerHtmlToMarkdownType.optional(),
    OptimizerLlmsTxt: z.boolean().optional(),
    OptimizerEnableManipulationEngine: z.boolean().optional(),
    OptimizerMinifyCSS: z.boolean().optional(),
    OptimizerMinifyJavaScript: z.boolean().optional(),
    OptimizerWatermarkEnabled: z.boolean().optional(),
    OptimizerWatermarkUrl: z.string().nullable().optional(),
    OptimizerWatermarkPosition: OptimizerWatermarkPosition.optional(),
    OptimizerWatermarkOffset: z.number().optional(),
    OptimizerWatermarkMinImageSize: z.int().optional(),
    OptimizerAutomaticOptimizationEnabled: z.boolean().optional(),
    PermaCacheStorageZoneId: z.int().optional(),
    PermaCacheType: PermaCacheType.optional(),
    OriginRetries: z.int().optional(),
    OriginConnectTimeout: z.int().optional(),
    OriginResponseTimeout: z.int().optional(),
    UseStaleWhileUpdating: z.boolean().optional(),
    UseStaleWhileOffline: z.boolean().optional(),
    OriginRetry5XXResponses: z.boolean().optional(),
    OriginRetryConnectionTimeout: z.boolean().optional(),
    OriginRetryResponseTimeout: z.boolean().optional(),
    OriginRetryDelay: z.int().optional(),
    QueryStringVaryParameters: z.array(z.string()).nullable().optional(),
    OriginShieldEnableConcurrencyLimit: z.boolean().optional(),
    OriginShieldMaxConcurrentRequests: z.int().optional(),
    EnableSafeHop: z.boolean().optional(),
    CacheErrorResponses: z.boolean().optional(),
    OriginShieldQueueMaxWaitTime: z.int().optional(),
    OriginShieldMaxQueuedRequests: z.int().optional(),
    OptimizerClasses: z.array(OptimizerClassModel).nullable().optional(),
    OptimizerForceClasses: z.boolean().optional(),
    OptimizerStaticHtmlEnabled: z.boolean().optional(),
    OptimizerStaticHtmlWordPressPath: z.string().nullable().optional(),
    OptimizerStaticHtmlWordPressBypassCookie: z.string().nullable().optional(),
    UseBackgroundUpdate: z.boolean().optional(),
    EnableAutoSSL: z.boolean().optional(),
    EnableQueryStringOrdering: z.boolean().optional(),
    LogAnonymizationType: LogAnonymizationType.optional(),
    LogFormat: PullZoneLogFormat.optional(),
    LogForwardingFormat: PullZoneLogFormat.optional(),
    ShieldDDosProtectionType: ShieldDDosProtectionType.optional(),
    ShieldDDosProtectionEnabled: z.boolean().optional(),
    OriginType: PullZoneOriginType.optional(),
    EnableRequestCoalescing: z.boolean().optional(),
    RequestCoalescingTimeout: z.int().optional(),
    OriginLinkValue: z.string().nullable().optional(),
    DisableLetsEncrypt: z.boolean().optional(),
    EnableBunnyImageAi: z.boolean().optional(),
    BunnyAiImageBlueprints: z.array(BunnyAiImageBlueprintModel).nullable().optional(),
    PreloadingScreenEnabled: z.boolean().optional(),
    PreloadingScreenShowOnFirstVisit: z.boolean().optional(),
    PreloadingScreenCode: z.string().nullable().optional(),
    PreloadingScreenLogoUrl: z.string().nullable().optional(),
    PreloadingScreenCodeEnabled: z.boolean().optional(),
    PreloadingScreenTheme: PreloadingScreenTheme.optional(),
    PreloadingScreenDelay: z.int().optional(),
    EUUSDiscount: z.int().optional(),
    SouthAmericaDiscount: z.int().optional(),
    AfricaDiscount: z.int().optional(),
    AsiaOceaniaDiscount: z.int().optional(),
    RoutingFilters: z.array(z.string()).nullable().optional(),
    BlockNoneReferrer: z.boolean().optional(),
    StickySessionType: StickySessionType.optional(),
    StickySessionCookieName: z.string().nullable().optional(),
    StickySessionClientHeaders: z.string().nullable().optional(),
    LoadBalancerId: z.int().nullable().optional(),
    UserId: z.string().nullable().optional(),
    CacheVersion: z.int().optional(),
    OptimizerEnableUpscaling: z.boolean().optional(),
    EnableWebSockets: z.boolean().optional(),
    MaxWebSocketConnections: z.int().optional(),
    EnableExtendedLogging: z.boolean().optional(),
    CacheKeyHeaders: z.string().nullable().optional()
  });

export type PullZoneModel = z.infer<typeof PullZoneModel>;

export const PaginationListModelOfPullZoneModel = z.object({
    CurrentPage: z.int().optional(),
    HasMoreItems: z.boolean().optional(),
    Items: z.array(PullZoneModel).nullable(),
    TotalItems: z.int().optional()
  });

export type PaginationListModelOfPullZoneModel = z.infer<typeof PaginationListModelOfPullZoneModel>;

export const PullZoneTagsModel = z.object({
    PullZoneId: z.int().optional(),
    Tags: z.array(PullZoneTagModel).nullable().optional()
  });

export type PullZoneTagsModel = z.infer<typeof PullZoneTagsModel>;

export const PaginationListModelOfPullZoneTagsModel = z.object({
    Items: z.array(PullZoneTagsModel).nullable().optional(),
    CurrentPage: z.int().optional(),
    TotalItems: z.int().optional(),
    HasMoreItems: z.boolean().optional()
  });

export type PaginationListModelOfPullZoneTagsModel = z.infer<typeof PaginationListModelOfPullZoneTagsModel>;

export const StorageZoneS3Type = z.literal([0, 1]);

export type StorageZoneS3Type = z.infer<typeof StorageZoneS3Type>;

export const StorageZoneTier = z.literal([0, 1]);

export type StorageZoneTier = z.infer<typeof StorageZoneTier>;

export const StorageZoneModel = z.object({
    Id: z.int().optional(),
    UserId: z.string().nullable().optional(),
    Name: z.string().nullable().optional(),
    Password: z.string().nullable().optional(),
    DateModified: DateTime.optional(),
    Deleted: z.boolean().optional(),
    StorageUsed: z.int().optional(),
    FilesStored: z.int().optional(),
    Region: z.string().nullable().optional(),
    ReplicationRegions: z.array(z.string()).nullable().optional(),
    PullZones: z.array(PullZoneModel).nullable().optional(),
    ReadOnlyPassword: z.string().nullable().optional(),
    Rewrite404To200: z.boolean().optional(),
    Custom404FilePath: z.string().nullable().optional(),
    StorageHostname: z.string().nullable().optional(),
    S3Hostname: z.string().nullable().optional(),
    ZoneTier: StorageZoneTier.optional(),
    ReplicationChangeInProgress: z.boolean().optional(),
    PriceOverride: z.number().optional(),
    Discount: z.int().optional(),
    StorageZoneType: StorageZoneS3Type.optional(),
    ReadOnly: z.boolean().optional(),
    FtpEnabled: z.boolean().optional(),
    SftpEnabled: z.boolean().optional()
  });

export type StorageZoneModel = z.infer<typeof StorageZoneModel>;

export const PaginationListModelOfStorageZoneModel = z.object({
    CurrentPage: z.int().optional(),
    HasMoreItems: z.boolean().optional(),
    Items: z.array(StorageZoneModel).nullable(),
    TotalItems: z.int().optional()
  });

export type PaginationListModelOfStorageZoneModel = z.infer<typeof PaginationListModelOfStorageZoneModel>;

export const VideoGeoBlocking = z.object({
    Enabled: z.boolean().optional(),
    AllowedCountries: z.array(z.string()).nullable().optional(),
    BlockedCountries: z.array(z.string()).nullable().optional()
  });

export type VideoGeoBlocking = z.infer<typeof VideoGeoBlocking>;

export const VideoLibraryModel = z.object({
    Id: z.int().optional(),
    Name: z.string().nullable().optional(),
    VideoCount: z.int().optional(),
    LiveStreamCount: z.int().nullable().optional(),
    TotalCount: z.int().optional(),
    TrafficUsage: z.int().optional(),
    StorageUsage: z.int().optional(),
    DateCreated: DateTime.optional(),
    DateModified: DateTime.optional(),
    ReplicationRegions: z.array(z.string()).nullable().optional(),
    ApiKey: z.string().nullable().optional(),
    ReadOnlyApiKey: z.string().nullable().optional(),
    HasWatermark: z.boolean().optional(),
    WatermarkPositionLeft: z.int().optional(),
    WatermarkPositionTop: z.int().optional(),
    WatermarkWidth: z.int().optional(),
    PullZoneId: z.int().optional(),
    StorageZoneId: z.int().optional(),
    WatermarkHeight: z.int().optional(),
    EnabledResolutions: z.string().nullable().optional(),
    ViAiPublisherId: z.string().nullable().optional(),
    VastTagUrl: z.string().nullable().optional(),
    WebhookUrl: z.string().nullable().optional(),
    CaptionsFontSize: z.int().optional(),
    CaptionsFontColor: z.string().nullable().optional(),
    CaptionsBackground: z.string().nullable().optional(),
    UILanguage: z.string().nullable().optional(),
    AllowEarlyPlay: z.boolean().nullable().optional(),
    PlayerTokenAuthenticationEnabled: z.boolean().optional(),
    AllowedReferrers: z.array(z.string()).nullable().optional(),
    BlockedReferrers: z.array(z.string()).nullable().optional(),
    BlockNoneReferrer: z.boolean().optional(),
    EnableMP4Fallback: z.boolean().optional(),
    KeepOriginalFiles: z.boolean().optional(),
    AllowDirectPlay: z.boolean().optional(),
    EnableDRM: z.boolean().optional(),
    DrmVersion: DrmVersion.optional(),
    AppleFairPlayDrm: AppleFairPlayDrm.nullable().optional(),
    GoogleWidevineDrm: GoogleWidevineDrm.nullable().optional(),
    Bitrate240p: z.int().optional(),
    Bitrate360p: z.int().optional(),
    Bitrate480p: z.int().optional(),
    Bitrate720p: z.int().optional(),
    Bitrate1080p: z.int().optional(),
    Bitrate1440p: z.int().optional(),
    Bitrate2160p: z.int().optional(),
    ApiAccessKey: z.string().nullable().optional(),
    ShowHeatmap: z.boolean().optional(),
    EnableContentTagging: z.boolean().optional(),
    PullZoneType: PullZoneType.optional(),
    CustomHTML: z.string().nullable().optional(),
    Controls: z.string().nullable().optional(),
    PlaybackSpeeds: z.string().nullable().optional(),
    PlayerKeyColor: z.string().nullable().optional(),
    FontFamily: z.string().nullable().optional(),
    WatermarkVersion: z.int().optional(),
    EnableTranscribing: z.boolean().optional(),
    EnableTranscribingTitleGeneration: z.boolean().optional(),
    EnableTranscribingDescriptionGeneration: z.boolean().optional(),
    EnableTranscribingChaptersGeneration: z.boolean().optional(),
    EnableTranscribingMomentsGeneration: z.boolean().optional(),
    TranscribingCaptionLanguages: z.array(z.string()).nullable().optional(),
    EnableCaptionsInPlaylist: z.boolean().nullable().optional(),
    RememberPlayerPosition: z.boolean().optional(),
    EnableMultiAudioTrackSupport: z.boolean().optional(),
    UseSeparateAudioStream: z.boolean().optional(),
    JitEncodingEnabled: z.boolean().optional(),
    EncodingTier: EncodingTier.optional(),
    OutputCodecs: z.string().nullable().optional(),
    DrmBasePriceOverride: z.number().nullable().optional(),
    DrmCostPerLicenseOverride: z.number().nullable().optional(),
    TranscribingPriceOverride: z.number().nullable().optional(),
    PremiumEncodingPriceOverride: z.number().nullable().optional(),
    MonthlyChargesTranscribing: z.number().optional(),
    MonthlyChargesPremiumEncoding: z.number().optional(),
    MonthlyChargesEnterpriseDrm: z.number().optional(),
    FeatureFlags: z.string().nullable().optional(),
    PlayerVersion: z.int().optional(),
    RemoveMetadataFromFallbackVideos: z.boolean().optional(),
    ScaleVideoUsingBothDimensions: z.boolean().optional(),
    ExposeOriginals: z.boolean().optional(),
    ExposeVideoMetadata: z.boolean().optional(),
    EnableCompactControls: z.boolean().optional(),
    GeoBlocking: VideoGeoBlocking.nullable().optional()
  });

export type VideoLibraryModel = z.infer<typeof VideoLibraryModel>;

export const PaginationListModelOfVideoLibraryModel = z.object({
    Items: z.array(VideoLibraryModel).nullable(),
    CurrentPage: z.int().optional(),
    TotalItems: z.int().optional(),
    HasMoreItems: z.boolean().optional()
  });

export type PaginationListModelOfVideoLibraryModel = z.infer<typeof PaginationListModelOfVideoLibraryModel>;

export const PaymentRequestModel = z.object({
    Id: z.int().optional(),
    Amount: z.number().optional(),
    DateGenerated: DateTime.optional(),
    DateDue: DateTime.optional(),
    Description: z.string().nullable().optional(),
    Paid: z.boolean().optional(),
    DatePaid: DateTime.nullable().optional(),
    BillingInvoiceId: z.int().nullable().optional(),
    BillingInvoiceDownloadLink: z.string().nullable().optional(),
    BankTransferReference: z.string().nullable().optional(),
    TaxRate: z.number().optional(),
    TaxedAmount: z.number().optional()
  });

export type PaymentRequestModel = z.infer<typeof PaymentRequestModel>;

export const PriceEstimationBreakdownLine = z.object({
    Description: z.string().nullable().optional(),
    Units: z.int().optional(),
    PricePerUnit: z.number().optional(),
    Cost: z.number().optional()
  });

export type PriceEstimationBreakdownLine = z.infer<typeof PriceEstimationBreakdownLine>;

export const PriceEstimationModel = z.object({
    PricingType: AppliedPricingType.optional(),
    PricePerUnit: z.number().optional(),
    UnitDescription: z.string().nullable().optional(),
    EstimatedCost: z.number().nullable().optional(),
    Breakdown: z.array(PriceEstimationBreakdownLine).nullable().optional()
  });

export type PriceEstimationModel = z.infer<typeof PriceEstimationModel>;

export const PricingEstimationSource = z.literal([1101, 1102, 1103, 1104, 1105, 1106, 1201, 1202, 1203, 1204, 1205, 1206, 1301, 1302, 1303, 1304, 1305, 1306, 1401, 1402, 1403, 1404, 1405, 1406, 1501, 1502, 1503, 1504, 1505, 1506, 1511, 1512, 1513, 1514, 1515, 1516, 1630, 1701, 1702, 1703, 1704, 1705, 1706, 1711, 1712, 1713, 1714, 1715, 1716, 1801, 1802, 1803, 1804, 1805, 1806, 1811, 1812, 1813, 1814, 1815, 1816, 2100, 2200, 2300, 2400, 4100, 4200, 4300, 4400, 4501, 4502, 4503, 5200, 5300]);

export type PricingEstimationSource = z.infer<typeof PricingEstimationSource>;

export const PrivateKeyUpdateModel = z.object({
    Hostname: z.string(),
    KeyType: PrivateKeyType
  });

export type PrivateKeyUpdateModel = z.infer<typeof PrivateKeyUpdateModel>;

export const PullZoneOptimizerClassModel = z.object({
    Name: z.string().nullable().optional(),
    Properties: z.record(z.string(), z.string()).nullable().optional()
  });

export type PullZoneOptimizerClassModel = z.infer<typeof PullZoneOptimizerClassModel>;

export const PullZoneAddModel = z.object({
    OriginUrl: z.string().nullable().optional(),
    AllowedReferrers: z.array(z.string()).nullable().optional(),
    BlockedReferrers: z.array(z.string()).nullable().optional(),
    BlockNoneReferrer: z.boolean().nullable().optional(),
    BlockedIps: z.array(z.string()).nullable().optional(),
    EnableGeoZoneUS: z.boolean().nullable().optional(),
    EnableGeoZoneEU: z.boolean().nullable().optional(),
    EnableGeoZoneASIA: z.boolean().nullable().optional(),
    EnableGeoZoneSA: z.boolean().nullable().optional(),
    EnableGeoZoneAF: z.boolean().nullable().optional(),
    IpFamilyPolicy: IpFamilyPolicy.nullable().optional(),
    BlockRootPathAccess: z.boolean().nullable().optional(),
    BlockPostRequests: z.boolean().nullable().optional(),
    EnableQueryStringOrdering: z.boolean().nullable().optional(),
    EnableWebpVary: z.boolean().nullable().optional(),
    EnableAvifVary: z.boolean().nullable().optional(),
    EnableMobileVary: z.boolean().nullable().optional(),
    EnableCountryCodeVary: z.boolean().nullable().optional(),
    EnableCountryStateCodeVary: z.boolean().nullable().optional(),
    EnableHostnameVary: z.boolean().nullable().optional(),
    EnableCacheSlice: z.boolean().nullable().optional(),
    ZoneSecurityEnabled: z.boolean().nullable().optional(),
    ZoneSecurityIncludeHashRemoteIP: z.boolean().nullable().optional(),
    IgnoreQueryStrings: z.boolean().nullable().optional(),
    MonthlyBandwidthLimit: z.int().nullable().optional(),
    AccessControlOriginHeaderExtensions: z.array(z.string()).nullable().optional(),
    EnableAccessControlOriginHeader: z.boolean().nullable().optional(),
    DisableCookies: z.boolean().nullable().optional(),
    BudgetRedirectedCountries: z.array(z.string()).nullable().optional(),
    BlockedCountries: z.array(z.string()).nullable().optional(),
    CacheControlMaxAgeOverride: z.int().nullable().optional(),
    CacheControlPublicMaxAgeOverride: z.int().nullable().optional(),
    CacheControlBrowserMaxAgeOverride: z.int().nullable().optional(),
    AddHostHeader: z.boolean().nullable().optional(),
    AddCanonicalHeader: z.boolean().nullable().optional(),
    EnableLogging: z.boolean().nullable().optional(),
    LoggingIPAnonymizationEnabled: z.boolean().nullable().optional(),
    PermaCacheStorageZoneId: z.int().nullable().optional(),
    PermaCacheType: PermaCacheType.nullable().optional(),
    AWSSigningEnabled: z.boolean().nullable().optional(),
    AWSSigningKey: z.string().nullable().optional(),
    AWSSigningRegionName: z.string().nullable().optional(),
    AWSSigningSecret: z.string().nullable().optional(),
    EnableOriginShield: z.boolean().nullable().optional(),
    OriginShieldZoneCode: z.string().nullable().optional(),
    EnableTLS1: z.boolean().nullable().optional(),
    EnableTLS1_1: z.boolean().nullable().optional(),
    TlsSecurityLevel: TlsSecurityLevelType.nullable().optional(),
    CacheErrorResponses: z.boolean().nullable().optional(),
    VerifyOriginSSL: z.boolean().nullable().optional(),
    LogForwardingEnabled: z.boolean().nullable().optional(),
    LogForwardingHostname: z.string().nullable().optional(),
    LogForwardingPort: z.int().nullable().optional(),
    LogForwardingToken: z.string().nullable().optional(),
    LogForwardingProtocol: PullZoneLogForwarderProtocolType.nullable().optional(),
    LoggingSaveToStorage: z.boolean().nullable().optional(),
    LoggingStorageZoneId: z.int().nullable().optional(),
    FollowRedirects: z.boolean().nullable().optional(),
    ConnectionLimitPerIPCount: z.int().nullable().optional(),
    RequestLimit: z.int().nullable().optional(),
    LimitRateAfter: z.number().nullable().optional(),
    LimitRatePerSecond: z.int().nullable().optional(),
    BurstSize: z.int().nullable().optional(),
    ErrorPageEnableCustomCode: z.boolean().nullable().optional(),
    ErrorPageCustomCode: z.string().nullable().optional(),
    ErrorPageEnableStatuspageWidget: z.boolean().nullable().optional(),
    ErrorPageStatuspageCode: z.string().nullable().optional(),
    ErrorPageWhitelabel: z.boolean().nullable().optional(),
    OptimizerEnabled: z.boolean().nullable().optional(),
    OptimizerTunnelEnabled: z.boolean().nullable().optional(),
    OptimizerTunnelActiveProbingEnabled: z.boolean().nullable().optional(),
    OptimizerDesktopMaxWidth: z.int().nullable().optional(),
    OptimizerMobileMaxWidth: z.int().nullable().optional(),
    OptimizerImageQuality: z.int().nullable().optional(),
    OptimizerMobileImageQuality: z.int().nullable().optional(),
    OptimizerEnableWebP: z.boolean().nullable().optional(),
    OptimizerPrerenderHtml: z.boolean().nullable().optional(),
    OptimizerHtmlToMarkdown: OptimizerHtmlToMarkdownType.nullable().optional(),
    OptimizerLlmsTxt: z.boolean().nullable().optional(),
    OptimizerEnableManipulationEngine: z.boolean().nullable().optional(),
    OptimizerMinifyCSS: z.boolean().nullable().optional(),
    OptimizerMinifyJavaScript: z.boolean().nullable().optional(),
    OptimizerWatermarkEnabled: z.boolean().nullable().optional(),
    OptimizerWatermarkUrl: z.string().nullable().optional(),
    OptimizerWatermarkPosition: OptimizerWatermarkPosition.nullable().optional(),
    OptimizerWatermarkOffset: z.number().nullable().optional(),
    OptimizerWatermarkMinImageSize: z.int().nullable().optional(),
    OptimizerAutomaticOptimizationEnabled: z.boolean().nullable().optional(),
    OptimizerClasses: z.array(PullZoneOptimizerClassModel).nullable().optional(),
    OptimizerForceClasses: z.boolean().nullable().optional(),
    OptimizerStaticHtmlEnabled: z.boolean().nullable().optional(),
    OptimizerStaticHtmlWordPressPath: z.string().nullable().optional(),
    OptimizerStaticHtmlWordPressBypassCookie: z.string().nullable().optional(),
    Type: PullZoneType.nullable().optional(),
    OriginRetries: z.int().nullable().optional(),
    OriginConnectTimeout: z.int().nullable().optional(),
    OriginResponseTimeout: z.int().nullable().optional(),
    UseStaleWhileUpdating: z.boolean().nullable().optional(),
    UseStaleWhileOffline: z.boolean().nullable().optional(),
    OriginRetry5XXResponses: z.boolean().nullable().optional(),
    OriginRetryConnectionTimeout: z.boolean().nullable().optional(),
    OriginRetryResponseTimeout: z.boolean().nullable().optional(),
    OriginRetryDelay: z.int().nullable().optional(),
    DnsOriginPort: z.int().nullable().optional(),
    DnsOriginScheme: z.string().nullable().optional(),
    QueryStringVaryParameters: z.array(z.string()).nullable().optional(),
    OriginShieldEnableConcurrencyLimit: z.boolean().nullable().optional(),
    OriginShieldMaxConcurrentRequests: z.int().nullable().optional(),
    EnableCookieVary: z.boolean().nullable().optional(),
    CookieVaryParameters: z.array(z.string()).nullable().optional(),
    EnableSafeHop: z.boolean().nullable().optional(),
    OriginShieldQueueMaxWaitTime: z.int().nullable().optional(),
    OriginShieldMaxQueuedRequests: z.int().nullable().optional(),
    UseBackgroundUpdate: z.boolean().nullable().optional(),
    EnableAutoSSL: z.boolean().nullable().optional(),
    LogAnonymizationType: LogAnonymizationType.nullable().optional(),
    StorageZoneId: z.int().nullable().optional(),
    EdgeScriptId: z.int().nullable().optional(),
    MiddlewareScriptId: z.int().nullable().optional(),
    EdgeScriptExecutionPhase: ExecutionPhase.nullable().optional(),
    OriginType: PullZoneOriginType.nullable().optional(),
    MagicContainersAppId: z.string().nullable().optional(),
    MagicContainersEndpointId: z.string().nullable().optional(),
    LogFormat: PullZoneLogFormat.nullable().optional(),
    LogForwardingFormat: PullZoneLogFormat.nullable().optional(),
    ShieldDDosProtectionType: ShieldDDosProtectionType.nullable().optional(),
    ShieldDDosProtectionEnabled: z.boolean().nullable().optional(),
    OriginHostHeader: z.string().nullable().optional(),
    EnableSmartCache: z.boolean().nullable().optional(),
    EnableRequestCoalescing: z.boolean().nullable().optional(),
    RequestCoalescingTimeout: z.int().nullable().optional(),
    DisableLetsEncrypt: z.boolean().nullable().optional(),
    EnableBunnyImageAi: z.boolean().nullable().optional(),
    BunnyAiImageBlueprints: z.array(BunnyAiImageBlueprintModel).nullable().optional(),
    PreloadingScreenEnabled: z.boolean().nullable().optional(),
    PreloadingScreenCode: z.string().nullable().optional(),
    PreloadingScreenLogoUrl: z.string().nullable().optional(),
    PreloadingScreenShowOnFirstVisit: z.boolean().optional(),
    PreloadingScreenTheme: PreloadingScreenTheme.nullable().optional(),
    PreloadingScreenCodeEnabled: z.boolean().nullable().optional(),
    PreloadingScreenDelay: z.int().nullable().optional(),
    RoutingFilters: z.array(z.string()).nullable().optional(),
    StickySessionType: StickySessionType.nullable().optional(),
    StickySessionCookieName: z.string().nullable().optional(),
    StickySessionClientHeaders: z.string().nullable().optional(),
    OptimizerEnableUpscaling: z.boolean().nullable().optional(),
    EnableWebSockets: z.boolean().nullable().optional(),
    MaxWebSocketConnections: z.int().nullable().optional(),
    CacheKeyHeaders: z.string().nullable().optional(),
    LoadBalancerId: z.int().nullable().optional(),
    Name: z.string()
  });

export type PullZoneAddModel = z.infer<typeof PullZoneAddModel>;

export const PullZoneCountModel = z.object({
    Count: z.int().optional()
  });

export type PullZoneCountModel = z.infer<typeof PullZoneCountModel>;

export const PullZonePurgeModel = z.object({
    CacheTag: z.string().nullable().optional()
  });

export type PullZonePurgeModel = z.infer<typeof PullZonePurgeModel>;

export const PullZoneSettingsModel = z.object({
    OriginUrl: z.string().nullable().optional(),
    AllowedReferrers: z.array(z.string()).nullable().optional(),
    BlockedReferrers: z.array(z.string()).nullable().optional(),
    BlockNoneReferrer: z.boolean().nullable().optional(),
    BlockedIps: z.array(z.string()).nullable().optional(),
    EnableGeoZoneUS: z.boolean().nullable().optional(),
    EnableGeoZoneEU: z.boolean().nullable().optional(),
    EnableGeoZoneASIA: z.boolean().nullable().optional(),
    EnableGeoZoneSA: z.boolean().nullable().optional(),
    EnableGeoZoneAF: z.boolean().nullable().optional(),
    IpFamilyPolicy: IpFamilyPolicy.nullable().optional(),
    BlockRootPathAccess: z.boolean().nullable().optional(),
    BlockPostRequests: z.boolean().nullable().optional(),
    EnableQueryStringOrdering: z.boolean().nullable().optional(),
    EnableWebpVary: z.boolean().nullable().optional(),
    EnableAvifVary: z.boolean().nullable().optional(),
    EnableMobileVary: z.boolean().nullable().optional(),
    EnableCountryCodeVary: z.boolean().nullable().optional(),
    EnableCountryStateCodeVary: z.boolean().nullable().optional(),
    EnableHostnameVary: z.boolean().nullable().optional(),
    EnableCacheSlice: z.boolean().nullable().optional(),
    ZoneSecurityEnabled: z.boolean().nullable().optional(),
    ZoneSecurityIncludeHashRemoteIP: z.boolean().nullable().optional(),
    IgnoreQueryStrings: z.boolean().nullable().optional(),
    MonthlyBandwidthLimit: z.int().nullable().optional(),
    AccessControlOriginHeaderExtensions: z.array(z.string()).nullable().optional(),
    EnableAccessControlOriginHeader: z.boolean().nullable().optional(),
    DisableCookies: z.boolean().nullable().optional(),
    BudgetRedirectedCountries: z.array(z.string()).nullable().optional(),
    BlockedCountries: z.array(z.string()).nullable().optional(),
    CacheControlMaxAgeOverride: z.int().nullable().optional(),
    CacheControlPublicMaxAgeOverride: z.int().nullable().optional(),
    CacheControlBrowserMaxAgeOverride: z.int().nullable().optional(),
    AddHostHeader: z.boolean().nullable().optional(),
    AddCanonicalHeader: z.boolean().nullable().optional(),
    EnableLogging: z.boolean().nullable().optional(),
    LoggingIPAnonymizationEnabled: z.boolean().nullable().optional(),
    PermaCacheStorageZoneId: z.int().nullable().optional(),
    PermaCacheType: PermaCacheType.nullable().optional(),
    AWSSigningEnabled: z.boolean().nullable().optional(),
    AWSSigningKey: z.string().nullable().optional(),
    AWSSigningRegionName: z.string().nullable().optional(),
    AWSSigningSecret: z.string().nullable().optional(),
    EnableOriginShield: z.boolean().nullable().optional(),
    OriginShieldZoneCode: z.string().nullable().optional(),
    EnableTLS1: z.boolean().nullable().optional(),
    EnableTLS1_1: z.boolean().nullable().optional(),
    TlsSecurityLevel: TlsSecurityLevelType.nullable().optional(),
    CacheErrorResponses: z.boolean().nullable().optional(),
    VerifyOriginSSL: z.boolean().nullable().optional(),
    LogForwardingEnabled: z.boolean().nullable().optional(),
    LogForwardingHostname: z.string().nullable().optional(),
    LogForwardingPort: z.int().nullable().optional(),
    LogForwardingToken: z.string().nullable().optional(),
    LogForwardingProtocol: PullZoneLogForwarderProtocolType.nullable().optional(),
    LoggingSaveToStorage: z.boolean().nullable().optional(),
    LoggingStorageZoneId: z.int().nullable().optional(),
    FollowRedirects: z.boolean().nullable().optional(),
    ConnectionLimitPerIPCount: z.int().nullable().optional(),
    RequestLimit: z.int().nullable().optional(),
    LimitRateAfter: z.number().nullable().optional(),
    LimitRatePerSecond: z.int().nullable().optional(),
    BurstSize: z.int().nullable().optional(),
    ErrorPageEnableCustomCode: z.boolean().nullable().optional(),
    ErrorPageCustomCode: z.string().nullable().optional(),
    ErrorPageEnableStatuspageWidget: z.boolean().nullable().optional(),
    ErrorPageStatuspageCode: z.string().nullable().optional(),
    ErrorPageWhitelabel: z.boolean().nullable().optional(),
    OptimizerEnabled: z.boolean().nullable().optional(),
    OptimizerTunnelEnabled: z.boolean().nullable().optional(),
    OptimizerTunnelActiveProbingEnabled: z.boolean().nullable().optional(),
    OptimizerDesktopMaxWidth: z.int().nullable().optional(),
    OptimizerMobileMaxWidth: z.int().nullable().optional(),
    OptimizerImageQuality: z.int().nullable().optional(),
    OptimizerMobileImageQuality: z.int().nullable().optional(),
    OptimizerEnableWebP: z.boolean().nullable().optional(),
    OptimizerPrerenderHtml: z.boolean().nullable().optional(),
    OptimizerHtmlToMarkdown: OptimizerHtmlToMarkdownType.nullable().optional(),
    OptimizerLlmsTxt: z.boolean().nullable().optional(),
    OptimizerEnableManipulationEngine: z.boolean().nullable().optional(),
    OptimizerMinifyCSS: z.boolean().nullable().optional(),
    OptimizerMinifyJavaScript: z.boolean().nullable().optional(),
    OptimizerWatermarkEnabled: z.boolean().nullable().optional(),
    OptimizerWatermarkUrl: z.string().nullable().optional(),
    OptimizerWatermarkPosition: OptimizerWatermarkPosition.nullable().optional(),
    OptimizerWatermarkOffset: z.number().nullable().optional(),
    OptimizerWatermarkMinImageSize: z.int().nullable().optional(),
    OptimizerAutomaticOptimizationEnabled: z.boolean().nullable().optional(),
    OptimizerClasses: z.array(PullZoneOptimizerClassModel).nullable().optional(),
    OptimizerForceClasses: z.boolean().nullable().optional(),
    OptimizerStaticHtmlEnabled: z.boolean().nullable().optional(),
    OptimizerStaticHtmlWordPressPath: z.string().nullable().optional(),
    OptimizerStaticHtmlWordPressBypassCookie: z.string().nullable().optional(),
    Type: PullZoneType.nullable().optional(),
    OriginRetries: z.int().nullable().optional(),
    OriginConnectTimeout: z.int().nullable().optional(),
    OriginResponseTimeout: z.int().nullable().optional(),
    UseStaleWhileUpdating: z.boolean().nullable().optional(),
    UseStaleWhileOffline: z.boolean().nullable().optional(),
    OriginRetry5XXResponses: z.boolean().nullable().optional(),
    OriginRetryConnectionTimeout: z.boolean().nullable().optional(),
    OriginRetryResponseTimeout: z.boolean().nullable().optional(),
    OriginRetryDelay: z.int().nullable().optional(),
    DnsOriginPort: z.int().nullable().optional(),
    DnsOriginScheme: z.string().nullable().optional(),
    QueryStringVaryParameters: z.array(z.string()).nullable().optional(),
    OriginShieldEnableConcurrencyLimit: z.boolean().nullable().optional(),
    OriginShieldMaxConcurrentRequests: z.int().nullable().optional(),
    EnableCookieVary: z.boolean().nullable().optional(),
    CookieVaryParameters: z.array(z.string()).nullable().optional(),
    EnableSafeHop: z.boolean().nullable().optional(),
    OriginShieldQueueMaxWaitTime: z.int().nullable().optional(),
    OriginShieldMaxQueuedRequests: z.int().nullable().optional(),
    UseBackgroundUpdate: z.boolean().nullable().optional(),
    EnableAutoSSL: z.boolean().nullable().optional(),
    LogAnonymizationType: LogAnonymizationType.nullable().optional(),
    StorageZoneId: z.int().nullable().optional(),
    EdgeScriptId: z.int().nullable().optional(),
    MiddlewareScriptId: z.int().nullable().optional(),
    EdgeScriptExecutionPhase: ExecutionPhase.nullable().optional(),
    OriginType: PullZoneOriginType.nullable().optional(),
    MagicContainersAppId: z.string().nullable().optional(),
    MagicContainersEndpointId: z.string().nullable().optional(),
    LogFormat: PullZoneLogFormat.nullable().optional(),
    LogForwardingFormat: PullZoneLogFormat.nullable().optional(),
    ShieldDDosProtectionType: ShieldDDosProtectionType.nullable().optional(),
    ShieldDDosProtectionEnabled: z.boolean().nullable().optional(),
    OriginHostHeader: z.string().nullable().optional(),
    EnableSmartCache: z.boolean().nullable().optional(),
    EnableRequestCoalescing: z.boolean().nullable().optional(),
    RequestCoalescingTimeout: z.int().nullable().optional(),
    DisableLetsEncrypt: z.boolean().nullable().optional(),
    EnableBunnyImageAi: z.boolean().nullable().optional(),
    BunnyAiImageBlueprints: z.array(BunnyAiImageBlueprintModel).nullable().optional(),
    PreloadingScreenEnabled: z.boolean().nullable().optional(),
    PreloadingScreenCode: z.string().nullable().optional(),
    PreloadingScreenLogoUrl: z.string().nullable().optional(),
    PreloadingScreenShowOnFirstVisit: z.boolean().optional(),
    PreloadingScreenTheme: PreloadingScreenTheme.nullable().optional(),
    PreloadingScreenCodeEnabled: z.boolean().nullable().optional(),
    PreloadingScreenDelay: z.int().nullable().optional(),
    RoutingFilters: z.array(z.string()).nullable().optional(),
    StickySessionType: StickySessionType.nullable().optional(),
    StickySessionCookieName: z.string().nullable().optional(),
    StickySessionClientHeaders: z.string().nullable().optional(),
    OptimizerEnableUpscaling: z.boolean().nullable().optional(),
    EnableWebSockets: z.boolean().nullable().optional(),
    MaxWebSocketConnections: z.int().nullable().optional(),
    CacheKeyHeaders: z.string().nullable().optional(),
    LoadBalancerId: z.int().nullable().optional()
  });

export type PullZoneSettingsModel = z.infer<typeof PullZoneSettingsModel>;

export const RegionModel = z.object({
    Id: z.int().optional(),
    Name: z.string().nullable().optional(),
    PricePerGigabyte: z.number().optional(),
    RegionCode: z.string().nullable().optional(),
    ContinentCode: z.string().nullable().optional(),
    CountryCode: z.string().nullable().optional(),
    Latitude: z.number().optional(),
    Longitude: z.number().optional(),
    AllowLatencyRouting: z.boolean().optional()
  });

export type RegionModel = z.infer<typeof RegionModel>;

export const RemoveAllowedReferrerRequestModel = z.object({
    Hostname: z.string()
  });

export type RemoveAllowedReferrerRequestModel = z.infer<typeof RemoveAllowedReferrerRequestModel>;

export const RemoveBlockedIpRequestModel = z.object({
    BlockedIp: z.string()
  });

export type RemoveBlockedIpRequestModel = z.infer<typeof RemoveBlockedIpRequestModel>;

export const RemoveBlockedReferrerRequestModel = z.object({
    Hostname: z.string()
  });

export type RemoveBlockedReferrerRequestModel = z.infer<typeof RemoveBlockedReferrerRequestModel>;

export const RemoveCertificateRequestModel = z.object({
    Hostname: z.string()
  });

export type RemoveCertificateRequestModel = z.infer<typeof RemoveCertificateRequestModel>;

export const RemoveHostnameRequestModel = z.object({
    Hostname: z.string()
  });

export type RemoveHostnameRequestModel = z.infer<typeof RemoveHostnameRequestModel>;

export const ResetPullZoneSecurityKeyModel = z.object({
    SecurityKey: z.string().nullable().optional()
  });

export type ResetPullZoneSecurityKeyModel = z.infer<typeof ResetPullZoneSecurityKeyModel>;

export const ResolvedDnsZoneModel = z.object({
    Id: z.int().optional(),
    Domain: z.string().nullable().optional()
  });

export type ResolvedDnsZoneModel = z.infer<typeof ResolvedDnsZoneModel>;

export const SafeHopStatisticsModel = z.object({
    RequestsRetriedChart: z.record(z.string(), z.int()).nullable().optional(),
    RequestsSavedChart: z.record(z.string(), z.int()).nullable().optional(),
    TotalRequestsRetried: z.number().optional(),
    TotalRequestsSaved: z.number().optional()
  });

export type SafeHopStatisticsModel = z.infer<typeof SafeHopStatisticsModel>;

export const ScopedPermissionInfo = z.object({
    WildcardOnly: z.boolean().optional()
  });

export type ScopedPermissionInfo = z.infer<typeof ScopedPermissionInfo>;

export const ScopedResourceTypeInfo = z.object({
    DisplayName: z.string().nullable().optional(),
    Description: z.string().nullable().optional(),
    Permissions: z.record(z.string(), ScopedPermissionInfo).nullable().optional()
  });

export type ScopedResourceTypeInfo = z.infer<typeof ScopedResourceTypeInfo>;

export const SearchResultItemModel = z.object({
    Type: z.string().nullable().optional(),
    Id: z.int().optional(),
    Name: z.string().nullable().optional()
  });

export type SearchResultItemModel = z.infer<typeof SearchResultItemModel>;

export const SearchResultsModel = z.object({
    Query: z.string().nullable().optional(),
    Total: z.int().optional(),
    From: z.int().optional(),
    Size: z.int().optional(),
    SearchResults: z.array(SearchResultItemModel).nullable().optional()
  });

export type SearchResultsModel = z.infer<typeof SearchResultsModel>;

export const StatisticsModel = z.object({
    TotalBandwidthUsed: z.int().optional(),
    TotalOriginTraffic: z.int().optional(),
    AverageOriginResponseTime: z.int().optional(),
    OriginResponseTimeChart: z.record(z.string(), z.number()).nullable().optional(),
    TotalRequestsServed: z.int().optional(),
    CacheHitRate: z.number().optional(),
    BandwidthUsedChart: z.record(z.string(), z.number()).nullable().optional(),
    BandwidthCachedChart: z.record(z.string(), z.number()).nullable().optional(),
    CacheHitRateChart: z.record(z.string(), z.number()).nullable().optional(),
    RequestsServedChart: z.record(z.string(), z.number()).nullable().optional(),
    PullRequestsPulledChart: z.record(z.string(), z.number()).nullable().optional(),
    OriginShieldBandwidthUsedChart: z.record(z.string(), z.number()).nullable().optional(),
    OriginShieldInternalBandwidthUsedChart: z.record(z.string(), z.number()).nullable().optional(),
    OriginTrafficChart: z.record(z.string(), z.number()).nullable().optional(),
    UserBalanceHistoryChart: z.record(z.string(), z.number()).nullable().optional(),
    GeoTrafficDistribution: z.record(z.string(), z.int()).nullable().optional(),
    Error3xxChart: z.record(z.string(), z.number()).nullable().optional(),
    Error4xxChart: z.record(z.string(), z.number()).nullable().optional(),
    Error5xxChart: z.record(z.string(), z.number()).nullable().optional()
  });

export type StatisticsModel = z.infer<typeof StatisticsModel>;

export const StorageRegionModel = z.object({
    Code: z.string().nullable().optional(),
    Name: z.string().nullable().optional(),
    Continent: z.string().nullable().optional(),
    Latitude: z.number().optional(),
    Longitude: z.number().optional(),
    PricePerGigabyte: z.number().optional(),
    Tier: z.int().optional(),
    IsMainRegionSupported: z.boolean().optional(),
    IsS3Supported: z.boolean().optional(),
    Endpoint: z.string().nullable().optional(),
    S3Endpoint: z.string().nullable().optional()
  });

export type StorageRegionModel = z.infer<typeof StorageRegionModel>;

export const StorageZoneEgressStatisticsModel = z.object({
    HttpEgressChart: z.record(z.string(), z.int()).nullable().optional(),
    S3EgressChart: z.record(z.string(), z.int()).nullable().optional(),
    S3PresignedEgressChart: z.record(z.string(), z.int()).nullable().optional(),
    FtpEgressChart: z.record(z.string(), z.int()).nullable().optional(),
    SftpEgressChart: z.record(z.string(), z.int()).nullable().optional(),
    TotalEgressChart: z.record(z.string(), z.int()).nullable().optional(),
    HttpEgressTotal: z.int().optional(),
    S3EgressTotal: z.int().optional(),
    S3PresignedEgressTotal: z.int().optional(),
    FtpEgressTotal: z.int().optional(),
    SftpEgressTotal: z.int().optional(),
    TotalEgress: z.int().optional()
  });

export type StorageZoneEgressStatisticsModel = z.infer<typeof StorageZoneEgressStatisticsModel>;

export const StorageZoneModelAdd = z.object({
    FtpEnabled: z.boolean().nullable().optional(),
    SftpEnabled: z.boolean().nullable().optional(),
    Name: z.string(),
    Region: z.string(),
    ReplicationRegions: z.array(z.string()).nullable().optional(),
    ZoneTier: StorageZoneTier.optional(),
    StorageZoneType: StorageZoneS3Type.optional()
  });

export type StorageZoneModelAdd = z.infer<typeof StorageZoneModelAdd>;

export const StorageZoneSettingsModel = z.object({
    FtpEnabled: z.boolean().nullable().optional(),
    SftpEnabled: z.boolean().nullable().optional(),
    ReplicationZones: z.array(z.string()).nullable().optional(),
    OriginUrl: z.string().nullable().optional(),
    Custom404FilePath: z.string().nullable().optional(),
    Rewrite404To200: z.boolean().nullable().optional()
  });

export type StorageZoneSettingsModel = z.infer<typeof StorageZoneSettingsModel>;

export const StorageZoneStatisticsModel = z.object({
    StorageUsedChart: z.record(z.string(), z.int()).nullable().optional(),
    FileCountChart: z.record(z.string(), z.int()).nullable().optional()
  });

export type StorageZoneStatisticsModel = z.infer<typeof StorageZoneStatisticsModel>;

export const ToggleRequestModel = z.object({
    Id: z.int().optional(),
    Value: z.boolean().optional()
  });

export type ToggleRequestModel = z.infer<typeof ToggleRequestModel>;

export const TriggerDnsZoneRecordScanRequest = z.object({
    ZoneId: z.int().nullable().optional(),
    Domain: z.string().nullable().optional()
  });

export type TriggerDnsZoneRecordScanRequest = z.infer<typeof TriggerDnsZoneRecordScanRequest>;

export const UpdateDnsRecordModel = z.object({
    Type: DnsRecordTypes.nullable().optional(),
    Ttl: z.int().nullable().optional(),
    Value: z.string().nullable().optional(),
    Name: z.string().nullable().optional(),
    Weight: z.int().nullable().optional(),
    Priority: z.int().nullable().optional(),
    Flags: z.int().nullable().optional(),
    Tag: z.string().nullable().optional(),
    Port: z.int().nullable().optional(),
    PullZoneId: z.int().nullable().optional(),
    ScriptId: z.int().nullable().optional(),
    Accelerated: z.boolean().nullable().optional(),
    MonitorType: DnsMonitoringType.nullable().optional(),
    GeolocationLatitude: z.number().nullable().optional(),
    GeolocationLongitude: z.number().nullable().optional(),
    LatencyZone: z.string().nullable().optional(),
    SmartRoutingType: DnsSmartRoutingType.nullable().optional(),
    Disabled: z.boolean().nullable().optional(),
    EnviromentalVariables: z.array(DnsRecordEnviromentalVariableModel).nullable().optional(),
    Comment: z.string().nullable().optional(),
    AutoSslIssuance: z.boolean().nullable().optional(),
    Id: z.int().optional()
  });

export type UpdateDnsRecordModel = z.infer<typeof UpdateDnsRecordModel>;

export const UpdateDnsZoneModel = z.object({
    CustomNameserversEnabled: z.boolean().nullable().optional(),
    Nameserver1: z.string().nullable().optional(),
    Nameserver2: z.string().nullable().optional(),
    SoaEmail: z.string().nullable().optional(),
    LoggingEnabled: z.boolean().nullable().optional(),
    LogAnonymizationType: LogAnonymizationType.nullable().optional(),
    CertificateKeyType: PrivateKeyType.nullable().optional(),
    LoggingIPAnonymizationEnabled: z.boolean().nullable().optional()
  });

export type UpdateDnsZoneModel = z.infer<typeof UpdateDnsZoneModel>;

export const VideoGeoBlockingUpdateModel = z.object({
    Enabled: z.boolean().nullable().optional(),
    AllowedCountries: z.array(z.string()).nullable().optional(),
    BlockedCountries: z.array(z.string()).nullable().optional()
  });

export type VideoGeoBlockingUpdateModel = z.infer<typeof VideoGeoBlockingUpdateModel>;

export const VideoLibraryCreateModel = z.object({
    Name: z.string(),
    ReplicationRegions: z.array(z.string()).nullable().optional(),
    PlayerVersion: z.int().nullable().optional(),
    EncodingTier: EncodingTier.nullable().optional(),
    JitEncodingEnabled: z.boolean().nullable().optional(),
    OutputCodecs: z.string().nullable().optional(),
    EnabledResolutions: z.string().nullable().optional(),
    BlockNoneReferrer: z.boolean().nullable().optional(),
    EnableMP4Fallback: z.boolean().nullable().optional(),
    KeepOriginalFiles: z.boolean().nullable().optional(),
    AllowDirectPlay: z.boolean().nullable().optional(),
    EnableMultiAudioTrackSupport: z.boolean().nullable().optional(),
    EnableTranscribing: z.boolean().nullable().optional(),
    TranscribingCaptionLanguages: z.array(z.string()).nullable().optional(),
    EnableTranscribingTitleGeneration: z.boolean().nullable().optional(),
    EnableTranscribingDescriptionGeneration: z.boolean().nullable().optional(),
    EnableTranscribingChaptersGeneration: z.boolean().nullable().optional(),
    EnableTranscribingMomentsGeneration: z.boolean().nullable().optional(),
    AllowEarlyPlay: z.boolean().nullable().optional()
  });

export type VideoLibraryCreateModel = z.infer<typeof VideoLibraryCreateModel>;

export const VideoLibraryDrmStatisticsModel = z.object({
    TotalLicensesIssued: z.int().optional(),
    LicensesIssuedChart: z.record(z.string(), z.number()).nullable().optional()
  });

export type VideoLibraryDrmStatisticsModel = z.infer<typeof VideoLibraryDrmStatisticsModel>;

export const VideoLibraryLanguage = z.object({
    ShortCode: z.string().nullable().optional(),
    Name: z.string().nullable().optional(),
    SupportPlayerTranslation: z.boolean().optional(),
    SupportTranscribing: z.boolean().optional(),
    TranscribingAccuracy: z.int().optional()
  });

export type VideoLibraryLanguage = z.infer<typeof VideoLibraryLanguage>;

export const VideoLibraryTranscriptionStatisticsModel = z.object({
    TotalTranscriptionSeconds: z.int().optional(),
    TranscriptionSecondsChart: z.record(z.string(), z.number()).nullable().optional()
  });

export type VideoLibraryTranscriptionStatisticsModel = z.infer<typeof VideoLibraryTranscriptionStatisticsModel>;

export const VideoLibraryUpdateModel = z.object({
    Name: z.string().nullable().optional(),
    CustomHTML: z.string().nullable().optional(),
    PlayerKeyColor: z.string().nullable().optional(),
    EnableTokenAuthentication: z.boolean().nullable().optional(),
    EnableTokenIPVerification: z.boolean().nullable().optional(),
    ResetToken: z.boolean().nullable().optional(),
    WatermarkPositionLeft: z.int().nullable().optional(),
    WatermarkPositionTop: z.int().nullable().optional(),
    WatermarkWidth: z.int().nullable().optional(),
    WatermarkHeight: z.int().nullable().optional(),
    EnabledResolutions: z.string().nullable().optional(),
    ViAiPublisherId: z.string().nullable().optional(),
    VastTagUrl: z.string().nullable().optional(),
    WebhookUrl: z.string().nullable().optional(),
    CaptionsFontSize: z.int().nullable().optional(),
    CaptionsFontColor: z.string().nullable().optional(),
    CaptionsBackground: z.string().nullable().optional(),
    UILanguage: z.string().nullable().optional(),
    AllowEarlyPlay: z.boolean().nullable().optional(),
    PlayerTokenAuthenticationEnabled: z.boolean().nullable().optional(),
    BlockNoneReferrer: z.boolean().nullable().optional(),
    EnableMP4Fallback: z.boolean().nullable().optional(),
    KeepOriginalFiles: z.boolean().nullable().optional(),
    AllowDirectPlay: z.boolean().nullable().optional(),
    EnableDRM: z.boolean().nullable().optional(),
    DrmVersion: DrmVersion.nullable().optional(),
    Controls: z.string().nullable().optional(),
    PlaybackSpeeds: z.string().nullable().optional(),
    Bitrate240p: z.int().nullable().optional(),
    Bitrate360p: z.int().nullable().optional(),
    Bitrate480p: z.int().nullable().optional(),
    Bitrate720p: z.int().nullable().optional(),
    Bitrate1080p: z.int().nullable().optional(),
    Bitrate1440p: z.int().nullable().optional(),
    Bitrate2160p: z.int().nullable().optional(),
    ShowHeatmap: z.boolean().nullable().optional(),
    EnableContentTagging: z.boolean().nullable().optional(),
    FontFamily: z.string().nullable().optional(),
    EnableTranscribing: z.boolean().nullable().optional(),
    EnableTranscribingTitleGeneration: z.boolean().nullable().optional(),
    EnableTranscribingDescriptionGeneration: z.boolean().nullable().optional(),
    EnableTranscribingChaptersGeneration: z.boolean().nullable().optional(),
    EnableTranscribingMomentsGeneration: z.boolean().nullable().optional(),
    TranscribingCaptionLanguages: z.array(z.string()).nullable().optional(),
    EnableCaptionsInPlaylist: z.boolean().nullable().optional(),
    RememberPlayerPosition: z.boolean().nullable().optional(),
    EnableMultiAudioTrackSupport: z.boolean().nullable().optional(),
    UseSeparateAudioStream: z.boolean().nullable().optional(),
    JitEncodingEnabled: z.boolean().nullable().optional(),
    EncodingTier: EncodingTier.nullable().optional(),
    OutputCodecs: z.string().nullable().optional(),
    AppleFairPlayDrm: AppleFairPlayDrmUpdateModel.nullable().optional(),
    GoogleWidevineDrm: GoogleWidevineDrmUpdateModel.nullable().optional(),
    PlayerVersion: z.int().nullable().optional(),
    RemoveMetadataFromFallbackVideos: z.boolean().nullable().optional(),
    ScaleVideoUsingBothDimensions: z.boolean().nullable().optional(),
    ExposeOriginals: z.boolean().nullable().optional(),
    ExposeVideoMetadata: z.boolean().nullable().optional(),
    EnableCompactControls: z.boolean().nullable().optional(),
    GeoBlocking: VideoGeoBlockingUpdateModel.nullable().optional()
  });

export type VideoLibraryUpdateModel = z.infer<typeof VideoLibraryUpdateModel>;

export const ZoneAvailabilityRequestModel = z.object({
    Name: z.string().nullable().optional()
  });

export type ZoneAvailabilityRequestModel = z.infer<typeof ZoneAvailabilityRequestModel>;
