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

export const AcceleratedStatus = Schema.Literal(0, 1, 2, 3, 4);

export type AcceleratedStatus = typeof AcceleratedStatus.Type;

export const AddAllowedReferrerRequestModel = Schema.Struct({
    Hostname: Schema.String
  });

export type AddAllowedReferrerRequestModel = typeof AddAllowedReferrerRequestModel.Type;

export const AddBlockedIpRequestModel = Schema.Struct({
    BlockedIp: Schema.String
  });

export type AddBlockedIpRequestModel = typeof AddBlockedIpRequestModel.Type;

export const AddBlockedReferrerRequestModel = Schema.Struct({
    Hostname: Schema.String
  });

export type AddBlockedReferrerRequestModel = typeof AddBlockedReferrerRequestModel.Type;

export const AddCertificateRequestModel = Schema.Struct({
    Hostname: Schema.String,
    Certificate: Schema.String,
    CertificateKey: Schema.String
  });

export type AddCertificateRequestModel = typeof AddCertificateRequestModel.Type;

export const DnsMonitoringType = Schema.Literal(0, 1, 2, 3);

export type DnsMonitoringType = typeof DnsMonitoringType.Type;

export const DnsRecordEnviromentalVariableModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Value: Schema.optional(Schema.NullOr(Schema.String))
  });

export type DnsRecordEnviromentalVariableModel = typeof DnsRecordEnviromentalVariableModel.Type;

export const DnsRecordTypes = Schema.Literal(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15);

export type DnsRecordTypes = typeof DnsRecordTypes.Type;

export const DnsSmartRoutingType = Schema.Literal(0, 1, 2);

export type DnsSmartRoutingType = typeof DnsSmartRoutingType.Type;

export const AddDnsRecordModel = Schema.Struct({
    Type: Schema.optional(Schema.NullOr(Schema.Union(DnsRecordTypes))),
    Ttl: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Value: Schema.optional(Schema.NullOr(Schema.String)),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Weight: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Priority: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Flags: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Tag: Schema.optional(Schema.NullOr(Schema.String)),
    Port: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    PullZoneId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    ScriptId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Accelerated: Schema.optional(Schema.NullOr(Schema.Boolean)),
    MonitorType: Schema.optional(Schema.NullOr(Schema.Union(DnsMonitoringType))),
    GeolocationLatitude: Schema.optional(Schema.NullOr(Schema.Number)),
    GeolocationLongitude: Schema.optional(Schema.NullOr(Schema.Number)),
    LatencyZone: Schema.optional(Schema.NullOr(Schema.String)),
    SmartRoutingType: Schema.optional(Schema.NullOr(Schema.Union(DnsSmartRoutingType))),
    Disabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnviromentalVariables: Schema.optional(Schema.NullOr(Schema.Array(DnsRecordEnviromentalVariableModel))),
    Comment: Schema.optional(Schema.NullOr(Schema.String)),
    AutoSslIssuance: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type AddDnsRecordModel = typeof AddDnsRecordModel.Type;

export const AddHostnameRequestModel = Schema.Struct({
    Hostname: Schema.String
  });

export type AddHostnameRequestModel = typeof AddHostnameRequestModel.Type;

export const PullZoneTagModel = Schema.Struct({
    Key: Schema.optional(Schema.NullOr(Schema.String)),
    Value: Schema.optional(Schema.NullOr(Schema.String))
  });

export type PullZoneTagModel = typeof PullZoneTagModel.Type;

export const AddPullZoneTagsModel = Schema.Struct({
    Tags: Schema.optional(Schema.NullOr(Schema.Array(PullZoneTagModel)))
  });

export type AddPullZoneTagsModel = typeof AddPullZoneTagsModel.Type;

export const ApiErrorData = Schema.Struct({
    ErrorKey: Schema.optional(Schema.NullOr(Schema.String)),
    Field: Schema.optional(Schema.NullOr(Schema.String)),
    Message: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ApiErrorData = typeof ApiErrorData.Type;

export const ApiKeyModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Key: Schema.optional(Schema.NullOr(Schema.String)),
    Roles: Schema.optional(Schema.NullOr(Schema.Array(Schema.String)))
  });

export type ApiKeyModel = typeof ApiKeyModel.Type;

export const AppleFairPlayDrm = Schema.Struct({
    Enabled: Schema.optional(Schema.Boolean),
    CertificateId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    CertificateExpirationDate: Schema.optional(Schema.NullOr(DateTimeZ)),
    Provider: Schema.optional(Schema.NullOr(Schema.String))
  });

export type AppleFairPlayDrm = typeof AppleFairPlayDrm.Type;

export const AppleFairPlayDrmUpdateModel = Schema.Struct({
    Enabled: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type AppleFairPlayDrmUpdateModel = typeof AppleFairPlayDrmUpdateModel.Type;

export const AppliedPricingType = Schema.Literal(0, 1, 2);

export type AppliedPricingType = typeof AppliedPricingType.Type;

export const BillingAffiliateDetailsModel = Schema.Struct({
    AffiliateBalance: Schema.optional(Schema.Number),
    AffiliateUrl: Schema.optional(Schema.NullOr(Schema.String)),
    ClaimBonusPercentage: Schema.optional(Schema.Number),
    MinimumPayoutAmount: Schema.optional(Schema.Number),
    AffiliateClicksChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    AffiliateSignupsChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    AffiliateConversionsChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) })))
  });

export type BillingAffiliateDetailsModel = typeof BillingAffiliateDetailsModel.Type;

export const BillingRecordType = Schema.Literal(0, 1, 2, 3, 4, 5, 6, 7);

export type BillingRecordType = typeof BillingRecordType.Type;

export const BillingRecordModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    PaymentId: Schema.optional(Schema.NullOr(Schema.String)),
    Amount: Schema.optional(Schema.Number),
    Payer: Schema.optional(Schema.NullOr(Schema.String)),
    Timestamp: Schema.optional(DateTimeZ),
    Type: Schema.optional(Schema.Union(BillingRecordType)),
    InvoiceAvailable: Schema.optional(Schema.Boolean),
    DocumentDownloadUrl: Schema.optional(Schema.NullOr(Schema.String)),
    DetailedDocumentDownloadUrl: Schema.optional(Schema.NullOr(Schema.String))
  });

export type BillingRecordModel = typeof BillingRecordModel.Type;

export const BillingSavedPaymentMethod = Schema.Struct({
    Token: Schema.optional(Schema.NullOr(Schema.String)),
    ImageUrl: Schema.optional(Schema.NullOr(Schema.String)),
    ExpirationDate: Schema.optional(Schema.NullOr(Schema.String)),
    LastFour: Schema.optional(Schema.NullOr(Schema.String)),
    Email: Schema.optional(Schema.NullOr(Schema.String))
  });

export type BillingSavedPaymentMethod = typeof BillingSavedPaymentMethod.Type;

export const UsageBreakdown = Schema.Struct({
    Usage: Schema.optional(Schema.Number),
    TotalUnits: Schema.optional(Schema.Number),
    MeasuringUnit: Schema.optional(Schema.NullOr(Schema.String))
  });

export type UsageBreakdown = typeof UsageBreakdown.Type;

export const BillingModel = Schema.Struct({
    Balance: Schema.optional(Schema.Number),
    ThisMonthCharges: Schema.optional(Schema.Number),
    LastRechargeBalance: Schema.optional(Schema.Number),
    AvailableBalance: Schema.optional(Schema.Number),
    CouponBalance: Schema.optional(Schema.Number),
    MonthlyCouponUsage: Schema.optional(Schema.Number),
    BillingRecords: Schema.optional(Schema.NullOr(Schema.Array(BillingRecordModel))),
    BillingHistoryChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    MonthlyChargesEUTraffic: Schema.optional(Schema.Number),
    MonthlyChargesUSTraffic: Schema.optional(Schema.Number),
    MonthlyChargesASIATraffic: Schema.optional(Schema.Number),
    MonthlyChargesAFTraffic: Schema.optional(Schema.Number),
    MonthlyChargesSATraffic: Schema.optional(Schema.Number),
    MonthlyChargesStorage: Schema.optional(Schema.Number),
    MonthlyChargesDNS: Schema.optional(Schema.Number),
    MonthlyChargesOptimizer: Schema.optional(Schema.Number),
    MonthlyChargesTranscribe: Schema.optional(Schema.Number),
    MonthlyChargesPremiumEncoding: Schema.optional(Schema.Number),
    MonthlyChargesExtraPullZones: Schema.optional(Schema.Number),
    MonthlyChargesExtraStorageZones: Schema.optional(Schema.Number),
    MonthlyChargesExtraDnsZones: Schema.optional(Schema.Number),
    MonthlyChargesExtraVideoLibraries: Schema.optional(Schema.Number),
    MonthlyChargesScripting: Schema.optional(Schema.Number),
    MonthlyChargesScriptingRequests: Schema.optional(Schema.Number),
    MonthlyChargesScriptingCpu: Schema.optional(Schema.Number),
    MonthlyChargesDrm: Schema.optional(Schema.Number),
    MonthlyChargesMagicContainers: Schema.optional(Schema.Number),
    MonthlyMcCpu: Schema.optional(Schema.NullOr(Schema.Union(UsageBreakdown))),
    MonthlyMcMemory: Schema.optional(Schema.NullOr(Schema.Union(UsageBreakdown))),
    MonthlyMcIp: Schema.optional(Schema.NullOr(Schema.Union(UsageBreakdown))),
    MonthlyMcIngressTraffic: Schema.optional(Schema.NullOr(Schema.Union(UsageBreakdown))),
    MonthlyMcEgressTraffic: Schema.optional(Schema.NullOr(Schema.Union(UsageBreakdown))),
    MonthlyMcVolumes: Schema.optional(Schema.NullOr(Schema.Union(UsageBreakdown))),
    MonthlyChargesShield: Schema.optional(Schema.Number),
    MonthlyChargesTaxes: Schema.optional(Schema.Number),
    MonthlyChargesWebSockets: Schema.optional(Schema.Number),
    MonthlyChargesDB: Schema.optional(Schema.Number),
    MonthlyChargesLoadBalancer: Schema.optional(Schema.Number),
    MonthlyDBWrites: Schema.optional(Schema.NullOr(Schema.Union(UsageBreakdown))),
    MonthlyDBReads: Schema.optional(Schema.NullOr(Schema.Union(UsageBreakdown))),
    MonthlyDBStorage: Schema.optional(Schema.NullOr(Schema.Union(UsageBreakdown))),
    MonthlyDBReplica: Schema.optional(Schema.NullOr(Schema.Union(UsageBreakdown))),
    MonthlyChargesAiGateway: Schema.optional(Schema.Number),
    MonthlyAiGatewayInputTokens: Schema.optional(Schema.NullOr(Schema.Union(UsageBreakdown))),
    MonthlyAiGatewayOutputTokens: Schema.optional(Schema.NullOr(Schema.Union(UsageBreakdown))),
    MonthlyAiGatewayCachedTokens: Schema.optional(Schema.NullOr(Schema.Union(UsageBreakdown))),
    MonthlyAiGatewayOtherCharges: Schema.optional(Schema.NullOr(Schema.Union(UsageBreakdown))),
    MonthlyBandwidthUsed: Schema.optional(Schema.Number.pipe(Schema.int())),
    MonthlyDnsSmartQueriesServed: Schema.optional(Schema.Number.pipe(Schema.int())),
    MonthlyDnsNormalQueriesServed: Schema.optional(Schema.Number.pipe(Schema.int())),
    MonthlyTranscriptionMinutes: Schema.optional(Schema.Number.pipe(Schema.int())),
    MonthlyPremiumEncodingBillableMinutes: Schema.optional(Schema.Number.pipe(Schema.int())),
    MonthlyDRMLicensesIssued: Schema.optional(Schema.Number.pipe(Schema.int())),
    MonthlyScriptingRequests: Schema.optional(Schema.Number.pipe(Schema.int())),
    MonthlyScriptingCpuTime: Schema.optional(Schema.Number.pipe(Schema.int())),
    BillingEnabled: Schema.optional(Schema.Boolean),
    MinimumMonthlyCommit: Schema.optional(Schema.Number),
    VATRate: Schema.optional(Schema.Number),
    NextMonthVATRate: Schema.optional(Schema.Number),
    AutomaticPaymentImageUrl: Schema.optional(Schema.NullOr(Schema.String)),
    AutomaticPaymentCardType: Schema.optional(Schema.NullOr(Schema.String)),
    AutomaticPaymentIdentifier: Schema.optional(Schema.NullOr(Schema.String)),
    AutomaticPaymentAmount: Schema.optional(Schema.Number),
    AutomaticRechargeTreshold: Schema.optional(Schema.Number),
    AutomaticRechargeEnabled: Schema.optional(Schema.Boolean),
    AutomaticPaymentFailureCount: Schema.optional(Schema.Number.pipe(Schema.int())),
    SavedPaymentMethods: Schema.optional(Schema.NullOr(Schema.Array(BillingSavedPaymentMethod))),
    EUUSDiscount: Schema.optional(Schema.Number.pipe(Schema.int())),
    SouthAmericaDiscount: Schema.optional(Schema.Number.pipe(Schema.int())),
    AfricaDiscount: Schema.optional(Schema.Number.pipe(Schema.int())),
    AsiaOceaniaDiscount: Schema.optional(Schema.Number.pipe(Schema.int())),
    OptimizerMonthlyPrice: Schema.optional(Schema.Number),
    DrmBaseMonthlyPrice: Schema.optional(Schema.Number),
    DrmCostPerLicense: Schema.optional(Schema.NullOr(Schema.Number))
  });

export type BillingModel = typeof BillingModel.Type;

export const BillingSummaryItem = Schema.Struct({
    PullZoneId: Schema.optional(Schema.Number.pipe(Schema.int())),
    MonthlyUsage: Schema.optional(Schema.Number),
    MonthlyBandwidthUsed: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type BillingSummaryItem = typeof BillingSummaryItem.Type;

export const BunnyAiImageBlueprintModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Properties: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.String })))
  });

export type BunnyAiImageBlueprintModel = typeof BunnyAiImageBlueprintModel.Type;

export const CertificateProvisionType = Schema.Literal(0, 1, 2, 3, 4);

export type CertificateProvisionType = typeof CertificateProvisionType.Type;

export const CloseAccountRequestModel = Schema.Struct({
    Password: Schema.optional(Schema.NullOr(Schema.String)),
    Reason: Schema.optional(Schema.NullOr(Schema.String))
  });

export type CloseAccountRequestModel = typeof CloseAccountRequestModel.Type;

export const CloseAccountResponseModel = Schema.Struct({
    Success: Schema.optional(Schema.Boolean),
    Message: Schema.optional(Schema.NullOr(Schema.String))
  });

export type CloseAccountResponseModel = typeof CloseAccountResponseModel.Type;

export const CopyScopedApiKeyRequest = Schema.Struct({
    Name: Schema.String,
    Description: Schema.optional(Schema.NullOr(Schema.String)),
    ValidIps: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    Expiry: Schema.optional(Schema.NullOr(DateTimeZ)),
    Permissions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    Resources: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Array(Schema.String) }))),
    GlobalAllow: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type CopyScopedApiKeyRequest = typeof CopyScopedApiKeyRequest.Type;

export const CountryModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    IsoCode: Schema.optional(Schema.NullOr(Schema.String)),
    IsEU: Schema.optional(Schema.Boolean),
    TaxRate: Schema.optional(Schema.Number),
    TaxPrefix: Schema.optional(Schema.NullOr(Schema.String)),
    FlagUrl: Schema.optional(Schema.NullOr(Schema.String)),
    PopList: Schema.optional(Schema.NullOr(Schema.Array(Schema.String)))
  });

export type CountryModel = typeof CountryModel.Type;

export const CreateScopedApiKeyRequest = Schema.Struct({
    Name: Schema.String,
    Description: Schema.optional(Schema.NullOr(Schema.String)),
    ValidIps: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    Expiry: Schema.optional(Schema.NullOr(DateTimeZ)),
    Permissions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    Resources: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Array(Schema.String) }))),
    GlobalAllow: Schema.optional(Schema.Boolean)
  });

export type CreateScopedApiKeyRequest = typeof CreateScopedApiKeyRequest.Type;

export const CreateScopedApiKeyResponse = Schema.Struct({
    Id: Schema.optional(Schema.NullOr(Schema.String)),
    Key: Schema.optional(Schema.NullOr(Schema.String))
  });

export type CreateScopedApiKeyResponse = typeof CreateScopedApiKeyResponse.Type;

export const DnsMonitoringStatus = Schema.Literal(0, 1, 2);

export type DnsMonitoringStatus = typeof DnsMonitoringStatus.Type;

export const DnsRecordGeoLocationInfo = Schema.Struct({
    Country: Schema.optional(Schema.NullOr(Schema.String)),
    City: Schema.optional(Schema.NullOr(Schema.String)),
    Latitude: Schema.optional(Schema.Number),
    Longitude: Schema.optional(Schema.Number)
  });

export type DnsRecordGeoLocationInfo = typeof DnsRecordGeoLocationInfo.Type;

export const GeoDnsLocationModel = Schema.Struct({
    CountryCode: Schema.optional(Schema.NullOr(Schema.String)),
    Country: Schema.optional(Schema.NullOr(Schema.String)),
    ASN: Schema.optional(Schema.Number.pipe(Schema.int())),
    OrganizationName: Schema.optional(Schema.NullOr(Schema.String)),
    City: Schema.optional(Schema.NullOr(Schema.String))
  });

export type GeoDnsLocationModel = typeof GeoDnsLocationModel.Type;

export const DnsRecordModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Type: Schema.optional(Schema.Union(DnsRecordTypes)),
    Ttl: Schema.optional(Schema.Number.pipe(Schema.int())),
    Value: Schema.optional(Schema.NullOr(Schema.String)),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Weight: Schema.optional(Schema.Number.pipe(Schema.int())),
    Priority: Schema.optional(Schema.Number.pipe(Schema.int())),
    Port: Schema.optional(Schema.Number.pipe(Schema.int())),
    Flags: Schema.optional(Schema.Number.pipe(Schema.int())),
    Tag: Schema.optional(Schema.NullOr(Schema.String)),
    Accelerated: Schema.optional(Schema.Boolean),
    AcceleratedPullZoneId: Schema.optional(Schema.Number.pipe(Schema.int())),
    LinkName: Schema.optional(Schema.NullOr(Schema.String)),
    IPGeoLocationInfo: Schema.optional(Schema.NullOr(Schema.Union(GeoDnsLocationModel))),
    GeolocationInfo: Schema.optional(Schema.NullOr(Schema.Union(DnsRecordGeoLocationInfo))),
    MonitorStatus: Schema.optional(Schema.Union(DnsMonitoringStatus)),
    MonitorType: Schema.optional(Schema.Union(DnsMonitoringType)),
    GeolocationLatitude: Schema.optional(Schema.Number),
    GeolocationLongitude: Schema.optional(Schema.Number),
    EnviromentalVariables: Schema.optional(Schema.NullOr(Schema.Array(DnsRecordEnviromentalVariableModel))),
    LatencyZone: Schema.optional(Schema.NullOr(Schema.String)),
    SmartRoutingType: Schema.optional(Schema.Union(DnsSmartRoutingType)),
    Disabled: Schema.optional(Schema.Boolean),
    Comment: Schema.optional(Schema.NullOr(Schema.String)),
    AutoSslIssuance: Schema.optional(Schema.Boolean),
    AccelerationStatus: Schema.optional(Schema.Union(AcceleratedStatus))
  });

export type DnsRecordModel = typeof DnsRecordModel.Type;

export const DnsRecordTypes2 = Schema.Literal(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15);

export type DnsRecordTypes2 = typeof DnsRecordTypes2.Type;

export const DnsSecDsRecordModel = Schema.Struct({
    Enabled: Schema.optional(Schema.Boolean),
    DsRecord: Schema.optional(Schema.NullOr(Schema.String)),
    Digest: Schema.optional(Schema.NullOr(Schema.String)),
    DigestType: Schema.optional(Schema.NullOr(Schema.String)),
    Algorithm: Schema.optional(Schema.Number.pipe(Schema.int())),
    PublicKey: Schema.optional(Schema.NullOr(Schema.String)),
    KeyTag: Schema.optional(Schema.Number.pipe(Schema.int())),
    Flags: Schema.optional(Schema.Number.pipe(Schema.int())),
    DsConfigured: Schema.optional(Schema.Boolean)
  });

export type DnsSecDsRecordModel = typeof DnsSecDsRecordModel.Type;

export const DnsViewType = Schema.Literal(0, 1);

export type DnsViewType = typeof DnsViewType.Type;

export const DnsZoneAddModel = Schema.Struct({
    Domain: Schema.String,
    Records: Schema.optional(Schema.NullOr(Schema.Array(AddDnsRecordModel)))
  });

export type DnsZoneAddModel = typeof DnsZoneAddModel.Type;

export const DnsZoneDiscoveredRecordType = Schema.Literal(0, 1, 2, 3, 4, 8, 9, 10, 12, 13, 14, 15, 16);

export type DnsZoneDiscoveredRecordType = typeof DnsZoneDiscoveredRecordType.Type;

export const DnsZoneDiscoveredRecordModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Type: Schema.optional(Schema.NullOr(Schema.Union(DnsZoneDiscoveredRecordType))),
    Ttl: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Value: Schema.optional(Schema.NullOr(Schema.String)),
    Priority: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Weight: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Port: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    IsProxied: Schema.optional(Schema.Boolean)
  });

export type DnsZoneDiscoveredRecordModel = typeof DnsZoneDiscoveredRecordModel.Type;

export const DnsZoneImportResultModel = Schema.Struct({
    RecordsSuccessful: Schema.optional(Schema.Number.pipe(Schema.int())),
    RecordsFailed: Schema.optional(Schema.Number.pipe(Schema.int())),
    RecordsSkipped: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type DnsZoneImportResultModel = typeof DnsZoneImportResultModel.Type;

export const LogAnonymizationType = Schema.Literal(0, 1);

export type LogAnonymizationType = typeof LogAnonymizationType.Type;

export const PrivateKeyType = Schema.Literal(0, 1);

export type PrivateKeyType = typeof PrivateKeyType.Type;

export const DnsZoneModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Domain: Schema.optional(Schema.NullOr(Schema.String)),
    Records: Schema.optional(Schema.NullOr(Schema.Array(DnsRecordModel))),
    DateModified: Schema.optional(DateTimeZ),
    DateCreated: Schema.optional(DateTimeZ),
    NameserversDetected: Schema.optional(Schema.Boolean),
    CustomNameserversEnabled: Schema.optional(Schema.Boolean),
    Nameserver1: Schema.optional(Schema.NullOr(Schema.String)),
    Nameserver2: Schema.optional(Schema.NullOr(Schema.String)),
    SoaEmail: Schema.optional(Schema.NullOr(Schema.String)),
    NameserversNextCheck: Schema.optional(DateTimeZ),
    LoggingEnabled: Schema.optional(Schema.Boolean),
    LoggingIPAnonymizationEnabled: Schema.optional(Schema.Boolean),
    LogAnonymizationType: Schema.optional(Schema.NullOr(Schema.Union(LogAnonymizationType))),
    DnsSecEnabled: Schema.optional(Schema.Boolean),
    CertificateKeyType: Schema.optional(Schema.Union(PrivateKeyType))
  });

export type DnsZoneModel = typeof DnsZoneModel.Type;

export const DnsZoneScanJobStatus = Schema.Literal(0, 1, 2, 3);

export type DnsZoneScanJobStatus = typeof DnsZoneScanJobStatus.Type;

export const DnsZoneRecordScanJobResponse = Schema.Struct({
    JobId: Schema.optional(Schema.String),
    ZoneId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Domain: Schema.optional(Schema.NullOr(Schema.String)),
    AccountId: Schema.optional(Schema.NullOr(Schema.String)),
    Status: Schema.optional(Schema.Union(DnsZoneScanJobStatus)),
    CreatedAt: Schema.optional(DateTimeZ),
    CompletedAt: Schema.optional(Schema.NullOr(DateTimeZ)),
    Records: Schema.optional(Schema.NullOr(Schema.Array(DnsZoneDiscoveredRecordModel))),
    Error: Schema.optional(Schema.NullOr(Schema.String))
  });

export type DnsZoneRecordScanJobResponse = typeof DnsZoneRecordScanJobResponse.Type;

export const DnsZoneRecordScanTriggerResponse = Schema.Struct({
    JobId: Schema.optional(Schema.String),
    Status: Schema.optional(Schema.Union(DnsZoneScanJobStatus))
  });

export type DnsZoneRecordScanTriggerResponse = typeof DnsZoneRecordScanTriggerResponse.Type;

export const DnsZoneStatisticsModel = Schema.Struct({
    TotalQueriesServed: Schema.optional(Schema.Number.pipe(Schema.int())),
    QueriesServedChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    NormalQueriesServedChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    SmartQueriesServedChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    QueriesByTypeChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) })))
  });

export type DnsZoneStatisticsModel = typeof DnsZoneStatisticsModel.Type;

export const DrmVersion = Schema.Literal(0, 1, 2);

export type DrmVersion = typeof DrmVersion.Type;

export const EdgeRuleActionType = Schema.Literal(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37);

export type EdgeRuleActionType = typeof EdgeRuleActionType.Type;

export const EdgeRuleV2ActionModel = Schema.Struct({
    ActionType: Schema.optional(Schema.Union(EdgeRuleActionType)),
    ActionParameter1: Schema.optional(Schema.NullOr(Schema.String)),
    ActionParameter2: Schema.optional(Schema.NullOr(Schema.String)),
    ActionParameter3: Schema.optional(Schema.NullOr(Schema.String))
  });

export type EdgeRuleV2ActionModel = typeof EdgeRuleV2ActionModel.Type;

export const PatternMatchingTypes = Schema.Literal(0, 1, 2);

export type PatternMatchingTypes = typeof PatternMatchingTypes.Type;

export const TriggerTypes = Schema.Literal(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13);

export type TriggerTypes = typeof TriggerTypes.Type;

export const Trigger = Schema.Struct({
    Type: Schema.optional(Schema.Union(TriggerTypes)),
    PatternMatches: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    PatternMatchingType: Schema.optional(Schema.Union(PatternMatchingTypes)),
    Parameter1: Schema.optional(Schema.NullOr(Schema.String))
  });

export type Trigger = typeof Trigger.Type;

export const TriggerMatchingTypes = Schema.Literal(0, 1, 2);

export type TriggerMatchingTypes = typeof TriggerMatchingTypes.Type;

export const EdgeRuleV2Model = Schema.Struct({
    Guid: Schema.optional(Schema.NullOr(Schema.String)),
    ActionType: Schema.optional(Schema.Union(EdgeRuleActionType)),
    ActionParameter1: Schema.optional(Schema.NullOr(Schema.String)),
    ActionParameter2: Schema.optional(Schema.NullOr(Schema.String)),
    ActionParameter3: Schema.optional(Schema.NullOr(Schema.String)),
    Triggers: Schema.optional(Schema.NullOr(Schema.Array(Trigger))),
    ExtraActions: Schema.optional(Schema.NullOr(Schema.Array(EdgeRuleV2ActionModel))),
    TriggerMatchingType: Schema.optional(Schema.Union(TriggerMatchingTypes)),
    Description: Schema.optional(Schema.NullOr(Schema.String)),
    Enabled: Schema.optional(Schema.Boolean),
    OrderIndex: Schema.optional(Schema.Number.pipe(Schema.int())),
    ReadOnly: Schema.optional(Schema.Boolean)
  });

export type EdgeRuleV2Model = typeof EdgeRuleV2Model.Type;

export const EncodingTier = Schema.Literal(0, 1);

export type EncodingTier = typeof EncodingTier.Type;

export const ExecutionPhase = Schema.Literal(0, 1, 2, 3);

export type ExecutionPhase = typeof ExecutionPhase.Type;

export const ExternalDnsCertificateRequest = Schema.Struct({
    Hostname: Schema.String
  });

export type ExternalDnsCertificateRequest = typeof ExternalDnsCertificateRequest.Type;

export const ExternalHttpCertificateRequest = Schema.Struct({
    Hostname: Schema.String
  });

export type ExternalHttpCertificateRequest = typeof ExternalHttpCertificateRequest.Type;

export const ForceSSLRequestModel = Schema.Struct({
    Hostname: Schema.String,
    ForceSSL: Schema.Boolean
  });

export type ForceSSLRequestModel = typeof ForceSSLRequestModel.Type;

export const ScopedResourceNameResponse = Schema.Struct({
    Id: Schema.optional(Schema.NullOr(Schema.String)),
    Name: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ScopedResourceNameResponse = typeof ScopedResourceNameResponse.Type;

export const GetScopedApiKeyResponse = Schema.Struct({
    Id: Schema.optional(Schema.NullOr(Schema.String)),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Description: Schema.optional(Schema.NullOr(Schema.String)),
    ValidIps: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    Expiry: Schema.optional(Schema.NullOr(DateTimeZ)),
    Permissions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    Resources: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Array(ScopedResourceNameResponse) }))),
    OwnerId: Schema.optional(Schema.NullOr(Schema.String)),
    GlobalAllow: Schema.optional(Schema.Boolean)
  });

export type GetScopedApiKeyResponse = typeof GetScopedApiKeyResponse.Type;

export const UserAuditLog = Schema.Struct({
    Timestamp: Schema.optional(DateTimeZ),
    Product: Schema.optional(Schema.NullOr(Schema.String)),
    ResourceType: Schema.optional(Schema.NullOr(Schema.String)),
    ResourceId: Schema.optional(Schema.NullOr(Schema.String)),
    ResourceOwner: Schema.optional(Schema.NullOr(Schema.String)),
    Action: Schema.optional(Schema.NullOr(Schema.String)),
    ActorId: Schema.optional(Schema.NullOr(Schema.String)),
    ActorType: Schema.optional(Schema.NullOr(Schema.String)),
    Diff: Schema.optional(Schema.NullOr(Schema.String))
  });

export type UserAuditLog = typeof UserAuditLog.Type;

export const GetUserAuditLogResponse = Schema.Struct({
    Logs: Schema.optional(Schema.NullOr(Schema.Array(UserAuditLog))),
    HasMoreData: Schema.optional(Schema.Boolean),
    ContinuationToken: Schema.optional(Schema.NullOr(Schema.String)),
    StartToken: Schema.optional(Schema.NullOr(Schema.String))
  });

export type GetUserAuditLogResponse = typeof GetUserAuditLogResponse.Type;

export const WidevineMinClientSecurityLevel = Schema.Literal(0, 1, 2, 3);

export type WidevineMinClientSecurityLevel = typeof WidevineMinClientSecurityLevel.Type;

export const GoogleWidevineDrm = Schema.Struct({
    Enabled: Schema.optional(Schema.Boolean),
    CertificateId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    CertificateExpirationDate: Schema.optional(Schema.NullOr(DateTimeZ)),
    Provider: Schema.optional(Schema.NullOr(Schema.String)),
    SdOnlyForL3: Schema.optional(Schema.Boolean),
    MinClientSecurityLevel: Schema.optional(Schema.NullOr(Schema.Union(WidevineMinClientSecurityLevel)))
  });

export type GoogleWidevineDrm = typeof GoogleWidevineDrm.Type;

export const GoogleWidevineDrmUpdateModel = Schema.Struct({
    Enabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    SdOnlyForL3: Schema.optional(Schema.NullOr(Schema.Boolean)),
    MinClientSecurityLevel: Schema.optional(Schema.NullOr(Schema.Union(WidevineMinClientSecurityLevel)))
  });

export type GoogleWidevineDrmUpdateModel = typeof GoogleWidevineDrmUpdateModel.Type;

export const HealthCheckSettings = Schema.Struct({
    Enabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    Path: Schema.optional(Schema.NullOr(Schema.String))
  });

export type HealthCheckSettings = typeof HealthCheckSettings.Type;

export const HealthStatus = Schema.Literal(0, 1);

export type HealthStatus = typeof HealthStatus.Type;

export const HostnameModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Value: Schema.optional(Schema.NullOr(Schema.String)),
    ForceSSL: Schema.optional(Schema.Boolean),
    IsSystemHostname: Schema.optional(Schema.Boolean),
    IsManagedHostname: Schema.optional(Schema.Boolean),
    HasCertificate: Schema.optional(Schema.Boolean),
    Certificate: Schema.optional(Schema.NullOr(Schema.String)),
    CertificateKey: Schema.optional(Schema.NullOr(Schema.String)),
    CertificateKeyType: Schema.optional(Schema.Union(PrivateKeyType)),
    CertificateProvisionType: Schema.optional(Schema.Union(CertificateProvisionType))
  });

export type HostnameModel = typeof HostnameModel.Type;

export const IpFamilyPolicy = Schema.Literal(0, 1, 2, 3);

export type IpFamilyPolicy = typeof IpFamilyPolicy.Type;

export const IssueWildcardCertificateRequestModel = Schema.Struct({
    Domain: Schema.optional(Schema.NullOr(Schema.String))
  });

export type IssueWildcardCertificateRequestModel = typeof IssueWildcardCertificateRequestModel.Type;

export const LoadBalancerAccountSummaryModel = Schema.Struct({
    LoadBalancerId: Schema.optional(Schema.Number.pipe(Schema.int())),
    TotalRequests: Schema.optional(Schema.Number),
    TotalTraffic: Schema.optional(Schema.Number),
    AttachedPullZoneCount: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type LoadBalancerAccountSummaryModel = typeof LoadBalancerAccountSummaryModel.Type;

export const LoadBalancerAttachedZoneModel = Schema.Struct({
    PullZoneId: Schema.optional(Schema.Number.pipe(Schema.int())),
    Hostname: Schema.optional(Schema.NullOr(Schema.String)),
    TrafficServed: Schema.optional(Schema.Number)
  });

export type LoadBalancerAttachedZoneModel = typeof LoadBalancerAttachedZoneModel.Type;

export const MagicContainersOriginModel = Schema.Struct({
    AppId: Schema.optional(Schema.NullOr(Schema.String)),
    EndPointId: Schema.optional(Schema.NullOr(Schema.String))
  });

export type MagicContainersOriginModel = typeof MagicContainersOriginModel.Type;

export const OriginType = Schema.Literal(0, 1, 2, 3);

export type OriginType = typeof OriginType.Type;

export const StandardOriginModel = Schema.Struct({
    OriginUrl: Schema.optional(Schema.NullOr(Schema.String)),
    HostHeader: Schema.optional(Schema.NullOr(Schema.String)),
    VerifySsl: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type StandardOriginModel = typeof StandardOriginModel.Type;

export const LoadBalancerOriginCreateModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Weight: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Enabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginType: Schema.optional(Schema.NullOr(Schema.Union(OriginType))),
    EdgeScriptId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    StorageZoneId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    StandardOrigin: Schema.optional(Schema.NullOr(Schema.Union(StandardOriginModel))),
    MagicContainersOrigin: Schema.optional(Schema.NullOr(Schema.Union(MagicContainersOriginModel)))
  });

export type LoadBalancerOriginCreateModel = typeof LoadBalancerOriginCreateModel.Type;

export const LoadBalancerOriginFailuresSeriesModel = Schema.Struct({
    OriginId: Schema.optional(Schema.Number.pipe(Schema.int())),
    OriginName: Schema.optional(Schema.NullOr(Schema.String)),
    StatusCode: Schema.optional(Schema.NullOr(Schema.String)),
    Values: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number })))
  });

export type LoadBalancerOriginFailuresSeriesModel = typeof LoadBalancerOriginFailuresSeriesModel.Type;

export const LoadBalancerOriginModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Weight: Schema.optional(Schema.Number.pipe(Schema.int())),
    Enabled: Schema.optional(Schema.Boolean),
    HealthStatus: Schema.optional(Schema.Union(HealthStatus)),
    OriginType: Schema.optional(Schema.Union(OriginType)),
    EdgeScriptId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    StorageZoneId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    StandardOrigin: Schema.optional(Schema.NullOr(Schema.Union(StandardOriginModel))),
    MagicContainersOrigin: Schema.optional(Schema.NullOr(Schema.Union(MagicContainersOriginModel)))
  });

export type LoadBalancerOriginModel = typeof LoadBalancerOriginModel.Type;

export const OriginLoadBalancingMethod = Schema.Literal(0, 1, 2, 3);

export type OriginLoadBalancingMethod = typeof OriginLoadBalancingMethod.Type;

export const LoadBalancerOriginGroupModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Enabled: Schema.optional(Schema.Boolean),
    Latitude: Schema.optional(Schema.Number),
    Longitude: Schema.optional(Schema.Number),
    Weight: Schema.optional(Schema.Number.pipe(Schema.int())),
    Priority: Schema.optional(Schema.Number.pipe(Schema.int())),
    OriginLoadBalancingMethod: Schema.optional(Schema.Union(OriginLoadBalancingMethod)),
    Origins: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerOriginModel))),
    HealthCheckSettings: Schema.optional(Schema.NullOr(Schema.Union(HealthCheckSettings)))
  });

export type LoadBalancerOriginGroupModel = typeof LoadBalancerOriginGroupModel.Type;

export const LoadBalancerOriginGroupRequestsSeriesModel = Schema.Struct({
    OriginGroupId: Schema.optional(Schema.Number.pipe(Schema.int())),
    OriginGroupName: Schema.optional(Schema.NullOr(Schema.String)),
    Values: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number })))
  });

export type LoadBalancerOriginGroupRequestsSeriesModel = typeof LoadBalancerOriginGroupRequestsSeriesModel.Type;

export const LoadBalancerOriginLatencySeriesModel = Schema.Struct({
    OriginId: Schema.optional(Schema.Number.pipe(Schema.int())),
    OriginName: Schema.optional(Schema.NullOr(Schema.String)),
    Percentile: Schema.optional(Schema.Number.pipe(Schema.int())),
    Values: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number })))
  });

export type LoadBalancerOriginLatencySeriesModel = typeof LoadBalancerOriginLatencySeriesModel.Type;

export const LoadBalancerOriginRequestsSeriesModel = Schema.Struct({
    OriginId: Schema.optional(Schema.Number.pipe(Schema.int())),
    OriginName: Schema.optional(Schema.NullOr(Schema.String)),
    Values: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number })))
  });

export type LoadBalancerOriginRequestsSeriesModel = typeof LoadBalancerOriginRequestsSeriesModel.Type;

export const LoadBalancerPricingTierModel = Schema.Struct({
    ThresholdFromMillions: Schema.optional(Schema.Number.pipe(Schema.int())),
    ThresholdToMillions: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    PricePerMillion: Schema.optional(Schema.Number)
  });

export type LoadBalancerPricingTierModel = typeof LoadBalancerPricingTierModel.Type;

export const LoadBalancerStickySessionType = Schema.Literal(0, 1);

export type LoadBalancerStickySessionType = typeof LoadBalancerStickySessionType.Type;

export const OriginGroupLoadBalancingMethod = Schema.Literal(0, 1, 2, 3);

export type OriginGroupLoadBalancingMethod = typeof OriginGroupLoadBalancingMethod.Type;

export const LoadBalancerProfileModel = Schema.Struct({
    LoadBalancerId: Schema.optional(Schema.Number.pipe(Schema.int())),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    OriginGroupLoadBalancingMethod: Schema.optional(Schema.Union(OriginGroupLoadBalancingMethod)),
    StickySessionType: Schema.optional(Schema.Union(LoadBalancerStickySessionType)),
    OriginGroups: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerOriginGroupModel)))
  });

export type LoadBalancerProfileModel = typeof LoadBalancerProfileModel.Type;

export const LoadBalancerSettingsModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    StickySessionType: Schema.optional(Schema.NullOr(Schema.Union(LoadBalancerStickySessionType))),
    OriginGroupLoadBalancingMethod: Schema.optional(Schema.NullOr(Schema.Union(OriginGroupLoadBalancingMethod)))
  });

export type LoadBalancerSettingsModel = typeof LoadBalancerSettingsModel.Type;

export const LoadBalancerStatisticsSummaryModel = Schema.Struct({
    TotalRequests: Schema.optional(Schema.Number),
    TotalTraffic: Schema.optional(Schema.Number),
    AverageOriginRttMs: Schema.optional(Schema.Number),
    AllOriginsExhausted: Schema.optional(Schema.Number),
    OriginErrorsServed: Schema.optional(Schema.Number),
    HealthyResponsesServed: Schema.optional(Schema.Number),
    FailoverCapped: Schema.optional(Schema.Number),
    AverageRetryDepth: Schema.optional(Schema.Number),
    StickySessionHits: Schema.optional(Schema.Number),
    RequestsByMethod: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number })))
  });

export type LoadBalancerStatisticsSummaryModel = typeof LoadBalancerStatisticsSummaryModel.Type;

export const LoadBalancerStatisticsModel = Schema.Struct({
    Summary: Schema.optional(Schema.NullOr(Schema.Union(LoadBalancerStatisticsSummaryModel))),
    RequestsByOrigin: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerOriginRequestsSeriesModel))),
    RequestsByOriginGroup: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerOriginGroupRequestsSeriesModel))),
    TrafficByOrigin: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerOriginRequestsSeriesModel))),
    OriginLatency: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerOriginLatencySeriesModel))),
    OriginFailures: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerOriginFailuresSeriesModel)))
  });

export type LoadBalancerStatisticsModel = typeof LoadBalancerStatisticsModel.Type;

export const LoadBalancerUsageModel = Schema.Struct({
    LoadBalancerId: Schema.optional(Schema.Number.pipe(Schema.int())),
    PeriodStart: Schema.optional(DateTimeZ),
    PeriodEnd: Schema.optional(DateTimeZ),
    ResetsAt: Schema.optional(DateTimeZ),
    CurrentRequests: Schema.optional(Schema.Number.pipe(Schema.int())),
    IncludedRequests: Schema.optional(Schema.Number.pipe(Schema.int())),
    MonthlyFee: Schema.optional(Schema.NullOr(Schema.Number)),
    Tiers: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerPricingTierModel)))
  });

export type LoadBalancerUsageModel = typeof LoadBalancerUsageModel.Type;

export const LogOrdering = Schema.Literal("Ascending", "Descending");

export type LogOrdering = typeof LogOrdering.Type;

export const OptimizerClassModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Properties: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.String })))
  });

export type OptimizerClassModel = typeof OptimizerClassModel.Type;

export const OptimizerHtmlToMarkdownType = Schema.Literal(0, 1, 2);

export type OptimizerHtmlToMarkdownType = typeof OptimizerHtmlToMarkdownType.Type;

export const OptimizerStatisticsModel = Schema.Struct({
    RequestsOptimizedChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    AverageCompressionChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    TrafficSavedChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    AverageProcessingTimeChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    TotalRequestsOptimized: Schema.optional(Schema.Number),
    TotalTrafficSaved: Schema.optional(Schema.Number),
    AverageProcessingTime: Schema.optional(Schema.Number),
    AverageCompressionRatio: Schema.optional(Schema.Number)
  });

export type OptimizerStatisticsModel = typeof OptimizerStatisticsModel.Type;

export const OptimizerWatermarkPosition = Schema.Literal(0, 1, 2, 3, 4, 5);

export type OptimizerWatermarkPosition = typeof OptimizerWatermarkPosition.Type;

export const OriginGroupCreateModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Enabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    HealthCheckSettings: Schema.optional(Schema.NullOr(Schema.Union(HealthCheckSettings))),
    OriginLoadBalancingMethod: Schema.optional(Schema.NullOr(Schema.Union(OriginLoadBalancingMethod))),
    Latitude: Schema.optional(Schema.NullOr(Schema.Number)),
    Longitude: Schema.optional(Schema.NullOr(Schema.Number)),
    Weight: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Priority: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int())))
  });

export type OriginGroupCreateModel = typeof OriginGroupCreateModel.Type;

export const OriginShieldConcurrencyStatisticsModel = Schema.Struct({
    ConcurrentRequestsChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    QueuedRequestsChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) })))
  });

export type OriginShieldConcurrencyStatisticsModel = typeof OriginShieldConcurrencyStatisticsModel.Type;

export const PaginationListModelOfApiKeyModel = Schema.Struct({
    Items: Schema.optional(Schema.NullOr(Schema.Array(ApiKeyModel))),
    CurrentPage: Schema.optional(Schema.Number.pipe(Schema.int())),
    TotalItems: Schema.optional(Schema.Number.pipe(Schema.int())),
    HasMoreItems: Schema.optional(Schema.Boolean)
  });

export type PaginationListModelOfApiKeyModel = typeof PaginationListModelOfApiKeyModel.Type;

export const PaginationListModelOfDnsRecordModel = Schema.Struct({
    Items: Schema.optional(Schema.NullOr(Schema.Array(DnsRecordModel))),
    CurrentPage: Schema.optional(Schema.Number.pipe(Schema.int())),
    TotalItems: Schema.optional(Schema.Number.pipe(Schema.int())),
    HasMoreItems: Schema.optional(Schema.Boolean)
  });

export type PaginationListModelOfDnsRecordModel = typeof PaginationListModelOfDnsRecordModel.Type;

export const PaginationListModelOfDnsZoneModel = Schema.Struct({
    Items: Schema.optional(Schema.NullOr(Schema.Array(DnsZoneModel))),
    CurrentPage: Schema.optional(Schema.Number.pipe(Schema.int())),
    TotalItems: Schema.optional(Schema.Number.pipe(Schema.int())),
    HasMoreItems: Schema.optional(Schema.Boolean)
  });

export type PaginationListModelOfDnsZoneModel = typeof PaginationListModelOfDnsZoneModel.Type;

export const PaginationListModelOfGetScopedApiKeyResponse = Schema.Struct({
    Items: Schema.optional(Schema.NullOr(Schema.Array(GetScopedApiKeyResponse))),
    CurrentPage: Schema.optional(Schema.Number.pipe(Schema.int())),
    TotalItems: Schema.optional(Schema.Number.pipe(Schema.int())),
    HasMoreItems: Schema.optional(Schema.Boolean)
  });

export type PaginationListModelOfGetScopedApiKeyResponse = typeof PaginationListModelOfGetScopedApiKeyResponse.Type;

export const PermaCacheType = Schema.Literal(0, 1);

export type PermaCacheType = typeof PermaCacheType.Type;

export const PreloadingScreenTheme = Schema.Literal(0, 1);

export type PreloadingScreenTheme = typeof PreloadingScreenTheme.Type;

export const PullZoneLogFormat = Schema.Literal(0, 1);

export type PullZoneLogFormat = typeof PullZoneLogFormat.Type;

export const PullZoneLogForwarderProtocolType = Schema.Literal(0, 1, 2, 3);

export type PullZoneLogForwarderProtocolType = typeof PullZoneLogForwarderProtocolType.Type;

export const PullZoneOriginType = Schema.Literal(0, 1, 2, 3, 4, 5, 6, 8);

export type PullZoneOriginType = typeof PullZoneOriginType.Type;

export const PullZoneType = Schema.Literal(0, 1);

export type PullZoneType = typeof PullZoneType.Type;

export const ShieldDDosProtectionType = Schema.Literal(0, 1, 2);

export type ShieldDDosProtectionType = typeof ShieldDDosProtectionType.Type;

export const StickySessionType = Schema.Literal(0, 1);

export type StickySessionType = typeof StickySessionType.Type;

export const TlsSecurityLevelType = Schema.Literal(0, 1, 2);

export type TlsSecurityLevelType = typeof TlsSecurityLevelType.Type;

export const PullZoneModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    OriginUrl: Schema.optional(Schema.NullOr(Schema.String)),
    Enabled: Schema.optional(Schema.Boolean),
    Suspended: Schema.optional(Schema.Boolean),
    Hostnames: Schema.optional(Schema.NullOr(Schema.Array(HostnameModel))),
    StorageZoneId: Schema.optional(Schema.Number.pipe(Schema.int())),
    EdgeScriptId: Schema.optional(Schema.Number.pipe(Schema.int())),
    EdgeScriptExecutionPhase: Schema.optional(Schema.Union(ExecutionPhase)),
    MiddlewareScriptId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    MagicContainersAppId: Schema.optional(Schema.NullOr(Schema.String)),
    MagicContainersEndpointId: Schema.optional(Schema.NullOr(Schema.String)),
    AllowedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedIps: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    EnableGeoZoneUS: Schema.optional(Schema.Boolean),
    EnableGeoZoneEU: Schema.optional(Schema.Boolean),
    EnableGeoZoneASIA: Schema.optional(Schema.Boolean),
    EnableGeoZoneSA: Schema.optional(Schema.Boolean),
    EnableGeoZoneAF: Schema.optional(Schema.Boolean),
    IpFamilyPolicy: Schema.optional(Schema.Union(IpFamilyPolicy)),
    ZoneSecurityEnabled: Schema.optional(Schema.Boolean),
    ZoneSecurityKey: Schema.optional(Schema.NullOr(Schema.String)),
    ZoneSecurityIncludeHashRemoteIP: Schema.optional(Schema.Boolean),
    IgnoreQueryStrings: Schema.optional(Schema.Boolean),
    MonthlyBandwidthLimit: Schema.optional(Schema.Number.pipe(Schema.int())),
    MonthlyBandwidthUsed: Schema.optional(Schema.Number.pipe(Schema.int())),
    MonthlyCharges: Schema.optional(Schema.Number),
    AddHostHeader: Schema.optional(Schema.Boolean),
    OriginHostHeader: Schema.optional(Schema.NullOr(Schema.String)),
    Type: Schema.optional(Schema.Union(PullZoneType)),
    AccessControlOriginHeaderExtensions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    EnableAccessControlOriginHeader: Schema.optional(Schema.Boolean),
    DisableCookies: Schema.optional(Schema.Boolean),
    BudgetRedirectedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    EnableOriginShield: Schema.optional(Schema.Boolean),
    CacheControlMaxAgeOverride: Schema.optional(Schema.Number.pipe(Schema.int())),
    CacheControlPublicMaxAgeOverride: Schema.optional(Schema.Number.pipe(Schema.int())),
    BurstSize: Schema.optional(Schema.Number.pipe(Schema.int())),
    RequestLimit: Schema.optional(Schema.Number.pipe(Schema.int())),
    BlockRootPathAccess: Schema.optional(Schema.Boolean),
    BlockPostRequests: Schema.optional(Schema.Boolean),
    LimitRatePerSecond: Schema.optional(Schema.Number),
    LimitRateAfter: Schema.optional(Schema.Number),
    ConnectionLimitPerIPCount: Schema.optional(Schema.Number.pipe(Schema.int())),
    PriceOverride: Schema.optional(Schema.Number),
    OptimizerPricing: Schema.optional(Schema.Number),
    AddCanonicalHeader: Schema.optional(Schema.Boolean),
    EnableLogging: Schema.optional(Schema.Boolean),
    EnableCacheSlice: Schema.optional(Schema.Boolean),
    EnableSmartCache: Schema.optional(Schema.Boolean),
    EdgeRules: Schema.optional(Schema.NullOr(Schema.Array(EdgeRuleV2Model))),
    EnableWebPVary: Schema.optional(Schema.Boolean),
    EnableAvifVary: Schema.optional(Schema.Boolean),
    EnableCountryCodeVary: Schema.optional(Schema.Boolean),
    EnableCountryStateCodeVary: Schema.optional(Schema.Boolean),
    EnableMobileVary: Schema.optional(Schema.Boolean),
    EnableCookieVary: Schema.optional(Schema.Boolean),
    CookieVaryParameters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    EnableHostnameVary: Schema.optional(Schema.Boolean),
    CnameDomain: Schema.optional(Schema.NullOr(Schema.String)),
    AWSSigningEnabled: Schema.optional(Schema.Boolean),
    AWSSigningKey: Schema.optional(Schema.NullOr(Schema.String)),
    AWSSigningSecret: Schema.optional(Schema.NullOr(Schema.String)),
    AWSSigningRegionName: Schema.optional(Schema.NullOr(Schema.String)),
    LoggingIPAnonymizationEnabled: Schema.optional(Schema.Boolean),
    EnableTLS1: Schema.optional(Schema.Boolean),
    EnableTLS1_1: Schema.optional(Schema.Boolean),
    TlsSecurityLevel: Schema.optional(Schema.Union(TlsSecurityLevelType)),
    VerifyOriginSSL: Schema.optional(Schema.Boolean),
    ErrorPageEnableCustomCode: Schema.optional(Schema.Boolean),
    ErrorPageCustomCode: Schema.optional(Schema.NullOr(Schema.String)),
    ErrorPageEnableStatuspageWidget: Schema.optional(Schema.Boolean),
    ErrorPageStatuspageCode: Schema.optional(Schema.NullOr(Schema.String)),
    ErrorPageWhitelabel: Schema.optional(Schema.Boolean),
    OriginShieldZoneCode: Schema.optional(Schema.NullOr(Schema.String)),
    LogForwardingEnabled: Schema.optional(Schema.Boolean),
    LogForwardingHostname: Schema.optional(Schema.NullOr(Schema.String)),
    LogForwardingPort: Schema.optional(Schema.Number.pipe(Schema.int())),
    LogForwardingToken: Schema.optional(Schema.NullOr(Schema.String)),
    LogForwardingProtocol: Schema.optional(Schema.Union(PullZoneLogForwarderProtocolType)),
    LoggingSaveToStorage: Schema.optional(Schema.Boolean),
    LoggingStorageZoneId: Schema.optional(Schema.Number.pipe(Schema.int())),
    FollowRedirects: Schema.optional(Schema.Boolean),
    VideoLibraryId: Schema.optional(Schema.Number.pipe(Schema.int())),
    DnsRecordId: Schema.optional(Schema.Number.pipe(Schema.int())),
    DnsZoneId: Schema.optional(Schema.Number.pipe(Schema.int())),
    DnsRecordValue: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerEnabled: Schema.optional(Schema.Boolean),
    OptimizerTunnelEnabled: Schema.optional(Schema.Boolean),
    OptimizerTunnelActiveProbingEnabled: Schema.optional(Schema.Boolean),
    OptimizerDesktopMaxWidth: Schema.optional(Schema.Number.pipe(Schema.int())),
    OptimizerMobileMaxWidth: Schema.optional(Schema.Number.pipe(Schema.int())),
    OptimizerImageQuality: Schema.optional(Schema.Number.pipe(Schema.int())),
    OptimizerMobileImageQuality: Schema.optional(Schema.Number.pipe(Schema.int())),
    OptimizerEnableWebP: Schema.optional(Schema.Boolean),
    OptimizerPrerenderHtml: Schema.optional(Schema.Boolean),
    OptimizerHtmlToMarkdown: Schema.optional(Schema.Union(OptimizerHtmlToMarkdownType)),
    OptimizerLlmsTxt: Schema.optional(Schema.Boolean),
    OptimizerEnableManipulationEngine: Schema.optional(Schema.Boolean),
    OptimizerMinifyCSS: Schema.optional(Schema.Boolean),
    OptimizerMinifyJavaScript: Schema.optional(Schema.Boolean),
    OptimizerWatermarkEnabled: Schema.optional(Schema.Boolean),
    OptimizerWatermarkUrl: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerWatermarkPosition: Schema.optional(Schema.Union(OptimizerWatermarkPosition)),
    OptimizerWatermarkOffset: Schema.optional(Schema.Number),
    OptimizerWatermarkMinImageSize: Schema.optional(Schema.Number.pipe(Schema.int())),
    OptimizerAutomaticOptimizationEnabled: Schema.optional(Schema.Boolean),
    PermaCacheStorageZoneId: Schema.optional(Schema.Number.pipe(Schema.int())),
    PermaCacheType: Schema.optional(Schema.Union(PermaCacheType)),
    OriginRetries: Schema.optional(Schema.Number.pipe(Schema.int())),
    OriginConnectTimeout: Schema.optional(Schema.Number.pipe(Schema.int())),
    OriginResponseTimeout: Schema.optional(Schema.Number.pipe(Schema.int())),
    UseStaleWhileUpdating: Schema.optional(Schema.Boolean),
    UseStaleWhileOffline: Schema.optional(Schema.Boolean),
    OriginRetry5XXResponses: Schema.optional(Schema.Boolean),
    OriginRetryConnectionTimeout: Schema.optional(Schema.Boolean),
    OriginRetryResponseTimeout: Schema.optional(Schema.Boolean),
    OriginRetryDelay: Schema.optional(Schema.Number.pipe(Schema.int())),
    QueryStringVaryParameters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    OriginShieldEnableConcurrencyLimit: Schema.optional(Schema.Boolean),
    OriginShieldMaxConcurrentRequests: Schema.optional(Schema.Number.pipe(Schema.int())),
    EnableSafeHop: Schema.optional(Schema.Boolean),
    CacheErrorResponses: Schema.optional(Schema.Boolean),
    OriginShieldQueueMaxWaitTime: Schema.optional(Schema.Number.pipe(Schema.int())),
    OriginShieldMaxQueuedRequests: Schema.optional(Schema.Number.pipe(Schema.int())),
    OptimizerClasses: Schema.optional(Schema.NullOr(Schema.Array(OptimizerClassModel))),
    OptimizerForceClasses: Schema.optional(Schema.Boolean),
    OptimizerStaticHtmlEnabled: Schema.optional(Schema.Boolean),
    OptimizerStaticHtmlWordPressPath: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerStaticHtmlWordPressBypassCookie: Schema.optional(Schema.NullOr(Schema.String)),
    UseBackgroundUpdate: Schema.optional(Schema.Boolean),
    EnableAutoSSL: Schema.optional(Schema.Boolean),
    EnableQueryStringOrdering: Schema.optional(Schema.Boolean),
    LogAnonymizationType: Schema.optional(Schema.Union(LogAnonymizationType)),
    LogFormat: Schema.optional(Schema.Union(PullZoneLogFormat)),
    LogForwardingFormat: Schema.optional(Schema.Union(PullZoneLogFormat)),
    ShieldDDosProtectionType: Schema.optional(Schema.Union(ShieldDDosProtectionType)),
    ShieldDDosProtectionEnabled: Schema.optional(Schema.Boolean),
    OriginType: Schema.optional(Schema.Union(PullZoneOriginType)),
    EnableRequestCoalescing: Schema.optional(Schema.Boolean),
    RequestCoalescingTimeout: Schema.optional(Schema.Number.pipe(Schema.int())),
    OriginLinkValue: Schema.optional(Schema.NullOr(Schema.String)),
    DisableLetsEncrypt: Schema.optional(Schema.Boolean),
    EnableBunnyImageAi: Schema.optional(Schema.Boolean),
    BunnyAiImageBlueprints: Schema.optional(Schema.NullOr(Schema.Array(BunnyAiImageBlueprintModel))),
    PreloadingScreenEnabled: Schema.optional(Schema.Boolean),
    PreloadingScreenShowOnFirstVisit: Schema.optional(Schema.Boolean),
    PreloadingScreenCode: Schema.optional(Schema.NullOr(Schema.String)),
    PreloadingScreenLogoUrl: Schema.optional(Schema.NullOr(Schema.String)),
    PreloadingScreenCodeEnabled: Schema.optional(Schema.Boolean),
    PreloadingScreenTheme: Schema.optional(Schema.Union(PreloadingScreenTheme)),
    PreloadingScreenDelay: Schema.optional(Schema.Number.pipe(Schema.int())),
    EUUSDiscount: Schema.optional(Schema.Number.pipe(Schema.int())),
    SouthAmericaDiscount: Schema.optional(Schema.Number.pipe(Schema.int())),
    AfricaDiscount: Schema.optional(Schema.Number.pipe(Schema.int())),
    AsiaOceaniaDiscount: Schema.optional(Schema.Number.pipe(Schema.int())),
    RoutingFilters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockNoneReferrer: Schema.optional(Schema.Boolean),
    StickySessionType: Schema.optional(Schema.Union(StickySessionType)),
    StickySessionCookieName: Schema.optional(Schema.NullOr(Schema.String)),
    StickySessionClientHeaders: Schema.optional(Schema.NullOr(Schema.String)),
    LoadBalancerId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    UserId: Schema.optional(Schema.NullOr(Schema.String)),
    CacheVersion: Schema.optional(Schema.Number.pipe(Schema.int())),
    OptimizerEnableUpscaling: Schema.optional(Schema.Boolean),
    EnableWebSockets: Schema.optional(Schema.Boolean),
    MaxWebSocketConnections: Schema.optional(Schema.Number.pipe(Schema.int())),
    EnableExtendedLogging: Schema.optional(Schema.Boolean),
    CacheKeyHeaders: Schema.optional(Schema.NullOr(Schema.String))
  });

export type PullZoneModel = typeof PullZoneModel.Type;

export const PaginationListModelOfPullZoneModel = Schema.Struct({
    CurrentPage: Schema.optional(Schema.Number.pipe(Schema.int())),
    HasMoreItems: Schema.optional(Schema.Boolean),
    Items: Schema.NullOr(Schema.Array(PullZoneModel)),
    TotalItems: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type PaginationListModelOfPullZoneModel = typeof PaginationListModelOfPullZoneModel.Type;

export const PullZoneTagsModel = Schema.Struct({
    PullZoneId: Schema.optional(Schema.Number.pipe(Schema.int())),
    Tags: Schema.optional(Schema.NullOr(Schema.Array(PullZoneTagModel)))
  });

export type PullZoneTagsModel = typeof PullZoneTagsModel.Type;

export const PaginationListModelOfPullZoneTagsModel = Schema.Struct({
    Items: Schema.optional(Schema.NullOr(Schema.Array(PullZoneTagsModel))),
    CurrentPage: Schema.optional(Schema.Number.pipe(Schema.int())),
    TotalItems: Schema.optional(Schema.Number.pipe(Schema.int())),
    HasMoreItems: Schema.optional(Schema.Boolean)
  });

export type PaginationListModelOfPullZoneTagsModel = typeof PaginationListModelOfPullZoneTagsModel.Type;

export const StorageZoneS3Type = Schema.Literal(0, 1);

export type StorageZoneS3Type = typeof StorageZoneS3Type.Type;

export const StorageZoneTier = Schema.Literal(0, 1);

export type StorageZoneTier = typeof StorageZoneTier.Type;

export const StorageZoneModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    UserId: Schema.optional(Schema.NullOr(Schema.String)),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Password: Schema.optional(Schema.NullOr(Schema.String)),
    DateModified: Schema.optional(DateTimeZ),
    Deleted: Schema.optional(Schema.Boolean),
    StorageUsed: Schema.optional(Schema.Number.pipe(Schema.int())),
    FilesStored: Schema.optional(Schema.Number.pipe(Schema.int())),
    Region: Schema.optional(Schema.NullOr(Schema.String)),
    ReplicationRegions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    PullZones: Schema.optional(Schema.NullOr(Schema.Array(PullZoneModel))),
    ReadOnlyPassword: Schema.optional(Schema.NullOr(Schema.String)),
    Rewrite404To200: Schema.optional(Schema.Boolean),
    Custom404FilePath: Schema.optional(Schema.NullOr(Schema.String)),
    StorageHostname: Schema.optional(Schema.NullOr(Schema.String)),
    S3Hostname: Schema.optional(Schema.NullOr(Schema.String)),
    ZoneTier: Schema.optional(Schema.Union(StorageZoneTier)),
    ReplicationChangeInProgress: Schema.optional(Schema.Boolean),
    PriceOverride: Schema.optional(Schema.Number),
    Discount: Schema.optional(Schema.Number.pipe(Schema.int())),
    StorageZoneType: Schema.optional(Schema.Union(StorageZoneS3Type)),
    ReadOnly: Schema.optional(Schema.Boolean),
    FtpEnabled: Schema.optional(Schema.Boolean),
    SftpEnabled: Schema.optional(Schema.Boolean)
  });

export type StorageZoneModel = typeof StorageZoneModel.Type;

export const PaginationListModelOfStorageZoneModel = Schema.Struct({
    CurrentPage: Schema.optional(Schema.Number.pipe(Schema.int())),
    HasMoreItems: Schema.optional(Schema.Boolean),
    Items: Schema.NullOr(Schema.Array(StorageZoneModel)),
    TotalItems: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type PaginationListModelOfStorageZoneModel = typeof PaginationListModelOfStorageZoneModel.Type;

export const VideoGeoBlocking = Schema.Struct({
    Enabled: Schema.optional(Schema.Boolean),
    AllowedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String)))
  });

export type VideoGeoBlocking = typeof VideoGeoBlocking.Type;

export const VideoLibraryModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    VideoCount: Schema.optional(Schema.Number.pipe(Schema.int())),
    LiveStreamCount: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    TotalCount: Schema.optional(Schema.Number.pipe(Schema.int())),
    TrafficUsage: Schema.optional(Schema.Number.pipe(Schema.int())),
    StorageUsage: Schema.optional(Schema.Number.pipe(Schema.int())),
    DateCreated: Schema.optional(DateTimeZ),
    DateModified: Schema.optional(DateTimeZ),
    ReplicationRegions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    ApiKey: Schema.optional(Schema.NullOr(Schema.String)),
    ReadOnlyApiKey: Schema.optional(Schema.NullOr(Schema.String)),
    HasWatermark: Schema.optional(Schema.Boolean),
    WatermarkPositionLeft: Schema.optional(Schema.Number.pipe(Schema.int())),
    WatermarkPositionTop: Schema.optional(Schema.Number.pipe(Schema.int())),
    WatermarkWidth: Schema.optional(Schema.Number.pipe(Schema.int())),
    PullZoneId: Schema.optional(Schema.Number.pipe(Schema.int())),
    StorageZoneId: Schema.optional(Schema.Number.pipe(Schema.int())),
    WatermarkHeight: Schema.optional(Schema.Number.pipe(Schema.int())),
    EnabledResolutions: Schema.optional(Schema.NullOr(Schema.String)),
    ViAiPublisherId: Schema.optional(Schema.NullOr(Schema.String)),
    VastTagUrl: Schema.optional(Schema.NullOr(Schema.String)),
    WebhookUrl: Schema.optional(Schema.NullOr(Schema.String)),
    CaptionsFontSize: Schema.optional(Schema.Number.pipe(Schema.int())),
    CaptionsFontColor: Schema.optional(Schema.NullOr(Schema.String)),
    CaptionsBackground: Schema.optional(Schema.NullOr(Schema.String)),
    UILanguage: Schema.optional(Schema.NullOr(Schema.String)),
    AllowEarlyPlay: Schema.optional(Schema.NullOr(Schema.Boolean)),
    PlayerTokenAuthenticationEnabled: Schema.optional(Schema.Boolean),
    AllowedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockNoneReferrer: Schema.optional(Schema.Boolean),
    EnableMP4Fallback: Schema.optional(Schema.Boolean),
    KeepOriginalFiles: Schema.optional(Schema.Boolean),
    AllowDirectPlay: Schema.optional(Schema.Boolean),
    EnableDRM: Schema.optional(Schema.Boolean),
    DrmVersion: Schema.optional(Schema.Union(DrmVersion)),
    AppleFairPlayDrm: Schema.optional(Schema.NullOr(Schema.Union(AppleFairPlayDrm))),
    GoogleWidevineDrm: Schema.optional(Schema.NullOr(Schema.Union(GoogleWidevineDrm))),
    Bitrate240p: Schema.optional(Schema.Number.pipe(Schema.int())),
    Bitrate360p: Schema.optional(Schema.Number.pipe(Schema.int())),
    Bitrate480p: Schema.optional(Schema.Number.pipe(Schema.int())),
    Bitrate720p: Schema.optional(Schema.Number.pipe(Schema.int())),
    Bitrate1080p: Schema.optional(Schema.Number.pipe(Schema.int())),
    Bitrate1440p: Schema.optional(Schema.Number.pipe(Schema.int())),
    Bitrate2160p: Schema.optional(Schema.Number.pipe(Schema.int())),
    ApiAccessKey: Schema.optional(Schema.NullOr(Schema.String)),
    ShowHeatmap: Schema.optional(Schema.Boolean),
    EnableContentTagging: Schema.optional(Schema.Boolean),
    PullZoneType: Schema.optional(Schema.Union(PullZoneType)),
    CustomHTML: Schema.optional(Schema.NullOr(Schema.String)),
    Controls: Schema.optional(Schema.NullOr(Schema.String)),
    PlaybackSpeeds: Schema.optional(Schema.NullOr(Schema.String)),
    PlayerKeyColor: Schema.optional(Schema.NullOr(Schema.String)),
    FontFamily: Schema.optional(Schema.NullOr(Schema.String)),
    WatermarkVersion: Schema.optional(Schema.Number.pipe(Schema.int())),
    EnableTranscribing: Schema.optional(Schema.Boolean),
    EnableTranscribingTitleGeneration: Schema.optional(Schema.Boolean),
    EnableTranscribingDescriptionGeneration: Schema.optional(Schema.Boolean),
    EnableTranscribingChaptersGeneration: Schema.optional(Schema.Boolean),
    EnableTranscribingMomentsGeneration: Schema.optional(Schema.Boolean),
    TranscribingCaptionLanguages: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    EnableCaptionsInPlaylist: Schema.optional(Schema.NullOr(Schema.Boolean)),
    RememberPlayerPosition: Schema.optional(Schema.Boolean),
    EnableMultiAudioTrackSupport: Schema.optional(Schema.Boolean),
    UseSeparateAudioStream: Schema.optional(Schema.Boolean),
    JitEncodingEnabled: Schema.optional(Schema.Boolean),
    EncodingTier: Schema.optional(Schema.Union(EncodingTier)),
    OutputCodecs: Schema.optional(Schema.NullOr(Schema.String)),
    DrmBasePriceOverride: Schema.optional(Schema.NullOr(Schema.Number)),
    DrmCostPerLicenseOverride: Schema.optional(Schema.NullOr(Schema.Number)),
    TranscribingPriceOverride: Schema.optional(Schema.NullOr(Schema.Number)),
    PremiumEncodingPriceOverride: Schema.optional(Schema.NullOr(Schema.Number)),
    MonthlyChargesTranscribing: Schema.optional(Schema.Number),
    MonthlyChargesPremiumEncoding: Schema.optional(Schema.Number),
    MonthlyChargesEnterpriseDrm: Schema.optional(Schema.Number),
    FeatureFlags: Schema.optional(Schema.NullOr(Schema.String)),
    PlayerVersion: Schema.optional(Schema.Number.pipe(Schema.int())),
    RemoveMetadataFromFallbackVideos: Schema.optional(Schema.Boolean),
    ScaleVideoUsingBothDimensions: Schema.optional(Schema.Boolean),
    ExposeOriginals: Schema.optional(Schema.Boolean),
    ExposeVideoMetadata: Schema.optional(Schema.Boolean),
    EnableCompactControls: Schema.optional(Schema.Boolean),
    GeoBlocking: Schema.optional(Schema.NullOr(Schema.Union(VideoGeoBlocking)))
  });

export type VideoLibraryModel = typeof VideoLibraryModel.Type;

export const PaginationListModelOfVideoLibraryModel = Schema.Struct({
    Items: Schema.NullOr(Schema.Array(VideoLibraryModel)),
    CurrentPage: Schema.optional(Schema.Number.pipe(Schema.int())),
    TotalItems: Schema.optional(Schema.Number.pipe(Schema.int())),
    HasMoreItems: Schema.optional(Schema.Boolean)
  });

export type PaginationListModelOfVideoLibraryModel = typeof PaginationListModelOfVideoLibraryModel.Type;

export const PaymentRequestModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Amount: Schema.optional(Schema.Number),
    DateGenerated: Schema.optional(DateTimeZ),
    DateDue: Schema.optional(DateTimeZ),
    Description: Schema.optional(Schema.NullOr(Schema.String)),
    Paid: Schema.optional(Schema.Boolean),
    DatePaid: Schema.optional(Schema.NullOr(DateTimeZ)),
    BillingInvoiceId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    BillingInvoiceDownloadLink: Schema.optional(Schema.NullOr(Schema.String)),
    BankTransferReference: Schema.optional(Schema.NullOr(Schema.String)),
    TaxRate: Schema.optional(Schema.Number),
    TaxedAmount: Schema.optional(Schema.Number)
  });

export type PaymentRequestModel = typeof PaymentRequestModel.Type;

export const PriceEstimationBreakdownLine = Schema.Struct({
    Description: Schema.optional(Schema.NullOr(Schema.String)),
    Units: Schema.optional(Schema.Number.pipe(Schema.int())),
    PricePerUnit: Schema.optional(Schema.Number),
    Cost: Schema.optional(Schema.Number)
  });

export type PriceEstimationBreakdownLine = typeof PriceEstimationBreakdownLine.Type;

export const PriceEstimationModel = Schema.Struct({
    PricingType: Schema.optional(Schema.Union(AppliedPricingType)),
    PricePerUnit: Schema.optional(Schema.Number),
    UnitDescription: Schema.optional(Schema.NullOr(Schema.String)),
    EstimatedCost: Schema.optional(Schema.NullOr(Schema.Number)),
    Breakdown: Schema.optional(Schema.NullOr(Schema.Array(PriceEstimationBreakdownLine)))
  });

export type PriceEstimationModel = typeof PriceEstimationModel.Type;

export const PricingEstimationSource = Schema.Literal(1101, 1102, 1103, 1104, 1105, 1106, 1201, 1202, 1203, 1204, 1205, 1206, 1301, 1302, 1303, 1304, 1305, 1306, 1401, 1402, 1403, 1404, 1405, 1406, 1501, 1502, 1503, 1504, 1505, 1506, 1511, 1512, 1513, 1514, 1515, 1516, 1630, 1701, 1702, 1703, 1704, 1705, 1706, 1711, 1712, 1713, 1714, 1715, 1716, 1801, 1802, 1803, 1804, 1805, 1806, 1811, 1812, 1813, 1814, 1815, 1816, 2100, 2200, 2300, 2400, 4100, 4200, 4300, 4400, 4501, 4502, 4503, 5200, 5300);

export type PricingEstimationSource = typeof PricingEstimationSource.Type;

export const PrivateKeyUpdateModel = Schema.Struct({
    Hostname: Schema.String,
    KeyType: Schema.Union(PrivateKeyType)
  });

export type PrivateKeyUpdateModel = typeof PrivateKeyUpdateModel.Type;

export const PullZoneOptimizerClassModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Properties: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.String })))
  });

export type PullZoneOptimizerClassModel = typeof PullZoneOptimizerClassModel.Type;

export const PullZoneAddModel = Schema.Struct({
    OriginUrl: Schema.optional(Schema.NullOr(Schema.String)),
    AllowedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockNoneReferrer: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BlockedIps: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    EnableGeoZoneUS: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneEU: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneASIA: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneSA: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneAF: Schema.optional(Schema.NullOr(Schema.Boolean)),
    IpFamilyPolicy: Schema.optional(Schema.NullOr(Schema.Union(IpFamilyPolicy))),
    BlockRootPathAccess: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BlockPostRequests: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableQueryStringOrdering: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableWebpVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableAvifVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableMobileVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCountryCodeVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCountryStateCodeVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableHostnameVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCacheSlice: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ZoneSecurityEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ZoneSecurityIncludeHashRemoteIP: Schema.optional(Schema.NullOr(Schema.Boolean)),
    IgnoreQueryStrings: Schema.optional(Schema.NullOr(Schema.Boolean)),
    MonthlyBandwidthLimit: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    AccessControlOriginHeaderExtensions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    EnableAccessControlOriginHeader: Schema.optional(Schema.NullOr(Schema.Boolean)),
    DisableCookies: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BudgetRedirectedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    CacheControlMaxAgeOverride: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    CacheControlPublicMaxAgeOverride: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    CacheControlBrowserMaxAgeOverride: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    AddHostHeader: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AddCanonicalHeader: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableLogging: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LoggingIPAnonymizationEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    PermaCacheStorageZoneId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    PermaCacheType: Schema.optional(Schema.NullOr(Schema.Union(PermaCacheType))),
    AWSSigningEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AWSSigningKey: Schema.optional(Schema.NullOr(Schema.String)),
    AWSSigningRegionName: Schema.optional(Schema.NullOr(Schema.String)),
    AWSSigningSecret: Schema.optional(Schema.NullOr(Schema.String)),
    EnableOriginShield: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginShieldZoneCode: Schema.optional(Schema.NullOr(Schema.String)),
    EnableTLS1: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTLS1_1: Schema.optional(Schema.NullOr(Schema.Boolean)),
    TlsSecurityLevel: Schema.optional(Schema.NullOr(Schema.Union(TlsSecurityLevelType))),
    CacheErrorResponses: Schema.optional(Schema.NullOr(Schema.Boolean)),
    VerifyOriginSSL: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LogForwardingEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LogForwardingHostname: Schema.optional(Schema.NullOr(Schema.String)),
    LogForwardingPort: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    LogForwardingToken: Schema.optional(Schema.NullOr(Schema.String)),
    LogForwardingProtocol: Schema.optional(Schema.NullOr(Schema.Union(PullZoneLogForwarderProtocolType))),
    LoggingSaveToStorage: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LoggingStorageZoneId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    FollowRedirects: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ConnectionLimitPerIPCount: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    RequestLimit: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    LimitRateAfter: Schema.optional(Schema.NullOr(Schema.Number)),
    LimitRatePerSecond: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    BurstSize: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    ErrorPageEnableCustomCode: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ErrorPageCustomCode: Schema.optional(Schema.NullOr(Schema.String)),
    ErrorPageEnableStatuspageWidget: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ErrorPageStatuspageCode: Schema.optional(Schema.NullOr(Schema.String)),
    ErrorPageWhitelabel: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerTunnelEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerTunnelActiveProbingEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerDesktopMaxWidth: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OptimizerMobileMaxWidth: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OptimizerImageQuality: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OptimizerMobileImageQuality: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OptimizerEnableWebP: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerPrerenderHtml: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerHtmlToMarkdown: Schema.optional(Schema.NullOr(Schema.Union(OptimizerHtmlToMarkdownType))),
    OptimizerLlmsTxt: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerEnableManipulationEngine: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerMinifyCSS: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerMinifyJavaScript: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerWatermarkEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerWatermarkUrl: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerWatermarkPosition: Schema.optional(Schema.NullOr(Schema.Union(OptimizerWatermarkPosition))),
    OptimizerWatermarkOffset: Schema.optional(Schema.NullOr(Schema.Number)),
    OptimizerWatermarkMinImageSize: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OptimizerAutomaticOptimizationEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerClasses: Schema.optional(Schema.NullOr(Schema.Array(PullZoneOptimizerClassModel))),
    OptimizerForceClasses: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerStaticHtmlEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerStaticHtmlWordPressPath: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerStaticHtmlWordPressBypassCookie: Schema.optional(Schema.NullOr(Schema.String)),
    Type: Schema.optional(Schema.NullOr(Schema.Union(PullZoneType))),
    OriginRetries: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OriginConnectTimeout: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OriginResponseTimeout: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    UseStaleWhileUpdating: Schema.optional(Schema.NullOr(Schema.Boolean)),
    UseStaleWhileOffline: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginRetry5XXResponses: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginRetryConnectionTimeout: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginRetryResponseTimeout: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginRetryDelay: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    DnsOriginPort: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    DnsOriginScheme: Schema.optional(Schema.NullOr(Schema.String)),
    QueryStringVaryParameters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    OriginShieldEnableConcurrencyLimit: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginShieldMaxConcurrentRequests: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    EnableCookieVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    CookieVaryParameters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    EnableSafeHop: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginShieldQueueMaxWaitTime: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OriginShieldMaxQueuedRequests: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    UseBackgroundUpdate: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableAutoSSL: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LogAnonymizationType: Schema.optional(Schema.NullOr(Schema.Union(LogAnonymizationType))),
    StorageZoneId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    EdgeScriptId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    MiddlewareScriptId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    EdgeScriptExecutionPhase: Schema.optional(Schema.NullOr(Schema.Union(ExecutionPhase))),
    OriginType: Schema.optional(Schema.NullOr(Schema.Union(PullZoneOriginType))),
    MagicContainersAppId: Schema.optional(Schema.NullOr(Schema.String)),
    MagicContainersEndpointId: Schema.optional(Schema.NullOr(Schema.String)),
    LogFormat: Schema.optional(Schema.NullOr(Schema.Union(PullZoneLogFormat))),
    LogForwardingFormat: Schema.optional(Schema.NullOr(Schema.Union(PullZoneLogFormat))),
    ShieldDDosProtectionType: Schema.optional(Schema.NullOr(Schema.Union(ShieldDDosProtectionType))),
    ShieldDDosProtectionEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginHostHeader: Schema.optional(Schema.NullOr(Schema.String)),
    EnableSmartCache: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableRequestCoalescing: Schema.optional(Schema.NullOr(Schema.Boolean)),
    RequestCoalescingTimeout: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    DisableLetsEncrypt: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableBunnyImageAi: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BunnyAiImageBlueprints: Schema.optional(Schema.NullOr(Schema.Array(BunnyAiImageBlueprintModel))),
    PreloadingScreenEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    PreloadingScreenCode: Schema.optional(Schema.NullOr(Schema.String)),
    PreloadingScreenLogoUrl: Schema.optional(Schema.NullOr(Schema.String)),
    PreloadingScreenShowOnFirstVisit: Schema.optional(Schema.Boolean),
    PreloadingScreenTheme: Schema.optional(Schema.NullOr(Schema.Union(PreloadingScreenTheme))),
    PreloadingScreenCodeEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    PreloadingScreenDelay: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    RoutingFilters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    StickySessionType: Schema.optional(Schema.NullOr(Schema.Union(StickySessionType))),
    StickySessionCookieName: Schema.optional(Schema.NullOr(Schema.String)),
    StickySessionClientHeaders: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerEnableUpscaling: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableWebSockets: Schema.optional(Schema.NullOr(Schema.Boolean)),
    MaxWebSocketConnections: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    CacheKeyHeaders: Schema.optional(Schema.NullOr(Schema.String)),
    LoadBalancerId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Name: Schema.String
  });

export type PullZoneAddModel = typeof PullZoneAddModel.Type;

export const PullZoneCountModel = Schema.Struct({
    Count: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type PullZoneCountModel = typeof PullZoneCountModel.Type;

export const PullZonePurgeModel = Schema.Struct({
    CacheTag: Schema.optional(Schema.NullOr(Schema.String))
  });

export type PullZonePurgeModel = typeof PullZonePurgeModel.Type;

export const PullZoneSettingsModel = Schema.Struct({
    OriginUrl: Schema.optional(Schema.NullOr(Schema.String)),
    AllowedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockNoneReferrer: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BlockedIps: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    EnableGeoZoneUS: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneEU: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneASIA: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneSA: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneAF: Schema.optional(Schema.NullOr(Schema.Boolean)),
    IpFamilyPolicy: Schema.optional(Schema.NullOr(Schema.Union(IpFamilyPolicy))),
    BlockRootPathAccess: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BlockPostRequests: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableQueryStringOrdering: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableWebpVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableAvifVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableMobileVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCountryCodeVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCountryStateCodeVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableHostnameVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCacheSlice: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ZoneSecurityEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ZoneSecurityIncludeHashRemoteIP: Schema.optional(Schema.NullOr(Schema.Boolean)),
    IgnoreQueryStrings: Schema.optional(Schema.NullOr(Schema.Boolean)),
    MonthlyBandwidthLimit: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    AccessControlOriginHeaderExtensions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    EnableAccessControlOriginHeader: Schema.optional(Schema.NullOr(Schema.Boolean)),
    DisableCookies: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BudgetRedirectedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    CacheControlMaxAgeOverride: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    CacheControlPublicMaxAgeOverride: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    CacheControlBrowserMaxAgeOverride: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    AddHostHeader: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AddCanonicalHeader: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableLogging: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LoggingIPAnonymizationEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    PermaCacheStorageZoneId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    PermaCacheType: Schema.optional(Schema.NullOr(Schema.Union(PermaCacheType))),
    AWSSigningEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AWSSigningKey: Schema.optional(Schema.NullOr(Schema.String)),
    AWSSigningRegionName: Schema.optional(Schema.NullOr(Schema.String)),
    AWSSigningSecret: Schema.optional(Schema.NullOr(Schema.String)),
    EnableOriginShield: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginShieldZoneCode: Schema.optional(Schema.NullOr(Schema.String)),
    EnableTLS1: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTLS1_1: Schema.optional(Schema.NullOr(Schema.Boolean)),
    TlsSecurityLevel: Schema.optional(Schema.NullOr(Schema.Union(TlsSecurityLevelType))),
    CacheErrorResponses: Schema.optional(Schema.NullOr(Schema.Boolean)),
    VerifyOriginSSL: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LogForwardingEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LogForwardingHostname: Schema.optional(Schema.NullOr(Schema.String)),
    LogForwardingPort: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    LogForwardingToken: Schema.optional(Schema.NullOr(Schema.String)),
    LogForwardingProtocol: Schema.optional(Schema.NullOr(Schema.Union(PullZoneLogForwarderProtocolType))),
    LoggingSaveToStorage: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LoggingStorageZoneId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    FollowRedirects: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ConnectionLimitPerIPCount: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    RequestLimit: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    LimitRateAfter: Schema.optional(Schema.NullOr(Schema.Number)),
    LimitRatePerSecond: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    BurstSize: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    ErrorPageEnableCustomCode: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ErrorPageCustomCode: Schema.optional(Schema.NullOr(Schema.String)),
    ErrorPageEnableStatuspageWidget: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ErrorPageStatuspageCode: Schema.optional(Schema.NullOr(Schema.String)),
    ErrorPageWhitelabel: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerTunnelEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerTunnelActiveProbingEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerDesktopMaxWidth: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OptimizerMobileMaxWidth: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OptimizerImageQuality: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OptimizerMobileImageQuality: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OptimizerEnableWebP: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerPrerenderHtml: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerHtmlToMarkdown: Schema.optional(Schema.NullOr(Schema.Union(OptimizerHtmlToMarkdownType))),
    OptimizerLlmsTxt: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerEnableManipulationEngine: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerMinifyCSS: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerMinifyJavaScript: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerWatermarkEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerWatermarkUrl: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerWatermarkPosition: Schema.optional(Schema.NullOr(Schema.Union(OptimizerWatermarkPosition))),
    OptimizerWatermarkOffset: Schema.optional(Schema.NullOr(Schema.Number)),
    OptimizerWatermarkMinImageSize: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OptimizerAutomaticOptimizationEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerClasses: Schema.optional(Schema.NullOr(Schema.Array(PullZoneOptimizerClassModel))),
    OptimizerForceClasses: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerStaticHtmlEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerStaticHtmlWordPressPath: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerStaticHtmlWordPressBypassCookie: Schema.optional(Schema.NullOr(Schema.String)),
    Type: Schema.optional(Schema.NullOr(Schema.Union(PullZoneType))),
    OriginRetries: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OriginConnectTimeout: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OriginResponseTimeout: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    UseStaleWhileUpdating: Schema.optional(Schema.NullOr(Schema.Boolean)),
    UseStaleWhileOffline: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginRetry5XXResponses: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginRetryConnectionTimeout: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginRetryResponseTimeout: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginRetryDelay: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    DnsOriginPort: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    DnsOriginScheme: Schema.optional(Schema.NullOr(Schema.String)),
    QueryStringVaryParameters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    OriginShieldEnableConcurrencyLimit: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginShieldMaxConcurrentRequests: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    EnableCookieVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    CookieVaryParameters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    EnableSafeHop: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginShieldQueueMaxWaitTime: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    OriginShieldMaxQueuedRequests: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    UseBackgroundUpdate: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableAutoSSL: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LogAnonymizationType: Schema.optional(Schema.NullOr(Schema.Union(LogAnonymizationType))),
    StorageZoneId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    EdgeScriptId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    MiddlewareScriptId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    EdgeScriptExecutionPhase: Schema.optional(Schema.NullOr(Schema.Union(ExecutionPhase))),
    OriginType: Schema.optional(Schema.NullOr(Schema.Union(PullZoneOriginType))),
    MagicContainersAppId: Schema.optional(Schema.NullOr(Schema.String)),
    MagicContainersEndpointId: Schema.optional(Schema.NullOr(Schema.String)),
    LogFormat: Schema.optional(Schema.NullOr(Schema.Union(PullZoneLogFormat))),
    LogForwardingFormat: Schema.optional(Schema.NullOr(Schema.Union(PullZoneLogFormat))),
    ShieldDDosProtectionType: Schema.optional(Schema.NullOr(Schema.Union(ShieldDDosProtectionType))),
    ShieldDDosProtectionEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginHostHeader: Schema.optional(Schema.NullOr(Schema.String)),
    EnableSmartCache: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableRequestCoalescing: Schema.optional(Schema.NullOr(Schema.Boolean)),
    RequestCoalescingTimeout: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    DisableLetsEncrypt: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableBunnyImageAi: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BunnyAiImageBlueprints: Schema.optional(Schema.NullOr(Schema.Array(BunnyAiImageBlueprintModel))),
    PreloadingScreenEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    PreloadingScreenCode: Schema.optional(Schema.NullOr(Schema.String)),
    PreloadingScreenLogoUrl: Schema.optional(Schema.NullOr(Schema.String)),
    PreloadingScreenShowOnFirstVisit: Schema.optional(Schema.Boolean),
    PreloadingScreenTheme: Schema.optional(Schema.NullOr(Schema.Union(PreloadingScreenTheme))),
    PreloadingScreenCodeEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    PreloadingScreenDelay: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    RoutingFilters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    StickySessionType: Schema.optional(Schema.NullOr(Schema.Union(StickySessionType))),
    StickySessionCookieName: Schema.optional(Schema.NullOr(Schema.String)),
    StickySessionClientHeaders: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerEnableUpscaling: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableWebSockets: Schema.optional(Schema.NullOr(Schema.Boolean)),
    MaxWebSocketConnections: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    CacheKeyHeaders: Schema.optional(Schema.NullOr(Schema.String)),
    LoadBalancerId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int())))
  });

export type PullZoneSettingsModel = typeof PullZoneSettingsModel.Type;

export const RegionModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    PricePerGigabyte: Schema.optional(Schema.Number),
    RegionCode: Schema.optional(Schema.NullOr(Schema.String)),
    ContinentCode: Schema.optional(Schema.NullOr(Schema.String)),
    CountryCode: Schema.optional(Schema.NullOr(Schema.String)),
    Latitude: Schema.optional(Schema.Number),
    Longitude: Schema.optional(Schema.Number),
    AllowLatencyRouting: Schema.optional(Schema.Boolean)
  });

export type RegionModel = typeof RegionModel.Type;

export const RemoveAllowedReferrerRequestModel = Schema.Struct({
    Hostname: Schema.String
  });

export type RemoveAllowedReferrerRequestModel = typeof RemoveAllowedReferrerRequestModel.Type;

export const RemoveBlockedIpRequestModel = Schema.Struct({
    BlockedIp: Schema.String
  });

export type RemoveBlockedIpRequestModel = typeof RemoveBlockedIpRequestModel.Type;

export const RemoveBlockedReferrerRequestModel = Schema.Struct({
    Hostname: Schema.String
  });

export type RemoveBlockedReferrerRequestModel = typeof RemoveBlockedReferrerRequestModel.Type;

export const RemoveCertificateRequestModel = Schema.Struct({
    Hostname: Schema.String
  });

export type RemoveCertificateRequestModel = typeof RemoveCertificateRequestModel.Type;

export const RemoveHostnameRequestModel = Schema.Struct({
    Hostname: Schema.String
  });

export type RemoveHostnameRequestModel = typeof RemoveHostnameRequestModel.Type;

export const ResetPullZoneSecurityKeyModel = Schema.Struct({
    SecurityKey: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ResetPullZoneSecurityKeyModel = typeof ResetPullZoneSecurityKeyModel.Type;

export const ResolvedDnsZoneModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Domain: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ResolvedDnsZoneModel = typeof ResolvedDnsZoneModel.Type;

export const SafeHopStatisticsModel = Schema.Struct({
    RequestsRetriedChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    RequestsSavedChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    TotalRequestsRetried: Schema.optional(Schema.Number),
    TotalRequestsSaved: Schema.optional(Schema.Number)
  });

export type SafeHopStatisticsModel = typeof SafeHopStatisticsModel.Type;

export const ScopedPermissionInfo = Schema.Struct({
    WildcardOnly: Schema.optional(Schema.Boolean)
  });

export type ScopedPermissionInfo = typeof ScopedPermissionInfo.Type;

export const ScopedResourceTypeInfo = Schema.Struct({
    DisplayName: Schema.optional(Schema.NullOr(Schema.String)),
    Description: Schema.optional(Schema.NullOr(Schema.String)),
    Permissions: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: ScopedPermissionInfo })))
  });

export type ScopedResourceTypeInfo = typeof ScopedResourceTypeInfo.Type;

export const SearchResultItemModel = Schema.Struct({
    Type: Schema.optional(Schema.NullOr(Schema.String)),
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Name: Schema.optional(Schema.NullOr(Schema.String))
  });

export type SearchResultItemModel = typeof SearchResultItemModel.Type;

export const SearchResultsModel = Schema.Struct({
    Query: Schema.optional(Schema.NullOr(Schema.String)),
    Total: Schema.optional(Schema.Number.pipe(Schema.int())),
    From: Schema.optional(Schema.Number.pipe(Schema.int())),
    Size: Schema.optional(Schema.Number.pipe(Schema.int())),
    SearchResults: Schema.optional(Schema.NullOr(Schema.Array(SearchResultItemModel)))
  });

export type SearchResultsModel = typeof SearchResultsModel.Type;

export const StatisticsModel = Schema.Struct({
    TotalBandwidthUsed: Schema.optional(Schema.Number.pipe(Schema.int())),
    TotalOriginTraffic: Schema.optional(Schema.Number.pipe(Schema.int())),
    AverageOriginResponseTime: Schema.optional(Schema.Number.pipe(Schema.int())),
    OriginResponseTimeChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    TotalRequestsServed: Schema.optional(Schema.Number.pipe(Schema.int())),
    CacheHitRate: Schema.optional(Schema.Number),
    BandwidthUsedChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    BandwidthCachedChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    CacheHitRateChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    RequestsServedChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    PullRequestsPulledChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    OriginShieldBandwidthUsedChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    OriginShieldInternalBandwidthUsedChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    OriginTrafficChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    UserBalanceHistoryChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    GeoTrafficDistribution: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    Error3xxChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    Error4xxChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number }))),
    Error5xxChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number })))
  });

export type StatisticsModel = typeof StatisticsModel.Type;

export const StorageRegionModel = Schema.Struct({
    Code: Schema.optional(Schema.NullOr(Schema.String)),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Continent: Schema.optional(Schema.NullOr(Schema.String)),
    Latitude: Schema.optional(Schema.Number),
    Longitude: Schema.optional(Schema.Number),
    PricePerGigabyte: Schema.optional(Schema.Number),
    Tier: Schema.optional(Schema.Number.pipe(Schema.int())),
    IsMainRegionSupported: Schema.optional(Schema.Boolean),
    IsS3Supported: Schema.optional(Schema.Boolean),
    Endpoint: Schema.optional(Schema.NullOr(Schema.String)),
    S3Endpoint: Schema.optional(Schema.NullOr(Schema.String))
  });

export type StorageRegionModel = typeof StorageRegionModel.Type;

export const StorageZoneEgressStatisticsModel = Schema.Struct({
    HttpEgressChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    S3EgressChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    S3PresignedEgressChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    FtpEgressChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    SftpEgressChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    TotalEgressChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    HttpEgressTotal: Schema.optional(Schema.Number.pipe(Schema.int())),
    S3EgressTotal: Schema.optional(Schema.Number.pipe(Schema.int())),
    S3PresignedEgressTotal: Schema.optional(Schema.Number.pipe(Schema.int())),
    FtpEgressTotal: Schema.optional(Schema.Number.pipe(Schema.int())),
    SftpEgressTotal: Schema.optional(Schema.Number.pipe(Schema.int())),
    TotalEgress: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type StorageZoneEgressStatisticsModel = typeof StorageZoneEgressStatisticsModel.Type;

export const StorageZoneModelAdd = Schema.Struct({
    FtpEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    SftpEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    Name: Schema.String,
    Region: Schema.String,
    ReplicationRegions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    ZoneTier: Schema.optional(Schema.Union(StorageZoneTier)),
    StorageZoneType: Schema.optional(Schema.Union(StorageZoneS3Type))
  });

export type StorageZoneModelAdd = typeof StorageZoneModelAdd.Type;

export const StorageZoneSettingsModel = Schema.Struct({
    FtpEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    SftpEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ReplicationZones: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    OriginUrl: Schema.optional(Schema.NullOr(Schema.String)),
    Custom404FilePath: Schema.optional(Schema.NullOr(Schema.String)),
    Rewrite404To200: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type StorageZoneSettingsModel = typeof StorageZoneSettingsModel.Type;

export const StorageZoneStatisticsModel = Schema.Struct({
    StorageUsedChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) }))),
    FileCountChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) })))
  });

export type StorageZoneStatisticsModel = typeof StorageZoneStatisticsModel.Type;

export const ToggleRequestModel = Schema.Struct({
    Id: Schema.optional(Schema.Number.pipe(Schema.int())),
    Value: Schema.optional(Schema.Boolean)
  });

export type ToggleRequestModel = typeof ToggleRequestModel.Type;

export const TriggerDnsZoneRecordScanRequest = Schema.Struct({
    ZoneId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Domain: Schema.optional(Schema.NullOr(Schema.String))
  });

export type TriggerDnsZoneRecordScanRequest = typeof TriggerDnsZoneRecordScanRequest.Type;

export const UpdateDnsRecordModel = Schema.Struct({
    Type: Schema.optional(Schema.NullOr(Schema.Union(DnsRecordTypes))),
    Ttl: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Value: Schema.optional(Schema.NullOr(Schema.String)),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Weight: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Priority: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Flags: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Tag: Schema.optional(Schema.NullOr(Schema.String)),
    Port: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    PullZoneId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    ScriptId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Accelerated: Schema.optional(Schema.NullOr(Schema.Boolean)),
    MonitorType: Schema.optional(Schema.NullOr(Schema.Union(DnsMonitoringType))),
    GeolocationLatitude: Schema.optional(Schema.NullOr(Schema.Number)),
    GeolocationLongitude: Schema.optional(Schema.NullOr(Schema.Number)),
    LatencyZone: Schema.optional(Schema.NullOr(Schema.String)),
    SmartRoutingType: Schema.optional(Schema.NullOr(Schema.Union(DnsSmartRoutingType))),
    Disabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnviromentalVariables: Schema.optional(Schema.NullOr(Schema.Array(DnsRecordEnviromentalVariableModel))),
    Comment: Schema.optional(Schema.NullOr(Schema.String)),
    AutoSslIssuance: Schema.optional(Schema.NullOr(Schema.Boolean)),
    Id: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type UpdateDnsRecordModel = typeof UpdateDnsRecordModel.Type;

export const UpdateDnsZoneModel = Schema.Struct({
    CustomNameserversEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    Nameserver1: Schema.optional(Schema.NullOr(Schema.String)),
    Nameserver2: Schema.optional(Schema.NullOr(Schema.String)),
    SoaEmail: Schema.optional(Schema.NullOr(Schema.String)),
    LoggingEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LogAnonymizationType: Schema.optional(Schema.NullOr(Schema.Union(LogAnonymizationType))),
    CertificateKeyType: Schema.optional(Schema.NullOr(Schema.Union(PrivateKeyType))),
    LoggingIPAnonymizationEnabled: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type UpdateDnsZoneModel = typeof UpdateDnsZoneModel.Type;

export const VideoGeoBlockingUpdateModel = Schema.Struct({
    Enabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AllowedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String)))
  });

export type VideoGeoBlockingUpdateModel = typeof VideoGeoBlockingUpdateModel.Type;

export const VideoLibraryCreateModel = Schema.Struct({
    Name: Schema.String,
    ReplicationRegions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    PlayerVersion: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    EncodingTier: Schema.optional(Schema.NullOr(Schema.Union(EncodingTier))),
    JitEncodingEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OutputCodecs: Schema.optional(Schema.NullOr(Schema.String)),
    EnabledResolutions: Schema.optional(Schema.NullOr(Schema.String)),
    BlockNoneReferrer: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableMP4Fallback: Schema.optional(Schema.NullOr(Schema.Boolean)),
    KeepOriginalFiles: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AllowDirectPlay: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableMultiAudioTrackSupport: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribing: Schema.optional(Schema.NullOr(Schema.Boolean)),
    TranscribingCaptionLanguages: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    EnableTranscribingTitleGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribingDescriptionGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribingChaptersGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribingMomentsGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AllowEarlyPlay: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type VideoLibraryCreateModel = typeof VideoLibraryCreateModel.Type;

export const VideoLibraryDrmStatisticsModel = Schema.Struct({
    TotalLicensesIssued: Schema.optional(Schema.Number.pipe(Schema.int())),
    LicensesIssuedChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number })))
  });

export type VideoLibraryDrmStatisticsModel = typeof VideoLibraryDrmStatisticsModel.Type;

export const VideoLibraryLanguage = Schema.Struct({
    ShortCode: Schema.optional(Schema.NullOr(Schema.String)),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    SupportPlayerTranslation: Schema.optional(Schema.Boolean),
    SupportTranscribing: Schema.optional(Schema.Boolean),
    TranscribingAccuracy: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type VideoLibraryLanguage = typeof VideoLibraryLanguage.Type;

export const VideoLibraryTranscriptionStatisticsModel = Schema.Struct({
    TotalTranscriptionSeconds: Schema.optional(Schema.Number.pipe(Schema.int())),
    TranscriptionSecondsChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Number })))
  });

export type VideoLibraryTranscriptionStatisticsModel = typeof VideoLibraryTranscriptionStatisticsModel.Type;

export const VideoLibraryUpdateModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    CustomHTML: Schema.optional(Schema.NullOr(Schema.String)),
    PlayerKeyColor: Schema.optional(Schema.NullOr(Schema.String)),
    EnableTokenAuthentication: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTokenIPVerification: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ResetToken: Schema.optional(Schema.NullOr(Schema.Boolean)),
    WatermarkPositionLeft: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    WatermarkPositionTop: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    WatermarkWidth: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    WatermarkHeight: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    EnabledResolutions: Schema.optional(Schema.NullOr(Schema.String)),
    ViAiPublisherId: Schema.optional(Schema.NullOr(Schema.String)),
    VastTagUrl: Schema.optional(Schema.NullOr(Schema.String)),
    WebhookUrl: Schema.optional(Schema.NullOr(Schema.String)),
    CaptionsFontSize: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    CaptionsFontColor: Schema.optional(Schema.NullOr(Schema.String)),
    CaptionsBackground: Schema.optional(Schema.NullOr(Schema.String)),
    UILanguage: Schema.optional(Schema.NullOr(Schema.String)),
    AllowEarlyPlay: Schema.optional(Schema.NullOr(Schema.Boolean)),
    PlayerTokenAuthenticationEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BlockNoneReferrer: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableMP4Fallback: Schema.optional(Schema.NullOr(Schema.Boolean)),
    KeepOriginalFiles: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AllowDirectPlay: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableDRM: Schema.optional(Schema.NullOr(Schema.Boolean)),
    DrmVersion: Schema.optional(Schema.NullOr(Schema.Union(DrmVersion))),
    Controls: Schema.optional(Schema.NullOr(Schema.String)),
    PlaybackSpeeds: Schema.optional(Schema.NullOr(Schema.String)),
    Bitrate240p: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Bitrate360p: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Bitrate480p: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Bitrate720p: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Bitrate1080p: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Bitrate1440p: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    Bitrate2160p: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    ShowHeatmap: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableContentTagging: Schema.optional(Schema.NullOr(Schema.Boolean)),
    FontFamily: Schema.optional(Schema.NullOr(Schema.String)),
    EnableTranscribing: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribingTitleGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribingDescriptionGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribingChaptersGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribingMomentsGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    TranscribingCaptionLanguages: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    EnableCaptionsInPlaylist: Schema.optional(Schema.NullOr(Schema.Boolean)),
    RememberPlayerPosition: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableMultiAudioTrackSupport: Schema.optional(Schema.NullOr(Schema.Boolean)),
    UseSeparateAudioStream: Schema.optional(Schema.NullOr(Schema.Boolean)),
    JitEncodingEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EncodingTier: Schema.optional(Schema.NullOr(Schema.Union(EncodingTier))),
    OutputCodecs: Schema.optional(Schema.NullOr(Schema.String)),
    AppleFairPlayDrm: Schema.optional(Schema.NullOr(Schema.Union(AppleFairPlayDrmUpdateModel))),
    GoogleWidevineDrm: Schema.optional(Schema.NullOr(Schema.Union(GoogleWidevineDrmUpdateModel))),
    PlayerVersion: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    RemoveMetadataFromFallbackVideos: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ScaleVideoUsingBothDimensions: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ExposeOriginals: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ExposeVideoMetadata: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCompactControls: Schema.optional(Schema.NullOr(Schema.Boolean)),
    GeoBlocking: Schema.optional(Schema.NullOr(Schema.Union(VideoGeoBlockingUpdateModel)))
  });

export type VideoLibraryUpdateModel = typeof VideoLibraryUpdateModel.Type;

export const ZoneAvailabilityRequestModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ZoneAvailabilityRequestModel = typeof ZoneAvailabilityRequestModel.Type;
