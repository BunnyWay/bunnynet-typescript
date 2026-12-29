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

export const ApplicationRuntimeType = Schema.Literal("shared", "reserved");

export type ApplicationRuntimeType = typeof ApplicationRuntimeType.Type;

export const AutoscalingSettings = Schema.Struct({
    min: Schema.Number.pipe(Schema.int()),
    max: Schema.Number.pipe(Schema.int())
  });

export type AutoscalingSettings = typeof AutoscalingSettings.Type;

export const ContainerEntryPoint = Schema.Struct({
    command: Schema.optional(Schema.NullOr(Schema.String)),
    commandArray: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    arguments: Schema.optional(Schema.NullOr(Schema.String)),
    argumentsArray: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    workingDirectory: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ContainerEntryPoint = typeof ContainerEntryPoint.Type;

export const GrpcProbeRequestDetails = Schema.Struct({
    portNumber: Schema.optional(Schema.Number.pipe(Schema.int())),
    serviceName: Schema.optional(Schema.NullOr(Schema.String))
  });

export type GrpcProbeRequestDetails = typeof GrpcProbeRequestDetails.Type;

export const GrpcProbe = Schema.Struct({
    request: Schema.optional(GrpcProbeRequestDetails)
  });

export type GrpcProbe = typeof GrpcProbe.Type;

export const HttpGetProbeRequestDetails = Schema.Struct({
    path: Schema.optional(Schema.String),
    portNumber: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type HttpGetProbeRequestDetails = typeof HttpGetProbeRequestDetails.Type;

export const HttpStatusCode = Schema.Literal("continue", "switchingProtocols", "processing", "earlyHints", "ok", "created", "accepted", "nonAuthoritativeInformation", "noContent", "resetContent", "partialContent", "multiStatus", "alreadyReported", "imUsed", "multipleChoices", "movedPermanently", "found", "seeOther", "notModified", "useProxy", "unused", "temporaryRedirect", "permanentRedirect", "badRequest", "unauthorized", "paymentRequired", "forbidden", "notFound", "methodNotAllowed", "notAcceptable", "proxyAuthenticationRequired", "requestTimeout", "conflict", "gone", "lengthRequired", "preconditionFailed", "requestEntityTooLarge", "requestUriTooLong", "unsupportedMediaType", "requestedRangeNotSatisfiable", "expectationFailed", "misdirectedRequest", "unprocessableEntity", "locked", "failedDependency", "upgradeRequired", "preconditionRequired", "tooManyRequests", "requestHeaderFieldsTooLarge", "unavailableForLegalReasons", "internalServerError", "notImplemented", "badGateway", "serviceUnavailable", "gatewayTimeout", "httpVersionNotSupported", "variantAlsoNegotiates", "insufficientStorage", "loopDetected", "notExtended", "networkAuthenticationRequired");

export type HttpStatusCode = typeof HttpStatusCode.Type;

export const HttpGetProbeResponseDetails = Schema.Struct({
    expectedStatusCode: Schema.optional(HttpStatusCode)
  });

export type HttpGetProbeResponseDetails = typeof HttpGetProbeResponseDetails.Type;

export const HttpGetProbe = Schema.Struct({
    request: Schema.optional(HttpGetProbeRequestDetails),
    response: Schema.optional(HttpGetProbeResponseDetails)
  });

export type HttpGetProbe = typeof HttpGetProbe.Type;

export const TcpSocketProbeRequestDetails = Schema.Struct({
    portNumber: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type TcpSocketProbeRequestDetails = typeof TcpSocketProbeRequestDetails.Type;

export const TcpSocketProbe = Schema.Struct({
    request: Schema.optional(TcpSocketProbeRequestDetails)
  });

export type TcpSocketProbe = typeof TcpSocketProbe.Type;

export const ContainerProbe = Schema.Struct({
    initialDelaySeconds: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    periodSeconds: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    timeoutSeconds: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    failureThreshold: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    successThreshold: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    httpGet: Schema.optional(HttpGetProbe),
    tcpSocket: Schema.optional(TcpSocketProbe),
    grpc: Schema.optional(GrpcProbe)
  });

export type ContainerProbe = typeof ContainerProbe.Type;

export const ContainerProbes = Schema.Struct({
    startup: Schema.optional(ContainerProbe),
    readiness: Schema.optional(ContainerProbe),
    liveness: Schema.optional(ContainerProbe)
  });

export type ContainerProbes = typeof ContainerProbes.Type;

export const AnycastIpProtocolVersion = Schema.Literal("iPv4");

export type AnycastIpProtocolVersion = typeof AnycastIpProtocolVersion.Type;

export const Protocol = Schema.Literal("tcp", "udp", "sctp");

export type Protocol = typeof Protocol.Type;

export const ContainerPortMappingRequest = Schema.Struct({
    containerPort: Schema.Number.pipe(Schema.int()),
    exposedPort: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    protocols: Schema.optional(Schema.Array(Protocol))
  });

export type ContainerPortMappingRequest = typeof ContainerPortMappingRequest.Type;

export const AnycastEndpointRequest = Schema.Struct({
    type: AnycastIpProtocolVersion,
    portMappings: Schema.Array(ContainerPortMappingRequest)
  });

export type AnycastEndpointRequest = typeof AnycastEndpointRequest.Type;

export const StickySessionSettings = Schema.Struct({
    enabled: Schema.optional(Schema.Boolean),
    sessionHeaders: Schema.Array(Schema.String),
    cookieName: Schema.optional(Schema.String)
  });

export type StickySessionSettings = typeof StickySessionSettings.Type;

export const CdnEndpointRequest = Schema.Struct({
    isSslEnabled: Schema.optional(Schema.Boolean),
    containerUsesHttps: Schema.optional(Schema.NullOr(Schema.Boolean)),
    stickySessions: Schema.optional(StickySessionSettings),
    pullZoneId: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    portMappings: Schema.optional(Schema.Array(ContainerPortMappingRequest))
  });

export type CdnEndpointRequest = typeof CdnEndpointRequest.Type;

export const EndpointRequest = Schema.Struct({
    displayName: Schema.String,
    cdn: Schema.optional(CdnEndpointRequest),
    anycast: Schema.optional(AnycastEndpointRequest)
  });

export type EndpointRequest = typeof EndpointRequest.Type;

export const EnvironmentVariable = Schema.Struct({
    name: Schema.String,
    value: Schema.optional(Schema.String)
  });

export type EnvironmentVariable = typeof EnvironmentVariable.Type;

export const ImagePullPolicy = Schema.Literal("always", "ifNotPresent");

export type ImagePullPolicy = typeof ImagePullPolicy.Type;

export const VolumeMountRequest = Schema.Struct({
    name: Schema.String,
    mountPath: Schema.String
  });

export type VolumeMountRequest = typeof VolumeMountRequest.Type;

export const ContainerRequest = Schema.Struct({
    id: Schema.optional(Schema.NullOr(Schema.String)),
    name: Schema.String,
    image: Schema.optional(Schema.NullOr(Schema.String)),
    imageName: Schema.String,
    imageNamespace: Schema.String,
    imageTag: Schema.String,
    imageDigest: Schema.optional(Schema.NullOr(Schema.String)),
    imageRegistryId: Schema.String,
    imagePullPolicy: Schema.optional(ImagePullPolicy),
    entryPoint: Schema.optional(ContainerEntryPoint),
    probes: Schema.optional(ContainerProbes),
    environmentVariables: Schema.optional(Schema.Array(EnvironmentVariable)),
    endpoints: Schema.optional(Schema.Array(EndpointRequest)),
    volumeMounts: Schema.optional(Schema.Array(VolumeMountRequest))
  });

export type ContainerRequest = typeof ContainerRequest.Type;

export const GpuConfig = Schema.Struct({
    type: Schema.String,
    count: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type GpuConfig = typeof GpuConfig.Type;

export const RepositorySettings = Schema.Struct({
    templateRepository: Schema.optional(Schema.NullOr(Schema.String)),
    repositoryName: Schema.optional(Schema.NullOr(Schema.String)),
    owner: Schema.optional(Schema.NullOr(Schema.String))
  });

export type RepositorySettings = typeof RepositorySettings.Type;

export const RollingUpdateFailurePolicy = Schema.Literal("rollback", "complete");

export type RollingUpdateFailurePolicy = typeof RollingUpdateFailurePolicy.Type;

export const UpdateRegionSettingsRequest = Schema.Struct({
    allowedRegionIds: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    requiredRegionIds: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    maxAllowedRegions: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    nodeSelectors: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.String })))
  });

export type UpdateRegionSettingsRequest = typeof UpdateRegionSettingsRequest.Type;

export const VolumeRequest = Schema.Struct({
    name: Schema.String,
    size: Schema.Number.pipe(Schema.int())
  });

export type VolumeRequest = typeof VolumeRequest.Type;

export const AddApplicationRequest = Schema.Struct({
    name: Schema.String,
    slug: Schema.optional(Schema.NullOr(Schema.String)),
    runtimeType: ApplicationRuntimeType,
    terminationGracePeriodSeconds: Schema.optional(Schema.Number.pipe(Schema.int())),
    repositorySettings: Schema.optional(RepositorySettings),
    autoScaling: AutoscalingSettings,
    regionSettings: UpdateRegionSettingsRequest,
    rollingUpdateFailurePolicy: Schema.optional(RollingUpdateFailurePolicy),
    deploy: Schema.optional(Schema.NullOr(Schema.Boolean)),
    containerTemplates: Schema.optional(Schema.Array(ContainerRequest)),
    volumes: Schema.optional(Schema.Array(VolumeRequest)),
    gpu: Schema.optional(GpuConfig)
  });

export type AddApplicationRequest = typeof AddApplicationRequest.Type;

export const AddApplicationResponse = Schema.Struct({
    id: Schema.optional(Schema.String),
    slug: Schema.optional(Schema.NullOr(Schema.String))
  });

export type AddApplicationResponse = typeof AddApplicationResponse.Type;

export const AddContainerRequest = Schema.Struct({
    name: Schema.String,
    image: Schema.optional(Schema.NullOr(Schema.String)),
    imageName: Schema.String,
    imageNamespace: Schema.String,
    imageTag: Schema.String,
    imageDigest: Schema.optional(Schema.NullOr(Schema.String)),
    imageRegistryId: Schema.String,
    imagePullPolicy: Schema.optional(ImagePullPolicy),
    entryPoint: Schema.optional(ContainerEntryPoint),
    probes: Schema.optional(ContainerProbes),
    environmentVariables: Schema.optional(Schema.Array(EnvironmentVariable)),
    endpoints: Schema.optional(Schema.Array(EndpointRequest)),
    volumeMounts: Schema.optional(Schema.Array(VolumeMountRequest))
  });

export type AddContainerRequest = typeof AddContainerRequest.Type;

export const ApplicationStatus = Schema.Literal("unknown", "active", "progressing", "inactive", "failing", "suspended");

export type ApplicationStatus = typeof ApplicationStatus.Type;

export const EndpointType = Schema.Literal("cdn", "anycast", "publicIp");

export type EndpointType = typeof EndpointType.Type;

export const DisplayEndpoint = Schema.Struct({
    id: Schema.String,
    address: Schema.String,
    type: EndpointType
  });

export type DisplayEndpoint = typeof DisplayEndpoint.Type;

export const AppListItem = Schema.Struct({
    id: Schema.optional(Schema.String),
    name: Schema.optional(Schema.String),
    slug: Schema.optional(Schema.NullOr(Schema.String)),
    description: Schema.optional(Schema.String),
    displayEndpoint: Schema.optional(DisplayEndpoint),
    status: Schema.optional(ApplicationStatus)
  });

export type AppListItem = typeof AppListItem.Type;

export const ContainerInstance = Schema.Struct({
    id: Schema.String,
    templateId: Schema.String,
    podId: Schema.String,
    nodeIpAddress: Schema.String
  });

export type ContainerInstance = typeof ContainerInstance.Type;

export const EndpointInternalIp = Schema.Struct({
    address: Schema.String,
    region: Schema.String
  });

export type EndpointInternalIp = typeof EndpointInternalIp.Type;

export const ProtocolV3 = Schema.Literal("tcp", "udp", "sctp");

export type ProtocolV3 = typeof ProtocolV3.Type;

export const EndpointPortMapping = Schema.Struct({
    containerPort: Schema.Number.pipe(Schema.int()),
    exposedPort: Schema.Number.pipe(Schema.int()),
    protocols: Schema.Array(ProtocolV3)
  });

export type EndpointPortMapping = typeof EndpointPortMapping.Type;

export const EndpointStickySession = Schema.Struct({
    enabled: Schema.Boolean,
    sessionHeaders: Schema.Array(Schema.String),
    cookieName: Schema.String
  });

export type EndpointStickySession = typeof EndpointStickySession.Type;

export const ContainerEndpoint = Schema.Struct({
    id: Schema.String,
    displayName: Schema.String,
    publicHost: Schema.String,
    type: EndpointType,
    isSslEnabled: Schema.Boolean,
    pullZoneId: Schema.String,
    portMappings: Schema.Array(EndpointPortMapping),
    stickySessions: Schema.optional(EndpointStickySession),
    internalIpAddresses: Schema.optional(Schema.NullOr(Schema.Array(EndpointInternalIp))),
    publicIpAddresses: Schema.optional(Schema.NullOr(Schema.Array(EndpointInternalIp))),
    containerUsesHttps: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type ContainerEndpoint = typeof ContainerEndpoint.Type;

export const ContainerVolumeMount = Schema.Struct({
    name: Schema.String,
    mountPath: Schema.String
  });

export type ContainerVolumeMount = typeof ContainerVolumeMount.Type;

export const ContainerTemplate = Schema.Struct({
    id: Schema.String,
    name: Schema.String,
    packageId: Schema.String,
    image: Schema.String,
    imageName: Schema.String,
    imageNamespace: Schema.String,
    imageTag: Schema.String,
    imageRegistryId: Schema.String,
    imageDigest: Schema.String,
    imagePullPolicy: ImagePullPolicy,
    entryPoint: ContainerEntryPoint,
    probes: ContainerProbes,
    environmentVariables: Schema.Array(EnvironmentVariable),
    endpoints: Schema.Array(ContainerEndpoint),
    volumeMounts: Schema.Array(ContainerVolumeMount)
  });

export type ContainerTemplate = typeof ContainerTemplate.Type;

export const NetworkLimits = Schema.Struct({
    ingressBandwidthLimit: Schema.optional(Schema.Number.pipe(Schema.int())),
    egressBandwidthLimit: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type NetworkLimits = typeof NetworkLimits.Type;

export const RegionProvisioningType = Schema.Literal("static", "dynamic");

export type RegionProvisioningType = typeof RegionProvisioningType.Type;

export const RegionSettings = Schema.Struct({
    allowedRegionIds: Schema.Array(Schema.String),
    requiredRegionIds: Schema.Array(Schema.String),
    maxAllowedRegions: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    provisioningType: Schema.optional(RegionProvisioningType)
  });

export type RegionSettings = typeof RegionSettings.Type;

export const VolumeTemplate = Schema.Struct({
    name: Schema.String,
    size: Schema.Number
  });

export type VolumeTemplate = typeof VolumeTemplate.Type;

export const Application = Schema.Struct({
    id: Schema.String,
    name: Schema.String,
    slug: Schema.optional(Schema.NullOr(Schema.String)),
    displayEndpoint: Schema.optional(DisplayEndpoint),
    status: ApplicationStatus,
    runtimeType: ApplicationRuntimeType,
    regionSettings: RegionSettings,
    containerTemplates: Schema.Array(ContainerTemplate),
    containerInstances: Schema.Array(ContainerInstance),
    volumes: Schema.Array(VolumeTemplate),
    autoScaling: Schema.optional(AutoscalingSettings),
    networkSettings: Schema.optional(NetworkLimits),
    repositorySettings: Schema.optional(RepositorySettings),
    terminationGracePeriodSeconds: Schema.optional(Schema.Number.pipe(Schema.int())),
    rollingUpdateFailurePolicy: RollingUpdateFailurePolicy
  });

export type Application = typeof Application.Type;

export const ApplicationLogRecord = Schema.Struct({
    timestamp: Schema.optional(DateTimeZ),
    logId: Schema.optional(Schema.String),
    message: Schema.optional(Schema.Unknown),
    labels: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.String }))
  });

export type ApplicationLogRecord = typeof ApplicationLogRecord.Type;

export const EnvironmentVariableSuggestionSource = Schema.Literal("image", "documentation");

export type EnvironmentVariableSuggestionSource = typeof EnvironmentVariableSuggestionSource.Type;

export const EnvironmentVariableSuggestion = Schema.Struct({
    name: Schema.optional(Schema.String),
    defaultValue: Schema.optional(Schema.NullOr(Schema.String)),
    description: Schema.optional(Schema.NullOr(Schema.String)),
    required: Schema.optional(Schema.Boolean),
    source: Schema.optional(EnvironmentVariableSuggestionSource)
  });

export type EnvironmentVariableSuggestion = typeof EnvironmentVariableSuggestion.Type;

export const VolumeSuggestion = Schema.Struct({
    containerPath: Schema.optional(Schema.String),
    suggestedVolumeName: Schema.optional(Schema.String)
  });

export type VolumeSuggestion = typeof VolumeSuggestion.Type;

export const ContainerConfigSuggestions = Schema.Struct({
    endpointSuggestions: Schema.optional(Schema.Array(EndpointRequest)),
    environmentVariablesSuggestions: Schema.optional(Schema.Array(EnvironmentVariableSuggestion)),
    volumeSuggestions: Schema.optional(Schema.Array(VolumeSuggestion)),
    probeSuggestions: Schema.optional(ContainerProbes),
    digest: Schema.optional(Schema.NullOr(Schema.String)),
    appName: Schema.optional(Schema.NullOr(Schema.String)),
    description: Schema.optional(Schema.NullOr(Schema.String)),
    instructions: Schema.optional(Schema.NullOr(Schema.String)),
    documentationPending: Schema.optional(Schema.Boolean),
    registryUrl: Schema.optional(Schema.NullOr(Schema.String)),
    sourceUrl: Schema.optional(Schema.NullOr(Schema.String)),
    documentationUrl: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ContainerConfigSuggestions = typeof ContainerConfigSuggestions.Type;

export const ContainerImage = Schema.Struct({
    id: Schema.optional(Schema.String),
    namespace: Schema.optional(Schema.String)
  });

export type ContainerImage = typeof ContainerImage.Type;

export const ContainerImageTag = Schema.Struct({
    name: Schema.optional(Schema.String)
  });

export type ContainerImageTag = typeof ContainerImageTag.Type;

export const ContainerRegistry = Schema.Struct({
    id: Schema.optional(Schema.Number.pipe(Schema.int())),
    accountId: Schema.optional(Schema.NullOr(Schema.String)),
    userId: Schema.optional(Schema.NullOr(Schema.String)),
    namespaceId: Schema.optional(Schema.String),
    displayName: Schema.optional(Schema.String),
    hostName: Schema.optional(Schema.String),
    userName: Schema.optional(Schema.NullOr(Schema.String)),
    firstPasswordSymbols: Schema.optional(Schema.NullOr(Schema.String)),
    lastPasswordSymbols: Schema.optional(Schema.NullOr(Schema.String)),
    createdAt: Schema.optional(DateTimeZ),
    isPublic: Schema.optional(Schema.NullOr(Schema.Boolean)),
    isPlatformManaged: Schema.optional(Schema.Boolean),
    lastUpdatedAt: Schema.optional(Schema.NullOr(DateTimeZ))
  });

export type ContainerRegistry = typeof ContainerRegistry.Type;

export const Credentials = Schema.Struct({
    userName: Schema.String,
    password: Schema.String
  });

export type Credentials = typeof Credentials.Type;

export const RegistryType = Schema.Literal("dockerHub", "gitHub", "bunnyRegistry", "oci");

export type RegistryType = typeof RegistryType.Type;

export const ContainerRegistryRequest = Schema.Struct({
    displayName: Schema.String,
    type: Schema.optional(RegistryType),
    hostName: Schema.optional(Schema.NullOr(Schema.String)),
    passwordCredentials: Schema.optional(Credentials)
  });

export type ContainerRegistryRequest = typeof ContainerRegistryRequest.Type;

export const ContainerStatus = Schema.Literal("notStarted", "started", "ready");

export type ContainerStatus = typeof ContainerStatus.Type;

export const CreateLogForwardingRequest = Schema.Struct({
    app: Schema.String,
    type: Schema.Literal("SyslogUdp", "SyslogTcp"),
    endpoint: Schema.String,
    port: Schema.Number.pipe(Schema.int()),
    token: Schema.optional(Schema.String),
    format: Schema.Literal("SyslogRfc3164", "SyslogRfc5424"),
    enabled: Schema.Boolean
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));

export type CreateLogForwardingRequest = typeof CreateLogForwardingRequest.Type;

export const DataGranularity = Schema.Literal("Daily", "Hourly", "Minute");

export type DataGranularity = typeof DataGranularity.Type;

export const DeleteAllVolumeInstancesResponse = Schema.Struct({
    ids: Schema.optional(Schema.Array(Schema.String))
  });

export type DeleteAllVolumeInstancesResponse = typeof DeleteAllVolumeInstancesResponse.Type;

export const DeleteVolumeInstanceResponse = Schema.Struct({
    id: Schema.optional(Schema.String)
  });

export type DeleteVolumeInstanceResponse = typeof DeleteVolumeInstanceResponse.Type;

export const DeploymentStatus = Schema.Literal("unknown", "active", "progressing", "inactive", "failing");

export type DeploymentStatus = typeof DeploymentStatus.Type;

export const DetachVolumeResponse = Schema.Struct({
    name: Schema.optional(Schema.String)
  });

export type DetachVolumeResponse = typeof DetachVolumeResponse.Type;

export const Grade = Schema.Literal("couldBeBetter", "notBad", "doingGreat");

export type Grade = typeof Grade.Type;

export const DoubleStatusIndicator = Schema.Struct({
    indicator: Schema.optional(Schema.Number),
    statusGrade: Schema.optional(Grade)
  });

export type DoubleStatusIndicator = typeof DoubleStatusIndicator.Type;

export const EndpointListItem = Schema.Struct({
    id: Schema.String,
    displayName: Schema.String,
    publicHost: Schema.String,
    type: EndpointType,
    isSslEnabled: Schema.Boolean,
    pullZoneId: Schema.String,
    portMappings: Schema.Array(EndpointPortMapping),
    containerName: Schema.String,
    containerId: Schema.String,
    stickySessions: Schema.optional(EndpointStickySession),
    internalIpAddresses: Schema.optional(Schema.NullOr(Schema.Array(EndpointInternalIp))),
    publicIpAddresses: Schema.optional(Schema.NullOr(Schema.Array(EndpointInternalIp))),
    containerUsesHttps: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type EndpointListItem = typeof EndpointListItem.Type;

export const ValidationError = Schema.Struct({
    field: Schema.optional(Schema.NullOr(Schema.String)),
    message: Schema.String
  });

export type ValidationError = typeof ValidationError.Type;

export const ErrorDetails = Schema.Struct({
    title: Schema.optional(Schema.String),
    status: Schema.optional(Schema.Number.pipe(Schema.int())),
    detail: Schema.optional(Schema.NullOr(Schema.String)),
    instance: Schema.optional(Schema.NullOr(Schema.String)),
    errors: Schema.optional(Schema.NullOr(Schema.Array(ValidationError))),
    id: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ErrorDetails = typeof ErrorDetails.Type;

export const ExecSessionRequest = Schema.Struct({
    podName: Schema.String,
    containerName: Schema.String
  });

export type ExecSessionRequest = typeof ExecSessionRequest.Type;

export const ExecSessionResponse = Schema.Struct({
    url: Schema.optional(Schema.String),
    token: Schema.optional(Schema.String)
  });

export type ExecSessionResponse = typeof ExecSessionResponse.Type;

export const FindContainerImageRegistryStatus = Schema.Literal("found", "notFound", "unauthorized", "unavailable");

export type FindContainerImageRegistryStatus = typeof FindContainerImageRegistryStatus.Type;

export const FindContainerImageRegistryResult = Schema.Struct({
    registryId: Schema.String,
    status: FindContainerImageRegistryStatus,
    message: Schema.optional(Schema.NullOr(Schema.String))
  });

export type FindContainerImageRegistryResult = typeof FindContainerImageRegistryResult.Type;

export const FindContainerImageRequest = Schema.Struct({
    image: Schema.String,
    registryIds: Schema.Array(Schema.String)
  });

export type FindContainerImageRequest = typeof FindContainerImageRequest.Type;

export const SuggestedContainerImage = Schema.Struct({
    registryId: Schema.String,
    imageNamespace: Schema.String,
    imageName: Schema.String
  });

export type SuggestedContainerImage = typeof SuggestedContainerImage.Type;

export const SuggestedContainerImageTags = Schema.Struct({
    registryId: Schema.String,
    imageNamespace: Schema.String,
    imageName: Schema.String,
    tags: Schema.Array(Schema.String)
  });

export type SuggestedContainerImageTags = typeof SuggestedContainerImageTags.Type;

export const FindContainerImageSuggestions = Schema.Struct({
    sameImageTags: Schema.optional(Schema.Array(SuggestedContainerImageTags)),
    similarImages: Schema.optional(Schema.Array(SuggestedContainerImage))
  });

export type FindContainerImageSuggestions = typeof FindContainerImageSuggestions.Type;

export const FoundContainerImage = Schema.Struct({
    imageNamespace: Schema.String,
    imageName: Schema.String,
    registryId: Schema.String,
    registryHostname: Schema.String,
    isPublic: Schema.Boolean,
    imageTag: Schema.String,
    imageDigest: Schema.String
  });

export type FoundContainerImage = typeof FoundContainerImage.Type;

export const ListMeta = Schema.Struct({
    totalItems: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type ListMeta = typeof ListMeta.Type;

export const FindContainerImageResponse = Schema.Struct({
    items: Schema.optional(Schema.Array(FoundContainerImage)),
    meta: Schema.optional(ListMeta),
    cursor: Schema.optional(Schema.NullOr(Schema.String)),
    registries: Schema.optional(Schema.Array(FindContainerImageRegistryResult)),
    suggestions: Schema.optional(FindContainerImageSuggestions)
  });

export type FindContainerImageResponse = typeof FindContainerImageResponse.Type;

export const GetApplicationLogLabelValuesResponse = Schema.Struct({
    items: Schema.optional(Schema.Array(Schema.String)),
    meta: Schema.optional(ListMeta),
    cursor: Schema.optional(Schema.NullOr(Schema.String))
  });

export type GetApplicationLogLabelValuesResponse = typeof GetApplicationLogLabelValuesResponse.Type;

export const GetContainerConfigSuggestionsRequest = Schema.Struct({
    registryId: Schema.String,
    imageName: Schema.String,
    imageNamespace: Schema.String,
    tag: Schema.String
  });

export type GetContainerConfigSuggestionsRequest = typeof GetContainerConfigSuggestionsRequest.Type;

export const GetContainerImageDigestByTagRequest = Schema.Struct({
    registryId: Schema.String,
    imageName: Schema.String,
    imageNamespace: Schema.String,
    tag: Schema.String
  });

export type GetContainerImageDigestByTagRequest = typeof GetContainerImageDigestByTagRequest.Type;

export const ImageConfig = Schema.Struct({
    endpointSuggestions: Schema.optional(Schema.Array(EndpointRequest)),
    volumeSuggestions: Schema.optional(Schema.Array(VolumeSuggestion))
  });

export type ImageConfig = typeof ImageConfig.Type;

export const ImageTagInfo = Schema.Struct({
    imageNamespace: Schema.optional(Schema.String),
    image: Schema.optional(Schema.String),
    tag: Schema.optional(Schema.String),
    digest: Schema.optional(Schema.String)
  });

export type ImageTagInfo = typeof ImageTagInfo.Type;

export const Int32StatusIndicator = Schema.Struct({
    indicator: Schema.optional(Schema.Number.pipe(Schema.int())),
    statusGrade: Schema.optional(Grade)
  });

export type Int32StatusIndicator = typeof Int32StatusIndicator.Type;

export const ListApplicationLogLabelsResponse = Schema.Struct({
    items: Schema.optional(Schema.Array(Schema.String)),
    meta: Schema.optional(ListMeta),
    cursor: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ListApplicationLogLabelsResponse = typeof ListApplicationLogLabelsResponse.Type;

export const ListApplicationsResponse = Schema.Struct({
    items: Schema.optional(Schema.Array(AppListItem)),
    meta: Schema.optional(ListMeta),
    cursor: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ListApplicationsResponse = typeof ListApplicationsResponse.Type;

export const ListContainerImageExposedPortsRequest = Schema.Struct({
    registryId: Schema.String,
    imageName: Schema.String,
    imageNamespace: Schema.String,
    tag: Schema.String
  });

export type ListContainerImageExposedPortsRequest = typeof ListContainerImageExposedPortsRequest.Type;

export const ListContainerImageTagsPageRequest = Schema.Struct({
    registryId: Schema.String,
    imageName: Schema.String,
    imageNamespace: Schema.String,
    limit: Schema.optional(Schema.Number.pipe(Schema.int())),
    cursor: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ListContainerImageTagsPageRequest = typeof ListContainerImageTagsPageRequest.Type;

export const ListContainerImageTagsPageResponse = Schema.Struct({
    items: Schema.optional(Schema.Array(ContainerImageTag)),
    meta: Schema.optional(ListMeta),
    cursor: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ListContainerImageTagsPageResponse = typeof ListContainerImageTagsPageResponse.Type;

export const ListContainerImageTagsRequest = Schema.Struct({
    registryId: Schema.String,
    imageName: Schema.String,
    imageNamespace: Schema.String
  });

export type ListContainerImageTagsRequest = typeof ListContainerImageTagsRequest.Type;

export const ListContainerImagesRequest = Schema.Struct({
    registryId: Schema.String
  });

export type ListContainerImagesRequest = typeof ListContainerImagesRequest.Type;

export const ListContainerRegistriesResponse = Schema.Struct({
    items: Schema.optional(Schema.Array(ContainerRegistry)),
    meta: Schema.optional(ListMeta),
    cursor: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ListContainerRegistriesResponse = typeof ListContainerRegistriesResponse.Type;

export const ListEndpointsResponse = Schema.Struct({
    items: Schema.optional(Schema.Array(EndpointListItem)),
    meta: Schema.optional(ListMeta),
    cursor: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ListEndpointsResponse = typeof ListEndpointsResponse.Type;

export const LogForwardingConfiguration = Schema.Struct({
    id: Schema.optional(Schema.String),
    app: Schema.optional(Schema.String),
    productId: Schema.optional(Schema.String),
    type: Schema.optional(Schema.Literal("SyslogUdp", "SyslogTcp")),
    endpoint: Schema.optional(Schema.String),
    port: Schema.optional(Schema.Number.pipe(Schema.int())),
    createdAt: Schema.optional(DateTimeZ),
    token: Schema.optional(Schema.String),
    format: Schema.optional(Schema.Literal("SyslogRfc3164", "SyslogRfc5424")),
    enabled: Schema.optional(Schema.Boolean)
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));

export type LogForwardingConfiguration = typeof LogForwardingConfiguration.Type;

export const ListLogForwardingResponse = Schema.Struct({
    items: Schema.optional(Schema.Array(LogForwardingConfiguration))
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));

export type ListLogForwardingResponse = typeof ListLogForwardingResponse.Type;

export const ListNodesResponse = Schema.Struct({
    items: Schema.optional(Schema.Array(Schema.String)),
    meta: Schema.optional(ListMeta),
    cursor: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ListNodesResponse = typeof ListNodesResponse.Type;

export const Region = Schema.Struct({
    id: Schema.optional(Schema.String),
    name: Schema.optional(Schema.String),
    group: Schema.optional(Schema.String),
    hasAnycastSupport: Schema.optional(Schema.Boolean),
    hasCapacity: Schema.optional(Schema.Boolean),
    gpuTypes: Schema.optional(Schema.Array(Schema.String))
  });

export type Region = typeof Region.Type;

export const ListRegionsResponse = Schema.Struct({
    items: Schema.optional(Schema.Array(Region)),
    meta: Schema.optional(ListMeta),
    cursor: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ListRegionsResponse = typeof ListRegionsResponse.Type;

export const ListVolumesSummary = Schema.Struct({
    totalPods: Schema.optional(Schema.Number.pipe(Schema.int())),
    totalContainers: Schema.optional(Schema.Number.pipe(Schema.int())),
    totalStorage: Schema.optional(Schema.Number)
  });

export type ListVolumesSummary = typeof ListVolumesSummary.Type;

export const VolumeStatus = Schema.Literal("unknown", "attached", "detached", "extending", "deleting", "creating", "notScheduled", "scheduled", "failed", "maintenance");

export type VolumeStatus = typeof VolumeStatus.Type;

export const VolumeInstance = Schema.Struct({
    id: Schema.optional(Schema.String),
    attachedPods: Schema.optional(Schema.Array(Schema.String)),
    attachedContainers: Schema.optional(Schema.Array(Schema.String)),
    region: Schema.optional(Schema.String),
    status: Schema.optional(VolumeStatus),
    size: Schema.optional(Schema.Number),
    usage: Schema.optional(Schema.Number),
    set: Schema.optional(Schema.String)
  });

export type VolumeInstance = typeof VolumeInstance.Type;

export const VolumeMountInList = Schema.Struct({
    containerId: Schema.optional(Schema.String),
    containerName: Schema.optional(Schema.String),
    mountPath: Schema.optional(Schema.String)
  });

export type VolumeMountInList = typeof VolumeMountInList.Type;

export const VolumeInList = Schema.Struct({
    name: Schema.optional(Schema.String),
    id: Schema.optional(Schema.String),
    size: Schema.optional(Schema.Number),
    totalUsage: Schema.optional(Schema.Number),
    totalInstancesCount: Schema.optional(Schema.Number.pipe(Schema.int())),
    attachedInstancesCount: Schema.optional(Schema.Number.pipe(Schema.int())),
    containersCount: Schema.optional(Schema.Number.pipe(Schema.int())),
    volumeInstances: Schema.optional(Schema.Array(VolumeInstance)),
    mounts: Schema.optional(Schema.Array(VolumeMountInList))
  });

export type VolumeInList = typeof VolumeInList.Type;

export const ListVolumesResponse = Schema.Struct({
    items: Schema.optional(Schema.Array(VolumeInList)),
    meta: Schema.optional(ListMeta),
    cursor: Schema.optional(Schema.NullOr(Schema.String)),
    summary: Schema.optional(ListVolumesSummary)
  });

export type ListVolumesResponse = typeof ListVolumesResponse.Type;

export const LogLabel = Schema.Literal("pod", "container", "source", "region", "regionZone");

export type LogLabel = typeof LogLabel.Type;

export const OptimalBaseRegionResponse = Schema.Struct({
    region: Schema.optional(Region)
  });

export type OptimalBaseRegionResponse = typeof OptimalBaseRegionResponse.Type;

export const OverviewLimits = Schema.Struct({
    cpuCores: Schema.optional(Schema.NullOr(Schema.Number)),
    ramBytes: Schema.optional(Schema.NullOr(Schema.Number)),
    outboundBandwidthBytesPerSecond: Schema.optional(Schema.NullOr(Schema.Number))
  });

export type OverviewLimits = typeof OverviewLimits.Type;

export const OverviewContainer = Schema.Struct({
    id: Schema.optional(Schema.String),
    name: Schema.optional(Schema.String),
    cpuUsage: Schema.optional(Schema.Number),
    ramUsage: Schema.optional(Schema.Number),
    reason: Schema.optional(Schema.String),
    message: Schema.optional(Schema.String),
    status: Schema.optional(ContainerStatus),
    image: Schema.optional(Schema.NullOr(Schema.String)),
    imageDisplay: Schema.optional(Schema.NullOr(Schema.String)),
    numberOfRestarts: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    exitCode: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int())))
  });

export type OverviewContainer = typeof OverviewContainer.Type;

export const OverviewPodVolume = Schema.Struct({
    id: Schema.optional(Schema.String),
    usageBytes: Schema.optional(Schema.Number),
    sizeBytes: Schema.optional(Schema.Number)
  });

export type OverviewPodVolume = typeof OverviewPodVolume.Type;

export const PodStatus = Schema.Literal("notScheduled", "scheduled", "ready", "deleting");

export type PodStatus = typeof PodStatus.Type;

export const OverviewPod = Schema.Struct({
    name: Schema.optional(Schema.String),
    status: Schema.optional(PodStatus),
    lastHeartBeat: Schema.optional(Schema.NullOr(DateTimeZ)),
    outboundTrafficChart: Schema.optional(Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.NullOr(Schema.Number.pipe(Schema.int())) }))),
    cpuUsage: Schema.optional(Schema.Number),
    ramUsage: Schema.optional(Schema.Number),
    containers: Schema.optional(Schema.Array(OverviewContainer)),
    message: Schema.optional(Schema.NullOr(Schema.String)),
    volumesUtilizationPercentage: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Number })),
    ephemeralStorageUsageBytes: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    ephemeralStorageLimitBytes: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    ephemeralStorageUsageRatio: Schema.optional(Schema.NullOr(Schema.Number)),
    outboundConnectionsLimit: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    outboundConnectionsRejectedDiff: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    cpuUsageCores: Schema.optional(Schema.NullOr(Schema.Number)),
    ramUsageBytes: Schema.optional(Schema.NullOr(Schema.Number)),
    outboundBandwidthBytesPerSecond: Schema.optional(Schema.NullOr(Schema.Number)),
    volumes: Schema.optional(Schema.NullOr(Schema.Array(OverviewPodVolume)))
  });

export type OverviewPod = typeof OverviewPod.Type;

export const OverviewRegion = Schema.Struct({
    region: Schema.optional(Schema.String),
    isRequired: Schema.optional(Schema.Boolean),
    instances: Schema.optional(Schema.Number.pipe(Schema.int())),
    status: Schema.optional(DeploymentStatus),
    averageCPU: Schema.optional(Schema.Number),
    averageRAM: Schema.optional(Schema.Number),
    averageVolumesUsagePercentage: Schema.optional(Schema.Number),
    requests: Schema.optional(Schema.Number),
    anycastTraffic: Schema.optional(Schema.Number),
    pods: Schema.optional(Schema.Array(OverviewPod))
  });

export type OverviewRegion = typeof OverviewRegion.Type;

export const Overview = Schema.Struct({
    targetLatency: Schema.optional(DoubleStatusIndicator),
    currentLatency: Schema.optional(DoubleStatusIndicator),
    activeRegions: Schema.optional(Int32StatusIndicator),
    activeInstances: Schema.optional(Int32StatusIndicator),
    desiredInstances: Schema.optional(Schema.Number.pipe(Schema.int())),
    status: Schema.optional(ApplicationStatus),
    averageCPU: Schema.optional(DoubleStatusIndicator),
    averageRAM: Schema.optional(DoubleStatusIndicator),
    averageVolumesUsage: Schema.optional(DoubleStatusIndicator),
    regions: Schema.optional(Schema.Array(OverviewRegion)),
    averageLatency: Schema.optional(Schema.Number),
    totalVolumeSizeInGb: Schema.optional(Schema.Number),
    monthlyCost: Schema.optional(Schema.Number),
    latencyChart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Number })),
    limits: Schema.optional(OverviewLimits)
  });

export type Overview = typeof Overview.Type;

export const PatchApplicationRequest = Schema.Struct({
    name: Schema.optional(Schema.NullOr(Schema.String)),
    runtimeType: Schema.optional(ApplicationRuntimeType),
    autoScaling: Schema.optional(AutoscalingSettings),
    regionSettings: Schema.optional(UpdateRegionSettingsRequest),
    containerTemplates: Schema.optional(Schema.NullOr(Schema.Array(ContainerRequest))),
    volumes: Schema.optional(Schema.NullOr(Schema.Array(VolumeRequest))),
    gpu: Schema.optional(GpuConfig),
    rollingUpdateFailurePolicy: Schema.optional(RollingUpdateFailurePolicy),
    deploy: Schema.optional(Schema.NullOr(Schema.Boolean))
  });

export type PatchApplicationRequest = typeof PatchApplicationRequest.Type;

export const PatchContainerRequest = Schema.Struct({
    name: Schema.optional(Schema.NullOr(Schema.String)),
    image: Schema.optional(Schema.NullOr(Schema.String)),
    imageName: Schema.optional(Schema.NullOr(Schema.String)),
    imageNamespace: Schema.optional(Schema.NullOr(Schema.String)),
    imageTag: Schema.optional(Schema.NullOr(Schema.String)),
    imageDigest: Schema.optional(Schema.NullOr(Schema.String)),
    imageRegistryId: Schema.optional(Schema.NullOr(Schema.String)),
    imagePullPolicy: Schema.optional(ImagePullPolicy),
    entryPoint: Schema.optional(ContainerEntryPoint),
    probes: Schema.optional(ContainerProbes),
    environmentVariables: Schema.optional(Schema.NullOr(Schema.Array(EnvironmentVariable))),
    endpoints: Schema.optional(Schema.NullOr(Schema.Array(EndpointRequest))),
    volumeMounts: Schema.optional(Schema.NullOr(Schema.Array(VolumeMountRequest)))
  });

export type PatchContainerRequest = typeof PatchContainerRequest.Type;

export const PatchVolumeRequest = Schema.Struct({
    name: Schema.optional(Schema.NullOr(Schema.String)),
    size: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int())))
  });

export type PatchVolumeRequest = typeof PatchVolumeRequest.Type;

export const ProblemDetails = Schema.Struct({
    type: Schema.optional(Schema.NullOr(Schema.String)),
    title: Schema.optional(Schema.NullOr(Schema.String)),
    status: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    detail: Schema.optional(Schema.NullOr(Schema.String)),
    instance: Schema.optional(Schema.NullOr(Schema.String))
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));

export type ProblemDetails = typeof ProblemDetails.Type;

export const RemoveContainerRegistryResponseStatus = Schema.Literal("notFound", "inUse", "removed");

export type RemoveContainerRegistryResponseStatus = typeof RemoveContainerRegistryResponseStatus.Type;

export const RemoveContainerRegistryResult = Schema.Struct({
    status: Schema.optional(RemoveContainerRegistryResponseStatus),
    applications: Schema.optional(Schema.NullOr(Schema.Array(Schema.String)))
  });

export type RemoveContainerRegistryResult = typeof RemoveContainerRegistryResult.Type;

export const SavedContainerRegistryStatus = Schema.Literal("saved", "secretsValidationFailed", "unknownErrorOccured", "notFound", "invalidInput");

export type SavedContainerRegistryStatus = typeof SavedContainerRegistryStatus.Type;

export const SaveContainerRegistryResult = Schema.Struct({
    id: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    error: Schema.optional(Schema.NullOr(Schema.String)),
    status: Schema.optional(SavedContainerRegistryStatus)
  });

export type SaveContainerRegistryResult = typeof SaveContainerRegistryResult.Type;

export const SaveEndpointResponse = Schema.Struct({
    id: Schema.optional(Schema.String)
  });

export type SaveEndpointResponse = typeof SaveEndpointResponse.Type;

export const SearchApplicationLogsMeta = Schema.Struct({
    currentItems: Schema.optional(Schema.Number.pipe(Schema.int())),
    nextOffset: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int())))
  });

export type SearchApplicationLogsMeta = typeof SearchApplicationLogsMeta.Type;

export const SearchApplicationLogsResponse = Schema.Struct({
    items: Schema.optional(Schema.Array(ApplicationLogRecord)),
    meta: Schema.optional(SearchApplicationLogsMeta),
    cursor: Schema.optional(Schema.NullOr(Schema.String))
  });

export type SearchApplicationLogsResponse = typeof SearchApplicationLogsResponse.Type;

export const SearchPublicContainerImagesRequest = Schema.Struct({
    registryId: Schema.String,
    prefix: Schema.String,
    size: Schema.optional(Schema.Number.pipe(Schema.int())),
    page: Schema.optional(Schema.Number.pipe(Schema.int()))
  });

export type SearchPublicContainerImagesRequest = typeof SearchPublicContainerImagesRequest.Type;

export const SetVolumeMountRequest = Schema.Struct({
    containerId: Schema.String,
    mountPath: Schema.String
  });

export type SetVolumeMountRequest = typeof SetVolumeMountRequest.Type;

export const SetVolumeMountsRequest = Schema.Struct({
    mounts: Schema.Array(SetVolumeMountRequest)
  });

export type SetVolumeMountsRequest = typeof SetVolumeMountsRequest.Type;

export const SetVolumeMountsResponse = Schema.Struct({
    name: Schema.optional(Schema.String),
    mounts: Schema.optional(Schema.Array(VolumeMountInList))
  });

export type SetVolumeMountsResponse = typeof SetVolumeMountsResponse.Type;

export const Sorting = Schema.Literal("ascending", "descending");

export type Sorting = typeof Sorting.Type;

export const Statistics = Schema.Struct({
    targetLatencyChart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Number })),
    activeRegionsChart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.NullOr(Schema.Number.pipe(Schema.int())) })),
    latencyChart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Number })),
    instancesChart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.NullOr(Schema.Number.pipe(Schema.int())) })),
    cpuUsageChart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Number })),
    ramUsageChart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Number })),
    trafficChart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Number })),
    volumesSplitUsageChart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Record({ key: Schema.String, value: Schema.Number }) })),
    volumesSplitCapacityChart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Record({ key: Schema.String, value: Schema.Number }) })),
    volumesUsageChart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Number })),
    volumesCapacityChart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Number }))
  });

export type Statistics = typeof Statistics.Type;

export const StatisticsRegionalChart = Schema.Struct({
    region: Schema.optional(Schema.String),
    chart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Number }))
  });

export type StatisticsRegionalChart = typeof StatisticsRegionalChart.Type;

export const StatisticsReleaseImage = Schema.Struct({
    container: Schema.optional(Schema.String),
    image: Schema.optional(Schema.String),
    tag: Schema.optional(Schema.String),
    digest: Schema.optional(Schema.String)
  });

export type StatisticsReleaseImage = typeof StatisticsReleaseImage.Type;

export const StatisticsRelease = Schema.Struct({
    time: Schema.optional(DateTimeZ),
    region: Schema.optional(Schema.String),
    operationType: Schema.optional(Schema.String),
    rolledBack: Schema.optional(Schema.Boolean),
    images: Schema.optional(Schema.Array(StatisticsReleaseImage))
  });

export type StatisticsRelease = typeof StatisticsRelease.Type;

export const StatisticsVolumePod = Schema.Struct({
    podId: Schema.optional(Schema.String),
    from: Schema.optional(DateTimeZ),
    to: Schema.optional(DateTimeZ)
  });

export type StatisticsVolumePod = typeof StatisticsVolumePod.Type;

export const StatisticsVolumeChart = Schema.Struct({
    region: Schema.optional(Schema.String),
    chart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Number })),
    pods: Schema.optional(Schema.Array(StatisticsVolumePod))
  });

export type StatisticsVolumeChart = typeof StatisticsVolumeChart.Type;

export const StatisticsCharts = Schema.Struct({
    activeRegionsChart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) })),
    instancesChart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Number.pipe(Schema.int()) })),
    instancesSplitChart: Schema.optional(Schema.Record({ key: Schema.String, value: StatisticsRegionalChart })),
    cpuUsageSplitChart: Schema.optional(Schema.Record({ key: Schema.String, value: StatisticsRegionalChart })),
    ramUsageSplitChart: Schema.optional(Schema.Record({ key: Schema.String, value: StatisticsRegionalChart })),
    trafficSplitChart: Schema.optional(Schema.Record({ key: Schema.String, value: StatisticsRegionalChart })),
    ephemeralStorageSplitUsageChart: Schema.optional(Schema.Record({ key: Schema.String, value: StatisticsRegionalChart })),
    ephemeralStorageSplitLimitChart: Schema.optional(Schema.Record({ key: Schema.String, value: StatisticsRegionalChart })),
    volumesSplitUsageChart: Schema.optional(Schema.Record({ key: Schema.String, value: StatisticsVolumeChart })),
    volumesSplitCapacityChart: Schema.optional(Schema.Record({ key: Schema.String, value: StatisticsVolumeChart })),
    releases: Schema.optional(Schema.Array(StatisticsRelease))
  });

export type StatisticsCharts = typeof StatisticsCharts.Type;

export const UpdateVolumeResponse = Schema.Struct({
    name: Schema.optional(Schema.String),
    size: Schema.optional(Schema.Number)
  });

export type UpdateVolumeResponse = typeof UpdateVolumeResponse.Type;

export const UsageSummary = Schema.Struct({
    averageLatency: Schema.optional(Schema.Number),
    currentLatency: Schema.optional(Schema.Number),
    totalVolumeSizeInGb: Schema.optional(Schema.Number),
    monthlyCost: Schema.optional(Schema.Number),
    latencyChart: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Number })),
    status: Schema.optional(ApplicationStatus)
  });

export type UsageSummary = typeof UsageSummary.Type;

export const UserLimits = Schema.Struct({
    maxNumberOfApplications: Schema.optional(Schema.Number.pipe(Schema.int())),
    existingNumberOfApplications: Schema.optional(Schema.Number.pipe(Schema.int())),
    maxNumberOfRegionsPerApplication: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    maxCpuMilliCoresPerPod: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    maxMemoryBytesPerPod: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    maxNumberOfInstancesPerRegion: Schema.optional(Schema.Number.pipe(Schema.int())),
    maxNumberOfInstancesPerApplication: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
    maxNumberOfVolumesPerApplication: Schema.optional(Schema.Number.pipe(Schema.int())),
    maxVolumeSize: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int())))
  });

export type UserLimits = typeof UserLimits.Type;
