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
export const ApplicationRuntimeType = z.literal(["shared", "reserved"]);

export type ApplicationRuntimeType = z.infer<typeof ApplicationRuntimeType>;

export const AutoscalingSettings = z.object({
    min: z.int(),
    max: z.int()
  });

export type AutoscalingSettings = z.infer<typeof AutoscalingSettings>;

export const ContainerEntryPoint = z.object({
    command: z.string().nullable().optional(),
    commandArray: z.array(z.string()).nullable().optional(),
    arguments: z.string().nullable().optional(),
    argumentsArray: z.array(z.string()).nullable().optional(),
    workingDirectory: z.string().nullable().optional()
  });

export type ContainerEntryPoint = z.infer<typeof ContainerEntryPoint>;

export const GrpcProbeRequestDetails = z.object({
    portNumber: z.int().optional(),
    serviceName: z.string().nullable().optional()
  });

export type GrpcProbeRequestDetails = z.infer<typeof GrpcProbeRequestDetails>;

export const GrpcProbe = z.object({
    request: GrpcProbeRequestDetails.optional()
  });

export type GrpcProbe = z.infer<typeof GrpcProbe>;

export const HttpGetProbeRequestDetails = z.object({
    path: z.string().optional(),
    portNumber: z.int().optional()
  });

export type HttpGetProbeRequestDetails = z.infer<typeof HttpGetProbeRequestDetails>;

export const HttpStatusCode = z.literal(["continue", "switchingProtocols", "processing", "earlyHints", "ok", "created", "accepted", "nonAuthoritativeInformation", "noContent", "resetContent", "partialContent", "multiStatus", "alreadyReported", "imUsed", "multipleChoices", "movedPermanently", "found", "seeOther", "notModified", "useProxy", "unused", "temporaryRedirect", "permanentRedirect", "badRequest", "unauthorized", "paymentRequired", "forbidden", "notFound", "methodNotAllowed", "notAcceptable", "proxyAuthenticationRequired", "requestTimeout", "conflict", "gone", "lengthRequired", "preconditionFailed", "requestEntityTooLarge", "requestUriTooLong", "unsupportedMediaType", "requestedRangeNotSatisfiable", "expectationFailed", "misdirectedRequest", "unprocessableEntity", "locked", "failedDependency", "upgradeRequired", "preconditionRequired", "tooManyRequests", "requestHeaderFieldsTooLarge", "unavailableForLegalReasons", "internalServerError", "notImplemented", "badGateway", "serviceUnavailable", "gatewayTimeout", "httpVersionNotSupported", "variantAlsoNegotiates", "insufficientStorage", "loopDetected", "notExtended", "networkAuthenticationRequired"]);

export type HttpStatusCode = z.infer<typeof HttpStatusCode>;

export const HttpGetProbeResponseDetails = z.object({
    expectedStatusCode: HttpStatusCode.optional()
  });

export type HttpGetProbeResponseDetails = z.infer<typeof HttpGetProbeResponseDetails>;

export const HttpGetProbe = z.object({
    request: HttpGetProbeRequestDetails.optional(),
    response: HttpGetProbeResponseDetails.optional()
  });

export type HttpGetProbe = z.infer<typeof HttpGetProbe>;

export const TcpSocketProbeRequestDetails = z.object({
    portNumber: z.int().optional()
  });

export type TcpSocketProbeRequestDetails = z.infer<typeof TcpSocketProbeRequestDetails>;

export const TcpSocketProbe = z.object({
    request: TcpSocketProbeRequestDetails.optional()
  });

export type TcpSocketProbe = z.infer<typeof TcpSocketProbe>;

export const ContainerProbe = z.object({
    initialDelaySeconds: z.int().nullable().optional(),
    periodSeconds: z.int().nullable().optional(),
    timeoutSeconds: z.int().nullable().optional(),
    failureThreshold: z.int().nullable().optional(),
    successThreshold: z.int().nullable().optional(),
    httpGet: HttpGetProbe.optional(),
    tcpSocket: TcpSocketProbe.optional(),
    grpc: GrpcProbe.optional()
  });

export type ContainerProbe = z.infer<typeof ContainerProbe>;

export const ContainerProbes = z.object({
    startup: ContainerProbe.optional(),
    readiness: ContainerProbe.optional(),
    liveness: ContainerProbe.optional()
  });

export type ContainerProbes = z.infer<typeof ContainerProbes>;

export const AnycastIpProtocolVersion = z.literal("iPv4");

export type AnycastIpProtocolVersion = z.infer<typeof AnycastIpProtocolVersion>;

export const Protocol = z.literal(["tcp", "udp", "sctp"]);

export type Protocol = z.infer<typeof Protocol>;

export const ContainerPortMappingRequest = z.object({
    containerPort: z.int(),
    exposedPort: z.int().nullable().optional(),
    protocols: z.array(Protocol).optional()
  });

export type ContainerPortMappingRequest = z.infer<typeof ContainerPortMappingRequest>;

export const AnycastEndpointRequest = z.object({
    type: AnycastIpProtocolVersion,
    portMappings: z.array(ContainerPortMappingRequest)
  });

export type AnycastEndpointRequest = z.infer<typeof AnycastEndpointRequest>;

export const StickySessionSettings = z.object({
    enabled: z.boolean().optional(),
    sessionHeaders: z.array(z.string()),
    cookieName: z.string().optional()
  });

export type StickySessionSettings = z.infer<typeof StickySessionSettings>;

export const CdnEndpointRequest = z.object({
    isSslEnabled: z.boolean().optional(),
    containerUsesHttps: z.boolean().nullable().optional(),
    stickySessions: StickySessionSettings.optional(),
    pullZoneId: z.int().nullable().optional(),
    portMappings: z.array(ContainerPortMappingRequest).optional()
  });

export type CdnEndpointRequest = z.infer<typeof CdnEndpointRequest>;

export const EndpointRequest = z.object({
    displayName: z.string(),
    cdn: CdnEndpointRequest.optional(),
    anycast: AnycastEndpointRequest.optional()
  });

export type EndpointRequest = z.infer<typeof EndpointRequest>;

export const EnvironmentVariable = z.object({
    name: z.string(),
    value: z.string().optional()
  });

export type EnvironmentVariable = z.infer<typeof EnvironmentVariable>;

export const ImagePullPolicy = z.literal(["always", "ifNotPresent"]);

export type ImagePullPolicy = z.infer<typeof ImagePullPolicy>;

export const VolumeMountRequest = z.object({
    name: z.string(),
    mountPath: z.string()
  });

export type VolumeMountRequest = z.infer<typeof VolumeMountRequest>;

export const ContainerRequest = z.object({
    id: z.string().nullable().optional(),
    name: z.string(),
    image: z.string().nullable().optional(),
    imageName: z.string(),
    imageNamespace: z.string(),
    imageTag: z.string(),
    imageDigest: z.string().nullable().optional(),
    imageRegistryId: z.string(),
    imagePullPolicy: ImagePullPolicy.optional(),
    entryPoint: ContainerEntryPoint.optional(),
    probes: ContainerProbes.optional(),
    environmentVariables: z.array(EnvironmentVariable).optional(),
    endpoints: z.array(EndpointRequest).optional(),
    volumeMounts: z.array(VolumeMountRequest).optional()
  });

export type ContainerRequest = z.infer<typeof ContainerRequest>;

export const GpuConfig = z.object({
    type: z.string(),
    count: z.int().optional()
  });

export type GpuConfig = z.infer<typeof GpuConfig>;

export const RepositorySettings = z.object({
    templateRepository: z.string().nullable().optional(),
    repositoryName: z.string().nullable().optional(),
    owner: z.string().nullable().optional()
  });

export type RepositorySettings = z.infer<typeof RepositorySettings>;

export const RollingUpdateFailurePolicy = z.literal(["rollback", "complete"]);

export type RollingUpdateFailurePolicy = z.infer<typeof RollingUpdateFailurePolicy>;

export const UpdateRegionSettingsRequest = z.object({
    allowedRegionIds: z.array(z.string()).nullable().optional(),
    requiredRegionIds: z.array(z.string()).nullable().optional(),
    maxAllowedRegions: z.int().nullable().optional(),
    nodeSelectors: z.record(z.string(), z.string()).nullable().optional()
  });

export type UpdateRegionSettingsRequest = z.infer<typeof UpdateRegionSettingsRequest>;

export const VolumeRequest = z.object({
    name: z.string(),
    size: z.int()
  });

export type VolumeRequest = z.infer<typeof VolumeRequest>;

export const AddApplicationRequest = z.object({
    name: z.string(),
    slug: z.string().nullable().optional(),
    runtimeType: ApplicationRuntimeType,
    terminationGracePeriodSeconds: z.int().optional(),
    repositorySettings: RepositorySettings.optional(),
    autoScaling: AutoscalingSettings,
    regionSettings: UpdateRegionSettingsRequest,
    rollingUpdateFailurePolicy: RollingUpdateFailurePolicy.optional(),
    deploy: z.boolean().nullable().optional(),
    containerTemplates: z.array(ContainerRequest).optional(),
    volumes: z.array(VolumeRequest).optional(),
    gpu: GpuConfig.optional()
  });

export type AddApplicationRequest = z.infer<typeof AddApplicationRequest>;

export const AddApplicationResponse = z.object({
    id: z.string().optional(),
    slug: z.string().nullable().optional()
  });

export type AddApplicationResponse = z.infer<typeof AddApplicationResponse>;

export const AddContainerRequest = z.object({
    name: z.string(),
    image: z.string().nullable().optional(),
    imageName: z.string(),
    imageNamespace: z.string(),
    imageTag: z.string(),
    imageDigest: z.string().nullable().optional(),
    imageRegistryId: z.string(),
    imagePullPolicy: ImagePullPolicy.optional(),
    entryPoint: ContainerEntryPoint.optional(),
    probes: ContainerProbes.optional(),
    environmentVariables: z.array(EnvironmentVariable).optional(),
    endpoints: z.array(EndpointRequest).optional(),
    volumeMounts: z.array(VolumeMountRequest).optional()
  });

export type AddContainerRequest = z.infer<typeof AddContainerRequest>;

export const ApplicationStatus = z.literal(["unknown", "active", "progressing", "inactive", "failing", "suspended"]);

export type ApplicationStatus = z.infer<typeof ApplicationStatus>;

export const EndpointType = z.literal(["cdn", "anycast", "publicIp"]);

export type EndpointType = z.infer<typeof EndpointType>;

export const DisplayEndpoint = z.object({
    id: z.string(),
    address: z.string(),
    type: EndpointType
  });

export type DisplayEndpoint = z.infer<typeof DisplayEndpoint>;

export const AppListItem = z.object({
    id: z.string().optional(),
    name: z.string().optional(),
    slug: z.string().nullable().optional(),
    description: z.string().optional(),
    displayEndpoint: DisplayEndpoint.optional(),
    status: ApplicationStatus.optional()
  });

export type AppListItem = z.infer<typeof AppListItem>;

export const ContainerInstance = z.object({
    id: z.string(),
    templateId: z.string(),
    podId: z.string(),
    nodeIpAddress: z.string()
  });

export type ContainerInstance = z.infer<typeof ContainerInstance>;

export const EndpointInternalIp = z.object({
    address: z.string(),
    region: z.string()
  });

export type EndpointInternalIp = z.infer<typeof EndpointInternalIp>;

export const ProtocolV3 = z.literal(["tcp", "udp", "sctp"]);

export type ProtocolV3 = z.infer<typeof ProtocolV3>;

export const EndpointPortMapping = z.object({
    containerPort: z.int(),
    exposedPort: z.int(),
    protocols: z.array(ProtocolV3)
  });

export type EndpointPortMapping = z.infer<typeof EndpointPortMapping>;

export const EndpointStickySession = z.object({
    enabled: z.boolean(),
    sessionHeaders: z.array(z.string()),
    cookieName: z.string()
  });

export type EndpointStickySession = z.infer<typeof EndpointStickySession>;

export const ContainerEndpoint = z.object({
    id: z.string(),
    displayName: z.string(),
    publicHost: z.string(),
    type: EndpointType,
    isSslEnabled: z.boolean(),
    pullZoneId: z.string(),
    portMappings: z.array(EndpointPortMapping),
    stickySessions: EndpointStickySession.optional(),
    internalIpAddresses: z.array(EndpointInternalIp).nullable().optional(),
    publicIpAddresses: z.array(EndpointInternalIp).nullable().optional(),
    containerUsesHttps: z.boolean().nullable().optional()
  });

export type ContainerEndpoint = z.infer<typeof ContainerEndpoint>;

export const ContainerVolumeMount = z.object({
    name: z.string(),
    mountPath: z.string()
  });

export type ContainerVolumeMount = z.infer<typeof ContainerVolumeMount>;

export const ContainerTemplate = z.object({
    id: z.string(),
    name: z.string(),
    packageId: z.string(),
    image: z.string(),
    imageName: z.string(),
    imageNamespace: z.string(),
    imageTag: z.string(),
    imageRegistryId: z.string(),
    imageDigest: z.string(),
    imagePullPolicy: ImagePullPolicy,
    entryPoint: ContainerEntryPoint,
    probes: ContainerProbes,
    environmentVariables: z.array(EnvironmentVariable),
    endpoints: z.array(ContainerEndpoint),
    volumeMounts: z.array(ContainerVolumeMount)
  });

export type ContainerTemplate = z.infer<typeof ContainerTemplate>;

export const NetworkLimits = z.object({
    ingressBandwidthLimit: z.int().optional(),
    egressBandwidthLimit: z.int().optional()
  });

export type NetworkLimits = z.infer<typeof NetworkLimits>;

export const RegionProvisioningType = z.literal(["static", "dynamic"]);

export type RegionProvisioningType = z.infer<typeof RegionProvisioningType>;

export const RegionSettings = z.object({
    allowedRegionIds: z.array(z.string()),
    requiredRegionIds: z.array(z.string()),
    maxAllowedRegions: z.int().nullable().optional(),
    provisioningType: RegionProvisioningType.optional()
  });

export type RegionSettings = z.infer<typeof RegionSettings>;

export const VolumeTemplate = z.object({
    name: z.string(),
    size: z.number()
  });

export type VolumeTemplate = z.infer<typeof VolumeTemplate>;

export const Application = z.object({
    id: z.string(),
    name: z.string(),
    slug: z.string().nullable().optional(),
    displayEndpoint: DisplayEndpoint.optional(),
    status: ApplicationStatus,
    runtimeType: ApplicationRuntimeType,
    regionSettings: RegionSettings,
    containerTemplates: z.array(ContainerTemplate),
    containerInstances: z.array(ContainerInstance),
    volumes: z.array(VolumeTemplate),
    autoScaling: AutoscalingSettings.optional(),
    networkSettings: NetworkLimits.optional(),
    repositorySettings: RepositorySettings.optional(),
    terminationGracePeriodSeconds: z.int().optional(),
    rollingUpdateFailurePolicy: RollingUpdateFailurePolicy
  });

export type Application = z.infer<typeof Application>;

export const ApplicationLogRecord = z.object({
    timestamp: DateTime.optional(),
    logId: z.string().optional(),
    message: z.unknown().optional(),
    labels: z.record(z.string(), z.string()).optional()
  });

export type ApplicationLogRecord = z.infer<typeof ApplicationLogRecord>;

export const EnvironmentVariableSuggestionSource = z.literal(["image", "documentation"]);

export type EnvironmentVariableSuggestionSource = z.infer<typeof EnvironmentVariableSuggestionSource>;

export const EnvironmentVariableSuggestion = z.object({
    name: z.string().optional(),
    defaultValue: z.string().nullable().optional(),
    description: z.string().nullable().optional(),
    required: z.boolean().optional(),
    source: EnvironmentVariableSuggestionSource.optional()
  });

export type EnvironmentVariableSuggestion = z.infer<typeof EnvironmentVariableSuggestion>;

export const VolumeSuggestion = z.object({
    containerPath: z.string().optional(),
    suggestedVolumeName: z.string().optional()
  });

export type VolumeSuggestion = z.infer<typeof VolumeSuggestion>;

export const ContainerConfigSuggestions = z.object({
    endpointSuggestions: z.array(EndpointRequest).optional(),
    environmentVariablesSuggestions: z.array(EnvironmentVariableSuggestion).optional(),
    volumeSuggestions: z.array(VolumeSuggestion).optional(),
    probeSuggestions: ContainerProbes.optional(),
    digest: z.string().nullable().optional(),
    appName: z.string().nullable().optional(),
    description: z.string().nullable().optional(),
    instructions: z.string().nullable().optional(),
    documentationPending: z.boolean().optional(),
    registryUrl: z.string().nullable().optional(),
    sourceUrl: z.string().nullable().optional(),
    documentationUrl: z.string().nullable().optional()
  });

export type ContainerConfigSuggestions = z.infer<typeof ContainerConfigSuggestions>;

export const ContainerImage = z.object({
    id: z.string().optional(),
    namespace: z.string().optional()
  });

export type ContainerImage = z.infer<typeof ContainerImage>;

export const ContainerImageTag = z.object({
    name: z.string().optional()
  });

export type ContainerImageTag = z.infer<typeof ContainerImageTag>;

export const ContainerRegistry = z.object({
    id: z.int().optional(),
    accountId: z.string().nullable().optional(),
    userId: z.string().nullable().optional(),
    namespaceId: z.string().optional(),
    displayName: z.string().optional(),
    hostName: z.string().optional(),
    userName: z.string().nullable().optional(),
    firstPasswordSymbols: z.string().nullable().optional(),
    lastPasswordSymbols: z.string().nullable().optional(),
    createdAt: DateTime.optional(),
    isPublic: z.boolean().nullable().optional(),
    isPlatformManaged: z.boolean().optional(),
    lastUpdatedAt: DateTime.nullable().optional()
  });

export type ContainerRegistry = z.infer<typeof ContainerRegistry>;

export const Credentials = z.object({
    userName: z.string(),
    password: z.string()
  });

export type Credentials = z.infer<typeof Credentials>;

export const RegistryType = z.literal(["dockerHub", "gitHub", "bunnyRegistry", "oci"]);

export type RegistryType = z.infer<typeof RegistryType>;

export const ContainerRegistryRequest = z.object({
    displayName: z.string(),
    type: RegistryType.optional(),
    hostName: z.string().nullable().optional(),
    passwordCredentials: Credentials.optional()
  });

export type ContainerRegistryRequest = z.infer<typeof ContainerRegistryRequest>;

export const ContainerStatus = z.literal(["notStarted", "started", "ready"]);

export type ContainerStatus = z.infer<typeof ContainerStatus>;

export const CreateLogForwardingRequest = z.looseObject({
    app: z.string(),
    type: z.literal(["SyslogUdp", "SyslogTcp"]),
    endpoint: z.string(),
    port: z.int(),
    token: z.string().optional(),
    format: z.literal(["SyslogRfc3164", "SyslogRfc5424"]),
    enabled: z.boolean()
  });

export type CreateLogForwardingRequest = z.infer<typeof CreateLogForwardingRequest>;

export const DataGranularity = z.literal(["Daily", "Hourly", "Minute"]);

export type DataGranularity = z.infer<typeof DataGranularity>;

export const DeleteAllVolumeInstancesResponse = z.object({
    ids: z.array(z.string()).optional()
  });

export type DeleteAllVolumeInstancesResponse = z.infer<typeof DeleteAllVolumeInstancesResponse>;

export const DeleteVolumeInstanceResponse = z.object({
    id: z.string().optional()
  });

export type DeleteVolumeInstanceResponse = z.infer<typeof DeleteVolumeInstanceResponse>;

export const DeploymentStatus = z.literal(["unknown", "active", "progressing", "inactive", "failing"]);

export type DeploymentStatus = z.infer<typeof DeploymentStatus>;

export const DetachVolumeResponse = z.object({
    name: z.string().optional()
  });

export type DetachVolumeResponse = z.infer<typeof DetachVolumeResponse>;

export const Grade = z.literal(["couldBeBetter", "notBad", "doingGreat"]);

export type Grade = z.infer<typeof Grade>;

export const DoubleStatusIndicator = z.object({
    indicator: z.number().optional(),
    statusGrade: Grade.optional()
  });

export type DoubleStatusIndicator = z.infer<typeof DoubleStatusIndicator>;

export const EndpointListItem = z.object({
    id: z.string(),
    displayName: z.string(),
    publicHost: z.string(),
    type: EndpointType,
    isSslEnabled: z.boolean(),
    pullZoneId: z.string(),
    portMappings: z.array(EndpointPortMapping),
    containerName: z.string(),
    containerId: z.string(),
    stickySessions: EndpointStickySession.optional(),
    internalIpAddresses: z.array(EndpointInternalIp).nullable().optional(),
    publicIpAddresses: z.array(EndpointInternalIp).nullable().optional(),
    containerUsesHttps: z.boolean().nullable().optional()
  });

export type EndpointListItem = z.infer<typeof EndpointListItem>;

export const ValidationError = z.object({
    field: z.string().nullable().optional(),
    message: z.string()
  });

export type ValidationError = z.infer<typeof ValidationError>;

export const ErrorDetails = z.object({
    title: z.string().optional(),
    status: z.int().optional(),
    detail: z.string().nullable().optional(),
    instance: z.string().nullable().optional(),
    errors: z.array(ValidationError).nullable().optional(),
    id: z.string().nullable().optional()
  });

export type ErrorDetails = z.infer<typeof ErrorDetails>;

export const ExecSessionRequest = z.object({
    podName: z.string(),
    containerName: z.string()
  });

export type ExecSessionRequest = z.infer<typeof ExecSessionRequest>;

export const ExecSessionResponse = z.object({
    url: z.string().optional(),
    token: z.string().optional()
  });

export type ExecSessionResponse = z.infer<typeof ExecSessionResponse>;

export const FindContainerImageRegistryStatus = z.literal(["found", "notFound", "unauthorized", "unavailable"]);

export type FindContainerImageRegistryStatus = z.infer<typeof FindContainerImageRegistryStatus>;

export const FindContainerImageRegistryResult = z.object({
    registryId: z.string(),
    status: FindContainerImageRegistryStatus,
    message: z.string().nullable().optional()
  });

export type FindContainerImageRegistryResult = z.infer<typeof FindContainerImageRegistryResult>;

export const FindContainerImageRequest = z.object({
    image: z.string(),
    registryIds: z.array(z.string())
  });

export type FindContainerImageRequest = z.infer<typeof FindContainerImageRequest>;

export const SuggestedContainerImage = z.object({
    registryId: z.string(),
    imageNamespace: z.string(),
    imageName: z.string()
  });

export type SuggestedContainerImage = z.infer<typeof SuggestedContainerImage>;

export const SuggestedContainerImageTags = z.object({
    registryId: z.string(),
    imageNamespace: z.string(),
    imageName: z.string(),
    tags: z.array(z.string())
  });

export type SuggestedContainerImageTags = z.infer<typeof SuggestedContainerImageTags>;

export const FindContainerImageSuggestions = z.object({
    sameImageTags: z.array(SuggestedContainerImageTags).optional(),
    similarImages: z.array(SuggestedContainerImage).optional()
  });

export type FindContainerImageSuggestions = z.infer<typeof FindContainerImageSuggestions>;

export const FoundContainerImage = z.object({
    imageNamespace: z.string(),
    imageName: z.string(),
    registryId: z.string(),
    registryHostname: z.string(),
    isPublic: z.boolean(),
    imageTag: z.string(),
    imageDigest: z.string()
  });

export type FoundContainerImage = z.infer<typeof FoundContainerImage>;

export const ListMeta = z.object({
    totalItems: z.int().optional()
  });

export type ListMeta = z.infer<typeof ListMeta>;

export const FindContainerImageResponse = z.object({
    items: z.array(FoundContainerImage).optional(),
    meta: ListMeta.optional(),
    cursor: z.string().nullable().optional(),
    registries: z.array(FindContainerImageRegistryResult).optional(),
    suggestions: FindContainerImageSuggestions.optional()
  });

export type FindContainerImageResponse = z.infer<typeof FindContainerImageResponse>;

export const GetApplicationLogLabelValuesResponse = z.object({
    items: z.array(z.string()).optional(),
    meta: ListMeta.optional(),
    cursor: z.string().nullable().optional()
  });

export type GetApplicationLogLabelValuesResponse = z.infer<typeof GetApplicationLogLabelValuesResponse>;

export const GetContainerConfigSuggestionsRequest = z.object({
    registryId: z.string(),
    imageName: z.string(),
    imageNamespace: z.string(),
    tag: z.string()
  });

export type GetContainerConfigSuggestionsRequest = z.infer<typeof GetContainerConfigSuggestionsRequest>;

export const GetContainerImageDigestByTagRequest = z.object({
    registryId: z.string(),
    imageName: z.string(),
    imageNamespace: z.string(),
    tag: z.string()
  });

export type GetContainerImageDigestByTagRequest = z.infer<typeof GetContainerImageDigestByTagRequest>;

export const ImageConfig = z.object({
    endpointSuggestions: z.array(EndpointRequest).optional(),
    volumeSuggestions: z.array(VolumeSuggestion).optional()
  });

export type ImageConfig = z.infer<typeof ImageConfig>;

export const ImageTagInfo = z.object({
    imageNamespace: z.string().optional(),
    image: z.string().optional(),
    tag: z.string().optional(),
    digest: z.string().optional()
  });

export type ImageTagInfo = z.infer<typeof ImageTagInfo>;

export const Int32StatusIndicator = z.object({
    indicator: z.int().optional(),
    statusGrade: Grade.optional()
  });

export type Int32StatusIndicator = z.infer<typeof Int32StatusIndicator>;

export const ListApplicationLogLabelsResponse = z.object({
    items: z.array(z.string()).optional(),
    meta: ListMeta.optional(),
    cursor: z.string().nullable().optional()
  });

export type ListApplicationLogLabelsResponse = z.infer<typeof ListApplicationLogLabelsResponse>;

export const ListApplicationsResponse = z.object({
    items: z.array(AppListItem).optional(),
    meta: ListMeta.optional(),
    cursor: z.string().nullable().optional()
  });

export type ListApplicationsResponse = z.infer<typeof ListApplicationsResponse>;

export const ListContainerImageExposedPortsRequest = z.object({
    registryId: z.string(),
    imageName: z.string(),
    imageNamespace: z.string(),
    tag: z.string()
  });

export type ListContainerImageExposedPortsRequest = z.infer<typeof ListContainerImageExposedPortsRequest>;

export const ListContainerImageTagsPageRequest = z.object({
    registryId: z.string(),
    imageName: z.string(),
    imageNamespace: z.string(),
    limit: z.int().optional(),
    cursor: z.string().nullable().optional()
  });

export type ListContainerImageTagsPageRequest = z.infer<typeof ListContainerImageTagsPageRequest>;

export const ListContainerImageTagsPageResponse = z.object({
    items: z.array(ContainerImageTag).optional(),
    meta: ListMeta.optional(),
    cursor: z.string().nullable().optional()
  });

export type ListContainerImageTagsPageResponse = z.infer<typeof ListContainerImageTagsPageResponse>;

export const ListContainerImageTagsRequest = z.object({
    registryId: z.string(),
    imageName: z.string(),
    imageNamespace: z.string()
  });

export type ListContainerImageTagsRequest = z.infer<typeof ListContainerImageTagsRequest>;

export const ListContainerImagesRequest = z.object({
    registryId: z.string()
  });

export type ListContainerImagesRequest = z.infer<typeof ListContainerImagesRequest>;

export const ListContainerRegistriesResponse = z.object({
    items: z.array(ContainerRegistry).optional(),
    meta: ListMeta.optional(),
    cursor: z.string().nullable().optional()
  });

export type ListContainerRegistriesResponse = z.infer<typeof ListContainerRegistriesResponse>;

export const ListEndpointsResponse = z.object({
    items: z.array(EndpointListItem).optional(),
    meta: ListMeta.optional(),
    cursor: z.string().nullable().optional()
  });

export type ListEndpointsResponse = z.infer<typeof ListEndpointsResponse>;

export const LogForwardingConfiguration = z.looseObject({
    id: z.string().optional(),
    app: z.string().optional(),
    productId: z.string().optional(),
    type: z.literal(["SyslogUdp", "SyslogTcp"]).optional(),
    endpoint: z.string().optional(),
    port: z.int().optional(),
    createdAt: DateTime.optional(),
    token: z.string().optional(),
    format: z.literal(["SyslogRfc3164", "SyslogRfc5424"]).optional(),
    enabled: z.boolean().optional()
  });

export type LogForwardingConfiguration = z.infer<typeof LogForwardingConfiguration>;

export const ListLogForwardingResponse = z.looseObject({
    items: z.array(LogForwardingConfiguration).optional()
  });

export type ListLogForwardingResponse = z.infer<typeof ListLogForwardingResponse>;

export const ListNodesResponse = z.object({
    items: z.array(z.string()).optional(),
    meta: ListMeta.optional(),
    cursor: z.string().nullable().optional()
  });

export type ListNodesResponse = z.infer<typeof ListNodesResponse>;

export const Region = z.object({
    id: z.string().optional(),
    name: z.string().optional(),
    group: z.string().optional(),
    hasAnycastSupport: z.boolean().optional(),
    hasCapacity: z.boolean().optional(),
    gpuTypes: z.array(z.string()).optional()
  });

export type Region = z.infer<typeof Region>;

export const ListRegionsResponse = z.object({
    items: z.array(Region).optional(),
    meta: ListMeta.optional(),
    cursor: z.string().nullable().optional()
  });

export type ListRegionsResponse = z.infer<typeof ListRegionsResponse>;

export const ListVolumesSummary = z.object({
    totalPods: z.int().optional(),
    totalContainers: z.int().optional(),
    totalStorage: z.number().optional()
  });

export type ListVolumesSummary = z.infer<typeof ListVolumesSummary>;

export const VolumeStatus = z.literal(["unknown", "attached", "detached", "extending", "deleting", "creating", "notScheduled", "scheduled", "failed", "maintenance"]);

export type VolumeStatus = z.infer<typeof VolumeStatus>;

export const VolumeInstance = z.object({
    id: z.string().optional(),
    attachedPods: z.array(z.string()).optional(),
    attachedContainers: z.array(z.string()).optional(),
    region: z.string().optional(),
    status: VolumeStatus.optional(),
    size: z.number().optional(),
    usage: z.number().optional(),
    set: z.string().optional()
  });

export type VolumeInstance = z.infer<typeof VolumeInstance>;

export const VolumeMountInList = z.object({
    containerId: z.string().optional(),
    containerName: z.string().optional(),
    mountPath: z.string().optional()
  });

export type VolumeMountInList = z.infer<typeof VolumeMountInList>;

export const VolumeInList = z.object({
    name: z.string().optional(),
    id: z.string().optional(),
    size: z.number().optional(),
    totalUsage: z.number().optional(),
    totalInstancesCount: z.int().optional(),
    attachedInstancesCount: z.int().optional(),
    containersCount: z.int().optional(),
    volumeInstances: z.array(VolumeInstance).optional(),
    mounts: z.array(VolumeMountInList).optional()
  });

export type VolumeInList = z.infer<typeof VolumeInList>;

export const ListVolumesResponse = z.object({
    items: z.array(VolumeInList).optional(),
    meta: ListMeta.optional(),
    cursor: z.string().nullable().optional(),
    summary: ListVolumesSummary.optional()
  });

export type ListVolumesResponse = z.infer<typeof ListVolumesResponse>;

export const LogLabel = z.literal(["pod", "container", "source", "region", "regionZone"]);

export type LogLabel = z.infer<typeof LogLabel>;

export const OptimalBaseRegionResponse = z.object({
    region: Region.optional()
  });

export type OptimalBaseRegionResponse = z.infer<typeof OptimalBaseRegionResponse>;

export const OverviewLimits = z.object({
    cpuCores: z.number().nullable().optional(),
    ramBytes: z.number().nullable().optional(),
    outboundBandwidthBytesPerSecond: z.number().nullable().optional()
  });

export type OverviewLimits = z.infer<typeof OverviewLimits>;

export const OverviewContainer = z.object({
    id: z.string().optional(),
    name: z.string().optional(),
    cpuUsage: z.number().optional(),
    ramUsage: z.number().optional(),
    reason: z.string().optional(),
    message: z.string().optional(),
    status: ContainerStatus.optional(),
    image: z.string().nullable().optional(),
    imageDisplay: z.string().nullable().optional(),
    numberOfRestarts: z.int().nullable().optional(),
    exitCode: z.int().nullable().optional()
  });

export type OverviewContainer = z.infer<typeof OverviewContainer>;

export const OverviewPodVolume = z.object({
    id: z.string().optional(),
    usageBytes: z.number().optional(),
    sizeBytes: z.number().optional()
  });

export type OverviewPodVolume = z.infer<typeof OverviewPodVolume>;

export const PodStatus = z.literal(["notScheduled", "scheduled", "ready", "deleting"]);

export type PodStatus = z.infer<typeof PodStatus>;

export const OverviewPod = z.object({
    name: z.string().optional(),
    status: PodStatus.optional(),
    lastHeartBeat: DateTime.nullable().optional(),
    outboundTrafficChart: z.record(z.string(), z.int().nullable()).nullable().optional(),
    cpuUsage: z.number().optional(),
    ramUsage: z.number().optional(),
    containers: z.array(OverviewContainer).optional(),
    message: z.string().nullable().optional(),
    volumesUtilizationPercentage: z.record(z.string(), z.number()).optional(),
    ephemeralStorageUsageBytes: z.int().nullable().optional(),
    ephemeralStorageLimitBytes: z.int().nullable().optional(),
    ephemeralStorageUsageRatio: z.number().nullable().optional(),
    outboundConnectionsLimit: z.int().nullable().optional(),
    outboundConnectionsRejectedDiff: z.int().nullable().optional(),
    cpuUsageCores: z.number().nullable().optional(),
    ramUsageBytes: z.number().nullable().optional(),
    outboundBandwidthBytesPerSecond: z.number().nullable().optional(),
    volumes: z.array(OverviewPodVolume).nullable().optional()
  });

export type OverviewPod = z.infer<typeof OverviewPod>;

export const OverviewRegion = z.object({
    region: z.string().optional(),
    isRequired: z.boolean().optional(),
    instances: z.int().optional(),
    status: DeploymentStatus.optional(),
    averageCPU: z.number().optional(),
    averageRAM: z.number().optional(),
    averageVolumesUsagePercentage: z.number().optional(),
    requests: z.number().optional(),
    anycastTraffic: z.number().optional(),
    pods: z.array(OverviewPod).optional()
  });

export type OverviewRegion = z.infer<typeof OverviewRegion>;

export const Overview = z.object({
    targetLatency: DoubleStatusIndicator.optional(),
    currentLatency: DoubleStatusIndicator.optional(),
    activeRegions: Int32StatusIndicator.optional(),
    activeInstances: Int32StatusIndicator.optional(),
    desiredInstances: z.int().optional(),
    status: ApplicationStatus.optional(),
    averageCPU: DoubleStatusIndicator.optional(),
    averageRAM: DoubleStatusIndicator.optional(),
    averageVolumesUsage: DoubleStatusIndicator.optional(),
    regions: z.array(OverviewRegion).optional(),
    averageLatency: z.number().optional(),
    totalVolumeSizeInGb: z.number().optional(),
    monthlyCost: z.number().optional(),
    latencyChart: z.record(z.string(), z.number()).optional(),
    limits: OverviewLimits.optional()
  });

export type Overview = z.infer<typeof Overview>;

export const PatchApplicationRequest = z.object({
    name: z.string().nullable().optional(),
    runtimeType: ApplicationRuntimeType.optional(),
    autoScaling: AutoscalingSettings.optional(),
    regionSettings: UpdateRegionSettingsRequest.optional(),
    containerTemplates: z.array(ContainerRequest).nullable().optional(),
    volumes: z.array(VolumeRequest).nullable().optional(),
    gpu: GpuConfig.optional(),
    rollingUpdateFailurePolicy: RollingUpdateFailurePolicy.optional(),
    deploy: z.boolean().nullable().optional()
  });

export type PatchApplicationRequest = z.infer<typeof PatchApplicationRequest>;

export const PatchContainerRequest = z.object({
    name: z.string().nullable().optional(),
    image: z.string().nullable().optional(),
    imageName: z.string().nullable().optional(),
    imageNamespace: z.string().nullable().optional(),
    imageTag: z.string().nullable().optional(),
    imageDigest: z.string().nullable().optional(),
    imageRegistryId: z.string().nullable().optional(),
    imagePullPolicy: ImagePullPolicy.optional(),
    entryPoint: ContainerEntryPoint.optional(),
    probes: ContainerProbes.optional(),
    environmentVariables: z.array(EnvironmentVariable).nullable().optional(),
    endpoints: z.array(EndpointRequest).nullable().optional(),
    volumeMounts: z.array(VolumeMountRequest).nullable().optional()
  });

export type PatchContainerRequest = z.infer<typeof PatchContainerRequest>;

export const PatchVolumeRequest = z.object({
    name: z.string().nullable().optional(),
    size: z.int().nullable().optional()
  });

export type PatchVolumeRequest = z.infer<typeof PatchVolumeRequest>;

export const ProblemDetails = z.looseObject({
    type: z.string().nullable().optional(),
    title: z.string().nullable().optional(),
    status: z.int().nullable().optional(),
    detail: z.string().nullable().optional(),
    instance: z.string().nullable().optional()
  });

export type ProblemDetails = z.infer<typeof ProblemDetails>;

export const RemoveContainerRegistryResponseStatus = z.literal(["notFound", "inUse", "removed"]);

export type RemoveContainerRegistryResponseStatus = z.infer<typeof RemoveContainerRegistryResponseStatus>;

export const RemoveContainerRegistryResult = z.object({
    status: RemoveContainerRegistryResponseStatus.optional(),
    applications: z.array(z.string()).nullable().optional()
  });

export type RemoveContainerRegistryResult = z.infer<typeof RemoveContainerRegistryResult>;

export const SavedContainerRegistryStatus = z.literal(["saved", "secretsValidationFailed", "unknownErrorOccured", "notFound", "invalidInput"]);

export type SavedContainerRegistryStatus = z.infer<typeof SavedContainerRegistryStatus>;

export const SaveContainerRegistryResult = z.object({
    id: z.int().nullable().optional(),
    error: z.string().nullable().optional(),
    status: SavedContainerRegistryStatus.optional()
  });

export type SaveContainerRegistryResult = z.infer<typeof SaveContainerRegistryResult>;

export const SaveEndpointResponse = z.object({
    id: z.string().optional()
  });

export type SaveEndpointResponse = z.infer<typeof SaveEndpointResponse>;

export const SearchApplicationLogsMeta = z.object({
    currentItems: z.int().optional(),
    nextOffset: z.int().nullable().optional()
  });

export type SearchApplicationLogsMeta = z.infer<typeof SearchApplicationLogsMeta>;

export const SearchApplicationLogsResponse = z.object({
    items: z.array(ApplicationLogRecord).optional(),
    meta: SearchApplicationLogsMeta.optional(),
    cursor: z.string().nullable().optional()
  });

export type SearchApplicationLogsResponse = z.infer<typeof SearchApplicationLogsResponse>;

export const SearchPublicContainerImagesRequest = z.object({
    registryId: z.string(),
    prefix: z.string(),
    size: z.int().optional(),
    page: z.int().optional()
  });

export type SearchPublicContainerImagesRequest = z.infer<typeof SearchPublicContainerImagesRequest>;

export const SetVolumeMountRequest = z.object({
    containerId: z.string(),
    mountPath: z.string()
  });

export type SetVolumeMountRequest = z.infer<typeof SetVolumeMountRequest>;

export const SetVolumeMountsRequest = z.object({
    mounts: z.array(SetVolumeMountRequest)
  });

export type SetVolumeMountsRequest = z.infer<typeof SetVolumeMountsRequest>;

export const SetVolumeMountsResponse = z.object({
    name: z.string().optional(),
    mounts: z.array(VolumeMountInList).optional()
  });

export type SetVolumeMountsResponse = z.infer<typeof SetVolumeMountsResponse>;

export const Sorting = z.literal(["ascending", "descending"]);

export type Sorting = z.infer<typeof Sorting>;

export const Statistics = z.object({
    targetLatencyChart: z.record(z.string(), z.number()).optional(),
    activeRegionsChart: z.record(z.string(), z.int().nullable()).optional(),
    latencyChart: z.record(z.string(), z.number()).optional(),
    instancesChart: z.record(z.string(), z.int().nullable()).optional(),
    cpuUsageChart: z.record(z.string(), z.number()).optional(),
    ramUsageChart: z.record(z.string(), z.number()).optional(),
    trafficChart: z.record(z.string(), z.number()).optional(),
    volumesSplitUsageChart: z.record(z.string(), z.record(z.string(), z.number())).optional(),
    volumesSplitCapacityChart: z.record(z.string(), z.record(z.string(), z.number())).optional(),
    volumesUsageChart: z.record(z.string(), z.number()).optional(),
    volumesCapacityChart: z.record(z.string(), z.number()).optional()
  });

export type Statistics = z.infer<typeof Statistics>;

export const StatisticsRegionalChart = z.object({
    region: z.string().optional(),
    chart: z.record(z.string(), z.number()).optional()
  });

export type StatisticsRegionalChart = z.infer<typeof StatisticsRegionalChart>;

export const StatisticsReleaseImage = z.object({
    container: z.string().optional(),
    image: z.string().optional(),
    tag: z.string().optional(),
    digest: z.string().optional()
  });

export type StatisticsReleaseImage = z.infer<typeof StatisticsReleaseImage>;

export const StatisticsRelease = z.object({
    time: DateTime.optional(),
    region: z.string().optional(),
    operationType: z.string().optional(),
    rolledBack: z.boolean().optional(),
    images: z.array(StatisticsReleaseImage).optional()
  });

export type StatisticsRelease = z.infer<typeof StatisticsRelease>;

export const StatisticsVolumePod = z.object({
    podId: z.string().optional(),
    from: DateTime.optional(),
    to: DateTime.optional()
  });

export type StatisticsVolumePod = z.infer<typeof StatisticsVolumePod>;

export const StatisticsVolumeChart = z.object({
    region: z.string().optional(),
    chart: z.record(z.string(), z.number()).optional(),
    pods: z.array(StatisticsVolumePod).optional()
  });

export type StatisticsVolumeChart = z.infer<typeof StatisticsVolumeChart>;

export const StatisticsCharts = z.object({
    activeRegionsChart: z.record(z.string(), z.int()).optional(),
    instancesChart: z.record(z.string(), z.int()).optional(),
    instancesSplitChart: z.record(z.string(), StatisticsRegionalChart).optional(),
    cpuUsageSplitChart: z.record(z.string(), StatisticsRegionalChart).optional(),
    ramUsageSplitChart: z.record(z.string(), StatisticsRegionalChart).optional(),
    trafficSplitChart: z.record(z.string(), StatisticsRegionalChart).optional(),
    ephemeralStorageSplitUsageChart: z.record(z.string(), StatisticsRegionalChart).optional(),
    ephemeralStorageSplitLimitChart: z.record(z.string(), StatisticsRegionalChart).optional(),
    volumesSplitUsageChart: z.record(z.string(), StatisticsVolumeChart).optional(),
    volumesSplitCapacityChart: z.record(z.string(), StatisticsVolumeChart).optional(),
    releases: z.array(StatisticsRelease).optional()
  });

export type StatisticsCharts = z.infer<typeof StatisticsCharts>;

export const UpdateVolumeResponse = z.object({
    name: z.string().optional(),
    size: z.number().optional()
  });

export type UpdateVolumeResponse = z.infer<typeof UpdateVolumeResponse>;

export const UsageSummary = z.object({
    averageLatency: z.number().optional(),
    currentLatency: z.number().optional(),
    totalVolumeSizeInGb: z.number().optional(),
    monthlyCost: z.number().optional(),
    latencyChart: z.record(z.string(), z.number()).optional(),
    status: ApplicationStatus.optional()
  });

export type UsageSummary = z.infer<typeof UsageSummary>;

export const UserLimits = z.object({
    maxNumberOfApplications: z.int().optional(),
    existingNumberOfApplications: z.int().optional(),
    maxNumberOfRegionsPerApplication: z.int().nullable().optional(),
    maxCpuMilliCoresPerPod: z.int().nullable().optional(),
    maxMemoryBytesPerPod: z.int().nullable().optional(),
    maxNumberOfInstancesPerRegion: z.int().optional(),
    maxNumberOfInstancesPerApplication: z.int().nullable().optional(),
    maxNumberOfVolumesPerApplication: z.int().optional(),
    maxVolumeSize: z.int().nullable().optional()
  });

export type UserLimits = z.infer<typeof UserLimits>;
