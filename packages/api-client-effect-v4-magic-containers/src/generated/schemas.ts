import { Schema } from "effect";

export const ApplicationRuntimeType = Schema.Literals(["shared", "reserved"]);

export type ApplicationRuntimeType = typeof ApplicationRuntimeType.Type;

export const AutoscalingSettings = Schema.Struct({
    max: Schema.Int,
    min: Schema.Int
  });

export type AutoscalingSettings = typeof AutoscalingSettings.Type;

export const ContainerEntryPoint = Schema.Struct({
    arguments: Schema.optional(Schema.NullOr(Schema.String)),
    argumentsArray: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    command: Schema.optional(Schema.NullOr(Schema.String)),
    commandArray: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    workingDirectory: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ContainerEntryPoint = typeof ContainerEntryPoint.Type;

export const GrpcProbeRequestDetails = Schema.Struct({
    portNumber: Schema.optional(Schema.Int),
    serviceName: Schema.optional(Schema.NullOr(Schema.String))
  });

export type GrpcProbeRequestDetails = typeof GrpcProbeRequestDetails.Type;

export const GrpcProbe = Schema.Struct({
    request: Schema.optional(GrpcProbeRequestDetails)
  });

export type GrpcProbe = typeof GrpcProbe.Type;

export const HttpGetProbeRequestDetails = Schema.Struct({
    path: Schema.optional(Schema.String),
    portNumber: Schema.optional(Schema.Int)
  });

export type HttpGetProbeRequestDetails = typeof HttpGetProbeRequestDetails.Type;

export const HttpStatusCode = Schema.Literals(["continue", "switchingProtocols", "processing", "earlyHints", "ok", "created", "accepted", "nonAuthoritativeInformation", "noContent", "resetContent", "partialContent", "multiStatus", "alreadyReported", "imUsed", "multipleChoices", "movedPermanently", "found", "seeOther", "notModified", "useProxy", "unused", "temporaryRedirect", "permanentRedirect", "badRequest", "unauthorized", "paymentRequired", "forbidden", "notFound", "methodNotAllowed", "notAcceptable", "proxyAuthenticationRequired", "requestTimeout", "conflict", "gone", "lengthRequired", "preconditionFailed", "requestEntityTooLarge", "requestUriTooLong", "unsupportedMediaType", "requestedRangeNotSatisfiable", "expectationFailed", "misdirectedRequest", "unprocessableEntity", "locked", "failedDependency", "upgradeRequired", "preconditionRequired", "tooManyRequests", "requestHeaderFieldsTooLarge", "unavailableForLegalReasons", "internalServerError", "notImplemented", "badGateway", "serviceUnavailable", "gatewayTimeout", "httpVersionNotSupported", "variantAlsoNegotiates", "insufficientStorage", "loopDetected", "notExtended", "networkAuthenticationRequired"]);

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
    portNumber: Schema.optional(Schema.Int)
  });

export type TcpSocketProbeRequestDetails = typeof TcpSocketProbeRequestDetails.Type;

export const TcpSocketProbe = Schema.Struct({
    request: Schema.optional(TcpSocketProbeRequestDetails)
  });

export type TcpSocketProbe = typeof TcpSocketProbe.Type;

export const ContainerProbe = Schema.Struct({
    failureThreshold: Schema.optional(Schema.NullOr(Schema.Int)),
    grpc: Schema.optional(GrpcProbe),
    httpGet: Schema.optional(HttpGetProbe),
    initialDelaySeconds: Schema.optional(Schema.NullOr(Schema.Int)),
    periodSeconds: Schema.optional(Schema.NullOr(Schema.Int)),
    successThreshold: Schema.optional(Schema.NullOr(Schema.Int)),
    tcpSocket: Schema.optional(TcpSocketProbe),
    timeoutSeconds: Schema.optional(Schema.NullOr(Schema.Int))
  });

export type ContainerProbe = typeof ContainerProbe.Type;

export const ContainerProbes = Schema.Struct({
    liveness: Schema.optional(ContainerProbe),
    readiness: Schema.optional(ContainerProbe),
    startup: Schema.optional(ContainerProbe)
  });

export type ContainerProbes = typeof ContainerProbes.Type;

export const AnycastIpProtocolVersion = Schema.Literal("iPv4");

export type AnycastIpProtocolVersion = typeof AnycastIpProtocolVersion.Type;

export const Protocol = Schema.Literals(["tcp", "udp", "sctp"]);

export type Protocol = typeof Protocol.Type;

export const ContainerPortMappingRequest = Schema.Struct({
    containerPort: Schema.Int,
    exposedPort: Schema.optional(Schema.NullOr(Schema.Int)),
    protocols: Schema.optional(Schema.Array(Protocol))
  });

export type ContainerPortMappingRequest = typeof ContainerPortMappingRequest.Type;

export const AnycastEndpointRequest = Schema.Struct({
    portMappings: Schema.Array(ContainerPortMappingRequest),
    type: AnycastIpProtocolVersion
  });

export type AnycastEndpointRequest = typeof AnycastEndpointRequest.Type;

export const StickySessionSettings = Schema.Struct({
    cookieName: Schema.optional(Schema.String),
    enabled: Schema.optional(Schema.Boolean),
    sessionHeaders: Schema.Array(Schema.String)
  });

export type StickySessionSettings = typeof StickySessionSettings.Type;

export const CdnEndpointRequest = Schema.Struct({
    isSslEnabled: Schema.optional(Schema.Boolean),
    portMappings: Schema.optional(Schema.Array(ContainerPortMappingRequest)),
    pullZoneId: Schema.optional(Schema.NullOr(Schema.Int)),
    stickySessions: Schema.optional(StickySessionSettings)
  });

export type CdnEndpointRequest = typeof CdnEndpointRequest.Type;

export const EndpointRequest = Schema.Struct({
    anycast: Schema.optional(AnycastEndpointRequest),
    cdn: Schema.optional(CdnEndpointRequest),
    displayName: Schema.String
  });

export type EndpointRequest = typeof EndpointRequest.Type;

export const EnvironmentVariable = Schema.Struct({
    name: Schema.String,
    value: Schema.optional(Schema.String)
  });

export type EnvironmentVariable = typeof EnvironmentVariable.Type;

export const ImagePullPolicy = Schema.Literals(["always", "ifNotPresent"]);

export type ImagePullPolicy = typeof ImagePullPolicy.Type;

export const VolumeMountRequest = Schema.Struct({
    mountPath: Schema.String,
    name: Schema.String
  });

export type VolumeMountRequest = typeof VolumeMountRequest.Type;

export const ContainerRequest = Schema.Struct({
    endpoints: Schema.optional(Schema.Array(EndpointRequest)),
    entryPoint: Schema.optional(ContainerEntryPoint),
    environmentVariables: Schema.optional(Schema.Array(EnvironmentVariable)),
    id: Schema.optional(Schema.NullOr(Schema.String)),
    image: Schema.optional(Schema.NullOr(Schema.String)),
    imageDigest: Schema.optional(Schema.NullOr(Schema.String)),
    imageName: Schema.String,
    imageNamespace: Schema.String,
    imagePullPolicy: Schema.optional(ImagePullPolicy),
    imageRegistryId: Schema.String,
    imageTag: Schema.String,
    name: Schema.String,
    probes: Schema.optional(ContainerProbes),
    volumeMounts: Schema.optional(Schema.Array(VolumeMountRequest))
  });

export type ContainerRequest = typeof ContainerRequest.Type;

export const GpuConfig = Schema.Struct({
    count: Schema.optional(Schema.Int),
    type: Schema.String
  });

export type GpuConfig = typeof GpuConfig.Type;

export const RepositorySettings = Schema.Struct({
    owner: Schema.optional(Schema.NullOr(Schema.String)),
    repositoryName: Schema.optional(Schema.NullOr(Schema.String)),
    templateRepository: Schema.optional(Schema.NullOr(Schema.String))
  });

export type RepositorySettings = typeof RepositorySettings.Type;

export const UpdateRegionSettingsRequest = Schema.Struct({
    allowedRegionIds: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    maxAllowedRegions: Schema.optional(Schema.NullOr(Schema.Int)),
    nodeSelectors: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
    requiredRegionIds: Schema.optional(Schema.NullOr(Schema.Array(Schema.String)))
  });

export type UpdateRegionSettingsRequest = typeof UpdateRegionSettingsRequest.Type;

export const VolumeRequest = Schema.Struct({
    name: Schema.String,
    size: Schema.Int
  });

export type VolumeRequest = typeof VolumeRequest.Type;

export const AddApplicationRequest = Schema.Struct({
    autoScaling: AutoscalingSettings,
    containerTemplates: Schema.optional(Schema.Array(ContainerRequest)),
    gpu: Schema.optional(GpuConfig),
    name: Schema.String,
    regionSettings: UpdateRegionSettingsRequest,
    repositorySettings: Schema.optional(RepositorySettings),
    runtimeType: ApplicationRuntimeType,
    terminationGracePeriodSeconds: Schema.optional(Schema.Int),
    volumes: Schema.optional(Schema.Array(VolumeRequest))
  });

export type AddApplicationRequest = typeof AddApplicationRequest.Type;

export const AddApplicationResponse = Schema.Struct({
    id: Schema.optional(Schema.String)
  });

export type AddApplicationResponse = typeof AddApplicationResponse.Type;

export const AddContainerRequest = Schema.Struct({
    endpoints: Schema.optional(Schema.Array(EndpointRequest)),
    entryPoint: Schema.optional(ContainerEntryPoint),
    environmentVariables: Schema.optional(Schema.Array(EnvironmentVariable)),
    image: Schema.optional(Schema.NullOr(Schema.String)),
    imageDigest: Schema.optional(Schema.NullOr(Schema.String)),
    imageName: Schema.String,
    imageNamespace: Schema.String,
    imagePullPolicy: Schema.optional(ImagePullPolicy),
    imageRegistryId: Schema.String,
    imageTag: Schema.String,
    name: Schema.String,
    probes: Schema.optional(ContainerProbes),
    volumeMounts: Schema.optional(Schema.Array(VolumeMountRequest))
  });

export type AddContainerRequest = typeof AddContainerRequest.Type;

export const ApplicationStatus = Schema.Literals(["unknown", "active", "progressing", "inactive", "failing", "suspended"]);

export type ApplicationStatus = typeof ApplicationStatus.Type;

export const EndpointType = Schema.Literals(["cdn", "anycast", "publicIp"]);

export type EndpointType = typeof EndpointType.Type;

export const DisplayEndpoint = Schema.Struct({
    address: Schema.String,
    id: Schema.String,
    type: EndpointType
  });

export type DisplayEndpoint = typeof DisplayEndpoint.Type;

export const AppListItem = Schema.Struct({
    description: Schema.optional(Schema.String),
    displayEndpoint: Schema.optional(DisplayEndpoint),
    id: Schema.optional(Schema.String),
    name: Schema.optional(Schema.String),
    status: Schema.optional(ApplicationStatus)
  });

export type AppListItem = typeof AppListItem.Type;

export const ContainerInstance = Schema.Struct({
    id: Schema.String,
    nodeIpAddress: Schema.String,
    podId: Schema.String,
    templateId: Schema.String
  });

export type ContainerInstance = typeof ContainerInstance.Type;

export const EndpointInternalIp = Schema.Struct({
    address: Schema.String,
    region: Schema.String
  });

export type EndpointInternalIp = typeof EndpointInternalIp.Type;

export const ProtocolV3 = Schema.Literals(["tcp", "udp", "sctp"]);

export type ProtocolV3 = typeof ProtocolV3.Type;

export const EndpointPortMapping = Schema.Struct({
    containerPort: Schema.Int,
    exposedPort: Schema.Int,
    protocols: Schema.Array(ProtocolV3)
  });

export type EndpointPortMapping = typeof EndpointPortMapping.Type;

export const EndpointStickySession = Schema.Struct({
    cookieName: Schema.String,
    enabled: Schema.Boolean,
    sessionHeaders: Schema.Array(Schema.String)
  });

export type EndpointStickySession = typeof EndpointStickySession.Type;

export const ContainerEndpoint = Schema.Struct({
    displayName: Schema.String,
    id: Schema.String,
    internalIpAddresses: Schema.optional(Schema.NullOr(Schema.Array(EndpointInternalIp))),
    isSslEnabled: Schema.Boolean,
    portMappings: Schema.Array(EndpointPortMapping),
    publicHost: Schema.String,
    publicIpAddresses: Schema.optional(Schema.NullOr(Schema.Array(EndpointInternalIp))),
    pullZoneId: Schema.String,
    stickySessions: Schema.optional(EndpointStickySession),
    type: EndpointType
  });

export type ContainerEndpoint = typeof ContainerEndpoint.Type;

export const ContainerVolumeMount = Schema.Struct({
    mountPath: Schema.String,
    name: Schema.String
  });

export type ContainerVolumeMount = typeof ContainerVolumeMount.Type;

export const ContainerTemplate = Schema.Struct({
    endpoints: Schema.Array(ContainerEndpoint),
    entryPoint: ContainerEntryPoint,
    environmentVariables: Schema.Array(EnvironmentVariable),
    id: Schema.String,
    image: Schema.String,
    imageDigest: Schema.String,
    imageName: Schema.String,
    imageNamespace: Schema.String,
    imagePullPolicy: ImagePullPolicy,
    imageRegistryId: Schema.String,
    imageTag: Schema.String,
    name: Schema.String,
    packageId: Schema.String,
    probes: ContainerProbes,
    volumeMounts: Schema.Array(ContainerVolumeMount)
  });

export type ContainerTemplate = typeof ContainerTemplate.Type;

export const NetworkLimits = Schema.Struct({
    egressBandwidthLimit: Schema.optional(Schema.Int),
    ingressBandwidthLimit: Schema.optional(Schema.Int)
  });

export type NetworkLimits = typeof NetworkLimits.Type;

export const RegionProvisioningType = Schema.Literals(["static", "dynamic"]);

export type RegionProvisioningType = typeof RegionProvisioningType.Type;

export const RegionSettings = Schema.Struct({
    allowedRegionIds: Schema.Array(Schema.String),
    maxAllowedRegions: Schema.optional(Schema.NullOr(Schema.Int)),
    provisioningType: Schema.optional(RegionProvisioningType),
    requiredRegionIds: Schema.Array(Schema.String)
  });

export type RegionSettings = typeof RegionSettings.Type;

export const VolumeTemplate = Schema.Struct({
    name: Schema.String,
    size: Schema.Number
  });

export type VolumeTemplate = typeof VolumeTemplate.Type;

export const Application = Schema.Struct({
    autoScaling: Schema.optional(AutoscalingSettings),
    containerInstances: Schema.Array(ContainerInstance),
    containerTemplates: Schema.Array(ContainerTemplate),
    displayEndpoint: Schema.optional(DisplayEndpoint),
    id: Schema.String,
    name: Schema.String,
    networkSettings: Schema.optional(NetworkLimits),
    regionSettings: RegionSettings,
    repositorySettings: Schema.optional(RepositorySettings),
    runtimeType: ApplicationRuntimeType,
    status: ApplicationStatus,
    terminationGracePeriodSeconds: Schema.optional(Schema.Int),
    volumes: Schema.Array(VolumeTemplate)
  });

export type Application = typeof Application.Type;

export const EnvironmentVariableSuggestionSource = Schema.Literals(["image", "documentation"]);

export type EnvironmentVariableSuggestionSource = typeof EnvironmentVariableSuggestionSource.Type;

export const EnvironmentVariableSuggestion = Schema.Struct({
    defaultValue: Schema.optional(Schema.NullOr(Schema.String)),
    description: Schema.optional(Schema.NullOr(Schema.String)),
    name: Schema.optional(Schema.String),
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
    appName: Schema.optional(Schema.NullOr(Schema.String)),
    description: Schema.optional(Schema.NullOr(Schema.String)),
    digest: Schema.optional(Schema.NullOr(Schema.String)),
    documentationPending: Schema.optional(Schema.Boolean),
    documentationUrl: Schema.optional(Schema.NullOr(Schema.String)),
    endpointSuggestions: Schema.optional(Schema.Array(EndpointRequest)),
    environmentVariablesSuggestions: Schema.optional(Schema.Array(EnvironmentVariableSuggestion)),
    instructions: Schema.optional(Schema.NullOr(Schema.String)),
    probeSuggestions: Schema.optional(ContainerProbes),
    registryUrl: Schema.optional(Schema.NullOr(Schema.String)),
    sourceUrl: Schema.optional(Schema.NullOr(Schema.String)),
    volumeSuggestions: Schema.optional(Schema.Array(VolumeSuggestion))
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
    accountId: Schema.optional(Schema.NullOr(Schema.String)),
    createdAt: Schema.optional(Schema.DateFromString),
    displayName: Schema.optional(Schema.String),
    firstPasswordSymbols: Schema.optional(Schema.NullOr(Schema.String)),
    hostName: Schema.optional(Schema.String),
    id: Schema.optional(Schema.Int),
    isPlatformManaged: Schema.optional(Schema.Boolean),
    isPublic: Schema.optional(Schema.NullOr(Schema.Boolean)),
    lastPasswordSymbols: Schema.optional(Schema.NullOr(Schema.String)),
    lastUpdatedAt: Schema.optional(Schema.NullOr(Schema.DateFromString)),
    namespaceId: Schema.optional(Schema.String),
    userId: Schema.optional(Schema.NullOr(Schema.String)),
    userName: Schema.optional(Schema.NullOr(Schema.String))
  });

export type ContainerRegistry = typeof ContainerRegistry.Type;

export const Credentials = Schema.Struct({
    password: Schema.String,
    userName: Schema.String
  });

export type Credentials = typeof Credentials.Type;

export const RegistryType = Schema.Literals(["dockerHub", "gitHub", "bunnyRegistry", "oci"]);

export type RegistryType = typeof RegistryType.Type;

export const ContainerRegistryRequest = Schema.Struct({
    displayName: Schema.String,
    hostName: Schema.optional(Schema.NullOr(Schema.String)),
    passwordCredentials: Schema.optional(Credentials),
    type: Schema.optional(RegistryType)
  });

export type ContainerRegistryRequest = typeof ContainerRegistryRequest.Type;

export const ContainerStatus = Schema.Literals(["notStarted", "started", "ready"]);

export type ContainerStatus = typeof ContainerStatus.Type;

export const CreateLogForwardingRequest = Schema.StructWithRest(Schema.Struct({
    app: Schema.String,
    enabled: Schema.Boolean,
    endpoint: Schema.String,
    format: Schema.Literals(["SyslogRfc3164", "SyslogRfc5424"]),
    port: Schema.Int,
    token: Schema.optional(Schema.String),
    type: Schema.Literals(["SyslogUdp", "SyslogTcp"])
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type CreateLogForwardingRequest = typeof CreateLogForwardingRequest.Type;

export const DataGranularity = Schema.Literals(["Daily", "Hourly", "Minute"]);

export type DataGranularity = typeof DataGranularity.Type;

export const DeleteAllVolumeInstancesResponse = Schema.Struct({
    ids: Schema.optional(Schema.Array(Schema.String))
  });

export type DeleteAllVolumeInstancesResponse = typeof DeleteAllVolumeInstancesResponse.Type;

export const DeleteVolumeInstanceResponse = Schema.Struct({
    id: Schema.optional(Schema.String)
  });

export type DeleteVolumeInstanceResponse = typeof DeleteVolumeInstanceResponse.Type;

export const DeploymentStatus = Schema.Literals(["unknown", "active", "progressing", "inactive", "failing"]);

export type DeploymentStatus = typeof DeploymentStatus.Type;

export const DetachVolumeResponse = Schema.Struct({
    name: Schema.optional(Schema.String)
  });

export type DetachVolumeResponse = typeof DetachVolumeResponse.Type;

export const Grade = Schema.Literals(["couldBeBetter", "notBad", "doingGreat"]);

export type Grade = typeof Grade.Type;

export const DoubleStatusIndicator = Schema.Struct({
    indicator: Schema.optional(Schema.Number),
    statusGrade: Schema.optional(Grade)
  });

export type DoubleStatusIndicator = typeof DoubleStatusIndicator.Type;

export const EndpointListItem = Schema.Struct({
    containerId: Schema.String,
    containerName: Schema.String,
    displayName: Schema.String,
    id: Schema.String,
    internalIpAddresses: Schema.optional(Schema.NullOr(Schema.Array(EndpointInternalIp))),
    isSslEnabled: Schema.Boolean,
    portMappings: Schema.Array(EndpointPortMapping),
    publicHost: Schema.String,
    publicIpAddresses: Schema.optional(Schema.NullOr(Schema.Array(EndpointInternalIp))),
    pullZoneId: Schema.String,
    stickySessions: Schema.optional(EndpointStickySession),
    type: EndpointType
  });

export type EndpointListItem = typeof EndpointListItem.Type;

export const ValidationError = Schema.Struct({
    field: Schema.optional(Schema.NullOr(Schema.String)),
    message: Schema.String
  });

export type ValidationError = typeof ValidationError.Type;

export const ErrorDetails = Schema.Struct({
    detail: Schema.optional(Schema.NullOr(Schema.String)),
    errors: Schema.optional(Schema.NullOr(Schema.Array(ValidationError))),
    id: Schema.optional(Schema.NullOr(Schema.String)),
    instance: Schema.optional(Schema.NullOr(Schema.String)),
    status: Schema.optional(Schema.Int),
    title: Schema.optional(Schema.String)
  });

export type ErrorDetails = typeof ErrorDetails.Type;

export const FindContainerImageRegistryStatus = Schema.Literals(["found", "notFound", "unauthorized", "unavailable"]);

export type FindContainerImageRegistryStatus = typeof FindContainerImageRegistryStatus.Type;

export const FindContainerImageRegistryResult = Schema.Struct({
    message: Schema.optional(Schema.NullOr(Schema.String)),
    registryId: Schema.String,
    status: FindContainerImageRegistryStatus
  });

export type FindContainerImageRegistryResult = typeof FindContainerImageRegistryResult.Type;

export const FindContainerImageRequest = Schema.Struct({
    image: Schema.String,
    registryIds: Schema.Array(Schema.String)
  });

export type FindContainerImageRequest = typeof FindContainerImageRequest.Type;

export const SuggestedContainerImage = Schema.Struct({
    imageName: Schema.String,
    imageNamespace: Schema.String,
    registryId: Schema.String
  });

export type SuggestedContainerImage = typeof SuggestedContainerImage.Type;

export const SuggestedContainerImageTags = Schema.Struct({
    imageName: Schema.String,
    imageNamespace: Schema.String,
    registryId: Schema.String,
    tags: Schema.Array(Schema.String)
  });

export type SuggestedContainerImageTags = typeof SuggestedContainerImageTags.Type;

export const FindContainerImageSuggestions = Schema.Struct({
    sameImageTags: Schema.optional(Schema.Array(SuggestedContainerImageTags)),
    similarImages: Schema.optional(Schema.Array(SuggestedContainerImage))
  });

export type FindContainerImageSuggestions = typeof FindContainerImageSuggestions.Type;

export const FoundContainerImage = Schema.Struct({
    imageDigest: Schema.String,
    imageName: Schema.String,
    imageNamespace: Schema.String,
    imageTag: Schema.String,
    isPublic: Schema.Boolean,
    registryHostname: Schema.String,
    registryId: Schema.String
  });

export type FoundContainerImage = typeof FoundContainerImage.Type;

export const ListMeta = Schema.Struct({
    totalItems: Schema.optional(Schema.Int)
  });

export type ListMeta = typeof ListMeta.Type;

export const FindContainerImageResponse = Schema.Struct({
    cursor: Schema.optional(Schema.NullOr(Schema.String)),
    items: Schema.optional(Schema.Array(FoundContainerImage)),
    meta: Schema.optional(ListMeta),
    registries: Schema.optional(Schema.Array(FindContainerImageRegistryResult)),
    suggestions: Schema.optional(FindContainerImageSuggestions)
  });

export type FindContainerImageResponse = typeof FindContainerImageResponse.Type;

export const GetContainerConfigSuggestionsRequest = Schema.Struct({
    imageName: Schema.String,
    imageNamespace: Schema.String,
    registryId: Schema.String,
    tag: Schema.String
  });

export type GetContainerConfigSuggestionsRequest = typeof GetContainerConfigSuggestionsRequest.Type;

export const GetContainerImageDigestByTagRequest = Schema.Struct({
    imageName: Schema.String,
    imageNamespace: Schema.String,
    registryId: Schema.String,
    tag: Schema.String
  });

export type GetContainerImageDigestByTagRequest = typeof GetContainerImageDigestByTagRequest.Type;

export const ImageConfig = Schema.Struct({
    endpointSuggestions: Schema.optional(Schema.Array(EndpointRequest)),
    volumeSuggestions: Schema.optional(Schema.Array(VolumeSuggestion))
  });

export type ImageConfig = typeof ImageConfig.Type;

export const ImageTagInfo = Schema.Struct({
    digest: Schema.optional(Schema.String),
    image: Schema.optional(Schema.String),
    imageNamespace: Schema.optional(Schema.String),
    tag: Schema.optional(Schema.String)
  });

export type ImageTagInfo = typeof ImageTagInfo.Type;

export const Int32StatusIndicator = Schema.Struct({
    indicator: Schema.optional(Schema.Int),
    statusGrade: Schema.optional(Grade)
  });

export type Int32StatusIndicator = typeof Int32StatusIndicator.Type;

export const ListApplicationsResponse = Schema.Struct({
    cursor: Schema.optional(Schema.NullOr(Schema.String)),
    items: Schema.optional(Schema.Array(AppListItem)),
    meta: Schema.optional(ListMeta)
  });

export type ListApplicationsResponse = typeof ListApplicationsResponse.Type;

export const ListContainerImageExposedPortsRequest = Schema.Struct({
    imageName: Schema.String,
    imageNamespace: Schema.String,
    registryId: Schema.String,
    tag: Schema.String
  });

export type ListContainerImageExposedPortsRequest = typeof ListContainerImageExposedPortsRequest.Type;

export const ListContainerImageTagsPageRequest = Schema.Struct({
    cursor: Schema.optional(Schema.NullOr(Schema.String)),
    imageName: Schema.String,
    imageNamespace: Schema.String,
    limit: Schema.optional(Schema.Int),
    registryId: Schema.String
  });

export type ListContainerImageTagsPageRequest = typeof ListContainerImageTagsPageRequest.Type;

export const ListContainerImageTagsPageResponse = Schema.Struct({
    cursor: Schema.optional(Schema.NullOr(Schema.String)),
    items: Schema.optional(Schema.Array(ContainerImageTag)),
    meta: Schema.optional(ListMeta)
  });

export type ListContainerImageTagsPageResponse = typeof ListContainerImageTagsPageResponse.Type;

export const ListContainerImageTagsRequest = Schema.Struct({
    imageName: Schema.String,
    imageNamespace: Schema.String,
    registryId: Schema.String
  });

export type ListContainerImageTagsRequest = typeof ListContainerImageTagsRequest.Type;

export const ListContainerImagesRequest = Schema.Struct({
    registryId: Schema.String
  });

export type ListContainerImagesRequest = typeof ListContainerImagesRequest.Type;

export const ListContainerRegistriesResponse = Schema.Struct({
    cursor: Schema.optional(Schema.NullOr(Schema.String)),
    items: Schema.optional(Schema.Array(ContainerRegistry)),
    meta: Schema.optional(ListMeta)
  });

export type ListContainerRegistriesResponse = typeof ListContainerRegistriesResponse.Type;

export const ListEndpointsResponse = Schema.Struct({
    cursor: Schema.optional(Schema.NullOr(Schema.String)),
    items: Schema.optional(Schema.Array(EndpointListItem)),
    meta: Schema.optional(ListMeta)
  });

export type ListEndpointsResponse = typeof ListEndpointsResponse.Type;

export const LogForwardingConfiguration = Schema.StructWithRest(Schema.Struct({
    app: Schema.optional(Schema.String),
    createdAt: Schema.optional(Schema.DateFromString),
    enabled: Schema.optional(Schema.Boolean),
    endpoint: Schema.optional(Schema.String),
    format: Schema.optional(Schema.Literals(["SyslogRfc3164", "SyslogRfc5424"])),
    id: Schema.optional(Schema.String),
    port: Schema.optional(Schema.Int),
    productId: Schema.optional(Schema.String),
    token: Schema.optional(Schema.String),
    type: Schema.optional(Schema.Literals(["SyslogUdp", "SyslogTcp"]))
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type LogForwardingConfiguration = typeof LogForwardingConfiguration.Type;

export const ListLogForwardingResponse = Schema.StructWithRest(Schema.Struct({
    items: Schema.optional(Schema.Array(LogForwardingConfiguration))
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type ListLogForwardingResponse = typeof ListLogForwardingResponse.Type;

export const ListNodesResponse = Schema.Struct({
    cursor: Schema.optional(Schema.NullOr(Schema.String)),
    items: Schema.optional(Schema.Array(Schema.String)),
    meta: Schema.optional(ListMeta)
  });

export type ListNodesResponse = typeof ListNodesResponse.Type;

export const Region = Schema.Struct({
    gpuTypes: Schema.optional(Schema.Array(Schema.String)),
    group: Schema.optional(Schema.String),
    hasAnycastSupport: Schema.optional(Schema.Boolean),
    hasCapacity: Schema.optional(Schema.Boolean),
    id: Schema.optional(Schema.String),
    name: Schema.optional(Schema.String)
  });

export type Region = typeof Region.Type;

export const ListRegionsResponse = Schema.Struct({
    cursor: Schema.optional(Schema.NullOr(Schema.String)),
    items: Schema.optional(Schema.Array(Region)),
    meta: Schema.optional(ListMeta)
  });

export type ListRegionsResponse = typeof ListRegionsResponse.Type;

export const ListVolumesSummary = Schema.Struct({
    totalContainers: Schema.optional(Schema.Int),
    totalPods: Schema.optional(Schema.Int),
    totalStorage: Schema.optional(Schema.Number)
  });

export type ListVolumesSummary = typeof ListVolumesSummary.Type;

export const VolumeStatus = Schema.Literals(["unknown", "attached", "detached", "extending", "deleting", "creating", "notScheduled", "scheduled", "failed", "maintenance"]);

export type VolumeStatus = typeof VolumeStatus.Type;

export const VolumeInstance = Schema.Struct({
    attachedContainers: Schema.optional(Schema.Array(Schema.String)),
    attachedPods: Schema.optional(Schema.Array(Schema.String)),
    id: Schema.optional(Schema.String),
    region: Schema.optional(Schema.String),
    set: Schema.optional(Schema.String),
    size: Schema.optional(Schema.Number),
    status: Schema.optional(VolumeStatus),
    usage: Schema.optional(Schema.Number)
  });

export type VolumeInstance = typeof VolumeInstance.Type;

export const VolumeInList = Schema.Struct({
    attachedInstancesCount: Schema.optional(Schema.Int),
    containersCount: Schema.optional(Schema.Int),
    id: Schema.optional(Schema.String),
    name: Schema.optional(Schema.String),
    size: Schema.optional(Schema.Number),
    totalInstancesCount: Schema.optional(Schema.Int),
    totalUsage: Schema.optional(Schema.Number),
    volumeInstances: Schema.optional(Schema.Array(VolumeInstance))
  });

export type VolumeInList = typeof VolumeInList.Type;

export const ListVolumesResponse = Schema.Struct({
    cursor: Schema.optional(Schema.NullOr(Schema.String)),
    items: Schema.optional(Schema.Array(VolumeInList)),
    meta: Schema.optional(ListMeta),
    summary: Schema.optional(ListVolumesSummary)
  });

export type ListVolumesResponse = typeof ListVolumesResponse.Type;

export const OptimalBaseRegionResponse = Schema.Struct({
    region: Schema.optional(Region)
  });

export type OptimalBaseRegionResponse = typeof OptimalBaseRegionResponse.Type;

export const OverviewLimits = Schema.Struct({
    cpuCores: Schema.optional(Schema.NullOr(Schema.Number)),
    outboundBandwidthBytesPerSecond: Schema.optional(Schema.NullOr(Schema.Number)),
    ramBytes: Schema.optional(Schema.NullOr(Schema.Number))
  });

export type OverviewLimits = typeof OverviewLimits.Type;

export const OverviewContainer = Schema.Struct({
    cpuUsage: Schema.optional(Schema.Number),
    exitCode: Schema.optional(Schema.NullOr(Schema.Int)),
    id: Schema.optional(Schema.String),
    image: Schema.optional(Schema.NullOr(Schema.String)),
    imageDisplay: Schema.optional(Schema.NullOr(Schema.String)),
    message: Schema.optional(Schema.String),
    name: Schema.optional(Schema.String),
    numberOfRestarts: Schema.optional(Schema.NullOr(Schema.Int)),
    ramUsage: Schema.optional(Schema.Number),
    reason: Schema.optional(Schema.String),
    status: Schema.optional(ContainerStatus)
  });

export type OverviewContainer = typeof OverviewContainer.Type;

export const OverviewPodVolume = Schema.Struct({
    id: Schema.optional(Schema.String),
    sizeBytes: Schema.optional(Schema.Number),
    usageBytes: Schema.optional(Schema.Number)
  });

export type OverviewPodVolume = typeof OverviewPodVolume.Type;

export const PodStatus = Schema.Literals(["notScheduled", "scheduled", "ready", "deleting"]);

export type PodStatus = typeof PodStatus.Type;

export const OverviewPod = Schema.Struct({
    containers: Schema.optional(Schema.Array(OverviewContainer)),
    cpuUsage: Schema.optional(Schema.Number),
    cpuUsageCores: Schema.optional(Schema.NullOr(Schema.Number)),
    ephemeralStorageLimitBytes: Schema.optional(Schema.NullOr(Schema.Int)),
    ephemeralStorageUsageBytes: Schema.optional(Schema.NullOr(Schema.Int)),
    ephemeralStorageUsageRatio: Schema.optional(Schema.NullOr(Schema.Number)),
    lastHeartBeat: Schema.optional(Schema.NullOr(Schema.DateFromString)),
    message: Schema.optional(Schema.NullOr(Schema.String)),
    name: Schema.optional(Schema.String),
    outboundBandwidthBytesPerSecond: Schema.optional(Schema.NullOr(Schema.Number)),
    outboundConnectionsLimit: Schema.optional(Schema.NullOr(Schema.Int)),
    outboundConnectionsRejectedDiff: Schema.optional(Schema.NullOr(Schema.Int)),
    outboundTrafficChart: Schema.optional(Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.Int)))),
    ramUsage: Schema.optional(Schema.Number),
    ramUsageBytes: Schema.optional(Schema.NullOr(Schema.Number)),
    status: Schema.optional(PodStatus),
    volumes: Schema.optional(Schema.NullOr(Schema.Array(OverviewPodVolume))),
    volumesUtilizationPercentage: Schema.optional(Schema.Record(Schema.String, Schema.Number))
  });

export type OverviewPod = typeof OverviewPod.Type;

export const OverviewRegion = Schema.Struct({
    anycastTraffic: Schema.optional(Schema.Number),
    averageCPU: Schema.optional(Schema.Number),
    averageRAM: Schema.optional(Schema.Number),
    averageVolumesUsagePercentage: Schema.optional(Schema.Number),
    instances: Schema.optional(Schema.Int),
    isRequired: Schema.optional(Schema.Boolean),
    pods: Schema.optional(Schema.Array(OverviewPod)),
    region: Schema.optional(Schema.String),
    requests: Schema.optional(Schema.Number),
    status: Schema.optional(DeploymentStatus)
  });

export type OverviewRegion = typeof OverviewRegion.Type;

export const Overview = Schema.Struct({
    activeInstances: Schema.optional(Int32StatusIndicator),
    activeRegions: Schema.optional(Int32StatusIndicator),
    averageCPU: Schema.optional(DoubleStatusIndicator),
    averageLatency: Schema.optional(Schema.Number),
    averageRAM: Schema.optional(DoubleStatusIndicator),
    averageVolumesUsage: Schema.optional(DoubleStatusIndicator),
    currentLatency: Schema.optional(DoubleStatusIndicator),
    desiredInstances: Schema.optional(Schema.Int),
    latencyChart: Schema.optional(Schema.Record(Schema.String, Schema.Number)),
    limits: Schema.optional(OverviewLimits),
    monthlyCost: Schema.optional(Schema.Number),
    regions: Schema.optional(Schema.Array(OverviewRegion)),
    status: Schema.optional(ApplicationStatus),
    targetLatency: Schema.optional(DoubleStatusIndicator),
    totalVolumeSizeInGb: Schema.optional(Schema.Number)
  });

export type Overview = typeof Overview.Type;

export const PatchApplicationRequest = Schema.Struct({
    autoScaling: Schema.optional(AutoscalingSettings),
    containerTemplates: Schema.optional(Schema.NullOr(Schema.Array(ContainerRequest))),
    gpu: Schema.optional(GpuConfig),
    name: Schema.optional(Schema.NullOr(Schema.String)),
    regionSettings: Schema.optional(UpdateRegionSettingsRequest),
    runtimeType: Schema.optional(ApplicationRuntimeType),
    volumes: Schema.optional(Schema.NullOr(Schema.Array(VolumeRequest)))
  });

export type PatchApplicationRequest = typeof PatchApplicationRequest.Type;

export const PatchContainerRequest = Schema.Struct({
    endpoints: Schema.optional(Schema.NullOr(Schema.Array(EndpointRequest))),
    entryPoint: Schema.optional(ContainerEntryPoint),
    environmentVariables: Schema.optional(Schema.NullOr(Schema.Array(EnvironmentVariable))),
    image: Schema.optional(Schema.NullOr(Schema.String)),
    imageDigest: Schema.optional(Schema.NullOr(Schema.String)),
    imageName: Schema.optional(Schema.NullOr(Schema.String)),
    imageNamespace: Schema.optional(Schema.NullOr(Schema.String)),
    imagePullPolicy: Schema.optional(ImagePullPolicy),
    imageRegistryId: Schema.optional(Schema.NullOr(Schema.String)),
    imageTag: Schema.optional(Schema.NullOr(Schema.String)),
    name: Schema.optional(Schema.NullOr(Schema.String)),
    probes: Schema.optional(ContainerProbes),
    volumeMounts: Schema.optional(Schema.NullOr(Schema.Array(VolumeMountRequest)))
  });

export type PatchContainerRequest = typeof PatchContainerRequest.Type;

export const PatchVolumeRequest = Schema.Struct({
    name: Schema.optional(Schema.NullOr(Schema.String)),
    size: Schema.optional(Schema.NullOr(Schema.Int))
  });

export type PatchVolumeRequest = typeof PatchVolumeRequest.Type;

export const ProblemDetails = Schema.StructWithRest(Schema.Struct({
    detail: Schema.optional(Schema.NullOr(Schema.String)),
    instance: Schema.optional(Schema.NullOr(Schema.String)),
    status: Schema.optional(Schema.NullOr(Schema.Int)),
    title: Schema.optional(Schema.NullOr(Schema.String)),
    type: Schema.optional(Schema.NullOr(Schema.String))
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type ProblemDetails = typeof ProblemDetails.Type;

export const RemoveContainerRegistryResponseStatus = Schema.Literals(["notFound", "inUse", "removed"]);

export type RemoveContainerRegistryResponseStatus = typeof RemoveContainerRegistryResponseStatus.Type;

export const RemoveContainerRegistryResult = Schema.Struct({
    applications: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
    status: Schema.optional(RemoveContainerRegistryResponseStatus)
  });

export type RemoveContainerRegistryResult = typeof RemoveContainerRegistryResult.Type;

export const SavedContainerRegistryStatus = Schema.Literals(["saved", "secretsValidationFailed", "unknownErrorOccured", "notFound", "invalidInput"]);

export type SavedContainerRegistryStatus = typeof SavedContainerRegistryStatus.Type;

export const SaveContainerRegistryResult = Schema.Struct({
    error: Schema.optional(Schema.NullOr(Schema.String)),
    id: Schema.optional(Schema.NullOr(Schema.Int)),
    status: Schema.optional(SavedContainerRegistryStatus)
  });

export type SaveContainerRegistryResult = typeof SaveContainerRegistryResult.Type;

export const SaveEndpointResponse = Schema.Struct({
    id: Schema.optional(Schema.String)
  });

export type SaveEndpointResponse = typeof SaveEndpointResponse.Type;

export const SearchPublicContainerImagesRequest = Schema.Struct({
    page: Schema.optional(Schema.Int),
    prefix: Schema.String,
    registryId: Schema.String,
    size: Schema.optional(Schema.Int)
  });

export type SearchPublicContainerImagesRequest = typeof SearchPublicContainerImagesRequest.Type;

export const Statistics = Schema.Struct({
    activeRegionsChart: Schema.optional(Schema.Record(Schema.String, Schema.NullOr(Schema.Int))),
    cpuUsageChart: Schema.optional(Schema.Record(Schema.String, Schema.Number)),
    instancesChart: Schema.optional(Schema.Record(Schema.String, Schema.NullOr(Schema.Int))),
    latencyChart: Schema.optional(Schema.Record(Schema.String, Schema.Number)),
    ramUsageChart: Schema.optional(Schema.Record(Schema.String, Schema.Number)),
    targetLatencyChart: Schema.optional(Schema.Record(Schema.String, Schema.Number)),
    trafficChart: Schema.optional(Schema.Record(Schema.String, Schema.Number)),
    volumesCapacityChart: Schema.optional(Schema.Record(Schema.String, Schema.Number)),
    volumesSplitCapacityChart: Schema.optional(Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Number))),
    volumesSplitUsageChart: Schema.optional(Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Number))),
    volumesUsageChart: Schema.optional(Schema.Record(Schema.String, Schema.Number))
  });

export type Statistics = typeof Statistics.Type;

export const StatisticsRegionalChart = Schema.Struct({
    chart: Schema.optional(Schema.Record(Schema.String, Schema.Number)),
    region: Schema.optional(Schema.String)
  });

export type StatisticsRegionalChart = typeof StatisticsRegionalChart.Type;

export const StatisticsReleaseImage = Schema.Struct({
    container: Schema.optional(Schema.String),
    digest: Schema.optional(Schema.String),
    image: Schema.optional(Schema.String),
    tag: Schema.optional(Schema.String)
  });

export type StatisticsReleaseImage = typeof StatisticsReleaseImage.Type;

export const StatisticsRelease = Schema.Struct({
    images: Schema.optional(Schema.Array(StatisticsReleaseImage)),
    operationType: Schema.optional(Schema.String),
    region: Schema.optional(Schema.String),
    rolledBack: Schema.optional(Schema.Boolean),
    time: Schema.optional(Schema.DateFromString)
  });

export type StatisticsRelease = typeof StatisticsRelease.Type;

export const StatisticsVolumePod = Schema.Struct({
    from: Schema.optional(Schema.DateFromString),
    podId: Schema.optional(Schema.String),
    to: Schema.optional(Schema.DateFromString)
  });

export type StatisticsVolumePod = typeof StatisticsVolumePod.Type;

export const StatisticsVolumeChart = Schema.Struct({
    chart: Schema.optional(Schema.Record(Schema.String, Schema.Number)),
    pods: Schema.optional(Schema.Array(StatisticsVolumePod)),
    region: Schema.optional(Schema.String)
  });

export type StatisticsVolumeChart = typeof StatisticsVolumeChart.Type;

export const StatisticsCharts = Schema.Struct({
    activeRegionsChart: Schema.optional(Schema.Record(Schema.String, Schema.Int)),
    cpuUsageSplitChart: Schema.optional(Schema.Record(Schema.String, StatisticsRegionalChart)),
    ephemeralStorageSplitLimitChart: Schema.optional(Schema.Record(Schema.String, StatisticsRegionalChart)),
    ephemeralStorageSplitUsageChart: Schema.optional(Schema.Record(Schema.String, StatisticsRegionalChart)),
    instancesChart: Schema.optional(Schema.Record(Schema.String, Schema.Int)),
    instancesSplitChart: Schema.optional(Schema.Record(Schema.String, StatisticsRegionalChart)),
    ramUsageSplitChart: Schema.optional(Schema.Record(Schema.String, StatisticsRegionalChart)),
    releases: Schema.optional(Schema.Array(StatisticsRelease)),
    trafficSplitChart: Schema.optional(Schema.Record(Schema.String, StatisticsRegionalChart)),
    volumesSplitCapacityChart: Schema.optional(Schema.Record(Schema.String, StatisticsVolumeChart)),
    volumesSplitUsageChart: Schema.optional(Schema.Record(Schema.String, StatisticsVolumeChart))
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
    latencyChart: Schema.optional(Schema.Record(Schema.String, Schema.Number)),
    monthlyCost: Schema.optional(Schema.Number),
    status: Schema.optional(ApplicationStatus),
    totalVolumeSizeInGb: Schema.optional(Schema.Number)
  });

export type UsageSummary = typeof UsageSummary.Type;

export const UserLimits = Schema.Struct({
    existingNumberOfApplications: Schema.optional(Schema.Int),
    maxCpuMilliCoresPerPod: Schema.optional(Schema.NullOr(Schema.Int)),
    maxMemoryBytesPerPod: Schema.optional(Schema.NullOr(Schema.Int)),
    maxNumberOfApplications: Schema.optional(Schema.Int),
    maxNumberOfInstancesPerApplication: Schema.optional(Schema.NullOr(Schema.Int)),
    maxNumberOfInstancesPerRegion: Schema.optional(Schema.Int),
    maxNumberOfRegionsPerApplication: Schema.optional(Schema.NullOr(Schema.Int)),
    maxNumberOfVolumesPerApplication: Schema.optional(Schema.Int),
    maxVolumeSize: Schema.optional(Schema.NullOr(Schema.Int))
  });

export type UserLimits = typeof UserLimits.Type;
