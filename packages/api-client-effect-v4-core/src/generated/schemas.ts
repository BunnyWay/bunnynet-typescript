import { Schema } from "effect";

export const AcceleratedStatus = Schema.Literals([0, 1, 2, 3, 4]);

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
    Certificate: Schema.String,
    CertificateKey: Schema.String,
    Hostname: Schema.String
  });

export type AddCertificateRequestModel = typeof AddCertificateRequestModel.Type;

export const DnsMonitoringType = Schema.Literals([0, 1, 2, 3]);

export type DnsMonitoringType = typeof DnsMonitoringType.Type;

export const DnsRecordEnviromentalVariableModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Value: Schema.optional(Schema.NullOr(Schema.String))
  });

export type DnsRecordEnviromentalVariableModel = typeof DnsRecordEnviromentalVariableModel.Type;

export const DnsRecordTypes = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);

export type DnsRecordTypes = typeof DnsRecordTypes.Type;

export const DnsSmartRoutingType = Schema.Literals([0, 1, 2]);

export type DnsSmartRoutingType = typeof DnsSmartRoutingType.Type;

export const AddDnsRecordModel = Schema.Struct({
    Accelerated: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AutoSslIssuance: Schema.optional(Schema.NullOr(Schema.Boolean)),
    Comment: Schema.optional(Schema.NullOr(Schema.String)),
    Disabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnviromentalVariables: Schema.optional(Schema.NullOr(Schema.Array(DnsRecordEnviromentalVariableModel))),
    Flags: Schema.optional(Schema.NullOr(Schema.Int)),
    GeolocationLatitude: Schema.optional(Schema.NullOr(Schema.Number)),
    GeolocationLongitude: Schema.optional(Schema.NullOr(Schema.Number)),
    LatencyZone: Schema.optional(Schema.NullOr(Schema.String)),
    MonitorType: Schema.optional(Schema.NullOr(Schema.Union([DnsMonitoringType]))),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Port: Schema.optional(Schema.NullOr(Schema.Int)),
    Priority: Schema.optional(Schema.NullOr(Schema.Int)),
    PullZoneId: Schema.optional(Schema.NullOr(Schema.Int)),
    ScriptId: Schema.optional(Schema.NullOr(Schema.Int)),
    SmartRoutingType: Schema.optional(Schema.NullOr(Schema.Union([DnsSmartRoutingType]))),
    Tag: Schema.optional(Schema.NullOr(Schema.String)),
    Ttl: Schema.optional(Schema.NullOr(Schema.Int)),
    Type: Schema.optional(Schema.NullOr(Schema.Union([DnsRecordTypes]))),
    Value: Schema.optional(Schema.NullOr(Schema.String)),
    Weight: Schema.optional(Schema.NullOr(Schema.Int))
  });

export type AddDnsRecordModel = typeof AddDnsRecordModel.Type;

export const AddHostnameRequestModel = Schema.Struct({
    Hostname: Schema.String
  });

export type AddHostnameRequestModel = typeof AddHostnameRequestModel.Type;

export const ApiErrorData = Schema.Struct({
    ErrorKey: Schema.optional(Schema.NullOr(Schema.String)),
    Field: Schema.optional(Schema.NullOr(Schema.String)),
    Message: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ApiErrorData = typeof ApiErrorData.Type;

export const ApiKeyModel = Schema.Struct({
    Id: Schema.optional(Schema.Int),
    Key: Schema.optional(Schema.NullOr(Schema.String)),
    Roles: Schema.optional(Schema.NullOr(Schema.Array(Schema.String)))
  });

export type ApiKeyModel = typeof ApiKeyModel.Type;

export const AppleFairPlayDrm = Schema.Struct({
    CertificateExpirationDate: Schema.optional(Schema.NullOr(Schema.DateFromString)),
    CertificateId: Schema.optional(Schema.NullOr(Schema.Int)),
    Enabled: Schema.optional(Schema.Boolean),
    Provider: Schema.optional(Schema.NullOr(Schema.String))
  });

export type AppleFairPlayDrm = typeof AppleFairPlayDrm.Type;

export const AppleFairPlayDrmUpdateModel = Schema.Struct({
    Enabled: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type AppleFairPlayDrmUpdateModel = typeof AppleFairPlayDrmUpdateModel.Type;

export const AppliedPricingType = Schema.Literals([0, 1, 2]);

export type AppliedPricingType = typeof AppliedPricingType.Type;

export const BillingAffiliateDetailsModel = Schema.Struct({
    AffiliateBalance: Schema.optional(Schema.Number),
    AffiliateClicksChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    AffiliateConversionsChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    AffiliateSignupsChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    AffiliateUrl: Schema.optional(Schema.NullOr(Schema.String)),
    ClaimBonusPercentage: Schema.optional(Schema.Number),
    MinimumPayoutAmount: Schema.optional(Schema.Number)
  });

export type BillingAffiliateDetailsModel = typeof BillingAffiliateDetailsModel.Type;

export const BillingRecordType = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]);

export type BillingRecordType = typeof BillingRecordType.Type;

export const BillingRecordModel = Schema.Struct({
    Amount: Schema.optional(Schema.Number),
    DetailedDocumentDownloadUrl: Schema.optional(Schema.NullOr(Schema.String)),
    DocumentDownloadUrl: Schema.optional(Schema.NullOr(Schema.String)),
    Id: Schema.optional(Schema.Int),
    InvoiceAvailable: Schema.optional(Schema.Boolean),
    Payer: Schema.optional(Schema.NullOr(Schema.String)),
    PaymentId: Schema.optional(Schema.NullOr(Schema.String)),
    Timestamp: Schema.optional(Schema.DateFromString),
    Type: Schema.optional(Schema.Union([BillingRecordType]))
  });

export type BillingRecordModel = typeof BillingRecordModel.Type;

export const BillingSavedPaymentMethod = Schema.Struct({
    Email: Schema.optional(Schema.NullOr(Schema.String)),
    ExpirationDate: Schema.optional(Schema.NullOr(Schema.String)),
    ImageUrl: Schema.optional(Schema.NullOr(Schema.String)),
    LastFour: Schema.optional(Schema.NullOr(Schema.String)),
    Token: Schema.optional(Schema.NullOr(Schema.String))
  });

export type BillingSavedPaymentMethod = typeof BillingSavedPaymentMethod.Type;

export const UsageBreakdown = Schema.Struct({
    MeasuringUnit: Schema.optional(Schema.NullOr(Schema.String)),
    TotalUnits: Schema.optional(Schema.Int),
    Usage: Schema.optional(Schema.Number)
  });

export type UsageBreakdown = typeof UsageBreakdown.Type;

export const BillingModel = Schema.Struct({
    AfricaDiscount: Schema.optional(Schema.Int),
    AsiaOceaniaDiscount: Schema.optional(Schema.Int),
    AutomaticPaymentAmount: Schema.optional(Schema.Number),
    AutomaticPaymentCardType: Schema.optional(Schema.NullOr(Schema.String)),
    AutomaticPaymentFailureCount: Schema.optional(Schema.Int),
    AutomaticPaymentIdentifier: Schema.optional(Schema.NullOr(Schema.String)),
    AutomaticPaymentImageUrl: Schema.optional(Schema.NullOr(Schema.String)),
    AutomaticRechargeEnabled: Schema.optional(Schema.Boolean),
    AutomaticRechargeTreshold: Schema.optional(Schema.Number),
    AvailableBalance: Schema.optional(Schema.Number),
    Balance: Schema.optional(Schema.Number),
    BillingEnabled: Schema.optional(Schema.Boolean),
    BillingHistoryChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    BillingRecords: Schema.optional(Schema.NullOr(Schema.Array(BillingRecordModel))),
    CouponBalance: Schema.optional(Schema.Number),
    DrmBaseMonthlyPrice: Schema.optional(Schema.Number),
    DrmCostPerLicense: Schema.optional(Schema.NullOr(Schema.Number)),
    EUUSDiscount: Schema.optional(Schema.Int),
    LastRechargeBalance: Schema.optional(Schema.Number),
    MinimumMonthlyCommit: Schema.optional(Schema.Number),
    MonthlyAiGatewayCachedTokens: Schema.optional(Schema.NullOr(Schema.Union([UsageBreakdown]))),
    MonthlyAiGatewayInputTokens: Schema.optional(Schema.NullOr(Schema.Union([UsageBreakdown]))),
    MonthlyAiGatewayOtherCharges: Schema.optional(Schema.NullOr(Schema.Union([UsageBreakdown]))),
    MonthlyAiGatewayOutputTokens: Schema.optional(Schema.NullOr(Schema.Union([UsageBreakdown]))),
    MonthlyBandwidthUsed: Schema.optional(Schema.Int),
    MonthlyChargesAFTraffic: Schema.optional(Schema.Number),
    MonthlyChargesASIATraffic: Schema.optional(Schema.Number),
    MonthlyChargesAiGateway: Schema.optional(Schema.Number),
    MonthlyChargesDB: Schema.optional(Schema.Number),
    MonthlyChargesDNS: Schema.optional(Schema.Number),
    MonthlyChargesDrm: Schema.optional(Schema.Number),
    MonthlyChargesEUTraffic: Schema.optional(Schema.Number),
    MonthlyChargesExtraDnsZones: Schema.optional(Schema.Number),
    MonthlyChargesExtraPullZones: Schema.optional(Schema.Number),
    MonthlyChargesExtraStorageZones: Schema.optional(Schema.Number),
    MonthlyChargesExtraVideoLibraries: Schema.optional(Schema.Number),
    MonthlyChargesLoadBalancer: Schema.optional(Schema.Number),
    MonthlyChargesMagicContainers: Schema.optional(Schema.Number),
    MonthlyChargesOptimizer: Schema.optional(Schema.Number),
    MonthlyChargesPremiumEncoding: Schema.optional(Schema.Number),
    MonthlyChargesSATraffic: Schema.optional(Schema.Number),
    MonthlyChargesScripting: Schema.optional(Schema.Number),
    MonthlyChargesScriptingCpu: Schema.optional(Schema.Number),
    MonthlyChargesScriptingRequests: Schema.optional(Schema.Number),
    MonthlyChargesShield: Schema.optional(Schema.Number),
    MonthlyChargesStorage: Schema.optional(Schema.Number),
    MonthlyChargesTaxes: Schema.optional(Schema.Number),
    MonthlyChargesTranscribe: Schema.optional(Schema.Number),
    MonthlyChargesUSTraffic: Schema.optional(Schema.Number),
    MonthlyChargesWebSockets: Schema.optional(Schema.Number),
    MonthlyCouponUsage: Schema.optional(Schema.Number),
    MonthlyDBReads: Schema.optional(Schema.NullOr(Schema.Union([UsageBreakdown]))),
    MonthlyDBReplica: Schema.optional(Schema.NullOr(Schema.Union([UsageBreakdown]))),
    MonthlyDBStorage: Schema.optional(Schema.NullOr(Schema.Union([UsageBreakdown]))),
    MonthlyDBWrites: Schema.optional(Schema.NullOr(Schema.Union([UsageBreakdown]))),
    MonthlyDRMLicensesIssued: Schema.optional(Schema.Int),
    MonthlyDnsNormalQueriesServed: Schema.optional(Schema.Int),
    MonthlyDnsSmartQueriesServed: Schema.optional(Schema.Int),
    MonthlyMcCpu: Schema.optional(Schema.NullOr(Schema.Union([UsageBreakdown]))),
    MonthlyMcEgressTraffic: Schema.optional(Schema.NullOr(Schema.Union([UsageBreakdown]))),
    MonthlyMcIngressTraffic: Schema.optional(Schema.NullOr(Schema.Union([UsageBreakdown]))),
    MonthlyMcIp: Schema.optional(Schema.NullOr(Schema.Union([UsageBreakdown]))),
    MonthlyMcMemory: Schema.optional(Schema.NullOr(Schema.Union([UsageBreakdown]))),
    MonthlyMcVolumes: Schema.optional(Schema.NullOr(Schema.Union([UsageBreakdown]))),
    MonthlyPremiumEncodingBillableMinutes: Schema.optional(Schema.Int),
    MonthlyScriptingCpuTime: Schema.optional(Schema.Int),
    MonthlyScriptingRequests: Schema.optional(Schema.Int),
    MonthlyTranscriptionMinutes: Schema.optional(Schema.Int),
    NextMonthVATRate: Schema.optional(Schema.Number),
    OptimizerMonthlyPrice: Schema.optional(Schema.Number),
    SavedPaymentMethods: Schema.optional(Schema.NullOr(Schema.Array(BillingSavedPaymentMethod))),
    SouthAmericaDiscount: Schema.optional(Schema.Int),
    ThisMonthCharges: Schema.optional(Schema.Number),
    VATRate: Schema.optional(Schema.Number)
  });

export type BillingModel = typeof BillingModel.Type;

export const BillingSummaryItem = Schema.Struct({
    MonthlyBandwidthUsed: Schema.optional(Schema.Int),
    MonthlyUsage: Schema.optional(Schema.Number),
    PullZoneId: Schema.optional(Schema.Int)
  });

export type BillingSummaryItem = typeof BillingSummaryItem.Type;

export const BunnyAiImageBlueprintModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Properties: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.String)))
  });

export type BunnyAiImageBlueprintModel = typeof BunnyAiImageBlueprintModel.Type;

export const CertificateProvisionType = Schema.Literals([0, 1, 2, 3, 4]);

export type CertificateProvisionType = typeof CertificateProvisionType.Type;

export const CloseAccountRequestModel = Schema.Struct({
    Password: Schema.optional(Schema.NullOr(Schema.String)),
    Reason: Schema.optional(Schema.NullOr(Schema.String))
  });

export type CloseAccountRequestModel = typeof CloseAccountRequestModel.Type;

export const CloseAccountResponseModel = Schema.Struct({
    Message: Schema.optional(Schema.NullOr(Schema.String)),
    Success: Schema.optional(Schema.Boolean)
  });

export type CloseAccountResponseModel = typeof CloseAccountResponseModel.Type;

export const CountryModel = Schema.Struct({
    FlagUrl: Schema.optional(Schema.NullOr(Schema.String)),
    IsEU: Schema.optional(Schema.Boolean),
    IsoCode: Schema.optional(Schema.NullOr(Schema.String)),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    PopList: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    TaxPrefix: Schema.optional(Schema.NullOr(Schema.String)),
    TaxRate: Schema.optional(Schema.Number)
  });

export type CountryModel = typeof CountryModel.Type;

export const DnsMonitoringStatus = Schema.Literals([0, 1, 2]);

export type DnsMonitoringStatus = typeof DnsMonitoringStatus.Type;

export const DnsRecordGeoLocationInfo = Schema.Struct({
    City: Schema.optional(Schema.NullOr(Schema.String)),
    Country: Schema.optional(Schema.NullOr(Schema.String)),
    Latitude: Schema.optional(Schema.Number),
    Longitude: Schema.optional(Schema.Number)
  });

export type DnsRecordGeoLocationInfo = typeof DnsRecordGeoLocationInfo.Type;

export const GeoDnsLocationModel = Schema.Struct({
    ASN: Schema.optional(Schema.Int),
    City: Schema.optional(Schema.NullOr(Schema.String)),
    Country: Schema.optional(Schema.NullOr(Schema.String)),
    CountryCode: Schema.optional(Schema.NullOr(Schema.String)),
    OrganizationName: Schema.optional(Schema.NullOr(Schema.String))
  });

export type GeoDnsLocationModel = typeof GeoDnsLocationModel.Type;

export const DnsRecordModel = Schema.Struct({
    Accelerated: Schema.optional(Schema.Boolean),
    AcceleratedPullZoneId: Schema.optional(Schema.Int),
    AccelerationStatus: Schema.optional(Schema.Union([AcceleratedStatus])),
    AutoSslIssuance: Schema.optional(Schema.Boolean),
    Comment: Schema.optional(Schema.NullOr(Schema.String)),
    Disabled: Schema.optional(Schema.Boolean),
    EnviromentalVariables: Schema.optional(Schema.NullOr(Schema.Array(DnsRecordEnviromentalVariableModel))),
    Flags: Schema.optional(Schema.Int),
    GeolocationInfo: Schema.optional(Schema.NullOr(Schema.Union([DnsRecordGeoLocationInfo]))),
    GeolocationLatitude: Schema.optional(Schema.Number),
    GeolocationLongitude: Schema.optional(Schema.Number),
    IPGeoLocationInfo: Schema.optional(Schema.NullOr(Schema.Union([GeoDnsLocationModel]))),
    Id: Schema.optional(Schema.Int),
    LatencyZone: Schema.optional(Schema.NullOr(Schema.String)),
    LinkName: Schema.optional(Schema.NullOr(Schema.String)),
    MonitorStatus: Schema.optional(Schema.Union([DnsMonitoringStatus])),
    MonitorType: Schema.optional(Schema.Union([DnsMonitoringType])),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Port: Schema.optional(Schema.Int),
    Priority: Schema.optional(Schema.Int),
    SmartRoutingType: Schema.optional(Schema.Union([DnsSmartRoutingType])),
    Tag: Schema.optional(Schema.NullOr(Schema.String)),
    Ttl: Schema.optional(Schema.Int),
    Type: Schema.optional(Schema.Union([DnsRecordTypes])),
    Value: Schema.optional(Schema.NullOr(Schema.String)),
    Weight: Schema.optional(Schema.Int)
  });

export type DnsRecordModel = typeof DnsRecordModel.Type;

export const DnsRecordTypes2 = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);

export type DnsRecordTypes2 = typeof DnsRecordTypes2.Type;

export const DnsSecDsRecordModel = Schema.Struct({
    Algorithm: Schema.optional(Schema.Int),
    Digest: Schema.optional(Schema.NullOr(Schema.String)),
    DigestType: Schema.optional(Schema.NullOr(Schema.String)),
    DsConfigured: Schema.optional(Schema.Boolean),
    DsRecord: Schema.optional(Schema.NullOr(Schema.String)),
    Enabled: Schema.optional(Schema.Boolean),
    Flags: Schema.optional(Schema.Int),
    KeyTag: Schema.optional(Schema.Int),
    PublicKey: Schema.optional(Schema.NullOr(Schema.String))
  });

export type DnsSecDsRecordModel = typeof DnsSecDsRecordModel.Type;

export const DnsViewType = Schema.Literals([0, 1]);

export type DnsViewType = typeof DnsViewType.Type;

export const DnsZoneAddModel = Schema.Struct({
    Domain: Schema.String,
    Records: Schema.optional(Schema.NullOr(Schema.Array(AddDnsRecordModel)))
  });

export type DnsZoneAddModel = typeof DnsZoneAddModel.Type;

export const DnsZoneDiscoveredRecordType = Schema.Literals([0, 1, 2, 3, 4, 8, 9, 10, 12, 13, 14, 15, 16]);

export type DnsZoneDiscoveredRecordType = typeof DnsZoneDiscoveredRecordType.Type;

export const DnsZoneDiscoveredRecordModel = Schema.Struct({
    IsProxied: Schema.optional(Schema.Boolean),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Port: Schema.optional(Schema.NullOr(Schema.Int)),
    Priority: Schema.optional(Schema.NullOr(Schema.Int)),
    Ttl: Schema.optional(Schema.NullOr(Schema.Int)),
    Type: Schema.optional(Schema.NullOr(Schema.Union([DnsZoneDiscoveredRecordType]))),
    Value: Schema.optional(Schema.NullOr(Schema.String)),
    Weight: Schema.optional(Schema.NullOr(Schema.Int))
  });

export type DnsZoneDiscoveredRecordModel = typeof DnsZoneDiscoveredRecordModel.Type;

export const DnsZoneImportResultModel = Schema.Struct({
    RecordsFailed: Schema.optional(Schema.Int),
    RecordsSkipped: Schema.optional(Schema.Int),
    RecordsSuccessful: Schema.optional(Schema.Int)
  });

export type DnsZoneImportResultModel = typeof DnsZoneImportResultModel.Type;

export const LogAnonymizationType = Schema.Literals([0, 1]);

export type LogAnonymizationType = typeof LogAnonymizationType.Type;

export const PrivateKeyType = Schema.Literals([0, 1]);

export type PrivateKeyType = typeof PrivateKeyType.Type;

export const DnsZoneModel = Schema.Struct({
    CertificateKeyType: Schema.optional(Schema.Union([PrivateKeyType])),
    CustomNameserversEnabled: Schema.optional(Schema.Boolean),
    DateCreated: Schema.optional(Schema.DateFromString),
    DateModified: Schema.optional(Schema.DateFromString),
    DnsSecEnabled: Schema.optional(Schema.Boolean),
    Domain: Schema.optional(Schema.NullOr(Schema.String)),
    Id: Schema.optional(Schema.Int),
    LogAnonymizationType: Schema.optional(Schema.NullOr(Schema.Union([LogAnonymizationType]))),
    LoggingEnabled: Schema.optional(Schema.Boolean),
    LoggingIPAnonymizationEnabled: Schema.optional(Schema.Boolean),
    Nameserver1: Schema.optional(Schema.NullOr(Schema.String)),
    Nameserver2: Schema.optional(Schema.NullOr(Schema.String)),
    NameserversDetected: Schema.optional(Schema.Boolean),
    NameserversNextCheck: Schema.optional(Schema.DateFromString),
    Records: Schema.optional(Schema.NullOr(Schema.Array(DnsRecordModel))),
    SoaEmail: Schema.optional(Schema.NullOr(Schema.String))
  });

export type DnsZoneModel = typeof DnsZoneModel.Type;

export const DnsZoneScanJobStatus = Schema.Literals([0, 1, 2, 3]);

export type DnsZoneScanJobStatus = typeof DnsZoneScanJobStatus.Type;

export const DnsZoneRecordScanJobResponse = Schema.Struct({
    AccountId: Schema.optional(Schema.NullOr(Schema.String)),
    CompletedAt: Schema.optional(Schema.NullOr(Schema.DateFromString)),
    CreatedAt: Schema.optional(Schema.DateFromString),
    Domain: Schema.optional(Schema.NullOr(Schema.String)),
    Error: Schema.optional(Schema.NullOr(Schema.String)),
    JobId: Schema.optional(Schema.String),
    Records: Schema.optional(Schema.NullOr(Schema.Array(DnsZoneDiscoveredRecordModel))),
    Status: Schema.optional(Schema.Union([DnsZoneScanJobStatus])),
    ZoneId: Schema.optional(Schema.NullOr(Schema.Int))
  });

export type DnsZoneRecordScanJobResponse = typeof DnsZoneRecordScanJobResponse.Type;

export const DnsZoneRecordScanTriggerResponse = Schema.Struct({
    JobId: Schema.optional(Schema.String),
    Status: Schema.optional(Schema.Union([DnsZoneScanJobStatus]))
  });

export type DnsZoneRecordScanTriggerResponse = typeof DnsZoneRecordScanTriggerResponse.Type;

export const DnsZoneStatisticsModel = Schema.Struct({
    NormalQueriesServedChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    QueriesByTypeChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    QueriesServedChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    SmartQueriesServedChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    TotalQueriesServed: Schema.optional(Schema.Int)
  });

export type DnsZoneStatisticsModel = typeof DnsZoneStatisticsModel.Type;

export const DrmVersion = Schema.Literals([0, 1, 2]);

export type DrmVersion = typeof DrmVersion.Type;

export const EdgeRuleActionType = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37]);

export type EdgeRuleActionType = typeof EdgeRuleActionType.Type;

export const EdgeRuleV2ActionModel = Schema.Struct({
    ActionParameter1: Schema.optional(Schema.NullOr(Schema.String)),
    ActionParameter2: Schema.optional(Schema.NullOr(Schema.String)),
    ActionParameter3: Schema.optional(Schema.NullOr(Schema.String)),
    ActionType: Schema.optional(Schema.Union([EdgeRuleActionType]))
  });

export type EdgeRuleV2ActionModel = typeof EdgeRuleV2ActionModel.Type;

export const PatternMatchingTypes = Schema.Literals([0, 1, 2]);

export type PatternMatchingTypes = typeof PatternMatchingTypes.Type;

export const TriggerTypes = Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);

export type TriggerTypes = typeof TriggerTypes.Type;

export const Trigger = Schema.Struct({
    Parameter1: Schema.optional(Schema.NullOr(Schema.String)),
    PatternMatches: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    PatternMatchingType: Schema.optional(Schema.Union([PatternMatchingTypes])),
    Type: Schema.optional(Schema.Union([TriggerTypes]))
  });

export type Trigger = typeof Trigger.Type;

export const TriggerMatchingTypes = Schema.Literals([0, 1, 2]);

export type TriggerMatchingTypes = typeof TriggerMatchingTypes.Type;

export const EdgeRuleV2Model = Schema.Struct({
    ActionParameter1: Schema.optional(Schema.NullOr(Schema.String)),
    ActionParameter2: Schema.optional(Schema.NullOr(Schema.String)),
    ActionParameter3: Schema.optional(Schema.NullOr(Schema.String)),
    ActionType: Schema.optional(Schema.Union([EdgeRuleActionType])),
    Description: Schema.optional(Schema.NullOr(Schema.String)),
    Enabled: Schema.optional(Schema.Boolean),
    ExtraActions: Schema.optional(Schema.NullOr(Schema.Array(EdgeRuleV2ActionModel))),
    Guid: Schema.optional(Schema.NullOr(Schema.String)),
    OrderIndex: Schema.optional(Schema.Int),
    ReadOnly: Schema.optional(Schema.Boolean),
    TriggerMatchingType: Schema.optional(Schema.Union([TriggerMatchingTypes])),
    Triggers: Schema.optional(Schema.NullOr(Schema.Array(Trigger)))
  });

export type EdgeRuleV2Model = typeof EdgeRuleV2Model.Type;

export const EncodingTier = Schema.Literals([0, 1]);

export type EncodingTier = typeof EncodingTier.Type;

export const ExecutionPhase = Schema.Literals([0, 1, 2]);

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
    ForceSSL: Schema.Boolean,
    Hostname: Schema.String
  });

export type ForceSSLRequestModel = typeof ForceSSLRequestModel.Type;

export const UserAuditLog = Schema.Struct({
    Action: Schema.optional(Schema.NullOr(Schema.String)),
    ActorId: Schema.optional(Schema.NullOr(Schema.String)),
    ActorType: Schema.optional(Schema.NullOr(Schema.String)),
    Diff: Schema.optional(Schema.NullOr(Schema.String)),
    Product: Schema.optional(Schema.NullOr(Schema.String)),
    ResourceId: Schema.optional(Schema.NullOr(Schema.String)),
    ResourceOwner: Schema.optional(Schema.NullOr(Schema.String)),
    ResourceType: Schema.optional(Schema.NullOr(Schema.String)),
    Timestamp: Schema.optional(Schema.DateFromString)
  });

export type UserAuditLog = typeof UserAuditLog.Type;

export const GetUserAuditLogResponse = Schema.Struct({
    ContinuationToken: Schema.optional(Schema.NullOr(Schema.String)),
    HasMoreData: Schema.optional(Schema.Boolean),
    Logs: Schema.optional(Schema.NullOr(Schema.Array(UserAuditLog))),
    StartToken: Schema.optional(Schema.NullOr(Schema.String))
  });

export type GetUserAuditLogResponse = typeof GetUserAuditLogResponse.Type;

export const WidevineMinClientSecurityLevel = Schema.Literals([0, 1, 2, 3]);

export type WidevineMinClientSecurityLevel = typeof WidevineMinClientSecurityLevel.Type;

export const GoogleWidevineDrm = Schema.Struct({
    CertificateExpirationDate: Schema.optional(Schema.NullOr(Schema.DateFromString)),
    CertificateId: Schema.optional(Schema.NullOr(Schema.Int)),
    Enabled: Schema.optional(Schema.Boolean),
    MinClientSecurityLevel: Schema.optional(Schema.NullOr(Schema.Union([WidevineMinClientSecurityLevel]))),
    Provider: Schema.optional(Schema.NullOr(Schema.String)),
    SdOnlyForL3: Schema.optional(Schema.Boolean)
  });

export type GoogleWidevineDrm = typeof GoogleWidevineDrm.Type;

export const GoogleWidevineDrmUpdateModel = Schema.Struct({
    Enabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    MinClientSecurityLevel: Schema.optional(Schema.NullOr(Schema.Union([WidevineMinClientSecurityLevel]))),
    SdOnlyForL3: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type GoogleWidevineDrmUpdateModel = typeof GoogleWidevineDrmUpdateModel.Type;

export const HealthCheckSettings = Schema.Struct({
    Enabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    Path: Schema.optional(Schema.NullOr(Schema.String))
  });

export type HealthCheckSettings = typeof HealthCheckSettings.Type;

export const HealthStatus = Schema.Literals([0, 1]);

export type HealthStatus = typeof HealthStatus.Type;

export const HostnameModel = Schema.Struct({
    Certificate: Schema.optional(Schema.NullOr(Schema.String)),
    CertificateKey: Schema.optional(Schema.NullOr(Schema.String)),
    CertificateKeyType: Schema.optional(Schema.Union([PrivateKeyType])),
    CertificateProvisionType: Schema.optional(Schema.Union([CertificateProvisionType])),
    ForceSSL: Schema.optional(Schema.Boolean),
    HasCertificate: Schema.optional(Schema.Boolean),
    Id: Schema.optional(Schema.Int),
    IsManagedHostname: Schema.optional(Schema.Boolean),
    IsSystemHostname: Schema.optional(Schema.Boolean),
    Value: Schema.optional(Schema.NullOr(Schema.String))
  });

export type HostnameModel = typeof HostnameModel.Type;

export const IpFamilyPolicy = Schema.Literals([0, 1, 2, 3]);

export type IpFamilyPolicy = typeof IpFamilyPolicy.Type;

export const IssueWildcardCertificateRequestModel = Schema.Struct({
    Domain: Schema.optional(Schema.NullOr(Schema.String))
  });

export type IssueWildcardCertificateRequestModel = typeof IssueWildcardCertificateRequestModel.Type;

export const LoadBalancerAccountSummaryModel = Schema.Struct({
    AttachedPullZoneCount: Schema.optional(Schema.Int),
    LoadBalancerId: Schema.optional(Schema.Int),
    TotalRequests: Schema.optional(Schema.Number),
    TotalTraffic: Schema.optional(Schema.Number)
  });

export type LoadBalancerAccountSummaryModel = typeof LoadBalancerAccountSummaryModel.Type;

export const LoadBalancerAttachedZoneModel = Schema.Struct({
    Hostname: Schema.optional(Schema.NullOr(Schema.String)),
    PullZoneId: Schema.optional(Schema.Int),
    TrafficServed: Schema.optional(Schema.Number)
  });

export type LoadBalancerAttachedZoneModel = typeof LoadBalancerAttachedZoneModel.Type;

export const MagicContainersOriginModel = Schema.Struct({
    AppId: Schema.optional(Schema.NullOr(Schema.String)),
    EndPointId: Schema.optional(Schema.NullOr(Schema.String))
  });

export type MagicContainersOriginModel = typeof MagicContainersOriginModel.Type;

export const OriginType = Schema.Literals([0, 1, 2, 3]);

export type OriginType = typeof OriginType.Type;

export const StandardOriginModel = Schema.Struct({
    HostHeader: Schema.optional(Schema.NullOr(Schema.String)),
    OriginUrl: Schema.optional(Schema.NullOr(Schema.String)),
    VerifySsl: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type StandardOriginModel = typeof StandardOriginModel.Type;

export const LoadBalancerOriginCreateModel = Schema.Struct({
    EdgeScriptId: Schema.optional(Schema.NullOr(Schema.Int)),
    Enabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    MagicContainersOrigin: Schema.optional(Schema.NullOr(Schema.Union([MagicContainersOriginModel]))),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    OriginType: Schema.optional(Schema.NullOr(Schema.Union([OriginType]))),
    StandardOrigin: Schema.optional(Schema.NullOr(Schema.Union([StandardOriginModel]))),
    StorageZoneId: Schema.optional(Schema.NullOr(Schema.Int)),
    Weight: Schema.optional(Schema.NullOr(Schema.Int))
  });

export type LoadBalancerOriginCreateModel = typeof LoadBalancerOriginCreateModel.Type;

export const LoadBalancerOriginFailuresSeriesModel = Schema.Struct({
    OriginId: Schema.optional(Schema.Int),
    OriginName: Schema.optional(Schema.NullOr(Schema.String)),
    StatusCode: Schema.optional(Schema.NullOr(Schema.String)),
    Values: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number)))
  });

export type LoadBalancerOriginFailuresSeriesModel = typeof LoadBalancerOriginFailuresSeriesModel.Type;

export const LoadBalancerOriginModel = Schema.Struct({
    EdgeScriptId: Schema.optional(Schema.NullOr(Schema.Int)),
    Enabled: Schema.optional(Schema.Boolean),
    HealthStatus: Schema.optional(Schema.Union([HealthStatus])),
    Id: Schema.optional(Schema.Int),
    MagicContainersOrigin: Schema.optional(Schema.NullOr(Schema.Union([MagicContainersOriginModel]))),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    OriginType: Schema.optional(Schema.Union([OriginType])),
    StandardOrigin: Schema.optional(Schema.NullOr(Schema.Union([StandardOriginModel]))),
    StorageZoneId: Schema.optional(Schema.NullOr(Schema.Int)),
    Weight: Schema.optional(Schema.Int)
  });

export type LoadBalancerOriginModel = typeof LoadBalancerOriginModel.Type;

export const OriginLoadBalancingMethod = Schema.Literals([0, 1, 2, 3]);

export type OriginLoadBalancingMethod = typeof OriginLoadBalancingMethod.Type;

export const LoadBalancerOriginGroupModel = Schema.Struct({
    Enabled: Schema.optional(Schema.Boolean),
    HealthCheckSettings: Schema.optional(Schema.NullOr(Schema.Union([HealthCheckSettings]))),
    Id: Schema.optional(Schema.Int),
    Latitude: Schema.optional(Schema.Number),
    Longitude: Schema.optional(Schema.Number),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    OriginLoadBalancingMethod: Schema.optional(Schema.Union([OriginLoadBalancingMethod])),
    Origins: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerOriginModel))),
    Priority: Schema.optional(Schema.Int),
    Weight: Schema.optional(Schema.Int)
  });

export type LoadBalancerOriginGroupModel = typeof LoadBalancerOriginGroupModel.Type;

export const LoadBalancerOriginGroupRequestsSeriesModel = Schema.Struct({
    OriginGroupId: Schema.optional(Schema.Int),
    OriginGroupName: Schema.optional(Schema.NullOr(Schema.String)),
    Values: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number)))
  });

export type LoadBalancerOriginGroupRequestsSeriesModel = typeof LoadBalancerOriginGroupRequestsSeriesModel.Type;

export const LoadBalancerOriginLatencySeriesModel = Schema.Struct({
    OriginId: Schema.optional(Schema.Int),
    OriginName: Schema.optional(Schema.NullOr(Schema.String)),
    Percentile: Schema.optional(Schema.Int),
    Values: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number)))
  });

export type LoadBalancerOriginLatencySeriesModel = typeof LoadBalancerOriginLatencySeriesModel.Type;

export const LoadBalancerOriginRequestsSeriesModel = Schema.Struct({
    OriginId: Schema.optional(Schema.Int),
    OriginName: Schema.optional(Schema.NullOr(Schema.String)),
    Values: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number)))
  });

export type LoadBalancerOriginRequestsSeriesModel = typeof LoadBalancerOriginRequestsSeriesModel.Type;

export const LoadBalancerPricingTierModel = Schema.Struct({
    PricePerMillion: Schema.optional(Schema.Number),
    ThresholdFromMillions: Schema.optional(Schema.Int),
    ThresholdToMillions: Schema.optional(Schema.NullOr(Schema.Int))
  });

export type LoadBalancerPricingTierModel = typeof LoadBalancerPricingTierModel.Type;

export const LoadBalancerStickySessionType = Schema.Literals([0, 1]);

export type LoadBalancerStickySessionType = typeof LoadBalancerStickySessionType.Type;

export const OriginGroupLoadBalancingMethod = Schema.Literals([0, 1, 2, 3]);

export type OriginGroupLoadBalancingMethod = typeof OriginGroupLoadBalancingMethod.Type;

export const LoadBalancerProfileModel = Schema.Struct({
    LoadBalancerId: Schema.optional(Schema.Int),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    OriginGroupLoadBalancingMethod: Schema.optional(Schema.Union([OriginGroupLoadBalancingMethod])),
    OriginGroups: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerOriginGroupModel))),
    StickySessionType: Schema.optional(Schema.Union([LoadBalancerStickySessionType]))
  });

export type LoadBalancerProfileModel = typeof LoadBalancerProfileModel.Type;

export const LoadBalancerSettingsModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    OriginGroupLoadBalancingMethod: Schema.optional(Schema.NullOr(Schema.Union([OriginGroupLoadBalancingMethod]))),
    StickySessionType: Schema.optional(Schema.NullOr(Schema.Union([LoadBalancerStickySessionType])))
  });

export type LoadBalancerSettingsModel = typeof LoadBalancerSettingsModel.Type;

export const LoadBalancerStatisticsSummaryModel = Schema.Struct({
    AllOriginsExhausted: Schema.optional(Schema.Number),
    AverageOriginRttMs: Schema.optional(Schema.Number),
    AverageRetryDepth: Schema.optional(Schema.Number),
    FailoverCapped: Schema.optional(Schema.Number),
    HealthyResponsesServed: Schema.optional(Schema.Number),
    OriginErrorsServed: Schema.optional(Schema.Number),
    RequestsByMethod: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    StickySessionHits: Schema.optional(Schema.Number),
    TotalRequests: Schema.optional(Schema.Number),
    TotalTraffic: Schema.optional(Schema.Number)
  });

export type LoadBalancerStatisticsSummaryModel = typeof LoadBalancerStatisticsSummaryModel.Type;

export const LoadBalancerStatisticsModel = Schema.Struct({
    OriginFailures: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerOriginFailuresSeriesModel))),
    OriginLatency: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerOriginLatencySeriesModel))),
    RequestsByOrigin: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerOriginRequestsSeriesModel))),
    RequestsByOriginGroup: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerOriginGroupRequestsSeriesModel))),
    Summary: Schema.optional(Schema.NullOr(Schema.Union([LoadBalancerStatisticsSummaryModel]))),
    TrafficByOrigin: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerOriginRequestsSeriesModel)))
  });

export type LoadBalancerStatisticsModel = typeof LoadBalancerStatisticsModel.Type;

export const LoadBalancerUsageModel = Schema.Struct({
    CurrentRequests: Schema.optional(Schema.Int),
    IncludedRequests: Schema.optional(Schema.Int),
    LoadBalancerId: Schema.optional(Schema.Int),
    MonthlyFee: Schema.optional(Schema.NullOr(Schema.Number)),
    PeriodEnd: Schema.optional(Schema.DateFromString),
    PeriodStart: Schema.optional(Schema.DateFromString),
    ResetsAt: Schema.optional(Schema.DateFromString),
    Tiers: Schema.optional(Schema.NullOr(Schema.Array(LoadBalancerPricingTierModel)))
  });

export type LoadBalancerUsageModel = typeof LoadBalancerUsageModel.Type;

export const LogOrdering = Schema.Literals(["Ascending", "Descending"]);

export type LogOrdering = typeof LogOrdering.Type;

export const OptimizerClassModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Properties: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.String)))
  });

export type OptimizerClassModel = typeof OptimizerClassModel.Type;

export const OptimizerHtmlToMarkdownType = Schema.Literals([0, 1, 2]);

export type OptimizerHtmlToMarkdownType = typeof OptimizerHtmlToMarkdownType.Type;

export const OptimizerStatisticsModel = Schema.Struct({
    AverageCompressionChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    AverageCompressionRatio: Schema.optional(Schema.Number),
    AverageProcessingTime: Schema.optional(Schema.Number),
    AverageProcessingTimeChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    RequestsOptimizedChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    TotalRequestsOptimized: Schema.optional(Schema.Number),
    TotalTrafficSaved: Schema.optional(Schema.Number),
    TrafficSavedChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int)))
  });

export type OptimizerStatisticsModel = typeof OptimizerStatisticsModel.Type;

export const OptimizerWatermarkPosition = Schema.Literals([0, 1, 2, 3, 4, 5]);

export type OptimizerWatermarkPosition = typeof OptimizerWatermarkPosition.Type;

export const OriginGroupCreateModel = Schema.Struct({
    Enabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    HealthCheckSettings: Schema.optional(Schema.NullOr(Schema.Union([HealthCheckSettings]))),
    Latitude: Schema.optional(Schema.NullOr(Schema.Number)),
    Longitude: Schema.optional(Schema.NullOr(Schema.Number)),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    OriginLoadBalancingMethod: Schema.optional(Schema.NullOr(Schema.Union([OriginLoadBalancingMethod]))),
    Priority: Schema.optional(Schema.NullOr(Schema.Int)),
    Weight: Schema.optional(Schema.NullOr(Schema.Int))
  });

export type OriginGroupCreateModel = typeof OriginGroupCreateModel.Type;

export const OriginShieldConcurrencyStatisticsModel = Schema.Struct({
    ConcurrentRequestsChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    QueuedRequestsChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int)))
  });

export type OriginShieldConcurrencyStatisticsModel = typeof OriginShieldConcurrencyStatisticsModel.Type;

export const PaginationListModelOfApiKeyModel = Schema.Struct({
    CurrentPage: Schema.optional(Schema.Int),
    HasMoreItems: Schema.optional(Schema.Boolean),
    Items: Schema.optional(Schema.NullOr(Schema.Array(ApiKeyModel))),
    TotalItems: Schema.optional(Schema.Int)
  });

export type PaginationListModelOfApiKeyModel = typeof PaginationListModelOfApiKeyModel.Type;

export const PaginationListModelOfDnsRecordModel = Schema.Struct({
    CurrentPage: Schema.optional(Schema.Int),
    HasMoreItems: Schema.optional(Schema.Boolean),
    Items: Schema.optional(Schema.NullOr(Schema.Array(DnsRecordModel))),
    TotalItems: Schema.optional(Schema.Int)
  });

export type PaginationListModelOfDnsRecordModel = typeof PaginationListModelOfDnsRecordModel.Type;

export const PaginationListModelOfDnsZoneModel = Schema.Struct({
    CurrentPage: Schema.optional(Schema.Int),
    HasMoreItems: Schema.optional(Schema.Boolean),
    Items: Schema.optional(Schema.NullOr(Schema.Array(DnsZoneModel))),
    TotalItems: Schema.optional(Schema.Int)
  });

export type PaginationListModelOfDnsZoneModel = typeof PaginationListModelOfDnsZoneModel.Type;

export const PullZoneType = Schema.Literals([0, 1]);

export type PullZoneType = typeof PullZoneType.Type;

export const VideoGeoBlocking = Schema.Struct({
    AllowedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    Enabled: Schema.optional(Schema.Boolean)
  });

export type VideoGeoBlocking = typeof VideoGeoBlocking.Type;

export const VideoLibraryModel = Schema.Struct({
    AllowDirectPlay: Schema.optional(Schema.Boolean),
    AllowEarlyPlay: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AllowedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    ApiAccessKey: Schema.optional(Schema.NullOr(Schema.String)),
    ApiKey: Schema.optional(Schema.NullOr(Schema.String)),
    AppleFairPlayDrm: Schema.optional(Schema.NullOr(Schema.Union([AppleFairPlayDrm]))),
    Bitrate1080p: Schema.optional(Schema.Int),
    Bitrate1440p: Schema.optional(Schema.Int),
    Bitrate2160p: Schema.optional(Schema.Int),
    Bitrate240p: Schema.optional(Schema.Int),
    Bitrate360p: Schema.optional(Schema.Int),
    Bitrate480p: Schema.optional(Schema.Int),
    Bitrate720p: Schema.optional(Schema.Int),
    BlockNoneReferrer: Schema.optional(Schema.Boolean),
    BlockedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    CaptionsBackground: Schema.optional(Schema.NullOr(Schema.String)),
    CaptionsFontColor: Schema.optional(Schema.NullOr(Schema.String)),
    CaptionsFontSize: Schema.optional(Schema.Int),
    Controls: Schema.optional(Schema.NullOr(Schema.String)),
    CustomHTML: Schema.optional(Schema.NullOr(Schema.String)),
    DateCreated: Schema.optional(Schema.DateFromString),
    DateModified: Schema.optional(Schema.DateFromString),
    DrmBasePriceOverride: Schema.optional(Schema.NullOr(Schema.Number)),
    DrmCostPerLicenseOverride: Schema.optional(Schema.NullOr(Schema.Number)),
    DrmVersion: Schema.optional(Schema.Union([DrmVersion])),
    EnableCaptionsInPlaylist: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCompactControls: Schema.optional(Schema.Boolean),
    EnableContentTagging: Schema.optional(Schema.Boolean),
    EnableDRM: Schema.optional(Schema.Boolean),
    EnableMP4Fallback: Schema.optional(Schema.Boolean),
    EnableMultiAudioTrackSupport: Schema.optional(Schema.Boolean),
    EnableTranscribing: Schema.optional(Schema.Boolean),
    EnableTranscribingChaptersGeneration: Schema.optional(Schema.Boolean),
    EnableTranscribingDescriptionGeneration: Schema.optional(Schema.Boolean),
    EnableTranscribingMomentsGeneration: Schema.optional(Schema.Boolean),
    EnableTranscribingTitleGeneration: Schema.optional(Schema.Boolean),
    EnabledResolutions: Schema.optional(Schema.NullOr(Schema.String)),
    EncodingTier: Schema.optional(Schema.Union([EncodingTier])),
    ExposeOriginals: Schema.optional(Schema.Boolean),
    ExposeVideoMetadata: Schema.optional(Schema.Boolean),
    FeatureFlags: Schema.optional(Schema.NullOr(Schema.String)),
    FontFamily: Schema.optional(Schema.NullOr(Schema.String)),
    GeoBlocking: Schema.optional(Schema.NullOr(Schema.Union([VideoGeoBlocking]))),
    GoogleWidevineDrm: Schema.optional(Schema.NullOr(Schema.Union([GoogleWidevineDrm]))),
    HasWatermark: Schema.optional(Schema.Boolean),
    Id: Schema.optional(Schema.Int),
    JitEncodingEnabled: Schema.optional(Schema.Boolean),
    KeepOriginalFiles: Schema.optional(Schema.Boolean),
    LiveStreamCount: Schema.optional(Schema.NullOr(Schema.Int)),
    MonthlyChargesEnterpriseDrm: Schema.optional(Schema.Number),
    MonthlyChargesPremiumEncoding: Schema.optional(Schema.Number),
    MonthlyChargesTranscribing: Schema.optional(Schema.Number),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    OutputCodecs: Schema.optional(Schema.NullOr(Schema.String)),
    PlaybackSpeeds: Schema.optional(Schema.NullOr(Schema.String)),
    PlayerKeyColor: Schema.optional(Schema.NullOr(Schema.String)),
    PlayerTokenAuthenticationEnabled: Schema.optional(Schema.Boolean),
    PlayerVersion: Schema.optional(Schema.Int),
    PremiumEncodingPriceOverride: Schema.optional(Schema.NullOr(Schema.Number)),
    PullZoneId: Schema.optional(Schema.Int),
    PullZoneType: Schema.optional(Schema.Union([PullZoneType])),
    ReadOnlyApiKey: Schema.optional(Schema.NullOr(Schema.String)),
    RememberPlayerPosition: Schema.optional(Schema.Boolean),
    RemoveMetadataFromFallbackVideos: Schema.optional(Schema.Boolean),
    ReplicationRegions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    ScaleVideoUsingBothDimensions: Schema.optional(Schema.Boolean),
    ShowHeatmap: Schema.optional(Schema.Boolean),
    StorageUsage: Schema.optional(Schema.Int),
    StorageZoneId: Schema.optional(Schema.Int),
    TotalCount: Schema.optional(Schema.Int),
    TrafficUsage: Schema.optional(Schema.Int),
    TranscribingCaptionLanguages: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    TranscribingPriceOverride: Schema.optional(Schema.NullOr(Schema.Number)),
    UILanguage: Schema.optional(Schema.NullOr(Schema.String)),
    UseSeparateAudioStream: Schema.optional(Schema.Boolean),
    VastTagUrl: Schema.optional(Schema.NullOr(Schema.String)),
    ViAiPublisherId: Schema.optional(Schema.NullOr(Schema.String)),
    VideoCount: Schema.optional(Schema.Int),
    WatermarkHeight: Schema.optional(Schema.Int),
    WatermarkPositionLeft: Schema.optional(Schema.Int),
    WatermarkPositionTop: Schema.optional(Schema.Int),
    WatermarkVersion: Schema.optional(Schema.Int),
    WatermarkWidth: Schema.optional(Schema.Int),
    WebhookUrl: Schema.optional(Schema.NullOr(Schema.String))
  });

export type VideoLibraryModel = typeof VideoLibraryModel.Type;

export const PaginationListModelOfVideoLibraryModel = Schema.Struct({
    CurrentPage: Schema.optional(Schema.Int),
    HasMoreItems: Schema.optional(Schema.Boolean),
    Items: Schema.optional(Schema.NullOr(Schema.Array(VideoLibraryModel))),
    TotalItems: Schema.optional(Schema.Int)
  });

export type PaginationListModelOfVideoLibraryModel = typeof PaginationListModelOfVideoLibraryModel.Type;

export const PaymentRequestModel = Schema.Struct({
    Amount: Schema.optional(Schema.Number),
    BankTransferReference: Schema.optional(Schema.NullOr(Schema.String)),
    BillingInvoiceDownloadLink: Schema.optional(Schema.NullOr(Schema.String)),
    BillingInvoiceId: Schema.optional(Schema.NullOr(Schema.Int)),
    DateDue: Schema.optional(Schema.DateFromString),
    DateGenerated: Schema.optional(Schema.DateFromString),
    DatePaid: Schema.optional(Schema.NullOr(Schema.DateFromString)),
    Description: Schema.optional(Schema.NullOr(Schema.String)),
    Id: Schema.optional(Schema.Int),
    Paid: Schema.optional(Schema.Boolean),
    TaxRate: Schema.optional(Schema.Number),
    TaxedAmount: Schema.optional(Schema.Number)
  });

export type PaymentRequestModel = typeof PaymentRequestModel.Type;

export const PermaCacheType = Schema.Literals([0, 1]);

export type PermaCacheType = typeof PermaCacheType.Type;

export const PreloadingScreenTheme = Schema.Literals([0, 1]);

export type PreloadingScreenTheme = typeof PreloadingScreenTheme.Type;

export const PriceEstimationBreakdownLine = Schema.Struct({
    Cost: Schema.optional(Schema.Number),
    Description: Schema.optional(Schema.NullOr(Schema.String)),
    PricePerUnit: Schema.optional(Schema.Number),
    Units: Schema.optional(Schema.Int)
  });

export type PriceEstimationBreakdownLine = typeof PriceEstimationBreakdownLine.Type;

export const PriceEstimationModel = Schema.Struct({
    Breakdown: Schema.optional(Schema.NullOr(Schema.Array(PriceEstimationBreakdownLine))),
    EstimatedCost: Schema.optional(Schema.NullOr(Schema.Number)),
    PricePerUnit: Schema.optional(Schema.Number),
    PricingType: Schema.optional(Schema.Union([AppliedPricingType])),
    UnitDescription: Schema.optional(Schema.NullOr(Schema.String))
  });

export type PriceEstimationModel = typeof PriceEstimationModel.Type;

export const PricingEstimationSource = Schema.Literals([1101, 1102, 1103, 1104, 1105, 1106, 1201, 1202, 1203, 1204, 1205, 1206, 1301, 1302, 1303, 1304, 1305, 1306, 1401, 1402, 1403, 1404, 1405, 1406, 1501, 1502, 1503, 1504, 1505, 1506, 1511, 1512, 1513, 1514, 1515, 1516, 1630, 1701, 1702, 1703, 1704, 1705, 1706, 1711, 1712, 1713, 1714, 1715, 1716, 1801, 1802, 1803, 1804, 1805, 1806, 1811, 1812, 1813, 1814, 1815, 1816, 2100, 2200, 2300, 2400, 4100, 4200, 4300, 4400, 4501, 4502, 4503, 5200, 5300]);

export type PricingEstimationSource = typeof PricingEstimationSource.Type;

export const PrivateKeyUpdateModel = Schema.Struct({
    Hostname: Schema.String,
    KeyType: Schema.Union([PrivateKeyType])
  });

export type PrivateKeyUpdateModel = typeof PrivateKeyUpdateModel.Type;

export const PullZoneLogFormat = Schema.Literals([0, 1]);

export type PullZoneLogFormat = typeof PullZoneLogFormat.Type;

export const PullZoneLogForwarderProtocolType = Schema.Literals([0, 1, 2, 3]);

export type PullZoneLogForwarderProtocolType = typeof PullZoneLogForwarderProtocolType.Type;

export const PullZoneOptimizerClassModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Properties: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.String)))
  });

export type PullZoneOptimizerClassModel = typeof PullZoneOptimizerClassModel.Type;

export const PullZoneOriginType = Schema.Literals([0, 1, 2, 3, 4, 5, 6]);

export type PullZoneOriginType = typeof PullZoneOriginType.Type;

export const ShieldDDosProtectionType = Schema.Literals([0, 1, 2]);

export type ShieldDDosProtectionType = typeof ShieldDDosProtectionType.Type;

export const StickySessionType = Schema.Literals([0, 1]);

export type StickySessionType = typeof StickySessionType.Type;

export const TlsSecurityLevelType = Schema.Literals([0, 1, 2]);

export type TlsSecurityLevelType = typeof TlsSecurityLevelType.Type;

export const PullZoneAddModel = Schema.Struct({
    AWSSigningEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AWSSigningKey: Schema.optional(Schema.NullOr(Schema.String)),
    AWSSigningRegionName: Schema.optional(Schema.NullOr(Schema.String)),
    AWSSigningSecret: Schema.optional(Schema.NullOr(Schema.String)),
    AccessControlOriginHeaderExtensions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    AddCanonicalHeader: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AddHostHeader: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AllowedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockNoneReferrer: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BlockPostRequests: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BlockRootPathAccess: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BlockedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedIps: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BudgetRedirectedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BunnyAiImageBlueprints: Schema.optional(Schema.NullOr(Schema.Array(BunnyAiImageBlueprintModel))),
    BurstSize: Schema.optional(Schema.NullOr(Schema.Int)),
    CacheControlBrowserMaxAgeOverride: Schema.optional(Schema.NullOr(Schema.Int)),
    CacheControlMaxAgeOverride: Schema.optional(Schema.NullOr(Schema.Int)),
    CacheControlPublicMaxAgeOverride: Schema.optional(Schema.NullOr(Schema.Int)),
    CacheErrorResponses: Schema.optional(Schema.NullOr(Schema.Boolean)),
    CacheKeyHeaders: Schema.optional(Schema.NullOr(Schema.String)),
    ConnectionLimitPerIPCount: Schema.optional(Schema.NullOr(Schema.Int)),
    CookieVaryParameters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    DisableCookies: Schema.optional(Schema.NullOr(Schema.Boolean)),
    DisableLetsEncrypt: Schema.optional(Schema.NullOr(Schema.Boolean)),
    DnsOriginPort: Schema.optional(Schema.NullOr(Schema.Int)),
    DnsOriginScheme: Schema.optional(Schema.NullOr(Schema.String)),
    EdgeScriptExecutionPhase: Schema.optional(Schema.NullOr(Schema.Union([ExecutionPhase]))),
    EdgeScriptId: Schema.optional(Schema.NullOr(Schema.Int)),
    EnableAccessControlOriginHeader: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableAutoSSL: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableAvifVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableBunnyImageAi: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCacheSlice: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCookieVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCountryCodeVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCountryStateCodeVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneAF: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneASIA: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneEU: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneSA: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneUS: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableHostnameVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableLogging: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableMobileVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableOriginShield: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableQueryStringOrdering: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableRequestCoalescing: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableSafeHop: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableSmartCache: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTLS1: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTLS1_1: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableWebSockets: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableWebpVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ErrorPageCustomCode: Schema.optional(Schema.NullOr(Schema.String)),
    ErrorPageEnableCustomCode: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ErrorPageEnableStatuspageWidget: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ErrorPageStatuspageCode: Schema.optional(Schema.NullOr(Schema.String)),
    ErrorPageWhitelabel: Schema.optional(Schema.NullOr(Schema.Boolean)),
    FollowRedirects: Schema.optional(Schema.NullOr(Schema.Boolean)),
    IgnoreQueryStrings: Schema.optional(Schema.NullOr(Schema.Boolean)),
    IpFamilyPolicy: Schema.optional(Schema.NullOr(Schema.Union([IpFamilyPolicy]))),
    LimitRateAfter: Schema.optional(Schema.NullOr(Schema.Number)),
    LimitRatePerSecond: Schema.optional(Schema.NullOr(Schema.Int)),
    LoadBalancerId: Schema.optional(Schema.NullOr(Schema.Int)),
    LogAnonymizationType: Schema.optional(Schema.NullOr(Schema.Union([LogAnonymizationType]))),
    LogFormat: Schema.optional(Schema.NullOr(Schema.Union([PullZoneLogFormat]))),
    LogForwardingEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LogForwardingFormat: Schema.optional(Schema.NullOr(Schema.Union([PullZoneLogFormat]))),
    LogForwardingHostname: Schema.optional(Schema.NullOr(Schema.String)),
    LogForwardingPort: Schema.optional(Schema.NullOr(Schema.Int)),
    LogForwardingProtocol: Schema.optional(Schema.NullOr(Schema.Union([PullZoneLogForwarderProtocolType]))),
    LogForwardingToken: Schema.optional(Schema.NullOr(Schema.String)),
    LoggingIPAnonymizationEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LoggingSaveToStorage: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LoggingStorageZoneId: Schema.optional(Schema.NullOr(Schema.Int)),
    MagicContainersAppId: Schema.optional(Schema.NullOr(Schema.String)),
    MagicContainersEndpointId: Schema.optional(Schema.NullOr(Schema.String)),
    MaxWebSocketConnections: Schema.optional(Schema.NullOr(Schema.Int)),
    MiddlewareScriptId: Schema.optional(Schema.NullOr(Schema.Int)),
    MonthlyBandwidthLimit: Schema.optional(Schema.NullOr(Schema.Int)),
    Name: Schema.String,
    OptimizerAutomaticOptimizationEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerClasses: Schema.optional(Schema.NullOr(Schema.Array(PullZoneOptimizerClassModel))),
    OptimizerDesktopMaxWidth: Schema.optional(Schema.NullOr(Schema.Int)),
    OptimizerEnableManipulationEngine: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerEnableUpscaling: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerEnableWebP: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerForceClasses: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerHtmlToMarkdown: Schema.optional(Schema.NullOr(Schema.Union([OptimizerHtmlToMarkdownType]))),
    OptimizerImageQuality: Schema.optional(Schema.NullOr(Schema.Int)),
    OptimizerLlmsTxt: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerMinifyCSS: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerMinifyJavaScript: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerMobileImageQuality: Schema.optional(Schema.NullOr(Schema.Int)),
    OptimizerMobileMaxWidth: Schema.optional(Schema.NullOr(Schema.Int)),
    OptimizerPrerenderHtml: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerStaticHtmlEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerStaticHtmlWordPressBypassCookie: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerStaticHtmlWordPressPath: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerTunnelActiveProbingEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerTunnelEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerWatermarkEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerWatermarkMinImageSize: Schema.optional(Schema.NullOr(Schema.Int)),
    OptimizerWatermarkOffset: Schema.optional(Schema.NullOr(Schema.Number)),
    OptimizerWatermarkPosition: Schema.optional(Schema.NullOr(Schema.Union([OptimizerWatermarkPosition]))),
    OptimizerWatermarkUrl: Schema.optional(Schema.NullOr(Schema.String)),
    OriginConnectTimeout: Schema.optional(Schema.NullOr(Schema.Int)),
    OriginHostHeader: Schema.optional(Schema.NullOr(Schema.String)),
    OriginResponseTimeout: Schema.optional(Schema.NullOr(Schema.Int)),
    OriginRetries: Schema.optional(Schema.NullOr(Schema.Int)),
    OriginRetry5XXResponses: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginRetryConnectionTimeout: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginRetryDelay: Schema.optional(Schema.NullOr(Schema.Int)),
    OriginRetryResponseTimeout: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginShieldEnableConcurrencyLimit: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginShieldMaxConcurrentRequests: Schema.optional(Schema.NullOr(Schema.Int)),
    OriginShieldMaxQueuedRequests: Schema.optional(Schema.NullOr(Schema.Int)),
    OriginShieldQueueMaxWaitTime: Schema.optional(Schema.NullOr(Schema.Int)),
    OriginShieldZoneCode: Schema.optional(Schema.NullOr(Schema.String)),
    OriginType: Schema.optional(Schema.NullOr(Schema.Union([PullZoneOriginType]))),
    OriginUrl: Schema.optional(Schema.NullOr(Schema.String)),
    PermaCacheStorageZoneId: Schema.optional(Schema.NullOr(Schema.Int)),
    PermaCacheType: Schema.optional(Schema.NullOr(Schema.Union([PermaCacheType]))),
    PreloadingScreenCode: Schema.optional(Schema.NullOr(Schema.String)),
    PreloadingScreenCodeEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    PreloadingScreenDelay: Schema.optional(Schema.NullOr(Schema.Int)),
    PreloadingScreenEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    PreloadingScreenLogoUrl: Schema.optional(Schema.NullOr(Schema.String)),
    PreloadingScreenShowOnFirstVisit: Schema.optional(Schema.Boolean),
    PreloadingScreenTheme: Schema.optional(Schema.NullOr(Schema.Union([PreloadingScreenTheme]))),
    QueryStringVaryParameters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    RequestCoalescingTimeout: Schema.optional(Schema.NullOr(Schema.Int)),
    RequestLimit: Schema.optional(Schema.NullOr(Schema.Int)),
    RoutingFilters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    ShieldDDosProtectionEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ShieldDDosProtectionType: Schema.optional(Schema.NullOr(Schema.Union([ShieldDDosProtectionType]))),
    StickySessionClientHeaders: Schema.optional(Schema.NullOr(Schema.String)),
    StickySessionCookieName: Schema.optional(Schema.NullOr(Schema.String)),
    StickySessionType: Schema.optional(Schema.NullOr(Schema.Union([StickySessionType]))),
    StorageZoneId: Schema.optional(Schema.NullOr(Schema.Int)),
    TlsSecurityLevel: Schema.optional(Schema.NullOr(Schema.Union([TlsSecurityLevelType]))),
    Type: Schema.optional(Schema.NullOr(Schema.Union([PullZoneType]))),
    UseBackgroundUpdate: Schema.optional(Schema.NullOr(Schema.Boolean)),
    UseStaleWhileOffline: Schema.optional(Schema.NullOr(Schema.Boolean)),
    UseStaleWhileUpdating: Schema.optional(Schema.NullOr(Schema.Boolean)),
    VerifyOriginSSL: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ZoneSecurityEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ZoneSecurityIncludeHashRemoteIP: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type PullZoneAddModel = typeof PullZoneAddModel.Type;

export const PullZoneCountModel = Schema.Struct({
    Count: Schema.optional(Schema.Int)
  });

export type PullZoneCountModel = typeof PullZoneCountModel.Type;

export const PullZoneModel = Schema.Struct({
    AWSSigningEnabled: Schema.optional(Schema.Boolean),
    AWSSigningKey: Schema.optional(Schema.NullOr(Schema.String)),
    AWSSigningRegionName: Schema.optional(Schema.NullOr(Schema.String)),
    AWSSigningSecret: Schema.optional(Schema.NullOr(Schema.String)),
    AccessControlOriginHeaderExtensions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    AddCanonicalHeader: Schema.optional(Schema.Boolean),
    AddHostHeader: Schema.optional(Schema.Boolean),
    AfricaDiscount: Schema.optional(Schema.Int),
    AllowedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    AsiaOceaniaDiscount: Schema.optional(Schema.Int),
    BlockNoneReferrer: Schema.optional(Schema.Boolean),
    BlockPostRequests: Schema.optional(Schema.Boolean),
    BlockRootPathAccess: Schema.optional(Schema.Boolean),
    BlockedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedIps: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BudgetRedirectedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BunnyAiImageBlueprints: Schema.optional(Schema.NullOr(Schema.Array(BunnyAiImageBlueprintModel))),
    BurstSize: Schema.optional(Schema.Int),
    CacheControlMaxAgeOverride: Schema.optional(Schema.Int),
    CacheControlPublicMaxAgeOverride: Schema.optional(Schema.Int),
    CacheErrorResponses: Schema.optional(Schema.Boolean),
    CacheKeyHeaders: Schema.optional(Schema.NullOr(Schema.String)),
    CacheVersion: Schema.optional(Schema.Int),
    CnameDomain: Schema.optional(Schema.NullOr(Schema.String)),
    ConnectionLimitPerIPCount: Schema.optional(Schema.Int),
    CookieVaryParameters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    DisableCookies: Schema.optional(Schema.Boolean),
    DisableLetsEncrypt: Schema.optional(Schema.Boolean),
    DnsRecordId: Schema.optional(Schema.Int),
    DnsRecordValue: Schema.optional(Schema.NullOr(Schema.String)),
    DnsZoneId: Schema.optional(Schema.Int),
    EUUSDiscount: Schema.optional(Schema.Int),
    EdgeRules: Schema.optional(Schema.NullOr(Schema.Array(EdgeRuleV2Model))),
    EdgeScriptExecutionPhase: Schema.optional(Schema.Union([ExecutionPhase])),
    EdgeScriptId: Schema.optional(Schema.Int),
    EnableAccessControlOriginHeader: Schema.optional(Schema.Boolean),
    EnableAutoSSL: Schema.optional(Schema.Boolean),
    EnableAvifVary: Schema.optional(Schema.Boolean),
    EnableBunnyImageAi: Schema.optional(Schema.Boolean),
    EnableCacheSlice: Schema.optional(Schema.Boolean),
    EnableCookieVary: Schema.optional(Schema.Boolean),
    EnableCountryCodeVary: Schema.optional(Schema.Boolean),
    EnableCountryStateCodeVary: Schema.optional(Schema.Boolean),
    EnableExtendedLogging: Schema.optional(Schema.Boolean),
    EnableGeoZoneAF: Schema.optional(Schema.Boolean),
    EnableGeoZoneASIA: Schema.optional(Schema.Boolean),
    EnableGeoZoneEU: Schema.optional(Schema.Boolean),
    EnableGeoZoneSA: Schema.optional(Schema.Boolean),
    EnableGeoZoneUS: Schema.optional(Schema.Boolean),
    EnableHostnameVary: Schema.optional(Schema.Boolean),
    EnableLogging: Schema.optional(Schema.Boolean),
    EnableMobileVary: Schema.optional(Schema.Boolean),
    EnableOriginShield: Schema.optional(Schema.Boolean),
    EnableQueryStringOrdering: Schema.optional(Schema.Boolean),
    EnableRequestCoalescing: Schema.optional(Schema.Boolean),
    EnableSafeHop: Schema.optional(Schema.Boolean),
    EnableSmartCache: Schema.optional(Schema.Boolean),
    EnableTLS1: Schema.optional(Schema.Boolean),
    EnableTLS1_1: Schema.optional(Schema.Boolean),
    EnableWebPVary: Schema.optional(Schema.Boolean),
    EnableWebSockets: Schema.optional(Schema.Boolean),
    Enabled: Schema.optional(Schema.Boolean),
    ErrorPageCustomCode: Schema.optional(Schema.NullOr(Schema.String)),
    ErrorPageEnableCustomCode: Schema.optional(Schema.Boolean),
    ErrorPageEnableStatuspageWidget: Schema.optional(Schema.Boolean),
    ErrorPageStatuspageCode: Schema.optional(Schema.NullOr(Schema.String)),
    ErrorPageWhitelabel: Schema.optional(Schema.Boolean),
    FollowRedirects: Schema.optional(Schema.Boolean),
    Hostnames: Schema.optional(Schema.NullOr(Schema.Array(HostnameModel))),
    Id: Schema.optional(Schema.Int),
    IgnoreQueryStrings: Schema.optional(Schema.Boolean),
    IpFamilyPolicy: Schema.optional(Schema.Union([IpFamilyPolicy])),
    LimitRateAfter: Schema.optional(Schema.Number),
    LimitRatePerSecond: Schema.optional(Schema.Number),
    LoadBalancerId: Schema.optional(Schema.NullOr(Schema.Int)),
    LogAnonymizationType: Schema.optional(Schema.Union([LogAnonymizationType])),
    LogFormat: Schema.optional(Schema.Union([PullZoneLogFormat])),
    LogForwardingEnabled: Schema.optional(Schema.Boolean),
    LogForwardingFormat: Schema.optional(Schema.Union([PullZoneLogFormat])),
    LogForwardingHostname: Schema.optional(Schema.NullOr(Schema.String)),
    LogForwardingPort: Schema.optional(Schema.Int),
    LogForwardingProtocol: Schema.optional(Schema.Union([PullZoneLogForwarderProtocolType])),
    LogForwardingToken: Schema.optional(Schema.NullOr(Schema.String)),
    LoggingIPAnonymizationEnabled: Schema.optional(Schema.Boolean),
    LoggingSaveToStorage: Schema.optional(Schema.Boolean),
    LoggingStorageZoneId: Schema.optional(Schema.Int),
    MagicContainersAppId: Schema.optional(Schema.NullOr(Schema.String)),
    MagicContainersEndpointId: Schema.optional(Schema.NullOr(Schema.String)),
    MaxWebSocketConnections: Schema.optional(Schema.Int),
    MiddlewareScriptId: Schema.optional(Schema.NullOr(Schema.Int)),
    MonthlyBandwidthLimit: Schema.optional(Schema.Int),
    MonthlyBandwidthUsed: Schema.optional(Schema.Int),
    MonthlyCharges: Schema.optional(Schema.Number),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerAutomaticOptimizationEnabled: Schema.optional(Schema.Boolean),
    OptimizerClasses: Schema.optional(Schema.NullOr(Schema.Array(OptimizerClassModel))),
    OptimizerDesktopMaxWidth: Schema.optional(Schema.Int),
    OptimizerEnableManipulationEngine: Schema.optional(Schema.Boolean),
    OptimizerEnableUpscaling: Schema.optional(Schema.Boolean),
    OptimizerEnableWebP: Schema.optional(Schema.Boolean),
    OptimizerEnabled: Schema.optional(Schema.Boolean),
    OptimizerForceClasses: Schema.optional(Schema.Boolean),
    OptimizerHtmlToMarkdown: Schema.optional(Schema.Union([OptimizerHtmlToMarkdownType])),
    OptimizerImageQuality: Schema.optional(Schema.Int),
    OptimizerLlmsTxt: Schema.optional(Schema.Boolean),
    OptimizerMinifyCSS: Schema.optional(Schema.Boolean),
    OptimizerMinifyJavaScript: Schema.optional(Schema.Boolean),
    OptimizerMobileImageQuality: Schema.optional(Schema.Int),
    OptimizerMobileMaxWidth: Schema.optional(Schema.Int),
    OptimizerPrerenderHtml: Schema.optional(Schema.Boolean),
    OptimizerPricing: Schema.optional(Schema.Number),
    OptimizerStaticHtmlEnabled: Schema.optional(Schema.Boolean),
    OptimizerStaticHtmlWordPressBypassCookie: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerStaticHtmlWordPressPath: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerTunnelActiveProbingEnabled: Schema.optional(Schema.Boolean),
    OptimizerTunnelEnabled: Schema.optional(Schema.Boolean),
    OptimizerWatermarkEnabled: Schema.optional(Schema.Boolean),
    OptimizerWatermarkMinImageSize: Schema.optional(Schema.Int),
    OptimizerWatermarkOffset: Schema.optional(Schema.Number),
    OptimizerWatermarkPosition: Schema.optional(Schema.Union([OptimizerWatermarkPosition])),
    OptimizerWatermarkUrl: Schema.optional(Schema.NullOr(Schema.String)),
    OriginConnectTimeout: Schema.optional(Schema.Int),
    OriginHostHeader: Schema.optional(Schema.NullOr(Schema.String)),
    OriginLinkValue: Schema.optional(Schema.NullOr(Schema.String)),
    OriginResponseTimeout: Schema.optional(Schema.Int),
    OriginRetries: Schema.optional(Schema.Int),
    OriginRetry5XXResponses: Schema.optional(Schema.Boolean),
    OriginRetryConnectionTimeout: Schema.optional(Schema.Boolean),
    OriginRetryDelay: Schema.optional(Schema.Int),
    OriginRetryResponseTimeout: Schema.optional(Schema.Boolean),
    OriginShieldEnableConcurrencyLimit: Schema.optional(Schema.Boolean),
    OriginShieldMaxConcurrentRequests: Schema.optional(Schema.Int),
    OriginShieldMaxQueuedRequests: Schema.optional(Schema.Int),
    OriginShieldQueueMaxWaitTime: Schema.optional(Schema.Int),
    OriginShieldZoneCode: Schema.optional(Schema.NullOr(Schema.String)),
    OriginType: Schema.optional(Schema.Union([PullZoneOriginType])),
    OriginUrl: Schema.optional(Schema.NullOr(Schema.String)),
    PermaCacheStorageZoneId: Schema.optional(Schema.Int),
    PermaCacheType: Schema.optional(Schema.Union([PermaCacheType])),
    PreloadingScreenCode: Schema.optional(Schema.NullOr(Schema.String)),
    PreloadingScreenCodeEnabled: Schema.optional(Schema.Boolean),
    PreloadingScreenDelay: Schema.optional(Schema.Int),
    PreloadingScreenEnabled: Schema.optional(Schema.Boolean),
    PreloadingScreenLogoUrl: Schema.optional(Schema.NullOr(Schema.String)),
    PreloadingScreenShowOnFirstVisit: Schema.optional(Schema.Boolean),
    PreloadingScreenTheme: Schema.optional(Schema.Union([PreloadingScreenTheme])),
    PriceOverride: Schema.optional(Schema.Number),
    QueryStringVaryParameters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    RequestCoalescingTimeout: Schema.optional(Schema.Int),
    RequestLimit: Schema.optional(Schema.Int),
    RoutingFilters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    ShieldDDosProtectionEnabled: Schema.optional(Schema.Boolean),
    ShieldDDosProtectionType: Schema.optional(Schema.Union([ShieldDDosProtectionType])),
    SouthAmericaDiscount: Schema.optional(Schema.Int),
    StickySessionClientHeaders: Schema.optional(Schema.NullOr(Schema.String)),
    StickySessionCookieName: Schema.optional(Schema.NullOr(Schema.String)),
    StickySessionType: Schema.optional(Schema.Union([StickySessionType])),
    StorageZoneId: Schema.optional(Schema.Int),
    Suspended: Schema.optional(Schema.Boolean),
    TlsSecurityLevel: Schema.optional(Schema.Union([TlsSecurityLevelType])),
    Type: Schema.optional(Schema.Union([PullZoneType])),
    UseBackgroundUpdate: Schema.optional(Schema.Boolean),
    UseStaleWhileOffline: Schema.optional(Schema.Boolean),
    UseStaleWhileUpdating: Schema.optional(Schema.Boolean),
    UserId: Schema.optional(Schema.NullOr(Schema.String)),
    VerifyOriginSSL: Schema.optional(Schema.Boolean),
    VideoLibraryId: Schema.optional(Schema.Int),
    ZoneSecurityEnabled: Schema.optional(Schema.Boolean),
    ZoneSecurityIncludeHashRemoteIP: Schema.optional(Schema.Boolean),
    ZoneSecurityKey: Schema.optional(Schema.NullOr(Schema.String))
  });

export type PullZoneModel = typeof PullZoneModel.Type;

export const PullZonePurgeModel = Schema.Struct({
    CacheTag: Schema.optional(Schema.NullOr(Schema.String))
  });

export type PullZonePurgeModel = typeof PullZonePurgeModel.Type;

export const PullZoneSettingsModel = Schema.Struct({
    AWSSigningEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AWSSigningKey: Schema.optional(Schema.NullOr(Schema.String)),
    AWSSigningRegionName: Schema.optional(Schema.NullOr(Schema.String)),
    AWSSigningSecret: Schema.optional(Schema.NullOr(Schema.String)),
    AccessControlOriginHeaderExtensions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    AddCanonicalHeader: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AddHostHeader: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AllowedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockNoneReferrer: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BlockPostRequests: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BlockRootPathAccess: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BlockedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedIps: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedReferrers: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BudgetRedirectedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BunnyAiImageBlueprints: Schema.optional(Schema.NullOr(Schema.Array(BunnyAiImageBlueprintModel))),
    BurstSize: Schema.optional(Schema.NullOr(Schema.Int)),
    CacheControlBrowserMaxAgeOverride: Schema.optional(Schema.NullOr(Schema.Int)),
    CacheControlMaxAgeOverride: Schema.optional(Schema.NullOr(Schema.Int)),
    CacheControlPublicMaxAgeOverride: Schema.optional(Schema.NullOr(Schema.Int)),
    CacheErrorResponses: Schema.optional(Schema.NullOr(Schema.Boolean)),
    CacheKeyHeaders: Schema.optional(Schema.NullOr(Schema.String)),
    ConnectionLimitPerIPCount: Schema.optional(Schema.NullOr(Schema.Int)),
    CookieVaryParameters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    DisableCookies: Schema.optional(Schema.NullOr(Schema.Boolean)),
    DisableLetsEncrypt: Schema.optional(Schema.NullOr(Schema.Boolean)),
    DnsOriginPort: Schema.optional(Schema.NullOr(Schema.Int)),
    DnsOriginScheme: Schema.optional(Schema.NullOr(Schema.String)),
    EdgeScriptExecutionPhase: Schema.optional(Schema.NullOr(Schema.Union([ExecutionPhase]))),
    EdgeScriptId: Schema.optional(Schema.NullOr(Schema.Int)),
    EnableAccessControlOriginHeader: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableAutoSSL: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableAvifVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableBunnyImageAi: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCacheSlice: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCookieVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCountryCodeVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCountryStateCodeVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneAF: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneASIA: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneEU: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneSA: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableGeoZoneUS: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableHostnameVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableLogging: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableMobileVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableOriginShield: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableQueryStringOrdering: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableRequestCoalescing: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableSafeHop: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableSmartCache: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTLS1: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTLS1_1: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableWebSockets: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableWebpVary: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ErrorPageCustomCode: Schema.optional(Schema.NullOr(Schema.String)),
    ErrorPageEnableCustomCode: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ErrorPageEnableStatuspageWidget: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ErrorPageStatuspageCode: Schema.optional(Schema.NullOr(Schema.String)),
    ErrorPageWhitelabel: Schema.optional(Schema.NullOr(Schema.Boolean)),
    FollowRedirects: Schema.optional(Schema.NullOr(Schema.Boolean)),
    IgnoreQueryStrings: Schema.optional(Schema.NullOr(Schema.Boolean)),
    IpFamilyPolicy: Schema.optional(Schema.NullOr(Schema.Union([IpFamilyPolicy]))),
    LimitRateAfter: Schema.optional(Schema.NullOr(Schema.Number)),
    LimitRatePerSecond: Schema.optional(Schema.NullOr(Schema.Int)),
    LoadBalancerId: Schema.optional(Schema.NullOr(Schema.Int)),
    LogAnonymizationType: Schema.optional(Schema.NullOr(Schema.Union([LogAnonymizationType]))),
    LogFormat: Schema.optional(Schema.NullOr(Schema.Union([PullZoneLogFormat]))),
    LogForwardingEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LogForwardingFormat: Schema.optional(Schema.NullOr(Schema.Union([PullZoneLogFormat]))),
    LogForwardingHostname: Schema.optional(Schema.NullOr(Schema.String)),
    LogForwardingPort: Schema.optional(Schema.NullOr(Schema.Int)),
    LogForwardingProtocol: Schema.optional(Schema.NullOr(Schema.Union([PullZoneLogForwarderProtocolType]))),
    LogForwardingToken: Schema.optional(Schema.NullOr(Schema.String)),
    LoggingIPAnonymizationEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LoggingSaveToStorage: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LoggingStorageZoneId: Schema.optional(Schema.NullOr(Schema.Int)),
    MagicContainersAppId: Schema.optional(Schema.NullOr(Schema.String)),
    MagicContainersEndpointId: Schema.optional(Schema.NullOr(Schema.String)),
    MaxWebSocketConnections: Schema.optional(Schema.NullOr(Schema.Int)),
    MiddlewareScriptId: Schema.optional(Schema.NullOr(Schema.Int)),
    MonthlyBandwidthLimit: Schema.optional(Schema.NullOr(Schema.Int)),
    OptimizerAutomaticOptimizationEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerClasses: Schema.optional(Schema.NullOr(Schema.Array(PullZoneOptimizerClassModel))),
    OptimizerDesktopMaxWidth: Schema.optional(Schema.NullOr(Schema.Int)),
    OptimizerEnableManipulationEngine: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerEnableUpscaling: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerEnableWebP: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerForceClasses: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerHtmlToMarkdown: Schema.optional(Schema.NullOr(Schema.Union([OptimizerHtmlToMarkdownType]))),
    OptimizerImageQuality: Schema.optional(Schema.NullOr(Schema.Int)),
    OptimizerLlmsTxt: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerMinifyCSS: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerMinifyJavaScript: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerMobileImageQuality: Schema.optional(Schema.NullOr(Schema.Int)),
    OptimizerMobileMaxWidth: Schema.optional(Schema.NullOr(Schema.Int)),
    OptimizerPrerenderHtml: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerStaticHtmlEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerStaticHtmlWordPressBypassCookie: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerStaticHtmlWordPressPath: Schema.optional(Schema.NullOr(Schema.String)),
    OptimizerTunnelActiveProbingEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerTunnelEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerWatermarkEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OptimizerWatermarkMinImageSize: Schema.optional(Schema.NullOr(Schema.Int)),
    OptimizerWatermarkOffset: Schema.optional(Schema.NullOr(Schema.Number)),
    OptimizerWatermarkPosition: Schema.optional(Schema.NullOr(Schema.Union([OptimizerWatermarkPosition]))),
    OptimizerWatermarkUrl: Schema.optional(Schema.NullOr(Schema.String)),
    OriginConnectTimeout: Schema.optional(Schema.NullOr(Schema.Int)),
    OriginHostHeader: Schema.optional(Schema.NullOr(Schema.String)),
    OriginResponseTimeout: Schema.optional(Schema.NullOr(Schema.Int)),
    OriginRetries: Schema.optional(Schema.NullOr(Schema.Int)),
    OriginRetry5XXResponses: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginRetryConnectionTimeout: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginRetryDelay: Schema.optional(Schema.NullOr(Schema.Int)),
    OriginRetryResponseTimeout: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginShieldEnableConcurrencyLimit: Schema.optional(Schema.NullOr(Schema.Boolean)),
    OriginShieldMaxConcurrentRequests: Schema.optional(Schema.NullOr(Schema.Int)),
    OriginShieldMaxQueuedRequests: Schema.optional(Schema.NullOr(Schema.Int)),
    OriginShieldQueueMaxWaitTime: Schema.optional(Schema.NullOr(Schema.Int)),
    OriginShieldZoneCode: Schema.optional(Schema.NullOr(Schema.String)),
    OriginType: Schema.optional(Schema.NullOr(Schema.Union([PullZoneOriginType]))),
    OriginUrl: Schema.optional(Schema.NullOr(Schema.String)),
    PermaCacheStorageZoneId: Schema.optional(Schema.NullOr(Schema.Int)),
    PermaCacheType: Schema.optional(Schema.NullOr(Schema.Union([PermaCacheType]))),
    PreloadingScreenCode: Schema.optional(Schema.NullOr(Schema.String)),
    PreloadingScreenCodeEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    PreloadingScreenDelay: Schema.optional(Schema.NullOr(Schema.Int)),
    PreloadingScreenEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    PreloadingScreenLogoUrl: Schema.optional(Schema.NullOr(Schema.String)),
    PreloadingScreenShowOnFirstVisit: Schema.optional(Schema.Boolean),
    PreloadingScreenTheme: Schema.optional(Schema.NullOr(Schema.Union([PreloadingScreenTheme]))),
    QueryStringVaryParameters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    RequestCoalescingTimeout: Schema.optional(Schema.NullOr(Schema.Int)),
    RequestLimit: Schema.optional(Schema.NullOr(Schema.Int)),
    RoutingFilters: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    ShieldDDosProtectionEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ShieldDDosProtectionType: Schema.optional(Schema.NullOr(Schema.Union([ShieldDDosProtectionType]))),
    StickySessionClientHeaders: Schema.optional(Schema.NullOr(Schema.String)),
    StickySessionCookieName: Schema.optional(Schema.NullOr(Schema.String)),
    StickySessionType: Schema.optional(Schema.NullOr(Schema.Union([StickySessionType]))),
    StorageZoneId: Schema.optional(Schema.NullOr(Schema.Int)),
    TlsSecurityLevel: Schema.optional(Schema.NullOr(Schema.Union([TlsSecurityLevelType]))),
    Type: Schema.optional(Schema.NullOr(Schema.Union([PullZoneType]))),
    UseBackgroundUpdate: Schema.optional(Schema.NullOr(Schema.Boolean)),
    UseStaleWhileOffline: Schema.optional(Schema.NullOr(Schema.Boolean)),
    UseStaleWhileUpdating: Schema.optional(Schema.NullOr(Schema.Boolean)),
    VerifyOriginSSL: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ZoneSecurityEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ZoneSecurityIncludeHashRemoteIP: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type PullZoneSettingsModel = typeof PullZoneSettingsModel.Type;

export const RegionModel = Schema.Struct({
    AllowLatencyRouting: Schema.optional(Schema.Boolean),
    ContinentCode: Schema.optional(Schema.NullOr(Schema.String)),
    CountryCode: Schema.optional(Schema.NullOr(Schema.String)),
    Id: Schema.optional(Schema.Int),
    Latitude: Schema.optional(Schema.Number),
    Longitude: Schema.optional(Schema.Number),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    PricePerGigabyte: Schema.optional(Schema.Number),
    RegionCode: Schema.optional(Schema.NullOr(Schema.String))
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

export const SafeHopStatisticsModel = Schema.Struct({
    RequestsRetriedChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    RequestsSavedChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    TotalRequestsRetried: Schema.optional(Schema.Number),
    TotalRequestsSaved: Schema.optional(Schema.Number)
  });

export type SafeHopStatisticsModel = typeof SafeHopStatisticsModel.Type;

export const SearchResultItemModel = Schema.Struct({
    Id: Schema.optional(Schema.Int),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Type: Schema.optional(Schema.NullOr(Schema.String))
  });

export type SearchResultItemModel = typeof SearchResultItemModel.Type;

export const SearchResultsModel = Schema.Struct({
    From: Schema.optional(Schema.Int),
    Query: Schema.optional(Schema.NullOr(Schema.String)),
    SearchResults: Schema.optional(Schema.NullOr(Schema.Array(SearchResultItemModel))),
    Size: Schema.optional(Schema.Int),
    Total: Schema.optional(Schema.Int)
  });

export type SearchResultsModel = typeof SearchResultsModel.Type;

export const StatisticsModel = Schema.Struct({
    AverageOriginResponseTime: Schema.optional(Schema.Int),
    BandwidthCachedChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    BandwidthUsedChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    CacheHitRate: Schema.optional(Schema.Number),
    CacheHitRateChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    Error3xxChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    Error4xxChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    Error5xxChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    GeoTrafficDistribution: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    OriginResponseTimeChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    OriginShieldBandwidthUsedChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    OriginShieldInternalBandwidthUsedChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    OriginTrafficChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    PullRequestsPulledChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    RequestsServedChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    TotalBandwidthUsed: Schema.optional(Schema.Int),
    TotalOriginTraffic: Schema.optional(Schema.Int),
    TotalRequestsServed: Schema.optional(Schema.Int),
    UserBalanceHistoryChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number)))
  });

export type StatisticsModel = typeof StatisticsModel.Type;

export const StorageRegionModel = Schema.Struct({
    Code: Schema.optional(Schema.NullOr(Schema.String)),
    Continent: Schema.optional(Schema.NullOr(Schema.String)),
    Endpoint: Schema.optional(Schema.NullOr(Schema.String)),
    IsMainRegionSupported: Schema.optional(Schema.Boolean),
    IsS3Supported: Schema.optional(Schema.Boolean),
    Latitude: Schema.optional(Schema.Number),
    Longitude: Schema.optional(Schema.Number),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    PricePerGigabyte: Schema.optional(Schema.Number),
    S3Endpoint: Schema.optional(Schema.NullOr(Schema.String)),
    Tier: Schema.optional(Schema.Int)
  });

export type StorageRegionModel = typeof StorageRegionModel.Type;

export const StorageZoneEgressStatisticsModel = Schema.Struct({
    FtpEgressChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    FtpEgressTotal: Schema.optional(Schema.Int),
    HttpEgressChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    HttpEgressTotal: Schema.optional(Schema.Int),
    S3EgressChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    S3EgressTotal: Schema.optional(Schema.Int),
    S3PresignedEgressChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    S3PresignedEgressTotal: Schema.optional(Schema.Int),
    SftpEgressChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    SftpEgressTotal: Schema.optional(Schema.Int),
    TotalEgress: Schema.optional(Schema.Int),
    TotalEgressChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int)))
  });

export type StorageZoneEgressStatisticsModel = typeof StorageZoneEgressStatisticsModel.Type;

export const StorageZoneS3Type = Schema.Literals([0, 1]);

export type StorageZoneS3Type = typeof StorageZoneS3Type.Type;

export const StorageZoneTier = Schema.Literals([0, 1]);

export type StorageZoneTier = typeof StorageZoneTier.Type;

export const StorageZoneModel = Schema.Struct({
    Custom404FilePath: Schema.optional(Schema.NullOr(Schema.String)),
    DateModified: Schema.optional(Schema.DateFromString),
    Deleted: Schema.optional(Schema.Boolean),
    Discount: Schema.optional(Schema.Int),
    FilesStored: Schema.optional(Schema.Int),
    Id: Schema.optional(Schema.Int),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Password: Schema.optional(Schema.NullOr(Schema.String)),
    PriceOverride: Schema.optional(Schema.Number),
    PullZones: Schema.optional(Schema.NullOr(Schema.Array(PullZoneModel))),
    ReadOnlyPassword: Schema.optional(Schema.NullOr(Schema.String)),
    Region: Schema.optional(Schema.NullOr(Schema.String)),
    ReplicationChangeInProgress: Schema.optional(Schema.Boolean),
    ReplicationRegions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    Rewrite404To200: Schema.optional(Schema.Boolean),
    S3Hostname: Schema.optional(Schema.NullOr(Schema.String)),
    StorageHostname: Schema.optional(Schema.NullOr(Schema.String)),
    StorageUsed: Schema.optional(Schema.Int),
    StorageZoneType: Schema.optional(Schema.Union([StorageZoneS3Type])),
    UserId: Schema.optional(Schema.NullOr(Schema.String)),
    ZoneTier: Schema.optional(Schema.Union([StorageZoneTier]))
  });

export type StorageZoneModel = typeof StorageZoneModel.Type;

export const StorageZoneModelAdd = Schema.Struct({
    Name: Schema.String,
    Region: Schema.String,
    ReplicationRegions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    StorageZoneType: Schema.optional(Schema.Union([StorageZoneS3Type])),
    ZoneTier: Schema.optional(Schema.Union([StorageZoneTier]))
  });

export type StorageZoneModelAdd = typeof StorageZoneModelAdd.Type;

export const StorageZoneSettingsModel = Schema.Struct({
    Custom404FilePath: Schema.optional(Schema.NullOr(Schema.String)),
    OriginUrl: Schema.optional(Schema.NullOr(Schema.String)),
    ReplicationZones: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    Rewrite404To200: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type StorageZoneSettingsModel = typeof StorageZoneSettingsModel.Type;

export const StorageZoneStatisticsModel = Schema.Struct({
    FileCountChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int))),
    StorageUsedChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Int)))
  });

export type StorageZoneStatisticsModel = typeof StorageZoneStatisticsModel.Type;

export const ToggleRequestModel = Schema.Struct({
    Id: Schema.optional(Schema.Int),
    Value: Schema.optional(Schema.Boolean)
  });

export type ToggleRequestModel = typeof ToggleRequestModel.Type;

export const TriggerDnsZoneRecordScanRequest = Schema.Struct({
    Domain: Schema.optional(Schema.NullOr(Schema.String)),
    ZoneId: Schema.optional(Schema.NullOr(Schema.Int))
  });

export type TriggerDnsZoneRecordScanRequest = typeof TriggerDnsZoneRecordScanRequest.Type;

export const UpdateDnsRecordModel = Schema.Struct({
    Accelerated: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AutoSslIssuance: Schema.optional(Schema.NullOr(Schema.Boolean)),
    Comment: Schema.optional(Schema.NullOr(Schema.String)),
    Disabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnviromentalVariables: Schema.optional(Schema.NullOr(Schema.Array(DnsRecordEnviromentalVariableModel))),
    Flags: Schema.optional(Schema.NullOr(Schema.Int)),
    GeolocationLatitude: Schema.optional(Schema.NullOr(Schema.Number)),
    GeolocationLongitude: Schema.optional(Schema.NullOr(Schema.Number)),
    Id: Schema.optional(Schema.Int),
    LatencyZone: Schema.optional(Schema.NullOr(Schema.String)),
    MonitorType: Schema.optional(Schema.NullOr(Schema.Union([DnsMonitoringType]))),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    Port: Schema.optional(Schema.NullOr(Schema.Int)),
    Priority: Schema.optional(Schema.NullOr(Schema.Int)),
    PullZoneId: Schema.optional(Schema.NullOr(Schema.Int)),
    ScriptId: Schema.optional(Schema.NullOr(Schema.Int)),
    SmartRoutingType: Schema.optional(Schema.NullOr(Schema.Union([DnsSmartRoutingType]))),
    Tag: Schema.optional(Schema.NullOr(Schema.String)),
    Ttl: Schema.optional(Schema.NullOr(Schema.Int)),
    Type: Schema.optional(Schema.NullOr(Schema.Union([DnsRecordTypes]))),
    Value: Schema.optional(Schema.NullOr(Schema.String)),
    Weight: Schema.optional(Schema.NullOr(Schema.Int))
  });

export type UpdateDnsRecordModel = typeof UpdateDnsRecordModel.Type;

export const UpdateDnsZoneModel = Schema.Struct({
    CertificateKeyType: Schema.optional(Schema.NullOr(Schema.Union([PrivateKeyType]))),
    CustomNameserversEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LogAnonymizationType: Schema.optional(Schema.NullOr(Schema.Union([LogAnonymizationType]))),
    LoggingEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    LoggingIPAnonymizationEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    Nameserver1: Schema.optional(Schema.NullOr(Schema.String)),
    Nameserver2: Schema.optional(Schema.NullOr(Schema.String)),
    SoaEmail: Schema.optional(Schema.NullOr(Schema.String))
  });

export type UpdateDnsZoneModel = typeof UpdateDnsZoneModel.Type;

export const VideoGeoBlockingUpdateModel = Schema.Struct({
    AllowedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    BlockedCountries: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    Enabled: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type VideoGeoBlockingUpdateModel = typeof VideoGeoBlockingUpdateModel.Type;

export const VideoLibraryCreateModel = Schema.Struct({
    AllowDirectPlay: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AllowEarlyPlay: Schema.optional(Schema.NullOr(Schema.Boolean)),
    BlockNoneReferrer: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableMP4Fallback: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableMultiAudioTrackSupport: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribing: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribingChaptersGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribingDescriptionGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribingMomentsGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribingTitleGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnabledResolutions: Schema.optional(Schema.NullOr(Schema.String)),
    EncodingTier: Schema.optional(Schema.NullOr(Schema.Union([EncodingTier]))),
    JitEncodingEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    KeepOriginalFiles: Schema.optional(Schema.NullOr(Schema.Boolean)),
    Name: Schema.String,
    OutputCodecs: Schema.optional(Schema.NullOr(Schema.String)),
    PlayerVersion: Schema.optional(Schema.NullOr(Schema.Int)),
    ReplicationRegions: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    TranscribingCaptionLanguages: Schema.optional(Schema.NullOr(Schema.Array(Schema.String)))
  });

export type VideoLibraryCreateModel = typeof VideoLibraryCreateModel.Type;

export const VideoLibraryDrmStatisticsModel = Schema.Struct({
    LicensesIssuedChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number))),
    TotalLicensesIssued: Schema.optional(Schema.Int)
  });

export type VideoLibraryDrmStatisticsModel = typeof VideoLibraryDrmStatisticsModel.Type;

export const VideoLibraryLanguage = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    ShortCode: Schema.optional(Schema.NullOr(Schema.String)),
    SupportPlayerTranslation: Schema.optional(Schema.Boolean),
    SupportTranscribing: Schema.optional(Schema.Boolean),
    TranscribingAccuracy: Schema.optional(Schema.Int)
  });

export type VideoLibraryLanguage = typeof VideoLibraryLanguage.Type;

export const VideoLibraryTranscriptionStatisticsModel = Schema.Struct({
    TotalTranscriptionSeconds: Schema.optional(Schema.Int),
    TranscriptionSecondsChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.Number)))
  });

export type VideoLibraryTranscriptionStatisticsModel = typeof VideoLibraryTranscriptionStatisticsModel.Type;

export const VideoLibraryUpdateModel = Schema.Struct({
    AllowDirectPlay: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AllowEarlyPlay: Schema.optional(Schema.NullOr(Schema.Boolean)),
    AppleFairPlayDrm: Schema.optional(Schema.NullOr(Schema.Union([AppleFairPlayDrmUpdateModel]))),
    Bitrate1080p: Schema.optional(Schema.NullOr(Schema.Int)),
    Bitrate1440p: Schema.optional(Schema.NullOr(Schema.Int)),
    Bitrate2160p: Schema.optional(Schema.NullOr(Schema.Int)),
    Bitrate240p: Schema.optional(Schema.NullOr(Schema.Int)),
    Bitrate360p: Schema.optional(Schema.NullOr(Schema.Int)),
    Bitrate480p: Schema.optional(Schema.NullOr(Schema.Int)),
    Bitrate720p: Schema.optional(Schema.NullOr(Schema.Int)),
    BlockNoneReferrer: Schema.optional(Schema.NullOr(Schema.Boolean)),
    CaptionsBackground: Schema.optional(Schema.NullOr(Schema.String)),
    CaptionsFontColor: Schema.optional(Schema.NullOr(Schema.String)),
    CaptionsFontSize: Schema.optional(Schema.NullOr(Schema.Int)),
    Controls: Schema.optional(Schema.NullOr(Schema.String)),
    CustomHTML: Schema.optional(Schema.NullOr(Schema.String)),
    DrmVersion: Schema.optional(Schema.NullOr(Schema.Union([DrmVersion]))),
    EnableCaptionsInPlaylist: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableCompactControls: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableContentTagging: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableDRM: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableMP4Fallback: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableMultiAudioTrackSupport: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTokenAuthentication: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTokenIPVerification: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribing: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribingChaptersGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribingDescriptionGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribingMomentsGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnableTranscribingTitleGeneration: Schema.optional(Schema.NullOr(Schema.Boolean)),
    EnabledResolutions: Schema.optional(Schema.NullOr(Schema.String)),
    EncodingTier: Schema.optional(Schema.NullOr(Schema.Union([EncodingTier]))),
    ExposeOriginals: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ExposeVideoMetadata: Schema.optional(Schema.NullOr(Schema.Boolean)),
    FontFamily: Schema.optional(Schema.NullOr(Schema.String)),
    GeoBlocking: Schema.optional(Schema.NullOr(Schema.Union([VideoGeoBlockingUpdateModel]))),
    GoogleWidevineDrm: Schema.optional(Schema.NullOr(Schema.Union([GoogleWidevineDrmUpdateModel]))),
    JitEncodingEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    KeepOriginalFiles: Schema.optional(Schema.NullOr(Schema.Boolean)),
    Name: Schema.optional(Schema.NullOr(Schema.String)),
    OutputCodecs: Schema.optional(Schema.NullOr(Schema.String)),
    PlaybackSpeeds: Schema.optional(Schema.NullOr(Schema.String)),
    PlayerKeyColor: Schema.optional(Schema.NullOr(Schema.String)),
    PlayerTokenAuthenticationEnabled: Schema.optional(Schema.NullOr(Schema.Boolean)),
    PlayerVersion: Schema.optional(Schema.NullOr(Schema.Int)),
    RememberPlayerPosition: Schema.optional(Schema.NullOr(Schema.Boolean)),
    RemoveMetadataFromFallbackVideos: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ResetToken: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ScaleVideoUsingBothDimensions: Schema.optional(Schema.NullOr(Schema.Boolean)),
    ShowHeatmap: Schema.optional(Schema.NullOr(Schema.Boolean)),
    TranscribingCaptionLanguages: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    UILanguage: Schema.optional(Schema.NullOr(Schema.String)),
    UseSeparateAudioStream: Schema.optional(Schema.NullOr(Schema.Boolean)),
    VastTagUrl: Schema.optional(Schema.NullOr(Schema.String)),
    ViAiPublisherId: Schema.optional(Schema.NullOr(Schema.String)),
    WatermarkHeight: Schema.optional(Schema.NullOr(Schema.Int)),
    WatermarkPositionLeft: Schema.optional(Schema.NullOr(Schema.Int)),
    WatermarkPositionTop: Schema.optional(Schema.NullOr(Schema.Int)),
    WatermarkWidth: Schema.optional(Schema.NullOr(Schema.Int)),
    WebhookUrl: Schema.optional(Schema.NullOr(Schema.String))
  });

export type VideoLibraryUpdateModel = typeof VideoLibraryUpdateModel.Type;

export const ZoneAvailabilityRequestModel = Schema.Struct({
    Name: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ZoneAvailabilityRequestModel = typeof ZoneAvailabilityRequestModel.Type;
