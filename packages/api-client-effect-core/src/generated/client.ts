import { Context, Effect, Layer, Schema } from "effect";
import { HttpClient } from "@effect/platform";
import { BunnyCredentials, executeOperation, type BunnyClientError, type ClientContext, type ClientOptions, type OperationDescriptor, type OperationFailure, type ResponseUnion, type SecurityScheme } from "@bunny.net/api-client-effect-runtime";
import * as Schemas from "./schemas.ts";

type SchemaType<S extends Schema.Schema.Any> = Schema.Schema.Type<S>;

export const securitySchemes = {
    "Scoped API Key": {"type":"apiKey","description":"A scoped API key with one of the permissions listed in the endpoint description.","name":"AccessKey","in":"header"} as SecurityScheme,
    AccessKey: {"type":"apiKey","description":"API Access Key authorization header","name":"AccessKey","in":"header"} as SecurityScheme,
    bearer: {"type":"apiKey","description":"Bearer token authorization header","name":"Authorization","in":"header"} as SecurityScheme
  } as const;
export const CountriesPublicGetCountryListResponseStatus200 = Schema.Array(Schemas.CountryModel);
export const CountriesPublicGetCountryListResponseStatus401 = Schema.Unknown;
export const CountriesPublicGetCountryListResponseStatus500 = Schema.Unknown;
const CountriesPublicGetCountryListSuccessSchemas = {
    "200": { schema: CountriesPublicGetCountryListResponseStatus200, kind: "json" },
  } as const;
const CountriesPublicGetCountryListErrorSchemas = {
    "401": { schema: CountriesPublicGetCountryListResponseStatus401, kind: "empty" },
    "500": { schema: CountriesPublicGetCountryListResponseStatus500, kind: "empty" },
  } as const;

export type CountriesPublicGetCountryListSuccess = ResponseUnion<typeof CountriesPublicGetCountryListSuccessSchemas>;
export type CountriesPublicGetCountryListError = ResponseUnion<typeof CountriesPublicGetCountryListErrorSchemas>;
export type CountriesPublicGetCountryListResponse = CountriesPublicGetCountryListSuccess | CountriesPublicGetCountryListError;
export type CountriesPublicGetCountryListFailure = OperationFailure<typeof CountriesPublicGetCountryListErrorSchemas>;

const countriesPublicGetCountryListOperation: OperationDescriptor<typeof CountriesPublicGetCountryListSuccessSchemas, typeof CountriesPublicGetCountryListErrorSchemas> = {
    name: "countriesPublicGetCountryList",
    method: "GET",
    path: "/country",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["AccessKey"],
    securityAlternatives: [securitySchemes["AccessKey"], securitySchemes["bearer"]],
    success: CountriesPublicGetCountryListSuccessSchemas,
    error: CountriesPublicGetCountryListErrorSchemas,
  };
export const DnsZonePublicIndexInput = Schema.Struct({
    query: Schema.optional(Schema.Struct({
      page: Schema.optional(Schema.Number.pipe(Schema.int())),
      perPage: Schema.optional(Schema.Number.pipe(Schema.int())),
      search: Schema.optional(Schema.NullOr(Schema.String)),
      view: Schema.optional(Schema.Union(Schemas.DnsViewType))
    }))
  });

export type DnsZonePublicIndexInput = SchemaType<typeof DnsZonePublicIndexInput>;

export const DnsZonePublicIndexResponseStatus200 = Schemas.PaginationListModelOfDnsZoneModel;
export const DnsZonePublicIndexResponseStatus401 = Schema.Unknown;
export const DnsZonePublicIndexResponseStatus500 = Schema.Unknown;
const DnsZonePublicIndexSuccessSchemas = {
    "200": { schema: DnsZonePublicIndexResponseStatus200, kind: "json" },
  } as const;
const DnsZonePublicIndexErrorSchemas = {
    "401": { schema: DnsZonePublicIndexResponseStatus401, kind: "empty" },
    "500": { schema: DnsZonePublicIndexResponseStatus500, kind: "empty" },
  } as const;

export type DnsZonePublicIndexSuccess = ResponseUnion<typeof DnsZonePublicIndexSuccessSchemas>;
export type DnsZonePublicIndexError = ResponseUnion<typeof DnsZonePublicIndexErrorSchemas>;
export type DnsZonePublicIndexResponse = DnsZonePublicIndexSuccess | DnsZonePublicIndexError;
export type DnsZonePublicIndexFailure = OperationFailure<typeof DnsZonePublicIndexErrorSchemas>;

const dnsZonePublicIndexOperation: OperationDescriptor<typeof DnsZonePublicIndexSuccessSchemas, typeof DnsZonePublicIndexErrorSchemas> = {
    name: "dnsZonePublicIndex",
    method: "GET",
    path: "/dnszone",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DnsZonePublicIndexInput,
    success: DnsZonePublicIndexSuccessSchemas,
    error: DnsZonePublicIndexErrorSchemas,
  };
export const DnsZonePublicAddInput = Schema.Struct({
    body: Schemas.DnsZoneAddModel
  });

export type DnsZonePublicAddInput = SchemaType<typeof DnsZonePublicAddInput>;

export const DnsZonePublicAddResponseStatus201 = Schema.Undefined;
export const DnsZonePublicAddResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicAddResponseStatus401 = Schema.Unknown;
export const DnsZonePublicAddResponseStatus500 = Schema.Unknown;
const DnsZonePublicAddSuccessSchemas = {
    "201": { schema: DnsZonePublicAddResponseStatus201, kind: "empty" },
  } as const;
const DnsZonePublicAddErrorSchemas = {
    "400": { schema: DnsZonePublicAddResponseStatus400, kind: "json" },
    "401": { schema: DnsZonePublicAddResponseStatus401, kind: "empty" },
    "500": { schema: DnsZonePublicAddResponseStatus500, kind: "empty" },
  } as const;

export type DnsZonePublicAddSuccess = ResponseUnion<typeof DnsZonePublicAddSuccessSchemas>;
export type DnsZonePublicAddError = ResponseUnion<typeof DnsZonePublicAddErrorSchemas>;
export type DnsZonePublicAddResponse = DnsZonePublicAddSuccess | DnsZonePublicAddError;
export type DnsZonePublicAddFailure = OperationFailure<typeof DnsZonePublicAddErrorSchemas>;

const dnsZonePublicAddOperation: OperationDescriptor<typeof DnsZonePublicAddSuccessSchemas, typeof DnsZonePublicAddErrorSchemas> = {
    name: "dnsZonePublicAdd",
    method: "POST",
    path: "/dnszone",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DnsZonePublicAddInput,
    contentType: "application/json",
    success: DnsZonePublicAddSuccessSchemas,
    error: DnsZonePublicAddErrorSchemas,
  };
export const DnsZonePublicIndex2Input = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      view: Schema.optional(Schema.Union(Schemas.DnsViewType))
    }))
  });

export type DnsZonePublicIndex2Input = SchemaType<typeof DnsZonePublicIndex2Input>;

export const DnsZonePublicIndex2ResponseStatus200 = Schemas.DnsZoneModel;
export const DnsZonePublicIndex2ResponseStatus401 = Schema.Unknown;
export const DnsZonePublicIndex2ResponseStatus404 = Schema.Unknown;
export const DnsZonePublicIndex2ResponseStatus500 = Schema.Unknown;
const DnsZonePublicIndex2SuccessSchemas = {
    "200": { schema: DnsZonePublicIndex2ResponseStatus200, kind: "json" },
  } as const;
const DnsZonePublicIndex2ErrorSchemas = {
    "401": { schema: DnsZonePublicIndex2ResponseStatus401, kind: "empty" },
    "404": { schema: DnsZonePublicIndex2ResponseStatus404, kind: "empty" },
    "500": { schema: DnsZonePublicIndex2ResponseStatus500, kind: "empty" },
  } as const;

export type DnsZonePublicIndex2Success = ResponseUnion<typeof DnsZonePublicIndex2SuccessSchemas>;
export type DnsZonePublicIndex2Error = ResponseUnion<typeof DnsZonePublicIndex2ErrorSchemas>;
export type DnsZonePublicIndex2Response = DnsZonePublicIndex2Success | DnsZonePublicIndex2Error;
export type DnsZonePublicIndex2Failure = OperationFailure<typeof DnsZonePublicIndex2ErrorSchemas>;

const dnsZonePublicIndex2Operation: OperationDescriptor<typeof DnsZonePublicIndex2SuccessSchemas, typeof DnsZonePublicIndex2ErrorSchemas> = {
    name: "dnsZonePublicIndex2",
    method: "GET",
    path: "/dnszone/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DnsZonePublicIndex2Input,
    success: DnsZonePublicIndex2SuccessSchemas,
    error: DnsZonePublicIndex2ErrorSchemas,
  };
export const DnsZonePublicUpdateInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.UpdateDnsZoneModel
  });

export type DnsZonePublicUpdateInput = SchemaType<typeof DnsZonePublicUpdateInput>;

export const DnsZonePublicUpdateResponseStatus200 = Schemas.DnsZoneModel;
export const DnsZonePublicUpdateResponseStatus401 = Schema.Unknown;
export const DnsZonePublicUpdateResponseStatus404 = Schema.Unknown;
export const DnsZonePublicUpdateResponseStatus500 = Schema.Unknown;
const DnsZonePublicUpdateSuccessSchemas = {
    "200": { schema: DnsZonePublicUpdateResponseStatus200, kind: "json" },
  } as const;
const DnsZonePublicUpdateErrorSchemas = {
    "401": { schema: DnsZonePublicUpdateResponseStatus401, kind: "empty" },
    "404": { schema: DnsZonePublicUpdateResponseStatus404, kind: "empty" },
    "500": { schema: DnsZonePublicUpdateResponseStatus500, kind: "empty" },
  } as const;

export type DnsZonePublicUpdateSuccess = ResponseUnion<typeof DnsZonePublicUpdateSuccessSchemas>;
export type DnsZonePublicUpdateError = ResponseUnion<typeof DnsZonePublicUpdateErrorSchemas>;
export type DnsZonePublicUpdateResponse = DnsZonePublicUpdateSuccess | DnsZonePublicUpdateError;
export type DnsZonePublicUpdateFailure = OperationFailure<typeof DnsZonePublicUpdateErrorSchemas>;

const dnsZonePublicUpdateOperation: OperationDescriptor<typeof DnsZonePublicUpdateSuccessSchemas, typeof DnsZonePublicUpdateErrorSchemas> = {
    name: "dnsZonePublicUpdate",
    method: "POST",
    path: "/dnszone/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DnsZonePublicUpdateInput,
    contentType: "application/json",
    success: DnsZonePublicUpdateSuccessSchemas,
    error: DnsZonePublicUpdateErrorSchemas,
  };
export const DnsZonePublicDeleteInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type DnsZonePublicDeleteInput = SchemaType<typeof DnsZonePublicDeleteInput>;

export const DnsZonePublicDeleteResponseStatus204 = Schema.Undefined;
export const DnsZonePublicDeleteResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicDeleteResponseStatus401 = Schema.Unknown;
export const DnsZonePublicDeleteResponseStatus404 = Schema.Unknown;
export const DnsZonePublicDeleteResponseStatus409 = Schemas.ApiErrorData;
export const DnsZonePublicDeleteResponseStatus500 = Schema.Unknown;
const DnsZonePublicDeleteSuccessSchemas = {
    "204": { schema: DnsZonePublicDeleteResponseStatus204, kind: "empty" },
  } as const;
const DnsZonePublicDeleteErrorSchemas = {
    "400": { schema: DnsZonePublicDeleteResponseStatus400, kind: "json" },
    "401": { schema: DnsZonePublicDeleteResponseStatus401, kind: "empty" },
    "404": { schema: DnsZonePublicDeleteResponseStatus404, kind: "empty" },
    "409": { schema: DnsZonePublicDeleteResponseStatus409, kind: "json" },
    "500": { schema: DnsZonePublicDeleteResponseStatus500, kind: "empty" },
  } as const;

export type DnsZonePublicDeleteSuccess = ResponseUnion<typeof DnsZonePublicDeleteSuccessSchemas>;
export type DnsZonePublicDeleteError = ResponseUnion<typeof DnsZonePublicDeleteErrorSchemas>;
export type DnsZonePublicDeleteResponse = DnsZonePublicDeleteSuccess | DnsZonePublicDeleteError;
export type DnsZonePublicDeleteFailure = OperationFailure<typeof DnsZonePublicDeleteErrorSchemas>;

const dnsZonePublicDeleteOperation: OperationDescriptor<typeof DnsZonePublicDeleteSuccessSchemas, typeof DnsZonePublicDeleteErrorSchemas> = {
    name: "dnsZonePublicDelete",
    method: "DELETE",
    path: "/dnszone/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DnsZonePublicDeleteInput,
    success: DnsZonePublicDeleteSuccessSchemas,
    error: DnsZonePublicDeleteErrorSchemas,
  };
export const DnsZonePublicResolveInput = Schema.Struct({
    query: Schema.Struct({
      domain: Schema.NullOr(Schema.String)
    })
  });

export type DnsZonePublicResolveInput = SchemaType<typeof DnsZonePublicResolveInput>;

export const DnsZonePublicResolveResponseStatus200 = Schemas.ResolvedDnsZoneModel;
export const DnsZonePublicResolveResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicResolveResponseStatus401 = Schema.Unknown;
export const DnsZonePublicResolveResponseStatus403 = Schema.Unknown;
export const DnsZonePublicResolveResponseStatus404 = Schema.Unknown;
export const DnsZonePublicResolveResponseStatus500 = Schema.Unknown;
const DnsZonePublicResolveSuccessSchemas = {
    "200": { schema: DnsZonePublicResolveResponseStatus200, kind: "json" },
  } as const;
const DnsZonePublicResolveErrorSchemas = {
    "400": { schema: DnsZonePublicResolveResponseStatus400, kind: "json" },
    "401": { schema: DnsZonePublicResolveResponseStatus401, kind: "empty" },
    "403": { schema: DnsZonePublicResolveResponseStatus403, kind: "empty" },
    "404": { schema: DnsZonePublicResolveResponseStatus404, kind: "empty" },
    "500": { schema: DnsZonePublicResolveResponseStatus500, kind: "empty" },
  } as const;

export type DnsZonePublicResolveSuccess = ResponseUnion<typeof DnsZonePublicResolveSuccessSchemas>;
export type DnsZonePublicResolveError = ResponseUnion<typeof DnsZonePublicResolveErrorSchemas>;
export type DnsZonePublicResolveResponse = DnsZonePublicResolveSuccess | DnsZonePublicResolveError;
export type DnsZonePublicResolveFailure = OperationFailure<typeof DnsZonePublicResolveErrorSchemas>;

const dnsZonePublicResolveOperation: OperationDescriptor<typeof DnsZonePublicResolveSuccessSchemas, typeof DnsZonePublicResolveErrorSchemas> = {
    name: "dnsZonePublicResolve",
    method: "GET",
    path: "/dnszone/resolve",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DnsZonePublicResolveInput,
    success: DnsZonePublicResolveSuccessSchemas,
    error: DnsZonePublicResolveErrorSchemas,
  };
export const DnsZonePublicExportInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type DnsZonePublicExportInput = SchemaType<typeof DnsZonePublicExportInput>;

export const DnsZonePublicExportResponseStatus200 = Schema.Uint8ArrayFromSelf;
const DnsZonePublicExportSuccessSchemas = {
    "200": { schema: DnsZonePublicExportResponseStatus200, kind: "binary" },
  } as const;

export type DnsZonePublicExportSuccess = ResponseUnion<typeof DnsZonePublicExportSuccessSchemas>;
export type DnsZonePublicExportError = never;
export type DnsZonePublicExportResponse = DnsZonePublicExportSuccess | DnsZonePublicExportError;
export type DnsZonePublicExportFailure = never;

const dnsZonePublicExportOperation: OperationDescriptor<typeof DnsZonePublicExportSuccessSchemas> = {
    name: "dnsZonePublicExport",
    method: "GET",
    path: "/dnszone/{id}/export",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DnsZonePublicExportInput,
    success: DnsZonePublicExportSuccessSchemas,
  };
export const DnsZonePublicCheckAvailabilityInput = Schema.Struct({
    body: Schemas.ZoneAvailabilityRequestModel
  });

export type DnsZonePublicCheckAvailabilityInput = SchemaType<typeof DnsZonePublicCheckAvailabilityInput>;

export const DnsZonePublicCheckAvailabilityResponseStatus200 = Schema.Undefined;
export const DnsZonePublicCheckAvailabilityResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicCheckAvailabilityResponseStatus401 = Schema.Unknown;
export const DnsZonePublicCheckAvailabilityResponseStatus500 = Schema.Unknown;
const DnsZonePublicCheckAvailabilitySuccessSchemas = {
    "200": { schema: DnsZonePublicCheckAvailabilityResponseStatus200, kind: "empty" },
  } as const;
const DnsZonePublicCheckAvailabilityErrorSchemas = {
    "400": { schema: DnsZonePublicCheckAvailabilityResponseStatus400, kind: "json" },
    "401": { schema: DnsZonePublicCheckAvailabilityResponseStatus401, kind: "empty" },
    "500": { schema: DnsZonePublicCheckAvailabilityResponseStatus500, kind: "empty" },
  } as const;

export type DnsZonePublicCheckAvailabilitySuccess = ResponseUnion<typeof DnsZonePublicCheckAvailabilitySuccessSchemas>;
export type DnsZonePublicCheckAvailabilityError = ResponseUnion<typeof DnsZonePublicCheckAvailabilityErrorSchemas>;
export type DnsZonePublicCheckAvailabilityResponse = DnsZonePublicCheckAvailabilitySuccess | DnsZonePublicCheckAvailabilityError;
export type DnsZonePublicCheckAvailabilityFailure = OperationFailure<typeof DnsZonePublicCheckAvailabilityErrorSchemas>;

const dnsZonePublicCheckAvailabilityOperation: OperationDescriptor<typeof DnsZonePublicCheckAvailabilitySuccessSchemas, typeof DnsZonePublicCheckAvailabilityErrorSchemas> = {
    name: "dnsZonePublicCheckAvailability",
    method: "POST",
    path: "/dnszone/checkavailability",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DnsZonePublicCheckAvailabilityInput,
    contentType: "application/json",
    success: DnsZonePublicCheckAvailabilitySuccessSchemas,
    error: DnsZonePublicCheckAvailabilityErrorSchemas,
  };
export const DnsZonePublicListDnsZoneRecordsInput = Schema.Struct({
    path: Schema.Struct({
      zoneId: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      page: Schema.optional(Schema.Number.pipe(Schema.int())),
      perPage: Schema.optional(Schema.Number.pipe(Schema.int())),
      type: Schema.optional(Schema.Union(Schema.NullOr(Schema.Union(Schemas.DnsRecordTypes2)))),
      search: Schema.optional(Schema.NullOr(Schema.String))
    }))
  });

export type DnsZonePublicListDnsZoneRecordsInput = SchemaType<typeof DnsZonePublicListDnsZoneRecordsInput>;

export const DnsZonePublicListDnsZoneRecordsResponseStatus200 = Schemas.PaginationListModelOfDnsRecordModel;
export const DnsZonePublicListDnsZoneRecordsResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicListDnsZoneRecordsResponseStatus401 = Schema.Unknown;
export const DnsZonePublicListDnsZoneRecordsResponseStatus404 = Schema.Unknown;
export const DnsZonePublicListDnsZoneRecordsResponseStatus500 = Schema.Unknown;
const DnsZonePublicListDnsZoneRecordsSuccessSchemas = {
    "200": { schema: DnsZonePublicListDnsZoneRecordsResponseStatus200, kind: "json" },
  } as const;
const DnsZonePublicListDnsZoneRecordsErrorSchemas = {
    "400": { schema: DnsZonePublicListDnsZoneRecordsResponseStatus400, kind: "json" },
    "401": { schema: DnsZonePublicListDnsZoneRecordsResponseStatus401, kind: "empty" },
    "404": { schema: DnsZonePublicListDnsZoneRecordsResponseStatus404, kind: "empty" },
    "500": { schema: DnsZonePublicListDnsZoneRecordsResponseStatus500, kind: "empty" },
  } as const;

export type DnsZonePublicListDnsZoneRecordsSuccess = ResponseUnion<typeof DnsZonePublicListDnsZoneRecordsSuccessSchemas>;
export type DnsZonePublicListDnsZoneRecordsError = ResponseUnion<typeof DnsZonePublicListDnsZoneRecordsErrorSchemas>;
export type DnsZonePublicListDnsZoneRecordsResponse = DnsZonePublicListDnsZoneRecordsSuccess | DnsZonePublicListDnsZoneRecordsError;
export type DnsZonePublicListDnsZoneRecordsFailure = OperationFailure<typeof DnsZonePublicListDnsZoneRecordsErrorSchemas>;

const dnsZonePublicListDnsZoneRecordsOperation: OperationDescriptor<typeof DnsZonePublicListDnsZoneRecordsSuccessSchemas, typeof DnsZonePublicListDnsZoneRecordsErrorSchemas> = {
    name: "dnsZonePublicListDnsZoneRecords",
    method: "GET",
    path: "/dnszone/{zoneId}/records",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DnsZonePublicListDnsZoneRecordsInput,
    success: DnsZonePublicListDnsZoneRecordsSuccessSchemas,
    error: DnsZonePublicListDnsZoneRecordsErrorSchemas,
  };
export const DnsZonePublicAddRecordInput = Schema.Struct({
    path: Schema.Struct({
      zoneId: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.AddDnsRecordModel
  });

export type DnsZonePublicAddRecordInput = SchemaType<typeof DnsZonePublicAddRecordInput>;

export const DnsZonePublicAddRecordResponseStatus201 = Schemas.DnsRecordModel;
export const DnsZonePublicAddRecordResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicAddRecordResponseStatus401 = Schema.Unknown;
export const DnsZonePublicAddRecordResponseStatus404 = Schema.Unknown;
export const DnsZonePublicAddRecordResponseStatus500 = Schema.Unknown;
const DnsZonePublicAddRecordSuccessSchemas = {
    "201": { schema: DnsZonePublicAddRecordResponseStatus201, kind: "json" },
  } as const;
const DnsZonePublicAddRecordErrorSchemas = {
    "400": { schema: DnsZonePublicAddRecordResponseStatus400, kind: "json" },
    "401": { schema: DnsZonePublicAddRecordResponseStatus401, kind: "empty" },
    "404": { schema: DnsZonePublicAddRecordResponseStatus404, kind: "empty" },
    "500": { schema: DnsZonePublicAddRecordResponseStatus500, kind: "empty" },
  } as const;

export type DnsZonePublicAddRecordSuccess = ResponseUnion<typeof DnsZonePublicAddRecordSuccessSchemas>;
export type DnsZonePublicAddRecordError = ResponseUnion<typeof DnsZonePublicAddRecordErrorSchemas>;
export type DnsZonePublicAddRecordResponse = DnsZonePublicAddRecordSuccess | DnsZonePublicAddRecordError;
export type DnsZonePublicAddRecordFailure = OperationFailure<typeof DnsZonePublicAddRecordErrorSchemas>;

const dnsZonePublicAddRecordOperation: OperationDescriptor<typeof DnsZonePublicAddRecordSuccessSchemas, typeof DnsZonePublicAddRecordErrorSchemas> = {
    name: "dnsZonePublicAddRecord",
    method: "PUT",
    path: "/dnszone/{zoneId}/records",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DnsZonePublicAddRecordInput,
    contentType: "application/json",
    success: DnsZonePublicAddRecordSuccessSchemas,
    error: DnsZonePublicAddRecordErrorSchemas,
  };
export const DnsZonePublicUpdateRecordInput = Schema.Struct({
    path: Schema.Struct({
      zoneId: Schema.Number.pipe(Schema.int()),
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.UpdateDnsRecordModel
  });

export type DnsZonePublicUpdateRecordInput = SchemaType<typeof DnsZonePublicUpdateRecordInput>;

export const DnsZonePublicUpdateRecordResponseStatus204 = Schema.Undefined;
export const DnsZonePublicUpdateRecordResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicUpdateRecordResponseStatus401 = Schema.Unknown;
export const DnsZonePublicUpdateRecordResponseStatus404 = Schema.Unknown;
export const DnsZonePublicUpdateRecordResponseStatus500 = Schema.Unknown;
const DnsZonePublicUpdateRecordSuccessSchemas = {
    "204": { schema: DnsZonePublicUpdateRecordResponseStatus204, kind: "empty" },
  } as const;
const DnsZonePublicUpdateRecordErrorSchemas = {
    "400": { schema: DnsZonePublicUpdateRecordResponseStatus400, kind: "json" },
    "401": { schema: DnsZonePublicUpdateRecordResponseStatus401, kind: "empty" },
    "404": { schema: DnsZonePublicUpdateRecordResponseStatus404, kind: "empty" },
    "500": { schema: DnsZonePublicUpdateRecordResponseStatus500, kind: "empty" },
  } as const;

export type DnsZonePublicUpdateRecordSuccess = ResponseUnion<typeof DnsZonePublicUpdateRecordSuccessSchemas>;
export type DnsZonePublicUpdateRecordError = ResponseUnion<typeof DnsZonePublicUpdateRecordErrorSchemas>;
export type DnsZonePublicUpdateRecordResponse = DnsZonePublicUpdateRecordSuccess | DnsZonePublicUpdateRecordError;
export type DnsZonePublicUpdateRecordFailure = OperationFailure<typeof DnsZonePublicUpdateRecordErrorSchemas>;

const dnsZonePublicUpdateRecordOperation: OperationDescriptor<typeof DnsZonePublicUpdateRecordSuccessSchemas, typeof DnsZonePublicUpdateRecordErrorSchemas> = {
    name: "dnsZonePublicUpdateRecord",
    method: "POST",
    path: "/dnszone/{zoneId}/records/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DnsZonePublicUpdateRecordInput,
    contentType: "application/json",
    success: DnsZonePublicUpdateRecordSuccessSchemas,
    error: DnsZonePublicUpdateRecordErrorSchemas,
  };
export const DnsZonePublicDeleteRecordInput = Schema.Struct({
    path: Schema.Struct({
      zoneId: Schema.Number.pipe(Schema.int()),
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type DnsZonePublicDeleteRecordInput = SchemaType<typeof DnsZonePublicDeleteRecordInput>;

export const DnsZonePublicDeleteRecordResponseStatus204 = Schema.Undefined;
export const DnsZonePublicDeleteRecordResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicDeleteRecordResponseStatus401 = Schema.Unknown;
export const DnsZonePublicDeleteRecordResponseStatus404 = Schema.Unknown;
export const DnsZonePublicDeleteRecordResponseStatus409 = Schemas.ApiErrorData;
export const DnsZonePublicDeleteRecordResponseStatus500 = Schema.Unknown;
const DnsZonePublicDeleteRecordSuccessSchemas = {
    "204": { schema: DnsZonePublicDeleteRecordResponseStatus204, kind: "empty" },
  } as const;
const DnsZonePublicDeleteRecordErrorSchemas = {
    "400": { schema: DnsZonePublicDeleteRecordResponseStatus400, kind: "json" },
    "401": { schema: DnsZonePublicDeleteRecordResponseStatus401, kind: "empty" },
    "404": { schema: DnsZonePublicDeleteRecordResponseStatus404, kind: "empty" },
    "409": { schema: DnsZonePublicDeleteRecordResponseStatus409, kind: "json" },
    "500": { schema: DnsZonePublicDeleteRecordResponseStatus500, kind: "empty" },
  } as const;

export type DnsZonePublicDeleteRecordSuccess = ResponseUnion<typeof DnsZonePublicDeleteRecordSuccessSchemas>;
export type DnsZonePublicDeleteRecordError = ResponseUnion<typeof DnsZonePublicDeleteRecordErrorSchemas>;
export type DnsZonePublicDeleteRecordResponse = DnsZonePublicDeleteRecordSuccess | DnsZonePublicDeleteRecordError;
export type DnsZonePublicDeleteRecordFailure = OperationFailure<typeof DnsZonePublicDeleteRecordErrorSchemas>;

const dnsZonePublicDeleteRecordOperation: OperationDescriptor<typeof DnsZonePublicDeleteRecordSuccessSchemas, typeof DnsZonePublicDeleteRecordErrorSchemas> = {
    name: "dnsZonePublicDeleteRecord",
    method: "DELETE",
    path: "/dnszone/{zoneId}/records/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DnsZonePublicDeleteRecordInput,
    success: DnsZonePublicDeleteRecordSuccessSchemas,
    error: DnsZonePublicDeleteRecordErrorSchemas,
  };
export const DnsZonePublicImportInput = Schema.Struct({
    path: Schema.Struct({
      zoneId: Schema.Number.pipe(Schema.int())
    })
  });

export type DnsZonePublicImportInput = SchemaType<typeof DnsZonePublicImportInput>;

export const DnsZonePublicImportResponseStatus200 = Schemas.DnsZoneImportResultModel;
export const DnsZonePublicImportResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicImportResponseStatus401 = Schema.Unknown;
export const DnsZonePublicImportResponseStatus404 = Schema.Unknown;
export const DnsZonePublicImportResponseStatus500 = Schema.Unknown;
const DnsZonePublicImportSuccessSchemas = {
    "200": { schema: DnsZonePublicImportResponseStatus200, kind: "json" },
  } as const;
const DnsZonePublicImportErrorSchemas = {
    "400": { schema: DnsZonePublicImportResponseStatus400, kind: "json" },
    "401": { schema: DnsZonePublicImportResponseStatus401, kind: "empty" },
    "404": { schema: DnsZonePublicImportResponseStatus404, kind: "empty" },
    "500": { schema: DnsZonePublicImportResponseStatus500, kind: "empty" },
  } as const;

export type DnsZonePublicImportSuccess = ResponseUnion<typeof DnsZonePublicImportSuccessSchemas>;
export type DnsZonePublicImportError = ResponseUnion<typeof DnsZonePublicImportErrorSchemas>;
export type DnsZonePublicImportResponse = DnsZonePublicImportSuccess | DnsZonePublicImportError;
export type DnsZonePublicImportFailure = OperationFailure<typeof DnsZonePublicImportErrorSchemas>;

const dnsZonePublicImportOperation: OperationDescriptor<typeof DnsZonePublicImportSuccessSchemas, typeof DnsZonePublicImportErrorSchemas> = {
    name: "dnsZonePublicImport",
    method: "POST",
    path: "/dnszone/{zoneId}/import",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DnsZonePublicImportInput,
    success: DnsZonePublicImportSuccessSchemas,
    error: DnsZonePublicImportErrorSchemas,
  };
export const DnsZonePublicIssueWildcardCertificateInput = Schema.Struct({
    path: Schema.Struct({
      zoneId: Schema.Number.pipe(Schema.int())
    }),
    body: Schema.optional(Schema.NullOr(Schema.Union(Schemas.IssueWildcardCertificateRequestModel)))
  });

export type DnsZonePublicIssueWildcardCertificateInput = SchemaType<typeof DnsZonePublicIssueWildcardCertificateInput>;

export const DnsZonePublicIssueWildcardCertificateResponseStatus200 = Schema.Undefined;
export const DnsZonePublicIssueWildcardCertificateResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicIssueWildcardCertificateResponseStatus401 = Schema.Unknown;
export const DnsZonePublicIssueWildcardCertificateResponseStatus404 = Schema.Unknown;
export const DnsZonePublicIssueWildcardCertificateResponseStatus500 = Schema.Unknown;
const DnsZonePublicIssueWildcardCertificateSuccessSchemas = {
    "200": { schema: DnsZonePublicIssueWildcardCertificateResponseStatus200, kind: "empty" },
  } as const;
const DnsZonePublicIssueWildcardCertificateErrorSchemas = {
    "400": { schema: DnsZonePublicIssueWildcardCertificateResponseStatus400, kind: "json" },
    "401": { schema: DnsZonePublicIssueWildcardCertificateResponseStatus401, kind: "empty" },
    "404": { schema: DnsZonePublicIssueWildcardCertificateResponseStatus404, kind: "empty" },
    "500": { schema: DnsZonePublicIssueWildcardCertificateResponseStatus500, kind: "empty" },
  } as const;

export type DnsZonePublicIssueWildcardCertificateSuccess = ResponseUnion<typeof DnsZonePublicIssueWildcardCertificateSuccessSchemas>;
export type DnsZonePublicIssueWildcardCertificateError = ResponseUnion<typeof DnsZonePublicIssueWildcardCertificateErrorSchemas>;
export type DnsZonePublicIssueWildcardCertificateResponse = DnsZonePublicIssueWildcardCertificateSuccess | DnsZonePublicIssueWildcardCertificateError;
export type DnsZonePublicIssueWildcardCertificateFailure = OperationFailure<typeof DnsZonePublicIssueWildcardCertificateErrorSchemas>;

const dnsZonePublicIssueWildcardCertificateOperation: OperationDescriptor<typeof DnsZonePublicIssueWildcardCertificateSuccessSchemas, typeof DnsZonePublicIssueWildcardCertificateErrorSchemas> = {
    name: "dnsZonePublicIssueWildcardCertificate",
    method: "POST",
    path: "/dnszone/{zoneId}/certificate/issue",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DnsZonePublicIssueWildcardCertificateInput,
    contentType: "application/json",
    success: DnsZonePublicIssueWildcardCertificateSuccessSchemas,
    error: DnsZonePublicIssueWildcardCertificateErrorSchemas,
  };
export const PullZonePublicIndexAllInput = Schema.Struct({
    query: Schema.optional(Schema.Struct({
      page: Schema.optional(Schema.Number.pipe(Schema.int())),
      perPage: Schema.optional(Schema.Number.pipe(Schema.int())),
      search: Schema.optional(Schema.NullOr(Schema.String)),
      includeCertificate: Schema.optional(Schema.Boolean)
    }))
  });

export type PullZonePublicIndexAllInput = SchemaType<typeof PullZonePublicIndexAllInput>;

export const PullZonePublicIndexAllResponseStatus200 = Schema.Union(Schema.Array(Schemas.PullZoneModel), Schemas.PaginationListModelOfPullZoneModel);
export const PullZonePublicIndexAllResponseStatus401 = Schema.Unknown;
export const PullZonePublicIndexAllResponseStatus429 = Schemas.ApiErrorData;
export const PullZonePublicIndexAllResponseStatus500 = Schema.Unknown;
const PullZonePublicIndexAllSuccessSchemas = {
    "200": { schema: PullZonePublicIndexAllResponseStatus200, kind: "json" },
  } as const;
const PullZonePublicIndexAllErrorSchemas = {
    "401": { schema: PullZonePublicIndexAllResponseStatus401, kind: "empty" },
    "429": { schema: PullZonePublicIndexAllResponseStatus429, kind: "json" },
    "500": { schema: PullZonePublicIndexAllResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicIndexAllSuccess = ResponseUnion<typeof PullZonePublicIndexAllSuccessSchemas>;
export type PullZonePublicIndexAllError = ResponseUnion<typeof PullZonePublicIndexAllErrorSchemas>;
export type PullZonePublicIndexAllResponse = PullZonePublicIndexAllSuccess | PullZonePublicIndexAllError;
export type PullZonePublicIndexAllFailure = OperationFailure<typeof PullZonePublicIndexAllErrorSchemas>;

const pullZonePublicIndexAllOperation: OperationDescriptor<typeof PullZonePublicIndexAllSuccessSchemas, typeof PullZonePublicIndexAllErrorSchemas> = {
    name: "pullZonePublicIndexAll",
    method: "GET",
    path: "/pullzone",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicIndexAllInput,
    success: PullZonePublicIndexAllSuccessSchemas,
    error: PullZonePublicIndexAllErrorSchemas,
  };
export const PullZonePublicAddInput = Schema.Struct({
    body: Schemas.PullZoneAddModel
  });

export type PullZonePublicAddInput = SchemaType<typeof PullZonePublicAddInput>;

export const PullZonePublicAddResponseStatus201 = Schema.Undefined;
export const PullZonePublicAddResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicAddResponseStatus401 = Schema.Unknown;
export const PullZonePublicAddResponseStatus500 = Schema.Unknown;
const PullZonePublicAddSuccessSchemas = {
    "201": { schema: PullZonePublicAddResponseStatus201, kind: "empty" },
  } as const;
const PullZonePublicAddErrorSchemas = {
    "400": { schema: PullZonePublicAddResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicAddResponseStatus401, kind: "empty" },
    "500": { schema: PullZonePublicAddResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicAddSuccess = ResponseUnion<typeof PullZonePublicAddSuccessSchemas>;
export type PullZonePublicAddError = ResponseUnion<typeof PullZonePublicAddErrorSchemas>;
export type PullZonePublicAddResponse = PullZonePublicAddSuccess | PullZonePublicAddError;
export type PullZonePublicAddFailure = OperationFailure<typeof PullZonePublicAddErrorSchemas>;

const pullZonePublicAddOperation: OperationDescriptor<typeof PullZonePublicAddSuccessSchemas, typeof PullZonePublicAddErrorSchemas> = {
    name: "pullZonePublicAdd",
    method: "POST",
    path: "/pullzone",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicAddInput,
    contentType: "application/json",
    success: PullZonePublicAddSuccessSchemas,
    error: PullZonePublicAddErrorSchemas,
  };
export const PullZonePublicCountResponseStatus200 = Schemas.PullZoneCountModel;
export const PullZonePublicCountResponseStatus401 = Schema.Unknown;
export const PullZonePublicCountResponseStatus500 = Schema.Unknown;
const PullZonePublicCountSuccessSchemas = {
    "200": { schema: PullZonePublicCountResponseStatus200, kind: "json" },
  } as const;
const PullZonePublicCountErrorSchemas = {
    "401": { schema: PullZonePublicCountResponseStatus401, kind: "empty" },
    "500": { schema: PullZonePublicCountResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicCountSuccess = ResponseUnion<typeof PullZonePublicCountSuccessSchemas>;
export type PullZonePublicCountError = ResponseUnion<typeof PullZonePublicCountErrorSchemas>;
export type PullZonePublicCountResponse = PullZonePublicCountSuccess | PullZonePublicCountError;
export type PullZonePublicCountFailure = OperationFailure<typeof PullZonePublicCountErrorSchemas>;

const pullZonePublicCountOperation: OperationDescriptor<typeof PullZonePublicCountSuccessSchemas, typeof PullZonePublicCountErrorSchemas> = {
    name: "pullZonePublicCount",
    method: "GET",
    path: "/pullzone/count",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    success: PullZonePublicCountSuccessSchemas,
    error: PullZonePublicCountErrorSchemas,
  };
export const PullZonePublicIndexInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      includeCertificate: Schema.optional(Schema.Boolean)
    }))
  });

export type PullZonePublicIndexInput = SchemaType<typeof PullZonePublicIndexInput>;

export const PullZonePublicIndexResponseStatus200 = Schemas.PullZoneModel;
export const PullZonePublicIndexResponseStatus401 = Schema.Unknown;
export const PullZonePublicIndexResponseStatus404 = Schema.Unknown;
export const PullZonePublicIndexResponseStatus500 = Schema.Unknown;
const PullZonePublicIndexSuccessSchemas = {
    "200": { schema: PullZonePublicIndexResponseStatus200, kind: "json" },
  } as const;
const PullZonePublicIndexErrorSchemas = {
    "401": { schema: PullZonePublicIndexResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicIndexResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicIndexResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicIndexSuccess = ResponseUnion<typeof PullZonePublicIndexSuccessSchemas>;
export type PullZonePublicIndexError = ResponseUnion<typeof PullZonePublicIndexErrorSchemas>;
export type PullZonePublicIndexResponse = PullZonePublicIndexSuccess | PullZonePublicIndexError;
export type PullZonePublicIndexFailure = OperationFailure<typeof PullZonePublicIndexErrorSchemas>;

const pullZonePublicIndexOperation: OperationDescriptor<typeof PullZonePublicIndexSuccessSchemas, typeof PullZonePublicIndexErrorSchemas> = {
    name: "pullZonePublicIndex",
    method: "GET",
    path: "/pullzone/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicIndexInput,
    success: PullZonePublicIndexSuccessSchemas,
    error: PullZonePublicIndexErrorSchemas,
  };
export const PullZonePublicUpdatePullZoneInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.PullZoneSettingsModel
  });

export type PullZonePublicUpdatePullZoneInput = SchemaType<typeof PullZonePublicUpdatePullZoneInput>;

export const PullZonePublicUpdatePullZoneResponseStatus200 = Schemas.PullZoneModel;
export const PullZonePublicUpdatePullZoneResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicUpdatePullZoneResponseStatus401 = Schema.Unknown;
export const PullZonePublicUpdatePullZoneResponseStatus404 = Schema.Unknown;
export const PullZonePublicUpdatePullZoneResponseStatus500 = Schema.Unknown;
const PullZonePublicUpdatePullZoneSuccessSchemas = {
    "200": { schema: PullZonePublicUpdatePullZoneResponseStatus200, kind: "json" },
  } as const;
const PullZonePublicUpdatePullZoneErrorSchemas = {
    "400": { schema: PullZonePublicUpdatePullZoneResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicUpdatePullZoneResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicUpdatePullZoneResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicUpdatePullZoneResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicUpdatePullZoneSuccess = ResponseUnion<typeof PullZonePublicUpdatePullZoneSuccessSchemas>;
export type PullZonePublicUpdatePullZoneError = ResponseUnion<typeof PullZonePublicUpdatePullZoneErrorSchemas>;
export type PullZonePublicUpdatePullZoneResponse = PullZonePublicUpdatePullZoneSuccess | PullZonePublicUpdatePullZoneError;
export type PullZonePublicUpdatePullZoneFailure = OperationFailure<typeof PullZonePublicUpdatePullZoneErrorSchemas>;

const pullZonePublicUpdatePullZoneOperation: OperationDescriptor<typeof PullZonePublicUpdatePullZoneSuccessSchemas, typeof PullZonePublicUpdatePullZoneErrorSchemas> = {
    name: "pullZonePublicUpdatePullZone",
    method: "POST",
    path: "/pullzone/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicUpdatePullZoneInput,
    contentType: "application/json",
    success: PullZonePublicUpdatePullZoneSuccessSchemas,
    error: PullZonePublicUpdatePullZoneErrorSchemas,
  };
export const PullZonePublicDeleteInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type PullZonePublicDeleteInput = SchemaType<typeof PullZonePublicDeleteInput>;

export const PullZonePublicDeleteResponseStatus204 = Schema.Undefined;
export const PullZonePublicDeleteResponseStatus401 = Schema.Unknown;
export const PullZonePublicDeleteResponseStatus404 = Schema.Unknown;
export const PullZonePublicDeleteResponseStatus500 = Schema.Unknown;
const PullZonePublicDeleteSuccessSchemas = {
    "204": { schema: PullZonePublicDeleteResponseStatus204, kind: "empty" },
  } as const;
const PullZonePublicDeleteErrorSchemas = {
    "401": { schema: PullZonePublicDeleteResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicDeleteResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicDeleteResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicDeleteSuccess = ResponseUnion<typeof PullZonePublicDeleteSuccessSchemas>;
export type PullZonePublicDeleteError = ResponseUnion<typeof PullZonePublicDeleteErrorSchemas>;
export type PullZonePublicDeleteResponse = PullZonePublicDeleteSuccess | PullZonePublicDeleteError;
export type PullZonePublicDeleteFailure = OperationFailure<typeof PullZonePublicDeleteErrorSchemas>;

const pullZonePublicDeleteOperation: OperationDescriptor<typeof PullZonePublicDeleteSuccessSchemas, typeof PullZonePublicDeleteErrorSchemas> = {
    name: "pullZonePublicDelete",
    method: "DELETE",
    path: "/pullzone/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicDeleteInput,
    success: PullZonePublicDeleteSuccessSchemas,
    error: PullZonePublicDeleteErrorSchemas,
  };
export const PullZonePublicDeleteEdgeRuleInput = Schema.Struct({
    path: Schema.Struct({
      pullZoneId: Schema.Number.pipe(Schema.int()),
      edgeRuleId: Schema.NullOr(Schema.String)
    })
  });

export type PullZonePublicDeleteEdgeRuleInput = SchemaType<typeof PullZonePublicDeleteEdgeRuleInput>;

export const PullZonePublicDeleteEdgeRuleResponseStatus204 = Schema.Undefined;
export const PullZonePublicDeleteEdgeRuleResponseStatus401 = Schema.Unknown;
export const PullZonePublicDeleteEdgeRuleResponseStatus404 = Schema.Unknown;
export const PullZonePublicDeleteEdgeRuleResponseStatus500 = Schema.Unknown;
const PullZonePublicDeleteEdgeRuleSuccessSchemas = {
    "204": { schema: PullZonePublicDeleteEdgeRuleResponseStatus204, kind: "empty" },
  } as const;
const PullZonePublicDeleteEdgeRuleErrorSchemas = {
    "401": { schema: PullZonePublicDeleteEdgeRuleResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicDeleteEdgeRuleResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicDeleteEdgeRuleResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicDeleteEdgeRuleSuccess = ResponseUnion<typeof PullZonePublicDeleteEdgeRuleSuccessSchemas>;
export type PullZonePublicDeleteEdgeRuleError = ResponseUnion<typeof PullZonePublicDeleteEdgeRuleErrorSchemas>;
export type PullZonePublicDeleteEdgeRuleResponse = PullZonePublicDeleteEdgeRuleSuccess | PullZonePublicDeleteEdgeRuleError;
export type PullZonePublicDeleteEdgeRuleFailure = OperationFailure<typeof PullZonePublicDeleteEdgeRuleErrorSchemas>;

const pullZonePublicDeleteEdgeRuleOperation: OperationDescriptor<typeof PullZonePublicDeleteEdgeRuleSuccessSchemas, typeof PullZonePublicDeleteEdgeRuleErrorSchemas> = {
    name: "pullZonePublicDeleteEdgeRule",
    method: "DELETE",
    path: "/pullzone/{pullZoneId}/edgerules/{edgeRuleId}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicDeleteEdgeRuleInput,
    success: PullZonePublicDeleteEdgeRuleSuccessSchemas,
    error: PullZonePublicDeleteEdgeRuleErrorSchemas,
  };
export const PullZonePublicAddEdgeRuleInput = Schema.Struct({
    path: Schema.Struct({
      pullZoneId: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.EdgeRuleV2Model
  });

export type PullZonePublicAddEdgeRuleInput = SchemaType<typeof PullZonePublicAddEdgeRuleInput>;

export const PullZonePublicAddEdgeRuleResponseStatus201 = Schema.Undefined;
export const PullZonePublicAddEdgeRuleResponseStatus401 = Schema.Unknown;
export const PullZonePublicAddEdgeRuleResponseStatus404 = Schema.Unknown;
export const PullZonePublicAddEdgeRuleResponseStatus500 = Schema.Unknown;
const PullZonePublicAddEdgeRuleSuccessSchemas = {
    "201": { schema: PullZonePublicAddEdgeRuleResponseStatus201, kind: "empty" },
  } as const;
const PullZonePublicAddEdgeRuleErrorSchemas = {
    "401": { schema: PullZonePublicAddEdgeRuleResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicAddEdgeRuleResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicAddEdgeRuleResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicAddEdgeRuleSuccess = ResponseUnion<typeof PullZonePublicAddEdgeRuleSuccessSchemas>;
export type PullZonePublicAddEdgeRuleError = ResponseUnion<typeof PullZonePublicAddEdgeRuleErrorSchemas>;
export type PullZonePublicAddEdgeRuleResponse = PullZonePublicAddEdgeRuleSuccess | PullZonePublicAddEdgeRuleError;
export type PullZonePublicAddEdgeRuleFailure = OperationFailure<typeof PullZonePublicAddEdgeRuleErrorSchemas>;

const pullZonePublicAddEdgeRuleOperation: OperationDescriptor<typeof PullZonePublicAddEdgeRuleSuccessSchemas, typeof PullZonePublicAddEdgeRuleErrorSchemas> = {
    name: "pullZonePublicAddEdgeRule",
    method: "POST",
    path: "/pullzone/{pullZoneId}/edgerules/addOrUpdate",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicAddEdgeRuleInput,
    contentType: "application/json",
    success: PullZonePublicAddEdgeRuleSuccessSchemas,
    error: PullZonePublicAddEdgeRuleErrorSchemas,
  };
export const PullZonePublicSetEdgeRuleEnabledInput = Schema.Struct({
    path: Schema.Struct({
      pullZoneId: Schema.Number.pipe(Schema.int()),
      edgeRuleId: Schema.NullOr(Schema.String)
    }),
    body: Schemas.ToggleRequestModel
  });

export type PullZonePublicSetEdgeRuleEnabledInput = SchemaType<typeof PullZonePublicSetEdgeRuleEnabledInput>;

export const PullZonePublicSetEdgeRuleEnabledResponseStatus204 = Schema.Undefined;
export const PullZonePublicSetEdgeRuleEnabledResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicSetEdgeRuleEnabledResponseStatus401 = Schema.Unknown;
export const PullZonePublicSetEdgeRuleEnabledResponseStatus404 = Schema.Unknown;
export const PullZonePublicSetEdgeRuleEnabledResponseStatus500 = Schema.Unknown;
const PullZonePublicSetEdgeRuleEnabledSuccessSchemas = {
    "204": { schema: PullZonePublicSetEdgeRuleEnabledResponseStatus204, kind: "empty" },
  } as const;
const PullZonePublicSetEdgeRuleEnabledErrorSchemas = {
    "400": { schema: PullZonePublicSetEdgeRuleEnabledResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicSetEdgeRuleEnabledResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicSetEdgeRuleEnabledResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicSetEdgeRuleEnabledResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicSetEdgeRuleEnabledSuccess = ResponseUnion<typeof PullZonePublicSetEdgeRuleEnabledSuccessSchemas>;
export type PullZonePublicSetEdgeRuleEnabledError = ResponseUnion<typeof PullZonePublicSetEdgeRuleEnabledErrorSchemas>;
export type PullZonePublicSetEdgeRuleEnabledResponse = PullZonePublicSetEdgeRuleEnabledSuccess | PullZonePublicSetEdgeRuleEnabledError;
export type PullZonePublicSetEdgeRuleEnabledFailure = OperationFailure<typeof PullZonePublicSetEdgeRuleEnabledErrorSchemas>;

const pullZonePublicSetEdgeRuleEnabledOperation: OperationDescriptor<typeof PullZonePublicSetEdgeRuleEnabledSuccessSchemas, typeof PullZonePublicSetEdgeRuleEnabledErrorSchemas> = {
    name: "pullZonePublicSetEdgeRuleEnabled",
    method: "POST",
    path: "/pullzone/{pullZoneId}/edgerules/{edgeRuleId}/setEdgeRuleEnabled",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicSetEdgeRuleEnabledInput,
    contentType: "application/json",
    success: PullZonePublicSetEdgeRuleEnabledSuccessSchemas,
    error: PullZonePublicSetEdgeRuleEnabledErrorSchemas,
  };
export const PullZonePublicUpdatePrivateKeyTypeInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.PrivateKeyUpdateModel
  });

export type PullZonePublicUpdatePrivateKeyTypeInput = SchemaType<typeof PullZonePublicUpdatePrivateKeyTypeInput>;

export const PullZonePublicUpdatePrivateKeyTypeResponseStatus200 = Schema.Undefined;
export const PullZonePublicUpdatePrivateKeyTypeResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicUpdatePrivateKeyTypeResponseStatus401 = Schema.Unknown;
export const PullZonePublicUpdatePrivateKeyTypeResponseStatus404 = Schema.Unknown;
export const PullZonePublicUpdatePrivateKeyTypeResponseStatus500 = Schema.Unknown;
const PullZonePublicUpdatePrivateKeyTypeSuccessSchemas = {
    "200": { schema: PullZonePublicUpdatePrivateKeyTypeResponseStatus200, kind: "empty" },
  } as const;
const PullZonePublicUpdatePrivateKeyTypeErrorSchemas = {
    "400": { schema: PullZonePublicUpdatePrivateKeyTypeResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicUpdatePrivateKeyTypeResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicUpdatePrivateKeyTypeResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicUpdatePrivateKeyTypeResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicUpdatePrivateKeyTypeSuccess = ResponseUnion<typeof PullZonePublicUpdatePrivateKeyTypeSuccessSchemas>;
export type PullZonePublicUpdatePrivateKeyTypeError = ResponseUnion<typeof PullZonePublicUpdatePrivateKeyTypeErrorSchemas>;
export type PullZonePublicUpdatePrivateKeyTypeResponse = PullZonePublicUpdatePrivateKeyTypeSuccess | PullZonePublicUpdatePrivateKeyTypeError;
export type PullZonePublicUpdatePrivateKeyTypeFailure = OperationFailure<typeof PullZonePublicUpdatePrivateKeyTypeErrorSchemas>;

const pullZonePublicUpdatePrivateKeyTypeOperation: OperationDescriptor<typeof PullZonePublicUpdatePrivateKeyTypeSuccessSchemas, typeof PullZonePublicUpdatePrivateKeyTypeErrorSchemas> = {
    name: "pullZonePublicUpdatePrivateKeyType",
    method: "POST",
    path: "/pullzone/{id}/updatePrivateKeyType",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicUpdatePrivateKeyTypeInput,
    contentType: "application/json",
    success: PullZonePublicUpdatePrivateKeyTypeSuccessSchemas,
    error: PullZonePublicUpdatePrivateKeyTypeErrorSchemas,
  };
export const PullZonePublicLoadFreeCertificateInput = Schema.Struct({
    query: Schema.Struct({
      hostname: Schema.NullOr(Schema.String),
      useOnlyHttp01: Schema.optional(Schema.Boolean)
    })
  });

export type PullZonePublicLoadFreeCertificateInput = SchemaType<typeof PullZonePublicLoadFreeCertificateInput>;

export const PullZonePublicLoadFreeCertificateResponseStatus200 = Schema.Undefined;
export const PullZonePublicLoadFreeCertificateResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicLoadFreeCertificateResponseStatus401 = Schema.Unknown;
export const PullZonePublicLoadFreeCertificateResponseStatus404 = Schema.Unknown;
export const PullZonePublicLoadFreeCertificateResponseStatus500 = Schema.Unknown;
const PullZonePublicLoadFreeCertificateSuccessSchemas = {
    "200": { schema: PullZonePublicLoadFreeCertificateResponseStatus200, kind: "empty" },
  } as const;
const PullZonePublicLoadFreeCertificateErrorSchemas = {
    "400": { schema: PullZonePublicLoadFreeCertificateResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicLoadFreeCertificateResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicLoadFreeCertificateResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicLoadFreeCertificateResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicLoadFreeCertificateSuccess = ResponseUnion<typeof PullZonePublicLoadFreeCertificateSuccessSchemas>;
export type PullZonePublicLoadFreeCertificateError = ResponseUnion<typeof PullZonePublicLoadFreeCertificateErrorSchemas>;
export type PullZonePublicLoadFreeCertificateResponse = PullZonePublicLoadFreeCertificateSuccess | PullZonePublicLoadFreeCertificateError;
export type PullZonePublicLoadFreeCertificateFailure = OperationFailure<typeof PullZonePublicLoadFreeCertificateErrorSchemas>;

const pullZonePublicLoadFreeCertificateOperation: OperationDescriptor<typeof PullZonePublicLoadFreeCertificateSuccessSchemas, typeof PullZonePublicLoadFreeCertificateErrorSchemas> = {
    name: "pullZonePublicLoadFreeCertificate",
    method: "GET",
    path: "/pullzone/loadFreeCertificate",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicLoadFreeCertificateInput,
    success: PullZonePublicLoadFreeCertificateSuccessSchemas,
    error: PullZonePublicLoadFreeCertificateErrorSchemas,
  };
export const PullZonePublicRequestExternalDnsCertificateInput = Schema.Struct({
    body: Schemas.ExternalDnsCertificateRequest
  });

export type PullZonePublicRequestExternalDnsCertificateInput = SchemaType<typeof PullZonePublicRequestExternalDnsCertificateInput>;

export const PullZonePublicRequestExternalDnsCertificateResponseStatus200 = Schema.Unknown;
export const PullZonePublicRequestExternalDnsCertificateResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicRequestExternalDnsCertificateResponseStatus401 = Schema.Unknown;
export const PullZonePublicRequestExternalDnsCertificateResponseStatus404 = Schema.Unknown;
export const PullZonePublicRequestExternalDnsCertificateResponseStatus429 = Schemas.ApiErrorData;
export const PullZonePublicRequestExternalDnsCertificateResponseStatus500 = Schema.Unknown;
const PullZonePublicRequestExternalDnsCertificateSuccessSchemas = {
    "200": { schema: PullZonePublicRequestExternalDnsCertificateResponseStatus200, kind: "json" },
  } as const;
const PullZonePublicRequestExternalDnsCertificateErrorSchemas = {
    "400": { schema: PullZonePublicRequestExternalDnsCertificateResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicRequestExternalDnsCertificateResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicRequestExternalDnsCertificateResponseStatus404, kind: "empty" },
    "429": { schema: PullZonePublicRequestExternalDnsCertificateResponseStatus429, kind: "json" },
    "500": { schema: PullZonePublicRequestExternalDnsCertificateResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicRequestExternalDnsCertificateSuccess = ResponseUnion<typeof PullZonePublicRequestExternalDnsCertificateSuccessSchemas>;
export type PullZonePublicRequestExternalDnsCertificateError = ResponseUnion<typeof PullZonePublicRequestExternalDnsCertificateErrorSchemas>;
export type PullZonePublicRequestExternalDnsCertificateResponse = PullZonePublicRequestExternalDnsCertificateSuccess | PullZonePublicRequestExternalDnsCertificateError;
export type PullZonePublicRequestExternalDnsCertificateFailure = OperationFailure<typeof PullZonePublicRequestExternalDnsCertificateErrorSchemas>;

const pullZonePublicRequestExternalDnsCertificateOperation: OperationDescriptor<typeof PullZonePublicRequestExternalDnsCertificateSuccessSchemas, typeof PullZonePublicRequestExternalDnsCertificateErrorSchemas> = {
    name: "pullZonePublicRequestExternalDnsCertificate",
    method: "POST",
    path: "/pullzone/requestExternalDnsCertificate",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicRequestExternalDnsCertificateInput,
    contentType: "application/json",
    success: PullZonePublicRequestExternalDnsCertificateSuccessSchemas,
    error: PullZonePublicRequestExternalDnsCertificateErrorSchemas,
  };
export const PullZonePublicCompleteExternalDnsCertificateInput = Schema.Struct({
    body: Schemas.ExternalDnsCertificateRequest
  });

export type PullZonePublicCompleteExternalDnsCertificateInput = SchemaType<typeof PullZonePublicCompleteExternalDnsCertificateInput>;

export const PullZonePublicCompleteExternalDnsCertificateResponseStatus200 = Schema.Undefined;
export const PullZonePublicCompleteExternalDnsCertificateResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicCompleteExternalDnsCertificateResponseStatus401 = Schema.Unknown;
export const PullZonePublicCompleteExternalDnsCertificateResponseStatus404 = Schema.Unknown;
export const PullZonePublicCompleteExternalDnsCertificateResponseStatus429 = Schemas.ApiErrorData;
export const PullZonePublicCompleteExternalDnsCertificateResponseStatus500 = Schema.Unknown;
const PullZonePublicCompleteExternalDnsCertificateSuccessSchemas = {
    "200": { schema: PullZonePublicCompleteExternalDnsCertificateResponseStatus200, kind: "empty" },
  } as const;
const PullZonePublicCompleteExternalDnsCertificateErrorSchemas = {
    "400": { schema: PullZonePublicCompleteExternalDnsCertificateResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicCompleteExternalDnsCertificateResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicCompleteExternalDnsCertificateResponseStatus404, kind: "empty" },
    "429": { schema: PullZonePublicCompleteExternalDnsCertificateResponseStatus429, kind: "json" },
    "500": { schema: PullZonePublicCompleteExternalDnsCertificateResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicCompleteExternalDnsCertificateSuccess = ResponseUnion<typeof PullZonePublicCompleteExternalDnsCertificateSuccessSchemas>;
export type PullZonePublicCompleteExternalDnsCertificateError = ResponseUnion<typeof PullZonePublicCompleteExternalDnsCertificateErrorSchemas>;
export type PullZonePublicCompleteExternalDnsCertificateResponse = PullZonePublicCompleteExternalDnsCertificateSuccess | PullZonePublicCompleteExternalDnsCertificateError;
export type PullZonePublicCompleteExternalDnsCertificateFailure = OperationFailure<typeof PullZonePublicCompleteExternalDnsCertificateErrorSchemas>;

const pullZonePublicCompleteExternalDnsCertificateOperation: OperationDescriptor<typeof PullZonePublicCompleteExternalDnsCertificateSuccessSchemas, typeof PullZonePublicCompleteExternalDnsCertificateErrorSchemas> = {
    name: "pullZonePublicCompleteExternalDnsCertificate",
    method: "POST",
    path: "/pullzone/completeExternalDnsCertificate",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicCompleteExternalDnsCertificateInput,
    contentType: "application/json",
    success: PullZonePublicCompleteExternalDnsCertificateSuccessSchemas,
    error: PullZonePublicCompleteExternalDnsCertificateErrorSchemas,
  };
export const PullZonePublicRequestExternalHttpCertificateInput = Schema.Struct({
    body: Schemas.ExternalHttpCertificateRequest
  });

export type PullZonePublicRequestExternalHttpCertificateInput = SchemaType<typeof PullZonePublicRequestExternalHttpCertificateInput>;

export const PullZonePublicRequestExternalHttpCertificateResponseStatus200 = Schema.Unknown;
export const PullZonePublicRequestExternalHttpCertificateResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicRequestExternalHttpCertificateResponseStatus401 = Schema.Unknown;
export const PullZonePublicRequestExternalHttpCertificateResponseStatus404 = Schema.Unknown;
export const PullZonePublicRequestExternalHttpCertificateResponseStatus429 = Schemas.ApiErrorData;
export const PullZonePublicRequestExternalHttpCertificateResponseStatus500 = Schema.Unknown;
const PullZonePublicRequestExternalHttpCertificateSuccessSchemas = {
    "200": { schema: PullZonePublicRequestExternalHttpCertificateResponseStatus200, kind: "json" },
  } as const;
const PullZonePublicRequestExternalHttpCertificateErrorSchemas = {
    "400": { schema: PullZonePublicRequestExternalHttpCertificateResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicRequestExternalHttpCertificateResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicRequestExternalHttpCertificateResponseStatus404, kind: "empty" },
    "429": { schema: PullZonePublicRequestExternalHttpCertificateResponseStatus429, kind: "json" },
    "500": { schema: PullZonePublicRequestExternalHttpCertificateResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicRequestExternalHttpCertificateSuccess = ResponseUnion<typeof PullZonePublicRequestExternalHttpCertificateSuccessSchemas>;
export type PullZonePublicRequestExternalHttpCertificateError = ResponseUnion<typeof PullZonePublicRequestExternalHttpCertificateErrorSchemas>;
export type PullZonePublicRequestExternalHttpCertificateResponse = PullZonePublicRequestExternalHttpCertificateSuccess | PullZonePublicRequestExternalHttpCertificateError;
export type PullZonePublicRequestExternalHttpCertificateFailure = OperationFailure<typeof PullZonePublicRequestExternalHttpCertificateErrorSchemas>;

const pullZonePublicRequestExternalHttpCertificateOperation: OperationDescriptor<typeof PullZonePublicRequestExternalHttpCertificateSuccessSchemas, typeof PullZonePublicRequestExternalHttpCertificateErrorSchemas> = {
    name: "pullZonePublicRequestExternalHttpCertificate",
    method: "POST",
    path: "/pullzone/requestExternalHttpCertificate",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicRequestExternalHttpCertificateInput,
    contentType: "application/json",
    success: PullZonePublicRequestExternalHttpCertificateSuccessSchemas,
    error: PullZonePublicRequestExternalHttpCertificateErrorSchemas,
  };
export const PullZonePublicCompleteExternalHttpCertificateInput = Schema.Struct({
    body: Schemas.ExternalHttpCertificateRequest
  });

export type PullZonePublicCompleteExternalHttpCertificateInput = SchemaType<typeof PullZonePublicCompleteExternalHttpCertificateInput>;

export const PullZonePublicCompleteExternalHttpCertificateResponseStatus200 = Schema.Undefined;
export const PullZonePublicCompleteExternalHttpCertificateResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicCompleteExternalHttpCertificateResponseStatus401 = Schema.Unknown;
export const PullZonePublicCompleteExternalHttpCertificateResponseStatus404 = Schema.Unknown;
export const PullZonePublicCompleteExternalHttpCertificateResponseStatus429 = Schemas.ApiErrorData;
export const PullZonePublicCompleteExternalHttpCertificateResponseStatus500 = Schema.Unknown;
const PullZonePublicCompleteExternalHttpCertificateSuccessSchemas = {
    "200": { schema: PullZonePublicCompleteExternalHttpCertificateResponseStatus200, kind: "empty" },
  } as const;
const PullZonePublicCompleteExternalHttpCertificateErrorSchemas = {
    "400": { schema: PullZonePublicCompleteExternalHttpCertificateResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicCompleteExternalHttpCertificateResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicCompleteExternalHttpCertificateResponseStatus404, kind: "empty" },
    "429": { schema: PullZonePublicCompleteExternalHttpCertificateResponseStatus429, kind: "json" },
    "500": { schema: PullZonePublicCompleteExternalHttpCertificateResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicCompleteExternalHttpCertificateSuccess = ResponseUnion<typeof PullZonePublicCompleteExternalHttpCertificateSuccessSchemas>;
export type PullZonePublicCompleteExternalHttpCertificateError = ResponseUnion<typeof PullZonePublicCompleteExternalHttpCertificateErrorSchemas>;
export type PullZonePublicCompleteExternalHttpCertificateResponse = PullZonePublicCompleteExternalHttpCertificateSuccess | PullZonePublicCompleteExternalHttpCertificateError;
export type PullZonePublicCompleteExternalHttpCertificateFailure = OperationFailure<typeof PullZonePublicCompleteExternalHttpCertificateErrorSchemas>;

const pullZonePublicCompleteExternalHttpCertificateOperation: OperationDescriptor<typeof PullZonePublicCompleteExternalHttpCertificateSuccessSchemas, typeof PullZonePublicCompleteExternalHttpCertificateErrorSchemas> = {
    name: "pullZonePublicCompleteExternalHttpCertificate",
    method: "POST",
    path: "/pullzone/completeExternalHttpCertificate",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicCompleteExternalHttpCertificateInput,
    contentType: "application/json",
    success: PullZonePublicCompleteExternalHttpCertificateSuccessSchemas,
    error: PullZonePublicCompleteExternalHttpCertificateErrorSchemas,
  };
export const PullZonePublicPurgeCachePostByTagInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schema.optional(Schema.NullOr(Schema.Union(Schemas.PullZonePurgeModel)))
  });

export type PullZonePublicPurgeCachePostByTagInput = SchemaType<typeof PullZonePublicPurgeCachePostByTagInput>;

export const PullZonePublicPurgeCachePostByTagResponseStatus204 = Schema.Undefined;
export const PullZonePublicPurgeCachePostByTagResponseStatus401 = Schema.Unknown;
export const PullZonePublicPurgeCachePostByTagResponseStatus404 = Schema.Unknown;
export const PullZonePublicPurgeCachePostByTagResponseStatus500 = Schema.Unknown;
const PullZonePublicPurgeCachePostByTagSuccessSchemas = {
    "204": { schema: PullZonePublicPurgeCachePostByTagResponseStatus204, kind: "empty" },
  } as const;
const PullZonePublicPurgeCachePostByTagErrorSchemas = {
    "401": { schema: PullZonePublicPurgeCachePostByTagResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicPurgeCachePostByTagResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicPurgeCachePostByTagResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicPurgeCachePostByTagSuccess = ResponseUnion<typeof PullZonePublicPurgeCachePostByTagSuccessSchemas>;
export type PullZonePublicPurgeCachePostByTagError = ResponseUnion<typeof PullZonePublicPurgeCachePostByTagErrorSchemas>;
export type PullZonePublicPurgeCachePostByTagResponse = PullZonePublicPurgeCachePostByTagSuccess | PullZonePublicPurgeCachePostByTagError;
export type PullZonePublicPurgeCachePostByTagFailure = OperationFailure<typeof PullZonePublicPurgeCachePostByTagErrorSchemas>;

const pullZonePublicPurgeCachePostByTagOperation: OperationDescriptor<typeof PullZonePublicPurgeCachePostByTagSuccessSchemas, typeof PullZonePublicPurgeCachePostByTagErrorSchemas> = {
    name: "pullZonePublicPurgeCachePostByTag",
    method: "POST",
    path: "/pullzone/{id}/purgeCache",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicPurgeCachePostByTagInput,
    contentType: "application/json",
    success: PullZonePublicPurgeCachePostByTagSuccessSchemas,
    error: PullZonePublicPurgeCachePostByTagErrorSchemas,
  };
export const PullZonePublicCheckAvailabilityInput = Schema.Struct({
    body: Schemas.ZoneAvailabilityRequestModel
  });

export type PullZonePublicCheckAvailabilityInput = SchemaType<typeof PullZonePublicCheckAvailabilityInput>;

export const PullZonePublicCheckAvailabilityResponseStatus200 = Schema.Undefined;
export const PullZonePublicCheckAvailabilityResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicCheckAvailabilityResponseStatus401 = Schema.Unknown;
export const PullZonePublicCheckAvailabilityResponseStatus500 = Schema.Unknown;
const PullZonePublicCheckAvailabilitySuccessSchemas = {
    "200": { schema: PullZonePublicCheckAvailabilityResponseStatus200, kind: "empty" },
  } as const;
const PullZonePublicCheckAvailabilityErrorSchemas = {
    "400": { schema: PullZonePublicCheckAvailabilityResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicCheckAvailabilityResponseStatus401, kind: "empty" },
    "500": { schema: PullZonePublicCheckAvailabilityResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicCheckAvailabilitySuccess = ResponseUnion<typeof PullZonePublicCheckAvailabilitySuccessSchemas>;
export type PullZonePublicCheckAvailabilityError = ResponseUnion<typeof PullZonePublicCheckAvailabilityErrorSchemas>;
export type PullZonePublicCheckAvailabilityResponse = PullZonePublicCheckAvailabilitySuccess | PullZonePublicCheckAvailabilityError;
export type PullZonePublicCheckAvailabilityFailure = OperationFailure<typeof PullZonePublicCheckAvailabilityErrorSchemas>;

const pullZonePublicCheckAvailabilityOperation: OperationDescriptor<typeof PullZonePublicCheckAvailabilitySuccessSchemas, typeof PullZonePublicCheckAvailabilityErrorSchemas> = {
    name: "pullZonePublicCheckAvailability",
    method: "POST",
    path: "/pullzone/checkavailability",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicCheckAvailabilityInput,
    contentType: "application/json",
    success: PullZonePublicCheckAvailabilitySuccessSchemas,
    error: PullZonePublicCheckAvailabilityErrorSchemas,
  };
export const PullZonePublicAddCertificateInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.AddCertificateRequestModel
  });

export type PullZonePublicAddCertificateInput = SchemaType<typeof PullZonePublicAddCertificateInput>;

export const PullZonePublicAddCertificateResponseStatus204 = Schema.Undefined;
export const PullZonePublicAddCertificateResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicAddCertificateResponseStatus401 = Schema.Unknown;
export const PullZonePublicAddCertificateResponseStatus404 = Schema.Unknown;
export const PullZonePublicAddCertificateResponseStatus500 = Schema.Unknown;
const PullZonePublicAddCertificateSuccessSchemas = {
    "204": { schema: PullZonePublicAddCertificateResponseStatus204, kind: "empty" },
  } as const;
const PullZonePublicAddCertificateErrorSchemas = {
    "400": { schema: PullZonePublicAddCertificateResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicAddCertificateResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicAddCertificateResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicAddCertificateResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicAddCertificateSuccess = ResponseUnion<typeof PullZonePublicAddCertificateSuccessSchemas>;
export type PullZonePublicAddCertificateError = ResponseUnion<typeof PullZonePublicAddCertificateErrorSchemas>;
export type PullZonePublicAddCertificateResponse = PullZonePublicAddCertificateSuccess | PullZonePublicAddCertificateError;
export type PullZonePublicAddCertificateFailure = OperationFailure<typeof PullZonePublicAddCertificateErrorSchemas>;

const pullZonePublicAddCertificateOperation: OperationDescriptor<typeof PullZonePublicAddCertificateSuccessSchemas, typeof PullZonePublicAddCertificateErrorSchemas> = {
    name: "pullZonePublicAddCertificate",
    method: "POST",
    path: "/pullzone/{id}/addCertificate",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicAddCertificateInput,
    contentType: "application/json",
    success: PullZonePublicAddCertificateSuccessSchemas,
    error: PullZonePublicAddCertificateErrorSchemas,
  };
export const PullZonePublicRemoveCertificateInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.RemoveCertificateRequestModel
  });

export type PullZonePublicRemoveCertificateInput = SchemaType<typeof PullZonePublicRemoveCertificateInput>;

export const PullZonePublicRemoveCertificateResponseStatus204 = Schema.Undefined;
export const PullZonePublicRemoveCertificateResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicRemoveCertificateResponseStatus401 = Schema.Unknown;
export const PullZonePublicRemoveCertificateResponseStatus404 = Schema.Unknown;
export const PullZonePublicRemoveCertificateResponseStatus500 = Schema.Unknown;
const PullZonePublicRemoveCertificateSuccessSchemas = {
    "204": { schema: PullZonePublicRemoveCertificateResponseStatus204, kind: "empty" },
  } as const;
const PullZonePublicRemoveCertificateErrorSchemas = {
    "400": { schema: PullZonePublicRemoveCertificateResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicRemoveCertificateResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicRemoveCertificateResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicRemoveCertificateResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicRemoveCertificateSuccess = ResponseUnion<typeof PullZonePublicRemoveCertificateSuccessSchemas>;
export type PullZonePublicRemoveCertificateError = ResponseUnion<typeof PullZonePublicRemoveCertificateErrorSchemas>;
export type PullZonePublicRemoveCertificateResponse = PullZonePublicRemoveCertificateSuccess | PullZonePublicRemoveCertificateError;
export type PullZonePublicRemoveCertificateFailure = OperationFailure<typeof PullZonePublicRemoveCertificateErrorSchemas>;

const pullZonePublicRemoveCertificateOperation: OperationDescriptor<typeof PullZonePublicRemoveCertificateSuccessSchemas, typeof PullZonePublicRemoveCertificateErrorSchemas> = {
    name: "pullZonePublicRemoveCertificate",
    method: "DELETE",
    path: "/pullzone/{id}/removeCertificate",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicRemoveCertificateInput,
    contentType: "application/json",
    success: PullZonePublicRemoveCertificateSuccessSchemas,
    error: PullZonePublicRemoveCertificateErrorSchemas,
  };
export const PullZonePublicAddHostnameInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.AddHostnameRequestModel
  });

export type PullZonePublicAddHostnameInput = SchemaType<typeof PullZonePublicAddHostnameInput>;

export const PullZonePublicAddHostnameResponseStatus204 = Schema.Undefined;
export const PullZonePublicAddHostnameResponseStatus401 = Schema.Unknown;
export const PullZonePublicAddHostnameResponseStatus404 = Schema.Unknown;
export const PullZonePublicAddHostnameResponseStatus500 = Schema.Unknown;
const PullZonePublicAddHostnameSuccessSchemas = {
    "204": { schema: PullZonePublicAddHostnameResponseStatus204, kind: "empty" },
  } as const;
const PullZonePublicAddHostnameErrorSchemas = {
    "401": { schema: PullZonePublicAddHostnameResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicAddHostnameResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicAddHostnameResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicAddHostnameSuccess = ResponseUnion<typeof PullZonePublicAddHostnameSuccessSchemas>;
export type PullZonePublicAddHostnameError = ResponseUnion<typeof PullZonePublicAddHostnameErrorSchemas>;
export type PullZonePublicAddHostnameResponse = PullZonePublicAddHostnameSuccess | PullZonePublicAddHostnameError;
export type PullZonePublicAddHostnameFailure = OperationFailure<typeof PullZonePublicAddHostnameErrorSchemas>;

const pullZonePublicAddHostnameOperation: OperationDescriptor<typeof PullZonePublicAddHostnameSuccessSchemas, typeof PullZonePublicAddHostnameErrorSchemas> = {
    name: "pullZonePublicAddHostname",
    method: "POST",
    path: "/pullzone/{id}/addHostname",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicAddHostnameInput,
    contentType: "application/json",
    success: PullZonePublicAddHostnameSuccessSchemas,
    error: PullZonePublicAddHostnameErrorSchemas,
  };
export const PullZonePublicRemoveHostnameInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.RemoveHostnameRequestModel
  });

export type PullZonePublicRemoveHostnameInput = SchemaType<typeof PullZonePublicRemoveHostnameInput>;

export const PullZonePublicRemoveHostnameResponseStatus204 = Schema.Undefined;
export const PullZonePublicRemoveHostnameResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicRemoveHostnameResponseStatus401 = Schema.Unknown;
export const PullZonePublicRemoveHostnameResponseStatus404 = Schema.Unknown;
export const PullZonePublicRemoveHostnameResponseStatus500 = Schema.Unknown;
const PullZonePublicRemoveHostnameSuccessSchemas = {
    "204": { schema: PullZonePublicRemoveHostnameResponseStatus204, kind: "empty" },
  } as const;
const PullZonePublicRemoveHostnameErrorSchemas = {
    "400": { schema: PullZonePublicRemoveHostnameResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicRemoveHostnameResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicRemoveHostnameResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicRemoveHostnameResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicRemoveHostnameSuccess = ResponseUnion<typeof PullZonePublicRemoveHostnameSuccessSchemas>;
export type PullZonePublicRemoveHostnameError = ResponseUnion<typeof PullZonePublicRemoveHostnameErrorSchemas>;
export type PullZonePublicRemoveHostnameResponse = PullZonePublicRemoveHostnameSuccess | PullZonePublicRemoveHostnameError;
export type PullZonePublicRemoveHostnameFailure = OperationFailure<typeof PullZonePublicRemoveHostnameErrorSchemas>;

const pullZonePublicRemoveHostnameOperation: OperationDescriptor<typeof PullZonePublicRemoveHostnameSuccessSchemas, typeof PullZonePublicRemoveHostnameErrorSchemas> = {
    name: "pullZonePublicRemoveHostname",
    method: "DELETE",
    path: "/pullzone/{id}/removeHostname",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicRemoveHostnameInput,
    contentType: "application/json",
    success: PullZonePublicRemoveHostnameSuccessSchemas,
    error: PullZonePublicRemoveHostnameErrorSchemas,
  };
export const PullZonePublicSetForceSSLInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.ForceSSLRequestModel
  });

export type PullZonePublicSetForceSSLInput = SchemaType<typeof PullZonePublicSetForceSSLInput>;

export const PullZonePublicSetForceSSLResponseStatus204 = Schema.Undefined;
export const PullZonePublicSetForceSSLResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicSetForceSSLResponseStatus401 = Schema.Unknown;
export const PullZonePublicSetForceSSLResponseStatus404 = Schema.Unknown;
export const PullZonePublicSetForceSSLResponseStatus500 = Schema.Unknown;
const PullZonePublicSetForceSSLSuccessSchemas = {
    "204": { schema: PullZonePublicSetForceSSLResponseStatus204, kind: "empty" },
  } as const;
const PullZonePublicSetForceSSLErrorSchemas = {
    "400": { schema: PullZonePublicSetForceSSLResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicSetForceSSLResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicSetForceSSLResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicSetForceSSLResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicSetForceSSLSuccess = ResponseUnion<typeof PullZonePublicSetForceSSLSuccessSchemas>;
export type PullZonePublicSetForceSSLError = ResponseUnion<typeof PullZonePublicSetForceSSLErrorSchemas>;
export type PullZonePublicSetForceSSLResponse = PullZonePublicSetForceSSLSuccess | PullZonePublicSetForceSSLError;
export type PullZonePublicSetForceSSLFailure = OperationFailure<typeof PullZonePublicSetForceSSLErrorSchemas>;

const pullZonePublicSetForceSSLOperation: OperationDescriptor<typeof PullZonePublicSetForceSSLSuccessSchemas, typeof PullZonePublicSetForceSSLErrorSchemas> = {
    name: "pullZonePublicSetForceSSL",
    method: "POST",
    path: "/pullzone/{id}/setForceSSL",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicSetForceSSLInput,
    contentType: "application/json",
    success: PullZonePublicSetForceSSLSuccessSchemas,
    error: PullZonePublicSetForceSSLErrorSchemas,
  };
export const ResetSecurityKeyEndpointResetSecurityKeyInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schema.optional(Schemas.ResetPullZoneSecurityKeyModel)
  });

export type ResetSecurityKeyEndpointResetSecurityKeyInput = SchemaType<typeof ResetSecurityKeyEndpointResetSecurityKeyInput>;

export const ResetSecurityKeyEndpointResetSecurityKeyResponseStatus204 = Schema.Undefined;
export const ResetSecurityKeyEndpointResetSecurityKeyResponseStatus400 = Schemas.ApiErrorData;
export const ResetSecurityKeyEndpointResetSecurityKeyResponseStatus401 = Schema.Unknown;
export const ResetSecurityKeyEndpointResetSecurityKeyResponseStatus404 = Schema.Unknown;
export const ResetSecurityKeyEndpointResetSecurityKeyResponseStatus500 = Schema.Unknown;
const ResetSecurityKeyEndpointResetSecurityKeySuccessSchemas = {
    "204": { schema: ResetSecurityKeyEndpointResetSecurityKeyResponseStatus204, kind: "empty" },
  } as const;
const ResetSecurityKeyEndpointResetSecurityKeyErrorSchemas = {
    "400": { schema: ResetSecurityKeyEndpointResetSecurityKeyResponseStatus400, kind: "json" },
    "401": { schema: ResetSecurityKeyEndpointResetSecurityKeyResponseStatus401, kind: "empty" },
    "404": { schema: ResetSecurityKeyEndpointResetSecurityKeyResponseStatus404, kind: "empty" },
    "500": { schema: ResetSecurityKeyEndpointResetSecurityKeyResponseStatus500, kind: "empty" },
  } as const;

export type ResetSecurityKeyEndpointResetSecurityKeySuccess = ResponseUnion<typeof ResetSecurityKeyEndpointResetSecurityKeySuccessSchemas>;
export type ResetSecurityKeyEndpointResetSecurityKeyError = ResponseUnion<typeof ResetSecurityKeyEndpointResetSecurityKeyErrorSchemas>;
export type ResetSecurityKeyEndpointResetSecurityKeyResponse = ResetSecurityKeyEndpointResetSecurityKeySuccess | ResetSecurityKeyEndpointResetSecurityKeyError;
export type ResetSecurityKeyEndpointResetSecurityKeyFailure = OperationFailure<typeof ResetSecurityKeyEndpointResetSecurityKeyErrorSchemas>;

const resetSecurityKeyEndpointResetSecurityKeyOperation: OperationDescriptor<typeof ResetSecurityKeyEndpointResetSecurityKeySuccessSchemas, typeof ResetSecurityKeyEndpointResetSecurityKeyErrorSchemas> = {
    name: "resetSecurityKeyEndpointResetSecurityKey",
    method: "POST",
    path: "/pullzone/{id}/resetSecurityKey",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ResetSecurityKeyEndpointResetSecurityKeyInput,
    contentType: "application/json",
    success: ResetSecurityKeyEndpointResetSecurityKeySuccessSchemas,
    error: ResetSecurityKeyEndpointResetSecurityKeyErrorSchemas,
  };
export const PullZonePublicAddAllowedReferrerInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.AddAllowedReferrerRequestModel
  });

export type PullZonePublicAddAllowedReferrerInput = SchemaType<typeof PullZonePublicAddAllowedReferrerInput>;

export const PullZonePublicAddAllowedReferrerResponseStatus204 = Schema.Undefined;
export const PullZonePublicAddAllowedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicAddAllowedReferrerResponseStatus401 = Schema.Unknown;
export const PullZonePublicAddAllowedReferrerResponseStatus404 = Schema.Unknown;
export const PullZonePublicAddAllowedReferrerResponseStatus500 = Schema.Unknown;
const PullZonePublicAddAllowedReferrerSuccessSchemas = {
    "204": { schema: PullZonePublicAddAllowedReferrerResponseStatus204, kind: "empty" },
  } as const;
const PullZonePublicAddAllowedReferrerErrorSchemas = {
    "400": { schema: PullZonePublicAddAllowedReferrerResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicAddAllowedReferrerResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicAddAllowedReferrerResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicAddAllowedReferrerResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicAddAllowedReferrerSuccess = ResponseUnion<typeof PullZonePublicAddAllowedReferrerSuccessSchemas>;
export type PullZonePublicAddAllowedReferrerError = ResponseUnion<typeof PullZonePublicAddAllowedReferrerErrorSchemas>;
export type PullZonePublicAddAllowedReferrerResponse = PullZonePublicAddAllowedReferrerSuccess | PullZonePublicAddAllowedReferrerError;
export type PullZonePublicAddAllowedReferrerFailure = OperationFailure<typeof PullZonePublicAddAllowedReferrerErrorSchemas>;

const pullZonePublicAddAllowedReferrerOperation: OperationDescriptor<typeof PullZonePublicAddAllowedReferrerSuccessSchemas, typeof PullZonePublicAddAllowedReferrerErrorSchemas> = {
    name: "pullZonePublicAddAllowedReferrer",
    method: "POST",
    path: "/pullzone/{id}/addAllowedReferrer",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicAddAllowedReferrerInput,
    contentType: "application/json",
    success: PullZonePublicAddAllowedReferrerSuccessSchemas,
    error: PullZonePublicAddAllowedReferrerErrorSchemas,
  };
export const PullZonePublicRemoveAllowedReferrerInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.RemoveAllowedReferrerRequestModel
  });

export type PullZonePublicRemoveAllowedReferrerInput = SchemaType<typeof PullZonePublicRemoveAllowedReferrerInput>;

export const PullZonePublicRemoveAllowedReferrerResponseStatus204 = Schema.Undefined;
export const PullZonePublicRemoveAllowedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicRemoveAllowedReferrerResponseStatus401 = Schema.Unknown;
export const PullZonePublicRemoveAllowedReferrerResponseStatus404 = Schema.Unknown;
export const PullZonePublicRemoveAllowedReferrerResponseStatus500 = Schema.Unknown;
const PullZonePublicRemoveAllowedReferrerSuccessSchemas = {
    "204": { schema: PullZonePublicRemoveAllowedReferrerResponseStatus204, kind: "empty" },
  } as const;
const PullZonePublicRemoveAllowedReferrerErrorSchemas = {
    "400": { schema: PullZonePublicRemoveAllowedReferrerResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicRemoveAllowedReferrerResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicRemoveAllowedReferrerResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicRemoveAllowedReferrerResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicRemoveAllowedReferrerSuccess = ResponseUnion<typeof PullZonePublicRemoveAllowedReferrerSuccessSchemas>;
export type PullZonePublicRemoveAllowedReferrerError = ResponseUnion<typeof PullZonePublicRemoveAllowedReferrerErrorSchemas>;
export type PullZonePublicRemoveAllowedReferrerResponse = PullZonePublicRemoveAllowedReferrerSuccess | PullZonePublicRemoveAllowedReferrerError;
export type PullZonePublicRemoveAllowedReferrerFailure = OperationFailure<typeof PullZonePublicRemoveAllowedReferrerErrorSchemas>;

const pullZonePublicRemoveAllowedReferrerOperation: OperationDescriptor<typeof PullZonePublicRemoveAllowedReferrerSuccessSchemas, typeof PullZonePublicRemoveAllowedReferrerErrorSchemas> = {
    name: "pullZonePublicRemoveAllowedReferrer",
    method: "POST",
    path: "/pullzone/{id}/removeAllowedReferrer",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicRemoveAllowedReferrerInput,
    contentType: "application/json",
    success: PullZonePublicRemoveAllowedReferrerSuccessSchemas,
    error: PullZonePublicRemoveAllowedReferrerErrorSchemas,
  };
export const PullZonePublicAddBlockedReferrerInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.AddBlockedReferrerRequestModel
  });

export type PullZonePublicAddBlockedReferrerInput = SchemaType<typeof PullZonePublicAddBlockedReferrerInput>;

export const PullZonePublicAddBlockedReferrerResponseStatus204 = Schema.Undefined;
export const PullZonePublicAddBlockedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicAddBlockedReferrerResponseStatus401 = Schema.Unknown;
export const PullZonePublicAddBlockedReferrerResponseStatus404 = Schema.Unknown;
export const PullZonePublicAddBlockedReferrerResponseStatus500 = Schema.Unknown;
const PullZonePublicAddBlockedReferrerSuccessSchemas = {
    "204": { schema: PullZonePublicAddBlockedReferrerResponseStatus204, kind: "empty" },
  } as const;
const PullZonePublicAddBlockedReferrerErrorSchemas = {
    "400": { schema: PullZonePublicAddBlockedReferrerResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicAddBlockedReferrerResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicAddBlockedReferrerResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicAddBlockedReferrerResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicAddBlockedReferrerSuccess = ResponseUnion<typeof PullZonePublicAddBlockedReferrerSuccessSchemas>;
export type PullZonePublicAddBlockedReferrerError = ResponseUnion<typeof PullZonePublicAddBlockedReferrerErrorSchemas>;
export type PullZonePublicAddBlockedReferrerResponse = PullZonePublicAddBlockedReferrerSuccess | PullZonePublicAddBlockedReferrerError;
export type PullZonePublicAddBlockedReferrerFailure = OperationFailure<typeof PullZonePublicAddBlockedReferrerErrorSchemas>;

const pullZonePublicAddBlockedReferrerOperation: OperationDescriptor<typeof PullZonePublicAddBlockedReferrerSuccessSchemas, typeof PullZonePublicAddBlockedReferrerErrorSchemas> = {
    name: "pullZonePublicAddBlockedReferrer",
    method: "POST",
    path: "/pullzone/{id}/addBlockedReferrer",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicAddBlockedReferrerInput,
    contentType: "application/json",
    success: PullZonePublicAddBlockedReferrerSuccessSchemas,
    error: PullZonePublicAddBlockedReferrerErrorSchemas,
  };
export const PullZonePublicRemoveBlockedReferrerInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.RemoveAllowedReferrerRequestModel
  });

export type PullZonePublicRemoveBlockedReferrerInput = SchemaType<typeof PullZonePublicRemoveBlockedReferrerInput>;

export const PullZonePublicRemoveBlockedReferrerResponseStatus204 = Schema.Undefined;
export const PullZonePublicRemoveBlockedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicRemoveBlockedReferrerResponseStatus401 = Schema.Unknown;
export const PullZonePublicRemoveBlockedReferrerResponseStatus404 = Schema.Unknown;
export const PullZonePublicRemoveBlockedReferrerResponseStatus500 = Schema.Unknown;
const PullZonePublicRemoveBlockedReferrerSuccessSchemas = {
    "204": { schema: PullZonePublicRemoveBlockedReferrerResponseStatus204, kind: "empty" },
  } as const;
const PullZonePublicRemoveBlockedReferrerErrorSchemas = {
    "400": { schema: PullZonePublicRemoveBlockedReferrerResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicRemoveBlockedReferrerResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicRemoveBlockedReferrerResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicRemoveBlockedReferrerResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicRemoveBlockedReferrerSuccess = ResponseUnion<typeof PullZonePublicRemoveBlockedReferrerSuccessSchemas>;
export type PullZonePublicRemoveBlockedReferrerError = ResponseUnion<typeof PullZonePublicRemoveBlockedReferrerErrorSchemas>;
export type PullZonePublicRemoveBlockedReferrerResponse = PullZonePublicRemoveBlockedReferrerSuccess | PullZonePublicRemoveBlockedReferrerError;
export type PullZonePublicRemoveBlockedReferrerFailure = OperationFailure<typeof PullZonePublicRemoveBlockedReferrerErrorSchemas>;

const pullZonePublicRemoveBlockedReferrerOperation: OperationDescriptor<typeof PullZonePublicRemoveBlockedReferrerSuccessSchemas, typeof PullZonePublicRemoveBlockedReferrerErrorSchemas> = {
    name: "pullZonePublicRemoveBlockedReferrer",
    method: "POST",
    path: "/pullzone/{id}/removeBlockedReferrer",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicRemoveBlockedReferrerInput,
    contentType: "application/json",
    success: PullZonePublicRemoveBlockedReferrerSuccessSchemas,
    error: PullZonePublicRemoveBlockedReferrerErrorSchemas,
  };
export const PullZonePublicAddBlockedIpInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.AddBlockedIpRequestModel
  });

export type PullZonePublicAddBlockedIpInput = SchemaType<typeof PullZonePublicAddBlockedIpInput>;

export const PullZonePublicAddBlockedIpResponseStatus204 = Schema.Undefined;
export const PullZonePublicAddBlockedIpResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicAddBlockedIpResponseStatus401 = Schema.Unknown;
export const PullZonePublicAddBlockedIpResponseStatus404 = Schema.Unknown;
export const PullZonePublicAddBlockedIpResponseStatus500 = Schema.Unknown;
const PullZonePublicAddBlockedIpSuccessSchemas = {
    "204": { schema: PullZonePublicAddBlockedIpResponseStatus204, kind: "empty" },
  } as const;
const PullZonePublicAddBlockedIpErrorSchemas = {
    "400": { schema: PullZonePublicAddBlockedIpResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicAddBlockedIpResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicAddBlockedIpResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicAddBlockedIpResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicAddBlockedIpSuccess = ResponseUnion<typeof PullZonePublicAddBlockedIpSuccessSchemas>;
export type PullZonePublicAddBlockedIpError = ResponseUnion<typeof PullZonePublicAddBlockedIpErrorSchemas>;
export type PullZonePublicAddBlockedIpResponse = PullZonePublicAddBlockedIpSuccess | PullZonePublicAddBlockedIpError;
export type PullZonePublicAddBlockedIpFailure = OperationFailure<typeof PullZonePublicAddBlockedIpErrorSchemas>;

const pullZonePublicAddBlockedIpOperation: OperationDescriptor<typeof PullZonePublicAddBlockedIpSuccessSchemas, typeof PullZonePublicAddBlockedIpErrorSchemas> = {
    name: "pullZonePublicAddBlockedIp",
    method: "POST",
    path: "/pullzone/{id}/addBlockedIp",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicAddBlockedIpInput,
    contentType: "application/json",
    success: PullZonePublicAddBlockedIpSuccessSchemas,
    error: PullZonePublicAddBlockedIpErrorSchemas,
  };
export const PullZonePublicRemoveBlockedIpInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.RemoveBlockedIpRequestModel
  });

export type PullZonePublicRemoveBlockedIpInput = SchemaType<typeof PullZonePublicRemoveBlockedIpInput>;

export const PullZonePublicRemoveBlockedIpResponseStatus204 = Schema.Undefined;
export const PullZonePublicRemoveBlockedIpResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicRemoveBlockedIpResponseStatus401 = Schema.Unknown;
export const PullZonePublicRemoveBlockedIpResponseStatus404 = Schema.Unknown;
export const PullZonePublicRemoveBlockedIpResponseStatus500 = Schema.Unknown;
const PullZonePublicRemoveBlockedIpSuccessSchemas = {
    "204": { schema: PullZonePublicRemoveBlockedIpResponseStatus204, kind: "empty" },
  } as const;
const PullZonePublicRemoveBlockedIpErrorSchemas = {
    "400": { schema: PullZonePublicRemoveBlockedIpResponseStatus400, kind: "json" },
    "401": { schema: PullZonePublicRemoveBlockedIpResponseStatus401, kind: "empty" },
    "404": { schema: PullZonePublicRemoveBlockedIpResponseStatus404, kind: "empty" },
    "500": { schema: PullZonePublicRemoveBlockedIpResponseStatus500, kind: "empty" },
  } as const;

export type PullZonePublicRemoveBlockedIpSuccess = ResponseUnion<typeof PullZonePublicRemoveBlockedIpSuccessSchemas>;
export type PullZonePublicRemoveBlockedIpError = ResponseUnion<typeof PullZonePublicRemoveBlockedIpErrorSchemas>;
export type PullZonePublicRemoveBlockedIpResponse = PullZonePublicRemoveBlockedIpSuccess | PullZonePublicRemoveBlockedIpError;
export type PullZonePublicRemoveBlockedIpFailure = OperationFailure<typeof PullZonePublicRemoveBlockedIpErrorSchemas>;

const pullZonePublicRemoveBlockedIpOperation: OperationDescriptor<typeof PullZonePublicRemoveBlockedIpSuccessSchemas, typeof PullZonePublicRemoveBlockedIpErrorSchemas> = {
    name: "pullZonePublicRemoveBlockedIp",
    method: "POST",
    path: "/pullzone/{id}/removeBlockedIp",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PullZonePublicRemoveBlockedIpInput,
    contentType: "application/json",
    success: PullZonePublicRemoveBlockedIpSuccessSchemas,
    error: PullZonePublicRemoveBlockedIpErrorSchemas,
  };
export const PurgePublicIndexPostInput = Schema.Struct({
    query: Schema.Struct({
      url: Schema.NullOr(Schema.String),
      async: Schema.optional(Schema.Boolean),
      exactPath: Schema.optional(Schema.Boolean)
    })
  });

export type PurgePublicIndexPostInput = SchemaType<typeof PurgePublicIndexPostInput>;

export const PurgePublicIndexPostResponseStatus200 = Schema.Undefined;
export const PurgePublicIndexPostResponseStatus401 = Schema.Unknown;
export const PurgePublicIndexPostResponseStatus500 = Schema.Unknown;
const PurgePublicIndexPostSuccessSchemas = {
    "200": { schema: PurgePublicIndexPostResponseStatus200, kind: "empty" },
  } as const;
const PurgePublicIndexPostErrorSchemas = {
    "401": { schema: PurgePublicIndexPostResponseStatus401, kind: "empty" },
    "500": { schema: PurgePublicIndexPostResponseStatus500, kind: "empty" },
  } as const;

export type PurgePublicIndexPostSuccess = ResponseUnion<typeof PurgePublicIndexPostSuccessSchemas>;
export type PurgePublicIndexPostError = ResponseUnion<typeof PurgePublicIndexPostErrorSchemas>;
export type PurgePublicIndexPostResponse = PurgePublicIndexPostSuccess | PurgePublicIndexPostError;
export type PurgePublicIndexPostFailure = OperationFailure<typeof PurgePublicIndexPostErrorSchemas>;

const purgePublicIndexPostOperation: OperationDescriptor<typeof PurgePublicIndexPostSuccessSchemas, typeof PurgePublicIndexPostErrorSchemas> = {
    name: "purgePublicIndexPost",
    method: "POST",
    path: "/purge",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: PurgePublicIndexPostInput,
    success: PurgePublicIndexPostSuccessSchemas,
    error: PurgePublicIndexPostErrorSchemas,
  };
export const RegionPublicIndexResponseStatus200 = Schema.Array(Schemas.RegionModel);
export const RegionPublicIndexResponseStatus500 = Schema.Unknown;
const RegionPublicIndexSuccessSchemas = {
    "200": { schema: RegionPublicIndexResponseStatus200, kind: "json" },
  } as const;
const RegionPublicIndexErrorSchemas = {
    "500": { schema: RegionPublicIndexResponseStatus500, kind: "empty" },
  } as const;

export type RegionPublicIndexSuccess = ResponseUnion<typeof RegionPublicIndexSuccessSchemas>;
export type RegionPublicIndexError = ResponseUnion<typeof RegionPublicIndexErrorSchemas>;
export type RegionPublicIndexResponse = RegionPublicIndexSuccess | RegionPublicIndexError;
export type RegionPublicIndexFailure = OperationFailure<typeof RegionPublicIndexErrorSchemas>;

const regionPublicIndexOperation: OperationDescriptor<typeof RegionPublicIndexSuccessSchemas, typeof RegionPublicIndexErrorSchemas> = {
    name: "regionPublicIndex",
    method: "GET",
    path: "/region",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["AccessKey"],
    securityAlternatives: [securitySchemes["AccessKey"], securitySchemes["bearer"]],
    success: RegionPublicIndexSuccessSchemas,
    error: RegionPublicIndexErrorSchemas,
  };
export const StorageZonePublicGetStorageZoneRegionsResponseStatus200 = Schema.Array(Schemas.StorageRegionModel);
export const StorageZonePublicGetStorageZoneRegionsResponseStatus500 = Schema.Unknown;
const StorageZonePublicGetStorageZoneRegionsSuccessSchemas = {
    "200": { schema: StorageZonePublicGetStorageZoneRegionsResponseStatus200, kind: "json" },
  } as const;
const StorageZonePublicGetStorageZoneRegionsErrorSchemas = {
    "500": { schema: StorageZonePublicGetStorageZoneRegionsResponseStatus500, kind: "empty" },
  } as const;

export type StorageZonePublicGetStorageZoneRegionsSuccess = ResponseUnion<typeof StorageZonePublicGetStorageZoneRegionsSuccessSchemas>;
export type StorageZonePublicGetStorageZoneRegionsError = ResponseUnion<typeof StorageZonePublicGetStorageZoneRegionsErrorSchemas>;
export type StorageZonePublicGetStorageZoneRegionsResponse = StorageZonePublicGetStorageZoneRegionsSuccess | StorageZonePublicGetStorageZoneRegionsError;
export type StorageZonePublicGetStorageZoneRegionsFailure = OperationFailure<typeof StorageZonePublicGetStorageZoneRegionsErrorSchemas>;

const storageZonePublicGetStorageZoneRegionsOperation: OperationDescriptor<typeof StorageZonePublicGetStorageZoneRegionsSuccessSchemas, typeof StorageZonePublicGetStorageZoneRegionsErrorSchemas> = {
    name: "storageZonePublicGetStorageZoneRegions",
    method: "GET",
    path: "/storagezone/regions",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["AccessKey"],
    securityAlternatives: [securitySchemes["AccessKey"], securitySchemes["bearer"]],
    success: StorageZonePublicGetStorageZoneRegionsSuccessSchemas,
    error: StorageZonePublicGetStorageZoneRegionsErrorSchemas,
  };
export const StorageZonePublicIndexAllInput = Schema.Struct({
    query: Schema.optional(Schema.Struct({
      page: Schema.optional(Schema.Number.pipe(Schema.int())),
      perPage: Schema.optional(Schema.Number.pipe(Schema.int())),
      includeDeleted: Schema.optional(Schema.Boolean),
      search: Schema.optional(Schema.NullOr(Schema.String))
    }))
  });

export type StorageZonePublicIndexAllInput = SchemaType<typeof StorageZonePublicIndexAllInput>;

export const StorageZonePublicIndexAllResponseStatus200 = Schema.Union(Schema.Array(Schemas.StorageZoneModel), Schemas.PaginationListModelOfStorageZoneModel);
export const StorageZonePublicIndexAllResponseStatus401 = Schema.Unknown;
export const StorageZonePublicIndexAllResponseStatus500 = Schema.Unknown;
const StorageZonePublicIndexAllSuccessSchemas = {
    "200": { schema: StorageZonePublicIndexAllResponseStatus200, kind: "json" },
  } as const;
const StorageZonePublicIndexAllErrorSchemas = {
    "401": { schema: StorageZonePublicIndexAllResponseStatus401, kind: "empty" },
    "500": { schema: StorageZonePublicIndexAllResponseStatus500, kind: "empty" },
  } as const;

export type StorageZonePublicIndexAllSuccess = ResponseUnion<typeof StorageZonePublicIndexAllSuccessSchemas>;
export type StorageZonePublicIndexAllError = ResponseUnion<typeof StorageZonePublicIndexAllErrorSchemas>;
export type StorageZonePublicIndexAllResponse = StorageZonePublicIndexAllSuccess | StorageZonePublicIndexAllError;
export type StorageZonePublicIndexAllFailure = OperationFailure<typeof StorageZonePublicIndexAllErrorSchemas>;

const storageZonePublicIndexAllOperation: OperationDescriptor<typeof StorageZonePublicIndexAllSuccessSchemas, typeof StorageZonePublicIndexAllErrorSchemas> = {
    name: "storageZonePublicIndexAll",
    method: "GET",
    path: "/storagezone",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: StorageZonePublicIndexAllInput,
    success: StorageZonePublicIndexAllSuccessSchemas,
    error: StorageZonePublicIndexAllErrorSchemas,
  };
export const StorageZonePublicAddInput = Schema.Struct({
    body: Schemas.StorageZoneModelAdd
  });

export type StorageZonePublicAddInput = SchemaType<typeof StorageZonePublicAddInput>;

export const StorageZonePublicAddResponseStatus201 = Schemas.StorageZoneModel;
export const StorageZonePublicAddResponseStatus400 = Schemas.ApiErrorData;
export const StorageZonePublicAddResponseStatus401 = Schema.Unknown;
export const StorageZonePublicAddResponseStatus500 = Schema.Unknown;
const StorageZonePublicAddSuccessSchemas = {
    "201": { schema: StorageZonePublicAddResponseStatus201, kind: "json" },
  } as const;
const StorageZonePublicAddErrorSchemas = {
    "400": { schema: StorageZonePublicAddResponseStatus400, kind: "json" },
    "401": { schema: StorageZonePublicAddResponseStatus401, kind: "empty" },
    "500": { schema: StorageZonePublicAddResponseStatus500, kind: "empty" },
  } as const;

export type StorageZonePublicAddSuccess = ResponseUnion<typeof StorageZonePublicAddSuccessSchemas>;
export type StorageZonePublicAddError = ResponseUnion<typeof StorageZonePublicAddErrorSchemas>;
export type StorageZonePublicAddResponse = StorageZonePublicAddSuccess | StorageZonePublicAddError;
export type StorageZonePublicAddFailure = OperationFailure<typeof StorageZonePublicAddErrorSchemas>;

const storageZonePublicAddOperation: OperationDescriptor<typeof StorageZonePublicAddSuccessSchemas, typeof StorageZonePublicAddErrorSchemas> = {
    name: "storageZonePublicAdd",
    method: "POST",
    path: "/storagezone",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: StorageZonePublicAddInput,
    contentType: "application/json",
    success: StorageZonePublicAddSuccessSchemas,
    error: StorageZonePublicAddErrorSchemas,
  };
export const StorageZonePublicCheckAvailabilityInput = Schema.Struct({
    body: Schemas.ZoneAvailabilityRequestModel
  });

export type StorageZonePublicCheckAvailabilityInput = SchemaType<typeof StorageZonePublicCheckAvailabilityInput>;

export const StorageZonePublicCheckAvailabilityResponseStatus200 = Schema.Undefined;
export const StorageZonePublicCheckAvailabilityResponseStatus400 = Schemas.ApiErrorData;
export const StorageZonePublicCheckAvailabilityResponseStatus401 = Schema.Unknown;
export const StorageZonePublicCheckAvailabilityResponseStatus500 = Schema.Unknown;
const StorageZonePublicCheckAvailabilitySuccessSchemas = {
    "200": { schema: StorageZonePublicCheckAvailabilityResponseStatus200, kind: "empty" },
  } as const;
const StorageZonePublicCheckAvailabilityErrorSchemas = {
    "400": { schema: StorageZonePublicCheckAvailabilityResponseStatus400, kind: "json" },
    "401": { schema: StorageZonePublicCheckAvailabilityResponseStatus401, kind: "empty" },
    "500": { schema: StorageZonePublicCheckAvailabilityResponseStatus500, kind: "empty" },
  } as const;

export type StorageZonePublicCheckAvailabilitySuccess = ResponseUnion<typeof StorageZonePublicCheckAvailabilitySuccessSchemas>;
export type StorageZonePublicCheckAvailabilityError = ResponseUnion<typeof StorageZonePublicCheckAvailabilityErrorSchemas>;
export type StorageZonePublicCheckAvailabilityResponse = StorageZonePublicCheckAvailabilitySuccess | StorageZonePublicCheckAvailabilityError;
export type StorageZonePublicCheckAvailabilityFailure = OperationFailure<typeof StorageZonePublicCheckAvailabilityErrorSchemas>;

const storageZonePublicCheckAvailabilityOperation: OperationDescriptor<typeof StorageZonePublicCheckAvailabilitySuccessSchemas, typeof StorageZonePublicCheckAvailabilityErrorSchemas> = {
    name: "storageZonePublicCheckAvailability",
    method: "POST",
    path: "/storagezone/checkavailability",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: StorageZonePublicCheckAvailabilityInput,
    contentType: "application/json",
    success: StorageZonePublicCheckAvailabilitySuccessSchemas,
    error: StorageZonePublicCheckAvailabilityErrorSchemas,
  };
export const StorageZonePublicIndexInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type StorageZonePublicIndexInput = SchemaType<typeof StorageZonePublicIndexInput>;

export const StorageZonePublicIndexResponseStatus200 = Schemas.StorageZoneModel;
export const StorageZonePublicIndexResponseStatus401 = Schema.Unknown;
export const StorageZonePublicIndexResponseStatus404 = Schema.Unknown;
export const StorageZonePublicIndexResponseStatus500 = Schema.Unknown;
const StorageZonePublicIndexSuccessSchemas = {
    "200": { schema: StorageZonePublicIndexResponseStatus200, kind: "json" },
  } as const;
const StorageZonePublicIndexErrorSchemas = {
    "401": { schema: StorageZonePublicIndexResponseStatus401, kind: "empty" },
    "404": { schema: StorageZonePublicIndexResponseStatus404, kind: "empty" },
    "500": { schema: StorageZonePublicIndexResponseStatus500, kind: "empty" },
  } as const;

export type StorageZonePublicIndexSuccess = ResponseUnion<typeof StorageZonePublicIndexSuccessSchemas>;
export type StorageZonePublicIndexError = ResponseUnion<typeof StorageZonePublicIndexErrorSchemas>;
export type StorageZonePublicIndexResponse = StorageZonePublicIndexSuccess | StorageZonePublicIndexError;
export type StorageZonePublicIndexFailure = OperationFailure<typeof StorageZonePublicIndexErrorSchemas>;

const storageZonePublicIndexOperation: OperationDescriptor<typeof StorageZonePublicIndexSuccessSchemas, typeof StorageZonePublicIndexErrorSchemas> = {
    name: "storageZonePublicIndex",
    method: "GET",
    path: "/storagezone/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: StorageZonePublicIndexInput,
    success: StorageZonePublicIndexSuccessSchemas,
    error: StorageZonePublicIndexErrorSchemas,
  };
export const StorageZonePublicUpdateInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.StorageZoneSettingsModel
  });

export type StorageZonePublicUpdateInput = SchemaType<typeof StorageZonePublicUpdateInput>;

export const StorageZonePublicUpdateResponseStatus204 = Schema.Undefined;
export const StorageZonePublicUpdateResponseStatus400 = Schemas.ApiErrorData;
export const StorageZonePublicUpdateResponseStatus401 = Schema.Unknown;
export const StorageZonePublicUpdateResponseStatus404 = Schema.Unknown;
export const StorageZonePublicUpdateResponseStatus500 = Schema.Unknown;
const StorageZonePublicUpdateSuccessSchemas = {
    "204": { schema: StorageZonePublicUpdateResponseStatus204, kind: "empty" },
  } as const;
const StorageZonePublicUpdateErrorSchemas = {
    "400": { schema: StorageZonePublicUpdateResponseStatus400, kind: "json" },
    "401": { schema: StorageZonePublicUpdateResponseStatus401, kind: "empty" },
    "404": { schema: StorageZonePublicUpdateResponseStatus404, kind: "empty" },
    "500": { schema: StorageZonePublicUpdateResponseStatus500, kind: "empty" },
  } as const;

export type StorageZonePublicUpdateSuccess = ResponseUnion<typeof StorageZonePublicUpdateSuccessSchemas>;
export type StorageZonePublicUpdateError = ResponseUnion<typeof StorageZonePublicUpdateErrorSchemas>;
export type StorageZonePublicUpdateResponse = StorageZonePublicUpdateSuccess | StorageZonePublicUpdateError;
export type StorageZonePublicUpdateFailure = OperationFailure<typeof StorageZonePublicUpdateErrorSchemas>;

const storageZonePublicUpdateOperation: OperationDescriptor<typeof StorageZonePublicUpdateSuccessSchemas, typeof StorageZonePublicUpdateErrorSchemas> = {
    name: "storageZonePublicUpdate",
    method: "POST",
    path: "/storagezone/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: StorageZonePublicUpdateInput,
    contentType: "application/json",
    success: StorageZonePublicUpdateSuccessSchemas,
    error: StorageZonePublicUpdateErrorSchemas,
  };
export const StorageZonePublicDeleteInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      deleteLinkedPullZones: Schema.optional(Schema.Boolean)
    }))
  });

export type StorageZonePublicDeleteInput = SchemaType<typeof StorageZonePublicDeleteInput>;

export const StorageZonePublicDeleteResponseStatus204 = Schema.Undefined;
export const StorageZonePublicDeleteResponseStatus401 = Schema.Unknown;
export const StorageZonePublicDeleteResponseStatus404 = Schema.Unknown;
export const StorageZonePublicDeleteResponseStatus500 = Schema.Unknown;
const StorageZonePublicDeleteSuccessSchemas = {
    "204": { schema: StorageZonePublicDeleteResponseStatus204, kind: "empty" },
  } as const;
const StorageZonePublicDeleteErrorSchemas = {
    "401": { schema: StorageZonePublicDeleteResponseStatus401, kind: "empty" },
    "404": { schema: StorageZonePublicDeleteResponseStatus404, kind: "empty" },
    "500": { schema: StorageZonePublicDeleteResponseStatus500, kind: "empty" },
  } as const;

export type StorageZonePublicDeleteSuccess = ResponseUnion<typeof StorageZonePublicDeleteSuccessSchemas>;
export type StorageZonePublicDeleteError = ResponseUnion<typeof StorageZonePublicDeleteErrorSchemas>;
export type StorageZonePublicDeleteResponse = StorageZonePublicDeleteSuccess | StorageZonePublicDeleteError;
export type StorageZonePublicDeleteFailure = OperationFailure<typeof StorageZonePublicDeleteErrorSchemas>;

const storageZonePublicDeleteOperation: OperationDescriptor<typeof StorageZonePublicDeleteSuccessSchemas, typeof StorageZonePublicDeleteErrorSchemas> = {
    name: "storageZonePublicDelete",
    method: "DELETE",
    path: "/storagezone/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: StorageZonePublicDeleteInput,
    success: StorageZonePublicDeleteSuccessSchemas,
    error: StorageZonePublicDeleteErrorSchemas,
  };
export const StorageZonePublicResetPasswordInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type StorageZonePublicResetPasswordInput = SchemaType<typeof StorageZonePublicResetPasswordInput>;

export const StorageZonePublicResetPasswordResponseStatus204 = Schema.Undefined;
export const StorageZonePublicResetPasswordResponseStatus401 = Schema.Unknown;
export const StorageZonePublicResetPasswordResponseStatus404 = Schema.Unknown;
export const StorageZonePublicResetPasswordResponseStatus500 = Schema.Unknown;
const StorageZonePublicResetPasswordSuccessSchemas = {
    "204": { schema: StorageZonePublicResetPasswordResponseStatus204, kind: "empty" },
  } as const;
const StorageZonePublicResetPasswordErrorSchemas = {
    "401": { schema: StorageZonePublicResetPasswordResponseStatus401, kind: "empty" },
    "404": { schema: StorageZonePublicResetPasswordResponseStatus404, kind: "empty" },
    "500": { schema: StorageZonePublicResetPasswordResponseStatus500, kind: "empty" },
  } as const;

export type StorageZonePublicResetPasswordSuccess = ResponseUnion<typeof StorageZonePublicResetPasswordSuccessSchemas>;
export type StorageZonePublicResetPasswordError = ResponseUnion<typeof StorageZonePublicResetPasswordErrorSchemas>;
export type StorageZonePublicResetPasswordResponse = StorageZonePublicResetPasswordSuccess | StorageZonePublicResetPasswordError;
export type StorageZonePublicResetPasswordFailure = OperationFailure<typeof StorageZonePublicResetPasswordErrorSchemas>;

const storageZonePublicResetPasswordOperation: OperationDescriptor<typeof StorageZonePublicResetPasswordSuccessSchemas, typeof StorageZonePublicResetPasswordErrorSchemas> = {
    name: "storageZonePublicResetPassword",
    method: "POST",
    path: "/storagezone/{id}/resetPassword",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: StorageZonePublicResetPasswordInput,
    success: StorageZonePublicResetPasswordSuccessSchemas,
    error: StorageZonePublicResetPasswordErrorSchemas,
  };
export const StorageZonePublicResetReadOnlyPasswordInput = Schema.Struct({
    query: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type StorageZonePublicResetReadOnlyPasswordInput = SchemaType<typeof StorageZonePublicResetReadOnlyPasswordInput>;

export const StorageZonePublicResetReadOnlyPasswordResponseStatus204 = Schema.Undefined;
export const StorageZonePublicResetReadOnlyPasswordResponseStatus401 = Schema.Unknown;
export const StorageZonePublicResetReadOnlyPasswordResponseStatus404 = Schema.Unknown;
export const StorageZonePublicResetReadOnlyPasswordResponseStatus500 = Schema.Unknown;
const StorageZonePublicResetReadOnlyPasswordSuccessSchemas = {
    "204": { schema: StorageZonePublicResetReadOnlyPasswordResponseStatus204, kind: "empty" },
  } as const;
const StorageZonePublicResetReadOnlyPasswordErrorSchemas = {
    "401": { schema: StorageZonePublicResetReadOnlyPasswordResponseStatus401, kind: "empty" },
    "404": { schema: StorageZonePublicResetReadOnlyPasswordResponseStatus404, kind: "empty" },
    "500": { schema: StorageZonePublicResetReadOnlyPasswordResponseStatus500, kind: "empty" },
  } as const;

export type StorageZonePublicResetReadOnlyPasswordSuccess = ResponseUnion<typeof StorageZonePublicResetReadOnlyPasswordSuccessSchemas>;
export type StorageZonePublicResetReadOnlyPasswordError = ResponseUnion<typeof StorageZonePublicResetReadOnlyPasswordErrorSchemas>;
export type StorageZonePublicResetReadOnlyPasswordResponse = StorageZonePublicResetReadOnlyPasswordSuccess | StorageZonePublicResetReadOnlyPasswordError;
export type StorageZonePublicResetReadOnlyPasswordFailure = OperationFailure<typeof StorageZonePublicResetReadOnlyPasswordErrorSchemas>;

const storageZonePublicResetReadOnlyPasswordOperation: OperationDescriptor<typeof StorageZonePublicResetReadOnlyPasswordSuccessSchemas, typeof StorageZonePublicResetReadOnlyPasswordErrorSchemas> = {
    name: "storageZonePublicResetReadOnlyPassword",
    method: "POST",
    path: "/storagezone/resetReadOnlyPassword",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: StorageZonePublicResetReadOnlyPasswordInput,
    success: StorageZonePublicResetReadOnlyPasswordSuccessSchemas,
    error: StorageZonePublicResetReadOnlyPasswordErrorSchemas,
  };
export const AddAllowedReferrerEndpointAddAllowedReferrerInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.AddAllowedReferrerRequestModel
  });

export type AddAllowedReferrerEndpointAddAllowedReferrerInput = SchemaType<typeof AddAllowedReferrerEndpointAddAllowedReferrerInput>;

export const AddAllowedReferrerEndpointAddAllowedReferrerResponseStatus200 = Schema.Undefined;
export const AddAllowedReferrerEndpointAddAllowedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const AddAllowedReferrerEndpointAddAllowedReferrerResponseStatus401 = Schema.Unknown;
export const AddAllowedReferrerEndpointAddAllowedReferrerResponseStatus404 = Schema.Unknown;
export const AddAllowedReferrerEndpointAddAllowedReferrerResponseStatus500 = Schema.Unknown;
const AddAllowedReferrerEndpointAddAllowedReferrerSuccessSchemas = {
    "200": { schema: AddAllowedReferrerEndpointAddAllowedReferrerResponseStatus200, kind: "empty" },
  } as const;
const AddAllowedReferrerEndpointAddAllowedReferrerErrorSchemas = {
    "400": { schema: AddAllowedReferrerEndpointAddAllowedReferrerResponseStatus400, kind: "json" },
    "401": { schema: AddAllowedReferrerEndpointAddAllowedReferrerResponseStatus401, kind: "empty" },
    "404": { schema: AddAllowedReferrerEndpointAddAllowedReferrerResponseStatus404, kind: "empty" },
    "500": { schema: AddAllowedReferrerEndpointAddAllowedReferrerResponseStatus500, kind: "empty" },
  } as const;

export type AddAllowedReferrerEndpointAddAllowedReferrerSuccess = ResponseUnion<typeof AddAllowedReferrerEndpointAddAllowedReferrerSuccessSchemas>;
export type AddAllowedReferrerEndpointAddAllowedReferrerError = ResponseUnion<typeof AddAllowedReferrerEndpointAddAllowedReferrerErrorSchemas>;
export type AddAllowedReferrerEndpointAddAllowedReferrerResponse = AddAllowedReferrerEndpointAddAllowedReferrerSuccess | AddAllowedReferrerEndpointAddAllowedReferrerError;
export type AddAllowedReferrerEndpointAddAllowedReferrerFailure = OperationFailure<typeof AddAllowedReferrerEndpointAddAllowedReferrerErrorSchemas>;

const addAllowedReferrerEndpointAddAllowedReferrerOperation: OperationDescriptor<typeof AddAllowedReferrerEndpointAddAllowedReferrerSuccessSchemas, typeof AddAllowedReferrerEndpointAddAllowedReferrerErrorSchemas> = {
    name: "addAllowedReferrerEndpointAddAllowedReferrer",
    method: "POST",
    path: "/videolibrary/{id}/addAllowedReferrer",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: AddAllowedReferrerEndpointAddAllowedReferrerInput,
    contentType: "application/json",
    success: AddAllowedReferrerEndpointAddAllowedReferrerSuccessSchemas,
    error: AddAllowedReferrerEndpointAddAllowedReferrerErrorSchemas,
  };
export const AddBlockedReferrerEndpointAddBlockedReferrerInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.AddBlockedReferrerRequestModel
  });

export type AddBlockedReferrerEndpointAddBlockedReferrerInput = SchemaType<typeof AddBlockedReferrerEndpointAddBlockedReferrerInput>;

export const AddBlockedReferrerEndpointAddBlockedReferrerResponseStatus200 = Schema.Undefined;
export const AddBlockedReferrerEndpointAddBlockedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const AddBlockedReferrerEndpointAddBlockedReferrerResponseStatus401 = Schema.Unknown;
export const AddBlockedReferrerEndpointAddBlockedReferrerResponseStatus404 = Schema.Unknown;
export const AddBlockedReferrerEndpointAddBlockedReferrerResponseStatus500 = Schema.Unknown;
const AddBlockedReferrerEndpointAddBlockedReferrerSuccessSchemas = {
    "200": { schema: AddBlockedReferrerEndpointAddBlockedReferrerResponseStatus200, kind: "empty" },
  } as const;
const AddBlockedReferrerEndpointAddBlockedReferrerErrorSchemas = {
    "400": { schema: AddBlockedReferrerEndpointAddBlockedReferrerResponseStatus400, kind: "json" },
    "401": { schema: AddBlockedReferrerEndpointAddBlockedReferrerResponseStatus401, kind: "empty" },
    "404": { schema: AddBlockedReferrerEndpointAddBlockedReferrerResponseStatus404, kind: "empty" },
    "500": { schema: AddBlockedReferrerEndpointAddBlockedReferrerResponseStatus500, kind: "empty" },
  } as const;

export type AddBlockedReferrerEndpointAddBlockedReferrerSuccess = ResponseUnion<typeof AddBlockedReferrerEndpointAddBlockedReferrerSuccessSchemas>;
export type AddBlockedReferrerEndpointAddBlockedReferrerError = ResponseUnion<typeof AddBlockedReferrerEndpointAddBlockedReferrerErrorSchemas>;
export type AddBlockedReferrerEndpointAddBlockedReferrerResponse = AddBlockedReferrerEndpointAddBlockedReferrerSuccess | AddBlockedReferrerEndpointAddBlockedReferrerError;
export type AddBlockedReferrerEndpointAddBlockedReferrerFailure = OperationFailure<typeof AddBlockedReferrerEndpointAddBlockedReferrerErrorSchemas>;

const addBlockedReferrerEndpointAddBlockedReferrerOperation: OperationDescriptor<typeof AddBlockedReferrerEndpointAddBlockedReferrerSuccessSchemas, typeof AddBlockedReferrerEndpointAddBlockedReferrerErrorSchemas> = {
    name: "addBlockedReferrerEndpointAddBlockedReferrer",
    method: "POST",
    path: "/videolibrary/{id}/addBlockedReferrer",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: AddBlockedReferrerEndpointAddBlockedReferrerInput,
    contentType: "application/json",
    success: AddBlockedReferrerEndpointAddBlockedReferrerSuccessSchemas,
    error: AddBlockedReferrerEndpointAddBlockedReferrerErrorSchemas,
  };
export const ListVideoLibrariesEndpointListVideoLibrariesInput = Schema.Struct({
    query: Schema.optional(Schema.Struct({
      page: Schema.optional(Schema.Number.pipe(Schema.int())),
      perPage: Schema.optional(Schema.Number.pipe(Schema.int())),
      search: Schema.optional(Schema.NullOr(Schema.String))
    }))
  });

export type ListVideoLibrariesEndpointListVideoLibrariesInput = SchemaType<typeof ListVideoLibrariesEndpointListVideoLibrariesInput>;

export const ListVideoLibrariesEndpointListVideoLibrariesResponseStatus200 = Schema.Union(Schema.Array(Schemas.VideoLibraryModel), Schemas.PaginationListModelOfVideoLibraryModel);
export const ListVideoLibrariesEndpointListVideoLibrariesResponseStatus401 = Schema.Unknown;
export const ListVideoLibrariesEndpointListVideoLibrariesResponseStatus500 = Schema.Unknown;
const ListVideoLibrariesEndpointListVideoLibrariesSuccessSchemas = {
    "200": { schema: ListVideoLibrariesEndpointListVideoLibrariesResponseStatus200, kind: "json" },
  } as const;
const ListVideoLibrariesEndpointListVideoLibrariesErrorSchemas = {
    "401": { schema: ListVideoLibrariesEndpointListVideoLibrariesResponseStatus401, kind: "empty" },
    "500": { schema: ListVideoLibrariesEndpointListVideoLibrariesResponseStatus500, kind: "empty" },
  } as const;

export type ListVideoLibrariesEndpointListVideoLibrariesSuccess = ResponseUnion<typeof ListVideoLibrariesEndpointListVideoLibrariesSuccessSchemas>;
export type ListVideoLibrariesEndpointListVideoLibrariesError = ResponseUnion<typeof ListVideoLibrariesEndpointListVideoLibrariesErrorSchemas>;
export type ListVideoLibrariesEndpointListVideoLibrariesResponse = ListVideoLibrariesEndpointListVideoLibrariesSuccess | ListVideoLibrariesEndpointListVideoLibrariesError;
export type ListVideoLibrariesEndpointListVideoLibrariesFailure = OperationFailure<typeof ListVideoLibrariesEndpointListVideoLibrariesErrorSchemas>;

const listVideoLibrariesEndpointListVideoLibrariesOperation: OperationDescriptor<typeof ListVideoLibrariesEndpointListVideoLibrariesSuccessSchemas, typeof ListVideoLibrariesEndpointListVideoLibrariesErrorSchemas> = {
    name: "listVideoLibrariesEndpointListVideoLibraries",
    method: "GET",
    path: "/videolibrary",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ListVideoLibrariesEndpointListVideoLibrariesInput,
    success: ListVideoLibrariesEndpointListVideoLibrariesSuccessSchemas,
    error: ListVideoLibrariesEndpointListVideoLibrariesErrorSchemas,
  };
export const AddVideoLibraryEndpointAddVideoLibraryInput = Schema.Struct({
    body: Schemas.VideoLibraryCreateModel
  });

export type AddVideoLibraryEndpointAddVideoLibraryInput = SchemaType<typeof AddVideoLibraryEndpointAddVideoLibraryInput>;

export const AddVideoLibraryEndpointAddVideoLibraryResponseStatus201 = Schemas.VideoLibraryModel;
export const AddVideoLibraryEndpointAddVideoLibraryResponseStatus400 = Schemas.ApiErrorData;
export const AddVideoLibraryEndpointAddVideoLibraryResponseStatus401 = Schema.Unknown;
export const AddVideoLibraryEndpointAddVideoLibraryResponseStatus500 = Schema.Unknown;
const AddVideoLibraryEndpointAddVideoLibrarySuccessSchemas = {
    "201": { schema: AddVideoLibraryEndpointAddVideoLibraryResponseStatus201, kind: "json" },
  } as const;
const AddVideoLibraryEndpointAddVideoLibraryErrorSchemas = {
    "400": { schema: AddVideoLibraryEndpointAddVideoLibraryResponseStatus400, kind: "json" },
    "401": { schema: AddVideoLibraryEndpointAddVideoLibraryResponseStatus401, kind: "empty" },
    "500": { schema: AddVideoLibraryEndpointAddVideoLibraryResponseStatus500, kind: "empty" },
  } as const;

export type AddVideoLibraryEndpointAddVideoLibrarySuccess = ResponseUnion<typeof AddVideoLibraryEndpointAddVideoLibrarySuccessSchemas>;
export type AddVideoLibraryEndpointAddVideoLibraryError = ResponseUnion<typeof AddVideoLibraryEndpointAddVideoLibraryErrorSchemas>;
export type AddVideoLibraryEndpointAddVideoLibraryResponse = AddVideoLibraryEndpointAddVideoLibrarySuccess | AddVideoLibraryEndpointAddVideoLibraryError;
export type AddVideoLibraryEndpointAddVideoLibraryFailure = OperationFailure<typeof AddVideoLibraryEndpointAddVideoLibraryErrorSchemas>;

const addVideoLibraryEndpointAddVideoLibraryOperation: OperationDescriptor<typeof AddVideoLibraryEndpointAddVideoLibrarySuccessSchemas, typeof AddVideoLibraryEndpointAddVideoLibraryErrorSchemas> = {
    name: "addVideoLibraryEndpointAddVideoLibrary",
    method: "POST",
    path: "/videolibrary",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: AddVideoLibraryEndpointAddVideoLibraryInput,
    contentType: "application/json",
    success: AddVideoLibraryEndpointAddVideoLibrarySuccessSchemas,
    error: AddVideoLibraryEndpointAddVideoLibraryErrorSchemas,
  };
export const AddWatermarkEndpointAddWatermarkInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type AddWatermarkEndpointAddWatermarkInput = SchemaType<typeof AddWatermarkEndpointAddWatermarkInput>;

export const AddWatermarkEndpointAddWatermarkResponseStatus204 = Schema.Undefined;
export const AddWatermarkEndpointAddWatermarkResponseStatus401 = Schema.Unknown;
export const AddWatermarkEndpointAddWatermarkResponseStatus404 = Schema.Unknown;
export const AddWatermarkEndpointAddWatermarkResponseStatus413 = Schema.Unknown;
export const AddWatermarkEndpointAddWatermarkResponseStatus500 = Schema.Unknown;
const AddWatermarkEndpointAddWatermarkSuccessSchemas = {
    "204": { schema: AddWatermarkEndpointAddWatermarkResponseStatus204, kind: "empty" },
  } as const;
const AddWatermarkEndpointAddWatermarkErrorSchemas = {
    "401": { schema: AddWatermarkEndpointAddWatermarkResponseStatus401, kind: "empty" },
    "404": { schema: AddWatermarkEndpointAddWatermarkResponseStatus404, kind: "empty" },
    "413": { schema: AddWatermarkEndpointAddWatermarkResponseStatus413, kind: "empty" },
    "500": { schema: AddWatermarkEndpointAddWatermarkResponseStatus500, kind: "empty" },
  } as const;

export type AddWatermarkEndpointAddWatermarkSuccess = ResponseUnion<typeof AddWatermarkEndpointAddWatermarkSuccessSchemas>;
export type AddWatermarkEndpointAddWatermarkError = ResponseUnion<typeof AddWatermarkEndpointAddWatermarkErrorSchemas>;
export type AddWatermarkEndpointAddWatermarkResponse = AddWatermarkEndpointAddWatermarkSuccess | AddWatermarkEndpointAddWatermarkError;
export type AddWatermarkEndpointAddWatermarkFailure = OperationFailure<typeof AddWatermarkEndpointAddWatermarkErrorSchemas>;

const addWatermarkEndpointAddWatermarkOperation: OperationDescriptor<typeof AddWatermarkEndpointAddWatermarkSuccessSchemas, typeof AddWatermarkEndpointAddWatermarkErrorSchemas> = {
    name: "addWatermarkEndpointAddWatermark",
    method: "PUT",
    path: "/videolibrary/{id}/watermark",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: AddWatermarkEndpointAddWatermarkInput,
    success: AddWatermarkEndpointAddWatermarkSuccessSchemas,
    error: AddWatermarkEndpointAddWatermarkErrorSchemas,
  };
export const DeleteWatermarkEndpointDeleteWatermarkInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type DeleteWatermarkEndpointDeleteWatermarkInput = SchemaType<typeof DeleteWatermarkEndpointDeleteWatermarkInput>;

export const DeleteWatermarkEndpointDeleteWatermarkResponseStatus204 = Schema.Undefined;
export const DeleteWatermarkEndpointDeleteWatermarkResponseStatus401 = Schema.Unknown;
export const DeleteWatermarkEndpointDeleteWatermarkResponseStatus404 = Schema.Unknown;
export const DeleteWatermarkEndpointDeleteWatermarkResponseStatus500 = Schema.Unknown;
const DeleteWatermarkEndpointDeleteWatermarkSuccessSchemas = {
    "204": { schema: DeleteWatermarkEndpointDeleteWatermarkResponseStatus204, kind: "empty" },
  } as const;
const DeleteWatermarkEndpointDeleteWatermarkErrorSchemas = {
    "401": { schema: DeleteWatermarkEndpointDeleteWatermarkResponseStatus401, kind: "empty" },
    "404": { schema: DeleteWatermarkEndpointDeleteWatermarkResponseStatus404, kind: "empty" },
    "500": { schema: DeleteWatermarkEndpointDeleteWatermarkResponseStatus500, kind: "empty" },
  } as const;

export type DeleteWatermarkEndpointDeleteWatermarkSuccess = ResponseUnion<typeof DeleteWatermarkEndpointDeleteWatermarkSuccessSchemas>;
export type DeleteWatermarkEndpointDeleteWatermarkError = ResponseUnion<typeof DeleteWatermarkEndpointDeleteWatermarkErrorSchemas>;
export type DeleteWatermarkEndpointDeleteWatermarkResponse = DeleteWatermarkEndpointDeleteWatermarkSuccess | DeleteWatermarkEndpointDeleteWatermarkError;
export type DeleteWatermarkEndpointDeleteWatermarkFailure = OperationFailure<typeof DeleteWatermarkEndpointDeleteWatermarkErrorSchemas>;

const deleteWatermarkEndpointDeleteWatermarkOperation: OperationDescriptor<typeof DeleteWatermarkEndpointDeleteWatermarkSuccessSchemas, typeof DeleteWatermarkEndpointDeleteWatermarkErrorSchemas> = {
    name: "deleteWatermarkEndpointDeleteWatermark",
    method: "DELETE",
    path: "/videolibrary/{id}/watermark",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeleteWatermarkEndpointDeleteWatermarkInput,
    success: DeleteWatermarkEndpointDeleteWatermarkSuccessSchemas,
    error: DeleteWatermarkEndpointDeleteWatermarkErrorSchemas,
  };
export const GetVideoLibraryEndpointGetVideoLibraryInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type GetVideoLibraryEndpointGetVideoLibraryInput = SchemaType<typeof GetVideoLibraryEndpointGetVideoLibraryInput>;

export const GetVideoLibraryEndpointGetVideoLibraryResponseStatus200 = Schemas.VideoLibraryModel;
export const GetVideoLibraryEndpointGetVideoLibraryResponseStatus401 = Schemas.ApiErrorData;
export const GetVideoLibraryEndpointGetVideoLibraryResponseStatus403 = Schemas.ApiErrorData;
export const GetVideoLibraryEndpointGetVideoLibraryResponseStatus404 = Schemas.ApiErrorData;
export const GetVideoLibraryEndpointGetVideoLibraryResponseStatus500 = Schema.Unknown;
const GetVideoLibraryEndpointGetVideoLibrarySuccessSchemas = {
    "200": { schema: GetVideoLibraryEndpointGetVideoLibraryResponseStatus200, kind: "json" },
  } as const;
const GetVideoLibraryEndpointGetVideoLibraryErrorSchemas = {
    "401": { schema: GetVideoLibraryEndpointGetVideoLibraryResponseStatus401, kind: "json" },
    "403": { schema: GetVideoLibraryEndpointGetVideoLibraryResponseStatus403, kind: "json" },
    "404": { schema: GetVideoLibraryEndpointGetVideoLibraryResponseStatus404, kind: "json" },
    "500": { schema: GetVideoLibraryEndpointGetVideoLibraryResponseStatus500, kind: "empty" },
  } as const;

export type GetVideoLibraryEndpointGetVideoLibrarySuccess = ResponseUnion<typeof GetVideoLibraryEndpointGetVideoLibrarySuccessSchemas>;
export type GetVideoLibraryEndpointGetVideoLibraryError = ResponseUnion<typeof GetVideoLibraryEndpointGetVideoLibraryErrorSchemas>;
export type GetVideoLibraryEndpointGetVideoLibraryResponse = GetVideoLibraryEndpointGetVideoLibrarySuccess | GetVideoLibraryEndpointGetVideoLibraryError;
export type GetVideoLibraryEndpointGetVideoLibraryFailure = OperationFailure<typeof GetVideoLibraryEndpointGetVideoLibraryErrorSchemas>;

const getVideoLibraryEndpointGetVideoLibraryOperation: OperationDescriptor<typeof GetVideoLibraryEndpointGetVideoLibrarySuccessSchemas, typeof GetVideoLibraryEndpointGetVideoLibraryErrorSchemas> = {
    name: "getVideoLibraryEndpointGetVideoLibrary",
    method: "GET",
    path: "/videolibrary/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetVideoLibraryEndpointGetVideoLibraryInput,
    success: GetVideoLibraryEndpointGetVideoLibrarySuccessSchemas,
    error: GetVideoLibraryEndpointGetVideoLibraryErrorSchemas,
  };
export const UpdateVideoLibraryEndpointUpdateVideoLibraryInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.VideoLibraryUpdateModel
  });

export type UpdateVideoLibraryEndpointUpdateVideoLibraryInput = SchemaType<typeof UpdateVideoLibraryEndpointUpdateVideoLibraryInput>;

export const UpdateVideoLibraryEndpointUpdateVideoLibraryResponseStatus200 = Schemas.VideoLibraryModel;
export const UpdateVideoLibraryEndpointUpdateVideoLibraryResponseStatus400 = Schemas.ApiErrorData;
export const UpdateVideoLibraryEndpointUpdateVideoLibraryResponseStatus401 = Schema.Unknown;
export const UpdateVideoLibraryEndpointUpdateVideoLibraryResponseStatus404 = Schema.Unknown;
export const UpdateVideoLibraryEndpointUpdateVideoLibraryResponseStatus500 = Schema.Unknown;
const UpdateVideoLibraryEndpointUpdateVideoLibrarySuccessSchemas = {
    "200": { schema: UpdateVideoLibraryEndpointUpdateVideoLibraryResponseStatus200, kind: "json" },
  } as const;
const UpdateVideoLibraryEndpointUpdateVideoLibraryErrorSchemas = {
    "400": { schema: UpdateVideoLibraryEndpointUpdateVideoLibraryResponseStatus400, kind: "json" },
    "401": { schema: UpdateVideoLibraryEndpointUpdateVideoLibraryResponseStatus401, kind: "empty" },
    "404": { schema: UpdateVideoLibraryEndpointUpdateVideoLibraryResponseStatus404, kind: "empty" },
    "500": { schema: UpdateVideoLibraryEndpointUpdateVideoLibraryResponseStatus500, kind: "empty" },
  } as const;

export type UpdateVideoLibraryEndpointUpdateVideoLibrarySuccess = ResponseUnion<typeof UpdateVideoLibraryEndpointUpdateVideoLibrarySuccessSchemas>;
export type UpdateVideoLibraryEndpointUpdateVideoLibraryError = ResponseUnion<typeof UpdateVideoLibraryEndpointUpdateVideoLibraryErrorSchemas>;
export type UpdateVideoLibraryEndpointUpdateVideoLibraryResponse = UpdateVideoLibraryEndpointUpdateVideoLibrarySuccess | UpdateVideoLibraryEndpointUpdateVideoLibraryError;
export type UpdateVideoLibraryEndpointUpdateVideoLibraryFailure = OperationFailure<typeof UpdateVideoLibraryEndpointUpdateVideoLibraryErrorSchemas>;

const updateVideoLibraryEndpointUpdateVideoLibraryOperation: OperationDescriptor<typeof UpdateVideoLibraryEndpointUpdateVideoLibrarySuccessSchemas, typeof UpdateVideoLibraryEndpointUpdateVideoLibraryErrorSchemas> = {
    name: "updateVideoLibraryEndpointUpdateVideoLibrary",
    method: "POST",
    path: "/videolibrary/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: UpdateVideoLibraryEndpointUpdateVideoLibraryInput,
    contentType: "application/json",
    success: UpdateVideoLibraryEndpointUpdateVideoLibrarySuccessSchemas,
    error: UpdateVideoLibraryEndpointUpdateVideoLibraryErrorSchemas,
  };
export const DeleteVideoLibraryEndpointDeleteVideoLibraryInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type DeleteVideoLibraryEndpointDeleteVideoLibraryInput = SchemaType<typeof DeleteVideoLibraryEndpointDeleteVideoLibraryInput>;

export const DeleteVideoLibraryEndpointDeleteVideoLibraryResponseStatus204 = Schema.Undefined;
export const DeleteVideoLibraryEndpointDeleteVideoLibraryResponseStatus400 = Schemas.ApiErrorData;
export const DeleteVideoLibraryEndpointDeleteVideoLibraryResponseStatus401 = Schema.Unknown;
export const DeleteVideoLibraryEndpointDeleteVideoLibraryResponseStatus404 = Schema.Unknown;
export const DeleteVideoLibraryEndpointDeleteVideoLibraryResponseStatus500 = Schema.Unknown;
const DeleteVideoLibraryEndpointDeleteVideoLibrarySuccessSchemas = {
    "204": { schema: DeleteVideoLibraryEndpointDeleteVideoLibraryResponseStatus204, kind: "empty" },
  } as const;
const DeleteVideoLibraryEndpointDeleteVideoLibraryErrorSchemas = {
    "400": { schema: DeleteVideoLibraryEndpointDeleteVideoLibraryResponseStatus400, kind: "json" },
    "401": { schema: DeleteVideoLibraryEndpointDeleteVideoLibraryResponseStatus401, kind: "empty" },
    "404": { schema: DeleteVideoLibraryEndpointDeleteVideoLibraryResponseStatus404, kind: "empty" },
    "500": { schema: DeleteVideoLibraryEndpointDeleteVideoLibraryResponseStatus500, kind: "empty" },
  } as const;

export type DeleteVideoLibraryEndpointDeleteVideoLibrarySuccess = ResponseUnion<typeof DeleteVideoLibraryEndpointDeleteVideoLibrarySuccessSchemas>;
export type DeleteVideoLibraryEndpointDeleteVideoLibraryError = ResponseUnion<typeof DeleteVideoLibraryEndpointDeleteVideoLibraryErrorSchemas>;
export type DeleteVideoLibraryEndpointDeleteVideoLibraryResponse = DeleteVideoLibraryEndpointDeleteVideoLibrarySuccess | DeleteVideoLibraryEndpointDeleteVideoLibraryError;
export type DeleteVideoLibraryEndpointDeleteVideoLibraryFailure = OperationFailure<typeof DeleteVideoLibraryEndpointDeleteVideoLibraryErrorSchemas>;

const deleteVideoLibraryEndpointDeleteVideoLibraryOperation: OperationDescriptor<typeof DeleteVideoLibraryEndpointDeleteVideoLibrarySuccessSchemas, typeof DeleteVideoLibraryEndpointDeleteVideoLibraryErrorSchemas> = {
    name: "deleteVideoLibraryEndpointDeleteVideoLibrary",
    method: "DELETE",
    path: "/videolibrary/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeleteVideoLibraryEndpointDeleteVideoLibraryInput,
    success: DeleteVideoLibraryEndpointDeleteVideoLibrarySuccessSchemas,
    error: DeleteVideoLibraryEndpointDeleteVideoLibraryErrorSchemas,
  };
export const GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesResponseStatus200 = Schema.Array(Schemas.VideoLibraryLanguage);
export const GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesResponseStatus401 = Schema.Unknown;
export const GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesResponseStatus500 = Schema.Unknown;
const GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesSuccessSchemas = {
    "200": { schema: GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesResponseStatus200, kind: "json" },
  } as const;
const GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesErrorSchemas = {
    "401": { schema: GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesResponseStatus401, kind: "empty" },
    "500": { schema: GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesResponseStatus500, kind: "empty" },
  } as const;

export type GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesSuccess = ResponseUnion<typeof GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesSuccessSchemas>;
export type GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesError = ResponseUnion<typeof GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesErrorSchemas>;
export type GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesResponse = GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesSuccess | GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesError;
export type GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesFailure = OperationFailure<typeof GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesErrorSchemas>;

const getVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesOperation: OperationDescriptor<typeof GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesSuccessSchemas, typeof GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesErrorSchemas> = {
    name: "getVideoLibraryLanguagesEndpointGetVideoLibraryLanguages",
    method: "GET",
    path: "/videolibrary/languages",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["AccessKey"],
    securityAlternatives: [securitySchemes["AccessKey"], securitySchemes["bearer"]],
    success: GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesSuccessSchemas,
    error: GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesErrorSchemas,
  };
export const RemoveAllowedReferrerEndpointRemoveAllowedReferrerInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.RemoveAllowedReferrerRequestModel
  });

export type RemoveAllowedReferrerEndpointRemoveAllowedReferrerInput = SchemaType<typeof RemoveAllowedReferrerEndpointRemoveAllowedReferrerInput>;

export const RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponseStatus200 = Schema.Undefined;
export const RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponseStatus401 = Schema.Unknown;
export const RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponseStatus404 = Schema.Unknown;
export const RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponseStatus500 = Schema.Unknown;
const RemoveAllowedReferrerEndpointRemoveAllowedReferrerSuccessSchemas = {
    "200": { schema: RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponseStatus200, kind: "empty" },
  } as const;
const RemoveAllowedReferrerEndpointRemoveAllowedReferrerErrorSchemas = {
    "400": { schema: RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponseStatus400, kind: "json" },
    "401": { schema: RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponseStatus401, kind: "empty" },
    "404": { schema: RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponseStatus404, kind: "empty" },
    "500": { schema: RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponseStatus500, kind: "empty" },
  } as const;

export type RemoveAllowedReferrerEndpointRemoveAllowedReferrerSuccess = ResponseUnion<typeof RemoveAllowedReferrerEndpointRemoveAllowedReferrerSuccessSchemas>;
export type RemoveAllowedReferrerEndpointRemoveAllowedReferrerError = ResponseUnion<typeof RemoveAllowedReferrerEndpointRemoveAllowedReferrerErrorSchemas>;
export type RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponse = RemoveAllowedReferrerEndpointRemoveAllowedReferrerSuccess | RemoveAllowedReferrerEndpointRemoveAllowedReferrerError;
export type RemoveAllowedReferrerEndpointRemoveAllowedReferrerFailure = OperationFailure<typeof RemoveAllowedReferrerEndpointRemoveAllowedReferrerErrorSchemas>;

const removeAllowedReferrerEndpointRemoveAllowedReferrerOperation: OperationDescriptor<typeof RemoveAllowedReferrerEndpointRemoveAllowedReferrerSuccessSchemas, typeof RemoveAllowedReferrerEndpointRemoveAllowedReferrerErrorSchemas> = {
    name: "removeAllowedReferrerEndpointRemoveAllowedReferrer",
    method: "POST",
    path: "/videolibrary/{id}/removeAllowedReferrer",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: RemoveAllowedReferrerEndpointRemoveAllowedReferrerInput,
    contentType: "application/json",
    success: RemoveAllowedReferrerEndpointRemoveAllowedReferrerSuccessSchemas,
    error: RemoveAllowedReferrerEndpointRemoveAllowedReferrerErrorSchemas,
  };
export const RemoveBlockedReferrerEndpointRemoveBlockedReferrerInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.RemoveBlockedReferrerRequestModel
  });

export type RemoveBlockedReferrerEndpointRemoveBlockedReferrerInput = SchemaType<typeof RemoveBlockedReferrerEndpointRemoveBlockedReferrerInput>;

export const RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponseStatus200 = Schema.Undefined;
export const RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponseStatus401 = Schema.Unknown;
export const RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponseStatus404 = Schema.Unknown;
export const RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponseStatus500 = Schema.Unknown;
const RemoveBlockedReferrerEndpointRemoveBlockedReferrerSuccessSchemas = {
    "200": { schema: RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponseStatus200, kind: "empty" },
  } as const;
const RemoveBlockedReferrerEndpointRemoveBlockedReferrerErrorSchemas = {
    "400": { schema: RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponseStatus400, kind: "json" },
    "401": { schema: RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponseStatus401, kind: "empty" },
    "404": { schema: RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponseStatus404, kind: "empty" },
    "500": { schema: RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponseStatus500, kind: "empty" },
  } as const;

export type RemoveBlockedReferrerEndpointRemoveBlockedReferrerSuccess = ResponseUnion<typeof RemoveBlockedReferrerEndpointRemoveBlockedReferrerSuccessSchemas>;
export type RemoveBlockedReferrerEndpointRemoveBlockedReferrerError = ResponseUnion<typeof RemoveBlockedReferrerEndpointRemoveBlockedReferrerErrorSchemas>;
export type RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponse = RemoveBlockedReferrerEndpointRemoveBlockedReferrerSuccess | RemoveBlockedReferrerEndpointRemoveBlockedReferrerError;
export type RemoveBlockedReferrerEndpointRemoveBlockedReferrerFailure = OperationFailure<typeof RemoveBlockedReferrerEndpointRemoveBlockedReferrerErrorSchemas>;

const removeBlockedReferrerEndpointRemoveBlockedReferrerOperation: OperationDescriptor<typeof RemoveBlockedReferrerEndpointRemoveBlockedReferrerSuccessSchemas, typeof RemoveBlockedReferrerEndpointRemoveBlockedReferrerErrorSchemas> = {
    name: "removeBlockedReferrerEndpointRemoveBlockedReferrer",
    method: "POST",
    path: "/videolibrary/{id}/removeBlockedReferrer",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: RemoveBlockedReferrerEndpointRemoveBlockedReferrerInput,
    contentType: "application/json",
    success: RemoveBlockedReferrerEndpointRemoveBlockedReferrerSuccessSchemas,
    error: RemoveBlockedReferrerEndpointRemoveBlockedReferrerErrorSchemas,
  };
export const ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyInput = SchemaType<typeof ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyInput>;

export const ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyResponseStatus204 = Schema.Undefined;
export const ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyResponseStatus401 = Schema.Unknown;
export const ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyResponseStatus404 = Schema.Unknown;
export const ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyResponseStatus500 = Schema.Unknown;
const ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeySuccessSchemas = {
    "204": { schema: ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyResponseStatus204, kind: "empty" },
  } as const;
const ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyErrorSchemas = {
    "401": { schema: ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyResponseStatus401, kind: "empty" },
    "404": { schema: ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyResponseStatus404, kind: "empty" },
    "500": { schema: ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyResponseStatus500, kind: "empty" },
  } as const;

export type ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeySuccess = ResponseUnion<typeof ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeySuccessSchemas>;
export type ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyError = ResponseUnion<typeof ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyErrorSchemas>;
export type ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyResponse = ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeySuccess | ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyError;
export type ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyFailure = OperationFailure<typeof ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyErrorSchemas>;

const resetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyOperation: OperationDescriptor<typeof ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeySuccessSchemas, typeof ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyErrorSchemas> = {
    name: "resetVideoLibraryApiKeyEndpointResetVideoLibraryApiKey",
    method: "POST",
    path: "/videolibrary/{id}/resetApiKey",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyInput,
    success: ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeySuccessSchemas,
    error: ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyErrorSchemas,
  };
export const ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyInput = SchemaType<typeof ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyInput>;

export const ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyResponseStatus204 = Schema.Undefined;
export const ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyResponseStatus401 = Schema.Unknown;
export const ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyResponseStatus404 = Schema.Unknown;
export const ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyResponseStatus500 = Schema.Unknown;
const ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeySuccessSchemas = {
    "204": { schema: ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyResponseStatus204, kind: "empty" },
  } as const;
const ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyErrorSchemas = {
    "401": { schema: ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyResponseStatus401, kind: "empty" },
    "404": { schema: ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyResponseStatus404, kind: "empty" },
    "500": { schema: ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyResponseStatus500, kind: "empty" },
  } as const;

export type ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeySuccess = ResponseUnion<typeof ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeySuccessSchemas>;
export type ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyError = ResponseUnion<typeof ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyErrorSchemas>;
export type ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyResponse = ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeySuccess | ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyError;
export type ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyFailure = OperationFailure<typeof ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyErrorSchemas>;

const resetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyOperation: OperationDescriptor<typeof ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeySuccessSchemas, typeof ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyErrorSchemas> = {
    name: "resetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKey",
    method: "POST",
    path: "/videolibrary/{id}/resetReadOnlyApiKey",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyInput,
    success: ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeySuccessSchemas,
    error: ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyErrorSchemas,
  };
export const ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretInput = SchemaType<typeof ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretInput>;

export const ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponseStatus204 = Schema.Undefined;
export const ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponseStatus401 = Schemas.ApiErrorData;
export const ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponseStatus403 = Schemas.ApiErrorData;
export const ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponseStatus404 = Schemas.ApiErrorData;
export const ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponseStatus500 = Schema.Unknown;
const ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretSuccessSchemas = {
    "204": { schema: ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponseStatus204, kind: "empty" },
  } as const;
const ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretErrorSchemas = {
    "401": { schema: ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponseStatus401, kind: "json" },
    "403": { schema: ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponseStatus403, kind: "json" },
    "404": { schema: ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponseStatus404, kind: "json" },
    "500": { schema: ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponseStatus500, kind: "empty" },
  } as const;

export type ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretSuccess = ResponseUnion<typeof ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretSuccessSchemas>;
export type ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretError = ResponseUnion<typeof ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretErrorSchemas>;
export type ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponse = ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretSuccess | ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretError;
export type ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretFailure = OperationFailure<typeof ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretErrorSchemas>;

const resetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretOperation: OperationDescriptor<typeof ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretSuccessSchemas, typeof ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretErrorSchemas> = {
    name: "resetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecret",
    method: "POST",
    path: "/videolibrary/{id}/resetWebhookSigningSecret",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretInput,
    success: ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretSuccessSchemas,
    error: ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretErrorSchemas,
  };
export const GetTranscribingStatisticsEndpointStatisticsInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      dateFrom: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      dateTo: Schema.optional(Schema.NullOr(Schemas.DateTimeZ))
    }))
  });

export type GetTranscribingStatisticsEndpointStatisticsInput = SchemaType<typeof GetTranscribingStatisticsEndpointStatisticsInput>;

export const GetTranscribingStatisticsEndpointStatisticsResponseStatus200 = Schemas.VideoLibraryTranscriptionStatisticsModel;
export const GetTranscribingStatisticsEndpointStatisticsResponseStatus401 = Schema.Unknown;
export const GetTranscribingStatisticsEndpointStatisticsResponseStatus404 = Schema.Unknown;
export const GetTranscribingStatisticsEndpointStatisticsResponseStatus500 = Schema.Unknown;
const GetTranscribingStatisticsEndpointStatisticsSuccessSchemas = {
    "200": { schema: GetTranscribingStatisticsEndpointStatisticsResponseStatus200, kind: "json" },
  } as const;
const GetTranscribingStatisticsEndpointStatisticsErrorSchemas = {
    "401": { schema: GetTranscribingStatisticsEndpointStatisticsResponseStatus401, kind: "empty" },
    "404": { schema: GetTranscribingStatisticsEndpointStatisticsResponseStatus404, kind: "empty" },
    "500": { schema: GetTranscribingStatisticsEndpointStatisticsResponseStatus500, kind: "empty" },
  } as const;

export type GetTranscribingStatisticsEndpointStatisticsSuccess = ResponseUnion<typeof GetTranscribingStatisticsEndpointStatisticsSuccessSchemas>;
export type GetTranscribingStatisticsEndpointStatisticsError = ResponseUnion<typeof GetTranscribingStatisticsEndpointStatisticsErrorSchemas>;
export type GetTranscribingStatisticsEndpointStatisticsResponse = GetTranscribingStatisticsEndpointStatisticsSuccess | GetTranscribingStatisticsEndpointStatisticsError;
export type GetTranscribingStatisticsEndpointStatisticsFailure = OperationFailure<typeof GetTranscribingStatisticsEndpointStatisticsErrorSchemas>;

const getTranscribingStatisticsEndpointStatisticsOperation: OperationDescriptor<typeof GetTranscribingStatisticsEndpointStatisticsSuccessSchemas, typeof GetTranscribingStatisticsEndpointStatisticsErrorSchemas> = {
    name: "getTranscribingStatisticsEndpointStatistics",
    method: "GET",
    path: "/videolibrary/{id}/transcribing/statistics",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetTranscribingStatisticsEndpointStatisticsInput,
    success: GetTranscribingStatisticsEndpointStatisticsSuccessSchemas,
    error: GetTranscribingStatisticsEndpointStatisticsErrorSchemas,
  };
export const AddLiveThumbnailEndpointAddThumbnailInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type AddLiveThumbnailEndpointAddThumbnailInput = SchemaType<typeof AddLiveThumbnailEndpointAddThumbnailInput>;

export const AddLiveThumbnailEndpointAddThumbnailResponseStatus204 = Schema.Undefined;
export const AddLiveThumbnailEndpointAddThumbnailResponseStatus400 = Schema.Unknown;
export const AddLiveThumbnailEndpointAddThumbnailResponseStatus401 = Schema.Unknown;
export const AddLiveThumbnailEndpointAddThumbnailResponseStatus404 = Schema.Unknown;
export const AddLiveThumbnailEndpointAddThumbnailResponseStatus413 = Schema.Unknown;
export const AddLiveThumbnailEndpointAddThumbnailResponseStatus500 = Schema.Unknown;
const AddLiveThumbnailEndpointAddThumbnailSuccessSchemas = {
    "204": { schema: AddLiveThumbnailEndpointAddThumbnailResponseStatus204, kind: "empty" },
  } as const;
const AddLiveThumbnailEndpointAddThumbnailErrorSchemas = {
    "400": { schema: AddLiveThumbnailEndpointAddThumbnailResponseStatus400, kind: "empty" },
    "401": { schema: AddLiveThumbnailEndpointAddThumbnailResponseStatus401, kind: "empty" },
    "404": { schema: AddLiveThumbnailEndpointAddThumbnailResponseStatus404, kind: "empty" },
    "413": { schema: AddLiveThumbnailEndpointAddThumbnailResponseStatus413, kind: "empty" },
    "500": { schema: AddLiveThumbnailEndpointAddThumbnailResponseStatus500, kind: "empty" },
  } as const;

export type AddLiveThumbnailEndpointAddThumbnailSuccess = ResponseUnion<typeof AddLiveThumbnailEndpointAddThumbnailSuccessSchemas>;
export type AddLiveThumbnailEndpointAddThumbnailError = ResponseUnion<typeof AddLiveThumbnailEndpointAddThumbnailErrorSchemas>;
export type AddLiveThumbnailEndpointAddThumbnailResponse = AddLiveThumbnailEndpointAddThumbnailSuccess | AddLiveThumbnailEndpointAddThumbnailError;
export type AddLiveThumbnailEndpointAddThumbnailFailure = OperationFailure<typeof AddLiveThumbnailEndpointAddThumbnailErrorSchemas>;

const addLiveThumbnailEndpointAddThumbnailOperation: OperationDescriptor<typeof AddLiveThumbnailEndpointAddThumbnailSuccessSchemas, typeof AddLiveThumbnailEndpointAddThumbnailErrorSchemas> = {
    name: "addLiveThumbnailEndpointAddThumbnail",
    method: "PUT",
    path: "/videolibrary/{id}/live/thumbnail",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: AddLiveThumbnailEndpointAddThumbnailInput,
    success: AddLiveThumbnailEndpointAddThumbnailSuccessSchemas,
    error: AddLiveThumbnailEndpointAddThumbnailErrorSchemas,
  };
export const DeleteLiveThumbnailEndpointDeleteThumbnailInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type DeleteLiveThumbnailEndpointDeleteThumbnailInput = SchemaType<typeof DeleteLiveThumbnailEndpointDeleteThumbnailInput>;

export const DeleteLiveThumbnailEndpointDeleteThumbnailResponseStatus204 = Schema.Undefined;
export const DeleteLiveThumbnailEndpointDeleteThumbnailResponseStatus401 = Schema.Unknown;
export const DeleteLiveThumbnailEndpointDeleteThumbnailResponseStatus404 = Schema.Unknown;
export const DeleteLiveThumbnailEndpointDeleteThumbnailResponseStatus500 = Schema.Unknown;
const DeleteLiveThumbnailEndpointDeleteThumbnailSuccessSchemas = {
    "204": { schema: DeleteLiveThumbnailEndpointDeleteThumbnailResponseStatus204, kind: "empty" },
  } as const;
const DeleteLiveThumbnailEndpointDeleteThumbnailErrorSchemas = {
    "401": { schema: DeleteLiveThumbnailEndpointDeleteThumbnailResponseStatus401, kind: "empty" },
    "404": { schema: DeleteLiveThumbnailEndpointDeleteThumbnailResponseStatus404, kind: "empty" },
    "500": { schema: DeleteLiveThumbnailEndpointDeleteThumbnailResponseStatus500, kind: "empty" },
  } as const;

export type DeleteLiveThumbnailEndpointDeleteThumbnailSuccess = ResponseUnion<typeof DeleteLiveThumbnailEndpointDeleteThumbnailSuccessSchemas>;
export type DeleteLiveThumbnailEndpointDeleteThumbnailError = ResponseUnion<typeof DeleteLiveThumbnailEndpointDeleteThumbnailErrorSchemas>;
export type DeleteLiveThumbnailEndpointDeleteThumbnailResponse = DeleteLiveThumbnailEndpointDeleteThumbnailSuccess | DeleteLiveThumbnailEndpointDeleteThumbnailError;
export type DeleteLiveThumbnailEndpointDeleteThumbnailFailure = OperationFailure<typeof DeleteLiveThumbnailEndpointDeleteThumbnailErrorSchemas>;

const deleteLiveThumbnailEndpointDeleteThumbnailOperation: OperationDescriptor<typeof DeleteLiveThumbnailEndpointDeleteThumbnailSuccessSchemas, typeof DeleteLiveThumbnailEndpointDeleteThumbnailErrorSchemas> = {
    name: "deleteLiveThumbnailEndpointDeleteThumbnail",
    method: "DELETE",
    path: "/videolibrary/{id}/live/thumbnail",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeleteLiveThumbnailEndpointDeleteThumbnailInput,
    success: DeleteLiveThumbnailEndpointDeleteThumbnailSuccessSchemas,
    error: DeleteLiveThumbnailEndpointDeleteThumbnailErrorSchemas,
  };
export const AddLiveWatermarkEndpointAddWatermarkInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type AddLiveWatermarkEndpointAddWatermarkInput = SchemaType<typeof AddLiveWatermarkEndpointAddWatermarkInput>;

export const AddLiveWatermarkEndpointAddWatermarkResponseStatus204 = Schema.Undefined;
export const AddLiveWatermarkEndpointAddWatermarkResponseStatus400 = Schema.Unknown;
export const AddLiveWatermarkEndpointAddWatermarkResponseStatus401 = Schema.Unknown;
export const AddLiveWatermarkEndpointAddWatermarkResponseStatus404 = Schema.Unknown;
export const AddLiveWatermarkEndpointAddWatermarkResponseStatus413 = Schema.Unknown;
export const AddLiveWatermarkEndpointAddWatermarkResponseStatus500 = Schema.Unknown;
const AddLiveWatermarkEndpointAddWatermarkSuccessSchemas = {
    "204": { schema: AddLiveWatermarkEndpointAddWatermarkResponseStatus204, kind: "empty" },
  } as const;
const AddLiveWatermarkEndpointAddWatermarkErrorSchemas = {
    "400": { schema: AddLiveWatermarkEndpointAddWatermarkResponseStatus400, kind: "empty" },
    "401": { schema: AddLiveWatermarkEndpointAddWatermarkResponseStatus401, kind: "empty" },
    "404": { schema: AddLiveWatermarkEndpointAddWatermarkResponseStatus404, kind: "empty" },
    "413": { schema: AddLiveWatermarkEndpointAddWatermarkResponseStatus413, kind: "empty" },
    "500": { schema: AddLiveWatermarkEndpointAddWatermarkResponseStatus500, kind: "empty" },
  } as const;

export type AddLiveWatermarkEndpointAddWatermarkSuccess = ResponseUnion<typeof AddLiveWatermarkEndpointAddWatermarkSuccessSchemas>;
export type AddLiveWatermarkEndpointAddWatermarkError = ResponseUnion<typeof AddLiveWatermarkEndpointAddWatermarkErrorSchemas>;
export type AddLiveWatermarkEndpointAddWatermarkResponse = AddLiveWatermarkEndpointAddWatermarkSuccess | AddLiveWatermarkEndpointAddWatermarkError;
export type AddLiveWatermarkEndpointAddWatermarkFailure = OperationFailure<typeof AddLiveWatermarkEndpointAddWatermarkErrorSchemas>;

const addLiveWatermarkEndpointAddWatermarkOperation: OperationDescriptor<typeof AddLiveWatermarkEndpointAddWatermarkSuccessSchemas, typeof AddLiveWatermarkEndpointAddWatermarkErrorSchemas> = {
    name: "addLiveWatermarkEndpointAddWatermark",
    method: "PUT",
    path: "/videolibrary/{id}/live/watermark",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: AddLiveWatermarkEndpointAddWatermarkInput,
    success: AddLiveWatermarkEndpointAddWatermarkSuccessSchemas,
    error: AddLiveWatermarkEndpointAddWatermarkErrorSchemas,
  };
export const DeleteLiveWatermarkEndpointDeleteWatermarkInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type DeleteLiveWatermarkEndpointDeleteWatermarkInput = SchemaType<typeof DeleteLiveWatermarkEndpointDeleteWatermarkInput>;

export const DeleteLiveWatermarkEndpointDeleteWatermarkResponseStatus204 = Schema.Undefined;
export const DeleteLiveWatermarkEndpointDeleteWatermarkResponseStatus401 = Schema.Unknown;
export const DeleteLiveWatermarkEndpointDeleteWatermarkResponseStatus404 = Schema.Unknown;
export const DeleteLiveWatermarkEndpointDeleteWatermarkResponseStatus500 = Schema.Unknown;
const DeleteLiveWatermarkEndpointDeleteWatermarkSuccessSchemas = {
    "204": { schema: DeleteLiveWatermarkEndpointDeleteWatermarkResponseStatus204, kind: "empty" },
  } as const;
const DeleteLiveWatermarkEndpointDeleteWatermarkErrorSchemas = {
    "401": { schema: DeleteLiveWatermarkEndpointDeleteWatermarkResponseStatus401, kind: "empty" },
    "404": { schema: DeleteLiveWatermarkEndpointDeleteWatermarkResponseStatus404, kind: "empty" },
    "500": { schema: DeleteLiveWatermarkEndpointDeleteWatermarkResponseStatus500, kind: "empty" },
  } as const;

export type DeleteLiveWatermarkEndpointDeleteWatermarkSuccess = ResponseUnion<typeof DeleteLiveWatermarkEndpointDeleteWatermarkSuccessSchemas>;
export type DeleteLiveWatermarkEndpointDeleteWatermarkError = ResponseUnion<typeof DeleteLiveWatermarkEndpointDeleteWatermarkErrorSchemas>;
export type DeleteLiveWatermarkEndpointDeleteWatermarkResponse = DeleteLiveWatermarkEndpointDeleteWatermarkSuccess | DeleteLiveWatermarkEndpointDeleteWatermarkError;
export type DeleteLiveWatermarkEndpointDeleteWatermarkFailure = OperationFailure<typeof DeleteLiveWatermarkEndpointDeleteWatermarkErrorSchemas>;

const deleteLiveWatermarkEndpointDeleteWatermarkOperation: OperationDescriptor<typeof DeleteLiveWatermarkEndpointDeleteWatermarkSuccessSchemas, typeof DeleteLiveWatermarkEndpointDeleteWatermarkErrorSchemas> = {
    name: "deleteLiveWatermarkEndpointDeleteWatermark",
    method: "DELETE",
    path: "/videolibrary/{id}/live/watermark",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeleteLiveWatermarkEndpointDeleteWatermarkInput,
    success: DeleteLiveWatermarkEndpointDeleteWatermarkSuccessSchemas,
    error: DeleteLiveWatermarkEndpointDeleteWatermarkErrorSchemas,
  };
export const ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyInput = SchemaType<typeof ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyInput>;

export const ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponseStatus204 = Schema.Undefined;
export const ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponseStatus401 = Schemas.ApiErrorData;
export const ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponseStatus403 = Schemas.ApiErrorData;
export const ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponseStatus404 = Schemas.ApiErrorData;
export const ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponseStatus500 = Schema.Unknown;
const ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeySuccessSchemas = {
    "204": { schema: ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponseStatus204, kind: "empty" },
  } as const;
const ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyErrorSchemas = {
    "401": { schema: ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponseStatus401, kind: "json" },
    "403": { schema: ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponseStatus403, kind: "json" },
    "404": { schema: ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponseStatus404, kind: "json" },
    "500": { schema: ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponseStatus500, kind: "empty" },
  } as const;

export type ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeySuccess = ResponseUnion<typeof ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeySuccessSchemas>;
export type ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyError = ResponseUnion<typeof ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyErrorSchemas>;
export type ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponse = ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeySuccess | ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyError;
export type ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyFailure = OperationFailure<typeof ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyErrorSchemas>;

const resetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyOperation: OperationDescriptor<typeof ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeySuccessSchemas, typeof ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyErrorSchemas> = {
    name: "resetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKey",
    method: "POST",
    path: "/videolibrary/{id}/live/resetAutoCreateStreamKey",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyInput,
    success: ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeySuccessSchemas,
    error: ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyErrorSchemas,
  };
export const GetDrmStatisticsEndpointStatisticsInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      dateFrom: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      dateTo: Schema.optional(Schema.NullOr(Schemas.DateTimeZ))
    }))
  });

export type GetDrmStatisticsEndpointStatisticsInput = SchemaType<typeof GetDrmStatisticsEndpointStatisticsInput>;

export const GetDrmStatisticsEndpointStatisticsResponseStatus200 = Schemas.VideoLibraryDrmStatisticsModel;
export const GetDrmStatisticsEndpointStatisticsResponseStatus401 = Schema.Unknown;
export const GetDrmStatisticsEndpointStatisticsResponseStatus404 = Schema.Unknown;
export const GetDrmStatisticsEndpointStatisticsResponseStatus500 = Schema.Unknown;
const GetDrmStatisticsEndpointStatisticsSuccessSchemas = {
    "200": { schema: GetDrmStatisticsEndpointStatisticsResponseStatus200, kind: "json" },
  } as const;
const GetDrmStatisticsEndpointStatisticsErrorSchemas = {
    "401": { schema: GetDrmStatisticsEndpointStatisticsResponseStatus401, kind: "empty" },
    "404": { schema: GetDrmStatisticsEndpointStatisticsResponseStatus404, kind: "empty" },
    "500": { schema: GetDrmStatisticsEndpointStatisticsResponseStatus500, kind: "empty" },
  } as const;

export type GetDrmStatisticsEndpointStatisticsSuccess = ResponseUnion<typeof GetDrmStatisticsEndpointStatisticsSuccessSchemas>;
export type GetDrmStatisticsEndpointStatisticsError = ResponseUnion<typeof GetDrmStatisticsEndpointStatisticsErrorSchemas>;
export type GetDrmStatisticsEndpointStatisticsResponse = GetDrmStatisticsEndpointStatisticsSuccess | GetDrmStatisticsEndpointStatisticsError;
export type GetDrmStatisticsEndpointStatisticsFailure = OperationFailure<typeof GetDrmStatisticsEndpointStatisticsErrorSchemas>;

const getDrmStatisticsEndpointStatisticsOperation: OperationDescriptor<typeof GetDrmStatisticsEndpointStatisticsSuccessSchemas, typeof GetDrmStatisticsEndpointStatisticsErrorSchemas> = {
    name: "getDrmStatisticsEndpointStatistics",
    method: "GET",
    path: "/videolibrary/{id}/drm/statistics",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetDrmStatisticsEndpointStatisticsInput,
    success: GetDrmStatisticsEndpointStatisticsSuccessSchemas,
    error: GetDrmStatisticsEndpointStatisticsErrorSchemas,
  };
export const CloseAccountEndpointCloseAccountInput = Schema.Struct({
    body: Schemas.CloseAccountRequestModel
  });

export type CloseAccountEndpointCloseAccountInput = SchemaType<typeof CloseAccountEndpointCloseAccountInput>;

export const CloseAccountEndpointCloseAccountResponseStatus200 = Schemas.CloseAccountResponseModel;
export const CloseAccountEndpointCloseAccountResponseStatus400 = Schemas.CloseAccountResponseModel;
export const CloseAccountEndpointCloseAccountResponseStatus401 = Schema.Unknown;
export const CloseAccountEndpointCloseAccountResponseStatus500 = Schema.Unknown;
const CloseAccountEndpointCloseAccountSuccessSchemas = {
    "200": { schema: CloseAccountEndpointCloseAccountResponseStatus200, kind: "json" },
  } as const;
const CloseAccountEndpointCloseAccountErrorSchemas = {
    "400": { schema: CloseAccountEndpointCloseAccountResponseStatus400, kind: "json" },
    "401": { schema: CloseAccountEndpointCloseAccountResponseStatus401, kind: "empty" },
    "500": { schema: CloseAccountEndpointCloseAccountResponseStatus500, kind: "empty" },
  } as const;

export type CloseAccountEndpointCloseAccountSuccess = ResponseUnion<typeof CloseAccountEndpointCloseAccountSuccessSchemas>;
export type CloseAccountEndpointCloseAccountError = ResponseUnion<typeof CloseAccountEndpointCloseAccountErrorSchemas>;
export type CloseAccountEndpointCloseAccountResponse = CloseAccountEndpointCloseAccountSuccess | CloseAccountEndpointCloseAccountError;
export type CloseAccountEndpointCloseAccountFailure = OperationFailure<typeof CloseAccountEndpointCloseAccountErrorSchemas>;

const closeAccountEndpointCloseAccountOperation: OperationDescriptor<typeof CloseAccountEndpointCloseAccountSuccessSchemas, typeof CloseAccountEndpointCloseAccountErrorSchemas> = {
    name: "closeAccountEndpointCloseAccount",
    method: "POST",
    path: "/user/closeaccount",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["AccessKey"],
    securityAlternatives: [securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: CloseAccountEndpointCloseAccountInput,
    contentType: "application/json",
    success: CloseAccountEndpointCloseAccountSuccessSchemas,
    error: CloseAccountEndpointCloseAccountErrorSchemas,
  };
export const GetUserAuditLogEndpointGetUserAuditLogInput = Schema.Struct({
    path: Schema.Struct({
      date: Schemas.DateTimeZ
    }),
    query: Schema.optional(Schema.Struct({
      Product: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
      ResourceType: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
      ResourceId: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
      ActorId: Schema.optional(Schema.NullOr(Schema.Array(Schema.String))),
      Order: Schema.optional(Schemas.LogOrdering),
      ContinuationToken: Schema.optional(Schema.NullOr(Schema.String)),
      Limit: Schema.optional(Schema.Number.pipe(Schema.int()))
    }))
  });

export type GetUserAuditLogEndpointGetUserAuditLogInput = SchemaType<typeof GetUserAuditLogEndpointGetUserAuditLogInput>;

export const GetUserAuditLogEndpointGetUserAuditLogResponseStatus200 = Schemas.GetUserAuditLogResponse;
export const GetUserAuditLogEndpointGetUserAuditLogResponseStatus400 = Schemas.ApiErrorData;
export const GetUserAuditLogEndpointGetUserAuditLogResponseStatus401 = Schema.Unknown;
export const GetUserAuditLogEndpointGetUserAuditLogResponseStatus500 = Schema.Unknown;
const GetUserAuditLogEndpointGetUserAuditLogSuccessSchemas = {
    "200": { schema: GetUserAuditLogEndpointGetUserAuditLogResponseStatus200, kind: "json" },
  } as const;
const GetUserAuditLogEndpointGetUserAuditLogErrorSchemas = {
    "400": { schema: GetUserAuditLogEndpointGetUserAuditLogResponseStatus400, kind: "json" },
    "401": { schema: GetUserAuditLogEndpointGetUserAuditLogResponseStatus401, kind: "empty" },
    "500": { schema: GetUserAuditLogEndpointGetUserAuditLogResponseStatus500, kind: "empty" },
  } as const;

export type GetUserAuditLogEndpointGetUserAuditLogSuccess = ResponseUnion<typeof GetUserAuditLogEndpointGetUserAuditLogSuccessSchemas>;
export type GetUserAuditLogEndpointGetUserAuditLogError = ResponseUnion<typeof GetUserAuditLogEndpointGetUserAuditLogErrorSchemas>;
export type GetUserAuditLogEndpointGetUserAuditLogResponse = GetUserAuditLogEndpointGetUserAuditLogSuccess | GetUserAuditLogEndpointGetUserAuditLogError;
export type GetUserAuditLogEndpointGetUserAuditLogFailure = OperationFailure<typeof GetUserAuditLogEndpointGetUserAuditLogErrorSchemas>;

const getUserAuditLogEndpointGetUserAuditLogOperation: OperationDescriptor<typeof GetUserAuditLogEndpointGetUserAuditLogSuccessSchemas, typeof GetUserAuditLogEndpointGetUserAuditLogErrorSchemas> = {
    name: "getUserAuditLogEndpointGetUserAuditLog",
    method: "GET",
    path: "/user/audit/{date}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetUserAuditLogEndpointGetUserAuditLogInput,
    success: GetUserAuditLogEndpointGetUserAuditLogSuccessSchemas,
    error: GetUserAuditLogEndpointGetUserAuditLogErrorSchemas,
  };
export const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      dateFrom: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      dateTo: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      hourly: Schema.optional(Schema.Boolean)
    }))
  });

export type GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsInput = SchemaType<typeof GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsInput>;

export const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus200 = Schemas.StorageZoneEgressStatisticsModel;
export const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus400 = Schemas.ApiErrorData;
export const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus401 = Schema.Unknown;
export const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus403 = Schema.Unknown;
export const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus404 = Schema.Unknown;
export const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus500 = Schema.Unknown;
const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsSuccessSchemas = {
    "200": { schema: GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus200, kind: "json" },
  } as const;
const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsErrorSchemas = {
    "400": { schema: GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus400, kind: "json" },
    "401": { schema: GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus401, kind: "empty" },
    "403": { schema: GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus403, kind: "empty" },
    "404": { schema: GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus404, kind: "empty" },
    "500": { schema: GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus500, kind: "empty" },
  } as const;

export type GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsSuccess = ResponseUnion<typeof GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsSuccessSchemas>;
export type GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsError = ResponseUnion<typeof GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsErrorSchemas>;
export type GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponse = GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsSuccess | GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsError;
export type GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsFailure = OperationFailure<typeof GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsErrorSchemas>;

const getStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsOperation: OperationDescriptor<typeof GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsSuccessSchemas, typeof GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsErrorSchemas> = {
    name: "getStoragezoneEgressStatisticsEndpointStorageZoneEgressStatistics",
    method: "GET",
    path: "/storagezone/{id}/statistics/egress",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsInput,
    success: GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsSuccessSchemas,
    error: GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsErrorSchemas,
  };
export const GetStoragezoneStatisticsEndpointStorageZoneStatisticsInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      dateFrom: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      dateTo: Schema.optional(Schema.NullOr(Schemas.DateTimeZ))
    }))
  });

export type GetStoragezoneStatisticsEndpointStorageZoneStatisticsInput = SchemaType<typeof GetStoragezoneStatisticsEndpointStorageZoneStatisticsInput>;

export const GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponseStatus200 = Schemas.StorageZoneStatisticsModel;
export const GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponseStatus401 = Schema.Unknown;
export const GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponseStatus403 = Schema.Unknown;
export const GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponseStatus404 = Schema.Unknown;
export const GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponseStatus500 = Schema.Unknown;
const GetStoragezoneStatisticsEndpointStorageZoneStatisticsSuccessSchemas = {
    "200": { schema: GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponseStatus200, kind: "json" },
  } as const;
const GetStoragezoneStatisticsEndpointStorageZoneStatisticsErrorSchemas = {
    "401": { schema: GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponseStatus401, kind: "empty" },
    "403": { schema: GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponseStatus403, kind: "empty" },
    "404": { schema: GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponseStatus404, kind: "empty" },
    "500": { schema: GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponseStatus500, kind: "empty" },
  } as const;

export type GetStoragezoneStatisticsEndpointStorageZoneStatisticsSuccess = ResponseUnion<typeof GetStoragezoneStatisticsEndpointStorageZoneStatisticsSuccessSchemas>;
export type GetStoragezoneStatisticsEndpointStorageZoneStatisticsError = ResponseUnion<typeof GetStoragezoneStatisticsEndpointStorageZoneStatisticsErrorSchemas>;
export type GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponse = GetStoragezoneStatisticsEndpointStorageZoneStatisticsSuccess | GetStoragezoneStatisticsEndpointStorageZoneStatisticsError;
export type GetStoragezoneStatisticsEndpointStorageZoneStatisticsFailure = OperationFailure<typeof GetStoragezoneStatisticsEndpointStorageZoneStatisticsErrorSchemas>;

const getStoragezoneStatisticsEndpointStorageZoneStatisticsOperation: OperationDescriptor<typeof GetStoragezoneStatisticsEndpointStorageZoneStatisticsSuccessSchemas, typeof GetStoragezoneStatisticsEndpointStorageZoneStatisticsErrorSchemas> = {
    name: "getStoragezoneStatisticsEndpointStorageZoneStatistics",
    method: "GET",
    path: "/storagezone/{id}/statistics",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetStoragezoneStatisticsEndpointStorageZoneStatisticsInput,
    success: GetStoragezoneStatisticsEndpointStorageZoneStatisticsSuccessSchemas,
    error: GetStoragezoneStatisticsEndpointStorageZoneStatisticsErrorSchemas,
  };
export const GetOptimizerStatisticsEndpointGetOptimizerStatisticsInput = Schema.Struct({
    path: Schema.Struct({
      pullZoneId: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      dateFrom: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      dateTo: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      hourly: Schema.optional(Schema.Boolean)
    }))
  });

export type GetOptimizerStatisticsEndpointGetOptimizerStatisticsInput = SchemaType<typeof GetOptimizerStatisticsEndpointGetOptimizerStatisticsInput>;

export const GetOptimizerStatisticsEndpointGetOptimizerStatisticsResponseStatus200 = Schemas.OptimizerStatisticsModel;
export const GetOptimizerStatisticsEndpointGetOptimizerStatisticsResponseStatus400 = Schemas.ApiErrorData;
export const GetOptimizerStatisticsEndpointGetOptimizerStatisticsResponseStatus401 = Schema.Unknown;
export const GetOptimizerStatisticsEndpointGetOptimizerStatisticsResponseStatus500 = Schema.Unknown;
const GetOptimizerStatisticsEndpointGetOptimizerStatisticsSuccessSchemas = {
    "200": { schema: GetOptimizerStatisticsEndpointGetOptimizerStatisticsResponseStatus200, kind: "json" },
  } as const;
const GetOptimizerStatisticsEndpointGetOptimizerStatisticsErrorSchemas = {
    "400": { schema: GetOptimizerStatisticsEndpointGetOptimizerStatisticsResponseStatus400, kind: "json" },
    "401": { schema: GetOptimizerStatisticsEndpointGetOptimizerStatisticsResponseStatus401, kind: "empty" },
    "500": { schema: GetOptimizerStatisticsEndpointGetOptimizerStatisticsResponseStatus500, kind: "empty" },
  } as const;

export type GetOptimizerStatisticsEndpointGetOptimizerStatisticsSuccess = ResponseUnion<typeof GetOptimizerStatisticsEndpointGetOptimizerStatisticsSuccessSchemas>;
export type GetOptimizerStatisticsEndpointGetOptimizerStatisticsError = ResponseUnion<typeof GetOptimizerStatisticsEndpointGetOptimizerStatisticsErrorSchemas>;
export type GetOptimizerStatisticsEndpointGetOptimizerStatisticsResponse = GetOptimizerStatisticsEndpointGetOptimizerStatisticsSuccess | GetOptimizerStatisticsEndpointGetOptimizerStatisticsError;
export type GetOptimizerStatisticsEndpointGetOptimizerStatisticsFailure = OperationFailure<typeof GetOptimizerStatisticsEndpointGetOptimizerStatisticsErrorSchemas>;

const getOptimizerStatisticsEndpointGetOptimizerStatisticsOperation: OperationDescriptor<typeof GetOptimizerStatisticsEndpointGetOptimizerStatisticsSuccessSchemas, typeof GetOptimizerStatisticsEndpointGetOptimizerStatisticsErrorSchemas> = {
    name: "getOptimizerStatisticsEndpointGetOptimizerStatistics",
    method: "GET",
    path: "/pullzone/{pullZoneId}/optimizer/statistics",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetOptimizerStatisticsEndpointGetOptimizerStatisticsInput,
    success: GetOptimizerStatisticsEndpointGetOptimizerStatisticsSuccessSchemas,
    error: GetOptimizerStatisticsEndpointGetOptimizerStatisticsErrorSchemas,
  };
export const GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsInput = Schema.Struct({
    path: Schema.Struct({
      pullZoneId: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      dateFrom: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      dateTo: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      hourly: Schema.optional(Schema.Boolean)
    }))
  });

export type GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsInput = SchemaType<typeof GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsInput>;

export const GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsResponseStatus200 = Schemas.OriginShieldConcurrencyStatisticsModel;
export const GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsResponseStatus401 = Schema.Unknown;
export const GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsResponseStatus500 = Schema.Unknown;
const GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsSuccessSchemas = {
    "200": { schema: GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsResponseStatus200, kind: "json" },
  } as const;
const GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsErrorSchemas = {
    "401": { schema: GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsResponseStatus401, kind: "empty" },
    "500": { schema: GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsResponseStatus500, kind: "empty" },
  } as const;

export type GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsSuccess = ResponseUnion<typeof GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsSuccessSchemas>;
export type GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsError = ResponseUnion<typeof GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsErrorSchemas>;
export type GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsResponse = GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsSuccess | GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsError;
export type GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsFailure = OperationFailure<typeof GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsErrorSchemas>;

const getOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsOperation: OperationDescriptor<typeof GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsSuccessSchemas, typeof GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsErrorSchemas> = {
    name: "getOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatistics",
    method: "GET",
    path: "/pullzone/{pullZoneId}/originshield/queuestatistics",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsInput,
    success: GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsSuccessSchemas,
    error: GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsErrorSchemas,
  };
export const GetSafeHopStatisticsEndpointGetSafeHopStatisticsInput = Schema.Struct({
    path: Schema.Struct({
      pullZoneId: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      dateFrom: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      dateTo: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      hourly: Schema.optional(Schema.Boolean)
    }))
  });

export type GetSafeHopStatisticsEndpointGetSafeHopStatisticsInput = SchemaType<typeof GetSafeHopStatisticsEndpointGetSafeHopStatisticsInput>;

export const GetSafeHopStatisticsEndpointGetSafeHopStatisticsResponseStatus200 = Schemas.SafeHopStatisticsModel;
export const GetSafeHopStatisticsEndpointGetSafeHopStatisticsResponseStatus401 = Schema.Unknown;
export const GetSafeHopStatisticsEndpointGetSafeHopStatisticsResponseStatus500 = Schema.Unknown;
const GetSafeHopStatisticsEndpointGetSafeHopStatisticsSuccessSchemas = {
    "200": { schema: GetSafeHopStatisticsEndpointGetSafeHopStatisticsResponseStatus200, kind: "json" },
  } as const;
const GetSafeHopStatisticsEndpointGetSafeHopStatisticsErrorSchemas = {
    "401": { schema: GetSafeHopStatisticsEndpointGetSafeHopStatisticsResponseStatus401, kind: "empty" },
    "500": { schema: GetSafeHopStatisticsEndpointGetSafeHopStatisticsResponseStatus500, kind: "empty" },
  } as const;

export type GetSafeHopStatisticsEndpointGetSafeHopStatisticsSuccess = ResponseUnion<typeof GetSafeHopStatisticsEndpointGetSafeHopStatisticsSuccessSchemas>;
export type GetSafeHopStatisticsEndpointGetSafeHopStatisticsError = ResponseUnion<typeof GetSafeHopStatisticsEndpointGetSafeHopStatisticsErrorSchemas>;
export type GetSafeHopStatisticsEndpointGetSafeHopStatisticsResponse = GetSafeHopStatisticsEndpointGetSafeHopStatisticsSuccess | GetSafeHopStatisticsEndpointGetSafeHopStatisticsError;
export type GetSafeHopStatisticsEndpointGetSafeHopStatisticsFailure = OperationFailure<typeof GetSafeHopStatisticsEndpointGetSafeHopStatisticsErrorSchemas>;

const getSafeHopStatisticsEndpointGetSafeHopStatisticsOperation: OperationDescriptor<typeof GetSafeHopStatisticsEndpointGetSafeHopStatisticsSuccessSchemas, typeof GetSafeHopStatisticsEndpointGetSafeHopStatisticsErrorSchemas> = {
    name: "getSafeHopStatisticsEndpointGetSafeHopStatistics",
    method: "GET",
    path: "/pullzone/{pullZoneId}/safehop/statistics",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetSafeHopStatisticsEndpointGetSafeHopStatisticsInput,
    success: GetSafeHopStatisticsEndpointGetSafeHopStatisticsSuccessSchemas,
    error: GetSafeHopStatisticsEndpointGetSafeHopStatisticsErrorSchemas,
  };
export const StatisticsPublicGetStatisticsInput = Schema.Struct({
    query: Schema.optional(Schema.Struct({
      dateFrom: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      dateTo: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      pullZone: Schema.optional(Schema.Number.pipe(Schema.int())),
      serverZoneId: Schema.optional(Schema.Number.pipe(Schema.int())),
      loadErrors: Schema.optional(Schema.Boolean),
      hourly: Schema.optional(Schema.Boolean),
      exactRange: Schema.optional(Schema.Boolean),
      loadOriginResponseTimes: Schema.optional(Schema.Boolean),
      loadOriginTraffic: Schema.optional(Schema.Boolean),
      loadRequestsServed: Schema.optional(Schema.Boolean),
      loadBandwidthUsed: Schema.optional(Schema.Boolean),
      loadOriginShieldBandwidth: Schema.optional(Schema.Boolean),
      loadGeographicTrafficDistribution: Schema.optional(Schema.Boolean),
      loadUserBalanceHistory: Schema.optional(Schema.Boolean)
    }))
  });

export type StatisticsPublicGetStatisticsInput = SchemaType<typeof StatisticsPublicGetStatisticsInput>;

export const StatisticsPublicGetStatisticsResponseStatus200 = Schemas.StatisticsModel;
export const StatisticsPublicGetStatisticsResponseStatus401 = Schema.Unknown;
export const StatisticsPublicGetStatisticsResponseStatus500 = Schema.Unknown;
const StatisticsPublicGetStatisticsSuccessSchemas = {
    "200": { schema: StatisticsPublicGetStatisticsResponseStatus200, kind: "json" },
  } as const;
const StatisticsPublicGetStatisticsErrorSchemas = {
    "401": { schema: StatisticsPublicGetStatisticsResponseStatus401, kind: "empty" },
    "500": { schema: StatisticsPublicGetStatisticsResponseStatus500, kind: "empty" },
  } as const;

export type StatisticsPublicGetStatisticsSuccess = ResponseUnion<typeof StatisticsPublicGetStatisticsSuccessSchemas>;
export type StatisticsPublicGetStatisticsError = ResponseUnion<typeof StatisticsPublicGetStatisticsErrorSchemas>;
export type StatisticsPublicGetStatisticsResponse = StatisticsPublicGetStatisticsSuccess | StatisticsPublicGetStatisticsError;
export type StatisticsPublicGetStatisticsFailure = OperationFailure<typeof StatisticsPublicGetStatisticsErrorSchemas>;

const statisticsPublicGetStatisticsOperation: OperationDescriptor<typeof StatisticsPublicGetStatisticsSuccessSchemas, typeof StatisticsPublicGetStatisticsErrorSchemas> = {
    name: "statisticsPublicGetStatistics",
    method: "GET",
    path: "/statistics",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: StatisticsPublicGetStatisticsInput,
    success: StatisticsPublicGetStatisticsSuccessSchemas,
    error: StatisticsPublicGetStatisticsErrorSchemas,
  };
export const SearchPublicGlobalSearchEndpointInput = Schema.Struct({
    query: Schema.optional(Schema.Struct({
      search: Schema.optional(Schema.NullOr(Schema.String)),
      from: Schema.optional(Schema.Number.pipe(Schema.int())),
      size: Schema.optional(Schema.Number.pipe(Schema.int()))
    }))
  });

export type SearchPublicGlobalSearchEndpointInput = SchemaType<typeof SearchPublicGlobalSearchEndpointInput>;

export const SearchPublicGlobalSearchEndpointResponseStatus200 = Schemas.SearchResultsModel;
export const SearchPublicGlobalSearchEndpointResponseStatus401 = Schema.Unknown;
export const SearchPublicGlobalSearchEndpointResponseStatus429 = Schema.Unknown;
export const SearchPublicGlobalSearchEndpointResponseStatus500 = Schema.Unknown;
const SearchPublicGlobalSearchEndpointSuccessSchemas = {
    "200": { schema: SearchPublicGlobalSearchEndpointResponseStatus200, kind: "json" },
  } as const;
const SearchPublicGlobalSearchEndpointErrorSchemas = {
    "401": { schema: SearchPublicGlobalSearchEndpointResponseStatus401, kind: "empty" },
    "429": { schema: SearchPublicGlobalSearchEndpointResponseStatus429, kind: "empty" },
    "500": { schema: SearchPublicGlobalSearchEndpointResponseStatus500, kind: "empty" },
  } as const;

export type SearchPublicGlobalSearchEndpointSuccess = ResponseUnion<typeof SearchPublicGlobalSearchEndpointSuccessSchemas>;
export type SearchPublicGlobalSearchEndpointError = ResponseUnion<typeof SearchPublicGlobalSearchEndpointErrorSchemas>;
export type SearchPublicGlobalSearchEndpointResponse = SearchPublicGlobalSearchEndpointSuccess | SearchPublicGlobalSearchEndpointError;
export type SearchPublicGlobalSearchEndpointFailure = OperationFailure<typeof SearchPublicGlobalSearchEndpointErrorSchemas>;

const searchPublicGlobalSearchEndpointOperation: OperationDescriptor<typeof SearchPublicGlobalSearchEndpointSuccessSchemas, typeof SearchPublicGlobalSearchEndpointErrorSchemas> = {
    name: "searchPublicGlobalSearchEndpoint",
    method: "GET",
    path: "/search",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["AccessKey"],
    securityAlternatives: [securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: SearchPublicGlobalSearchEndpointInput,
    success: SearchPublicGlobalSearchEndpointSuccessSchemas,
    error: SearchPublicGlobalSearchEndpointErrorSchemas,
  };
export const CopyScopedApiKeyEndpointCopyScopedApiKeyInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.String
    }),
    body: Schemas.CopyScopedApiKeyRequest
  });

export type CopyScopedApiKeyEndpointCopyScopedApiKeyInput = SchemaType<typeof CopyScopedApiKeyEndpointCopyScopedApiKeyInput>;

export const CopyScopedApiKeyEndpointCopyScopedApiKeyResponseStatus200 = Schemas.CreateScopedApiKeyResponse;
export const CopyScopedApiKeyEndpointCopyScopedApiKeyResponseStatus400 = Schemas.ApiErrorData;
export const CopyScopedApiKeyEndpointCopyScopedApiKeyResponseStatus401 = Schema.Unknown;
export const CopyScopedApiKeyEndpointCopyScopedApiKeyResponseStatus403 = Schemas.ApiErrorData;
export const CopyScopedApiKeyEndpointCopyScopedApiKeyResponseStatus404 = Schemas.ApiErrorData;
export const CopyScopedApiKeyEndpointCopyScopedApiKeyResponseStatus500 = Schemas.ApiErrorData;
const CopyScopedApiKeyEndpointCopyScopedApiKeySuccessSchemas = {
    "200": { schema: CopyScopedApiKeyEndpointCopyScopedApiKeyResponseStatus200, kind: "json" },
  } as const;
const CopyScopedApiKeyEndpointCopyScopedApiKeyErrorSchemas = {
    "400": { schema: CopyScopedApiKeyEndpointCopyScopedApiKeyResponseStatus400, kind: "json" },
    "401": { schema: CopyScopedApiKeyEndpointCopyScopedApiKeyResponseStatus401, kind: "empty" },
    "403": { schema: CopyScopedApiKeyEndpointCopyScopedApiKeyResponseStatus403, kind: "json" },
    "404": { schema: CopyScopedApiKeyEndpointCopyScopedApiKeyResponseStatus404, kind: "json" },
    "500": { schema: CopyScopedApiKeyEndpointCopyScopedApiKeyResponseStatus500, kind: "json" },
  } as const;

export type CopyScopedApiKeyEndpointCopyScopedApiKeySuccess = ResponseUnion<typeof CopyScopedApiKeyEndpointCopyScopedApiKeySuccessSchemas>;
export type CopyScopedApiKeyEndpointCopyScopedApiKeyError = ResponseUnion<typeof CopyScopedApiKeyEndpointCopyScopedApiKeyErrorSchemas>;
export type CopyScopedApiKeyEndpointCopyScopedApiKeyResponse = CopyScopedApiKeyEndpointCopyScopedApiKeySuccess | CopyScopedApiKeyEndpointCopyScopedApiKeyError;
export type CopyScopedApiKeyEndpointCopyScopedApiKeyFailure = OperationFailure<typeof CopyScopedApiKeyEndpointCopyScopedApiKeyErrorSchemas>;

const copyScopedApiKeyEndpointCopyScopedApiKeyOperation: OperationDescriptor<typeof CopyScopedApiKeyEndpointCopyScopedApiKeySuccessSchemas, typeof CopyScopedApiKeyEndpointCopyScopedApiKeyErrorSchemas> = {
    name: "copyScopedApiKeyEndpointCopyScopedApiKey",
    method: "POST",
    path: "/apikey/scoped/{id}/copy",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["AccessKey"],
    securityAlternatives: [securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: CopyScopedApiKeyEndpointCopyScopedApiKeyInput,
    contentType: "application/json",
    success: CopyScopedApiKeyEndpointCopyScopedApiKeySuccessSchemas,
    error: CopyScopedApiKeyEndpointCopyScopedApiKeyErrorSchemas,
  };
export const ListScopedApiKeysEndpointListScopedApiKeysInput = Schema.Struct({
    query: Schema.optional(Schema.Struct({
      page: Schema.optional(Schema.Number.pipe(Schema.int())),
      perPage: Schema.optional(Schema.Number.pipe(Schema.int()))
    }))
  });

export type ListScopedApiKeysEndpointListScopedApiKeysInput = SchemaType<typeof ListScopedApiKeysEndpointListScopedApiKeysInput>;

export const ListScopedApiKeysEndpointListScopedApiKeysResponseStatus200 = Schemas.PaginationListModelOfGetScopedApiKeyResponse;
export const ListScopedApiKeysEndpointListScopedApiKeysResponseStatus400 = Schemas.ApiErrorData;
export const ListScopedApiKeysEndpointListScopedApiKeysResponseStatus401 = Schema.Unknown;
export const ListScopedApiKeysEndpointListScopedApiKeysResponseStatus403 = Schema.Unknown;
export const ListScopedApiKeysEndpointListScopedApiKeysResponseStatus500 = Schema.Unknown;
const ListScopedApiKeysEndpointListScopedApiKeysSuccessSchemas = {
    "200": { schema: ListScopedApiKeysEndpointListScopedApiKeysResponseStatus200, kind: "json" },
  } as const;
const ListScopedApiKeysEndpointListScopedApiKeysErrorSchemas = {
    "400": { schema: ListScopedApiKeysEndpointListScopedApiKeysResponseStatus400, kind: "json" },
    "401": { schema: ListScopedApiKeysEndpointListScopedApiKeysResponseStatus401, kind: "empty" },
    "403": { schema: ListScopedApiKeysEndpointListScopedApiKeysResponseStatus403, kind: "empty" },
    "500": { schema: ListScopedApiKeysEndpointListScopedApiKeysResponseStatus500, kind: "empty" },
  } as const;

export type ListScopedApiKeysEndpointListScopedApiKeysSuccess = ResponseUnion<typeof ListScopedApiKeysEndpointListScopedApiKeysSuccessSchemas>;
export type ListScopedApiKeysEndpointListScopedApiKeysError = ResponseUnion<typeof ListScopedApiKeysEndpointListScopedApiKeysErrorSchemas>;
export type ListScopedApiKeysEndpointListScopedApiKeysResponse = ListScopedApiKeysEndpointListScopedApiKeysSuccess | ListScopedApiKeysEndpointListScopedApiKeysError;
export type ListScopedApiKeysEndpointListScopedApiKeysFailure = OperationFailure<typeof ListScopedApiKeysEndpointListScopedApiKeysErrorSchemas>;

const listScopedApiKeysEndpointListScopedApiKeysOperation: OperationDescriptor<typeof ListScopedApiKeysEndpointListScopedApiKeysSuccessSchemas, typeof ListScopedApiKeysEndpointListScopedApiKeysErrorSchemas> = {
    name: "listScopedApiKeysEndpointListScopedApiKeys",
    method: "GET",
    path: "/apikey/scoped",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["AccessKey"],
    securityAlternatives: [securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ListScopedApiKeysEndpointListScopedApiKeysInput,
    success: ListScopedApiKeysEndpointListScopedApiKeysSuccessSchemas,
    error: ListScopedApiKeysEndpointListScopedApiKeysErrorSchemas,
  };
export const CreateScopedApiKeyEndpointCreateScopedApiKeyInput = Schema.Struct({
    body: Schemas.CreateScopedApiKeyRequest
  });

export type CreateScopedApiKeyEndpointCreateScopedApiKeyInput = SchemaType<typeof CreateScopedApiKeyEndpointCreateScopedApiKeyInput>;

export const CreateScopedApiKeyEndpointCreateScopedApiKeyResponseStatus200 = Schemas.CreateScopedApiKeyResponse;
export const CreateScopedApiKeyEndpointCreateScopedApiKeyResponseStatus400 = Schemas.ApiErrorData;
export const CreateScopedApiKeyEndpointCreateScopedApiKeyResponseStatus401 = Schema.Unknown;
export const CreateScopedApiKeyEndpointCreateScopedApiKeyResponseStatus403 = Schemas.ApiErrorData;
export const CreateScopedApiKeyEndpointCreateScopedApiKeyResponseStatus500 = Schemas.ApiErrorData;
const CreateScopedApiKeyEndpointCreateScopedApiKeySuccessSchemas = {
    "200": { schema: CreateScopedApiKeyEndpointCreateScopedApiKeyResponseStatus200, kind: "json" },
  } as const;
const CreateScopedApiKeyEndpointCreateScopedApiKeyErrorSchemas = {
    "400": { schema: CreateScopedApiKeyEndpointCreateScopedApiKeyResponseStatus400, kind: "json" },
    "401": { schema: CreateScopedApiKeyEndpointCreateScopedApiKeyResponseStatus401, kind: "empty" },
    "403": { schema: CreateScopedApiKeyEndpointCreateScopedApiKeyResponseStatus403, kind: "json" },
    "500": { schema: CreateScopedApiKeyEndpointCreateScopedApiKeyResponseStatus500, kind: "json" },
  } as const;

export type CreateScopedApiKeyEndpointCreateScopedApiKeySuccess = ResponseUnion<typeof CreateScopedApiKeyEndpointCreateScopedApiKeySuccessSchemas>;
export type CreateScopedApiKeyEndpointCreateScopedApiKeyError = ResponseUnion<typeof CreateScopedApiKeyEndpointCreateScopedApiKeyErrorSchemas>;
export type CreateScopedApiKeyEndpointCreateScopedApiKeyResponse = CreateScopedApiKeyEndpointCreateScopedApiKeySuccess | CreateScopedApiKeyEndpointCreateScopedApiKeyError;
export type CreateScopedApiKeyEndpointCreateScopedApiKeyFailure = OperationFailure<typeof CreateScopedApiKeyEndpointCreateScopedApiKeyErrorSchemas>;

const createScopedApiKeyEndpointCreateScopedApiKeyOperation: OperationDescriptor<typeof CreateScopedApiKeyEndpointCreateScopedApiKeySuccessSchemas, typeof CreateScopedApiKeyEndpointCreateScopedApiKeyErrorSchemas> = {
    name: "createScopedApiKeyEndpointCreateScopedApiKey",
    method: "POST",
    path: "/apikey/scoped",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["AccessKey"],
    securityAlternatives: [securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: CreateScopedApiKeyEndpointCreateScopedApiKeyInput,
    contentType: "application/json",
    success: CreateScopedApiKeyEndpointCreateScopedApiKeySuccessSchemas,
    error: CreateScopedApiKeyEndpointCreateScopedApiKeyErrorSchemas,
  };
export const GetScopedApiKeyEndpointGetScopedApiKeyInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.String
    })
  });

export type GetScopedApiKeyEndpointGetScopedApiKeyInput = SchemaType<typeof GetScopedApiKeyEndpointGetScopedApiKeyInput>;

export const GetScopedApiKeyEndpointGetScopedApiKeyResponseStatus200 = Schemas.GetScopedApiKeyResponse;
export const GetScopedApiKeyEndpointGetScopedApiKeyResponseStatus401 = Schema.Unknown;
export const GetScopedApiKeyEndpointGetScopedApiKeyResponseStatus403 = Schema.Unknown;
export const GetScopedApiKeyEndpointGetScopedApiKeyResponseStatus404 = Schemas.ApiErrorData;
export const GetScopedApiKeyEndpointGetScopedApiKeyResponseStatus500 = Schema.Unknown;
const GetScopedApiKeyEndpointGetScopedApiKeySuccessSchemas = {
    "200": { schema: GetScopedApiKeyEndpointGetScopedApiKeyResponseStatus200, kind: "json" },
  } as const;
const GetScopedApiKeyEndpointGetScopedApiKeyErrorSchemas = {
    "401": { schema: GetScopedApiKeyEndpointGetScopedApiKeyResponseStatus401, kind: "empty" },
    "403": { schema: GetScopedApiKeyEndpointGetScopedApiKeyResponseStatus403, kind: "empty" },
    "404": { schema: GetScopedApiKeyEndpointGetScopedApiKeyResponseStatus404, kind: "json" },
    "500": { schema: GetScopedApiKeyEndpointGetScopedApiKeyResponseStatus500, kind: "empty" },
  } as const;

export type GetScopedApiKeyEndpointGetScopedApiKeySuccess = ResponseUnion<typeof GetScopedApiKeyEndpointGetScopedApiKeySuccessSchemas>;
export type GetScopedApiKeyEndpointGetScopedApiKeyError = ResponseUnion<typeof GetScopedApiKeyEndpointGetScopedApiKeyErrorSchemas>;
export type GetScopedApiKeyEndpointGetScopedApiKeyResponse = GetScopedApiKeyEndpointGetScopedApiKeySuccess | GetScopedApiKeyEndpointGetScopedApiKeyError;
export type GetScopedApiKeyEndpointGetScopedApiKeyFailure = OperationFailure<typeof GetScopedApiKeyEndpointGetScopedApiKeyErrorSchemas>;

const getScopedApiKeyEndpointGetScopedApiKeyOperation: OperationDescriptor<typeof GetScopedApiKeyEndpointGetScopedApiKeySuccessSchemas, typeof GetScopedApiKeyEndpointGetScopedApiKeyErrorSchemas> = {
    name: "getScopedApiKeyEndpointGetScopedApiKey",
    method: "GET",
    path: "/apikey/scoped/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["AccessKey"],
    securityAlternatives: [securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetScopedApiKeyEndpointGetScopedApiKeyInput,
    success: GetScopedApiKeyEndpointGetScopedApiKeySuccessSchemas,
    error: GetScopedApiKeyEndpointGetScopedApiKeyErrorSchemas,
  };
export const DeleteScopedApiKeyEndpointDeleteScopedApiKeyInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.String
    })
  });

export type DeleteScopedApiKeyEndpointDeleteScopedApiKeyInput = SchemaType<typeof DeleteScopedApiKeyEndpointDeleteScopedApiKeyInput>;

export const DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponseStatus204 = Schema.Undefined;
export const DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponseStatus401 = Schema.Unknown;
export const DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponseStatus403 = Schema.Unknown;
export const DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponseStatus404 = Schemas.ApiErrorData;
export const DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponseStatus500 = Schema.Unknown;
const DeleteScopedApiKeyEndpointDeleteScopedApiKeySuccessSchemas = {
    "204": { schema: DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponseStatus204, kind: "empty" },
  } as const;
const DeleteScopedApiKeyEndpointDeleteScopedApiKeyErrorSchemas = {
    "401": { schema: DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponseStatus401, kind: "empty" },
    "403": { schema: DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponseStatus403, kind: "empty" },
    "404": { schema: DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponseStatus404, kind: "json" },
    "500": { schema: DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponseStatus500, kind: "empty" },
  } as const;

export type DeleteScopedApiKeyEndpointDeleteScopedApiKeySuccess = ResponseUnion<typeof DeleteScopedApiKeyEndpointDeleteScopedApiKeySuccessSchemas>;
export type DeleteScopedApiKeyEndpointDeleteScopedApiKeyError = ResponseUnion<typeof DeleteScopedApiKeyEndpointDeleteScopedApiKeyErrorSchemas>;
export type DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponse = DeleteScopedApiKeyEndpointDeleteScopedApiKeySuccess | DeleteScopedApiKeyEndpointDeleteScopedApiKeyError;
export type DeleteScopedApiKeyEndpointDeleteScopedApiKeyFailure = OperationFailure<typeof DeleteScopedApiKeyEndpointDeleteScopedApiKeyErrorSchemas>;

const deleteScopedApiKeyEndpointDeleteScopedApiKeyOperation: OperationDescriptor<typeof DeleteScopedApiKeyEndpointDeleteScopedApiKeySuccessSchemas, typeof DeleteScopedApiKeyEndpointDeleteScopedApiKeyErrorSchemas> = {
    name: "deleteScopedApiKeyEndpointDeleteScopedApiKey",
    method: "DELETE",
    path: "/apikey/scoped/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["AccessKey"],
    securityAlternatives: [securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DeleteScopedApiKeyEndpointDeleteScopedApiKeyInput,
    success: DeleteScopedApiKeyEndpointDeleteScopedApiKeySuccessSchemas,
    error: DeleteScopedApiKeyEndpointDeleteScopedApiKeyErrorSchemas,
  };
export const GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsResponseStatus200 = Schema.Record({ key: Schema.String, value: Schemas.ScopedResourceTypeInfo });
export const GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsResponseStatus401 = Schema.Unknown;
export const GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsResponseStatus403 = Schema.Unknown;
export const GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsResponseStatus500 = Schema.Unknown;
const GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsSuccessSchemas = {
    "200": { schema: GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsResponseStatus200, kind: "json" },
  } as const;
const GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsErrorSchemas = {
    "401": { schema: GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsResponseStatus401, kind: "empty" },
    "403": { schema: GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsResponseStatus403, kind: "empty" },
    "500": { schema: GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsResponseStatus500, kind: "empty" },
  } as const;

export type GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsSuccess = ResponseUnion<typeof GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsSuccessSchemas>;
export type GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsError = ResponseUnion<typeof GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsErrorSchemas>;
export type GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsResponse = GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsSuccess | GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsError;
export type GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsFailure = OperationFailure<typeof GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsErrorSchemas>;

const getScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsOperation: OperationDescriptor<typeof GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsSuccessSchemas, typeof GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsErrorSchemas> = {
    name: "getScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissions",
    method: "GET",
    path: "/apikey/scoped/permissions",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["AccessKey"],
    securityAlternatives: [securitySchemes["AccessKey"], securitySchemes["bearer"]],
    success: GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsSuccessSchemas,
    error: GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsErrorSchemas,
  };
export const GetPullZoneTagsEndpointGetTagsInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type GetPullZoneTagsEndpointGetTagsInput = SchemaType<typeof GetPullZoneTagsEndpointGetTagsInput>;

export const GetPullZoneTagsEndpointGetTagsResponseStatus200 = Schema.Array(Schemas.PullZoneTagModel);
export const GetPullZoneTagsEndpointGetTagsResponseStatus401 = Schema.Unknown;
export const GetPullZoneTagsEndpointGetTagsResponseStatus404 = Schemas.ApiErrorData;
export const GetPullZoneTagsEndpointGetTagsResponseStatus500 = Schema.Unknown;
const GetPullZoneTagsEndpointGetTagsSuccessSchemas = {
    "200": { schema: GetPullZoneTagsEndpointGetTagsResponseStatus200, kind: "json" },
  } as const;
const GetPullZoneTagsEndpointGetTagsErrorSchemas = {
    "401": { schema: GetPullZoneTagsEndpointGetTagsResponseStatus401, kind: "empty" },
    "404": { schema: GetPullZoneTagsEndpointGetTagsResponseStatus404, kind: "json" },
    "500": { schema: GetPullZoneTagsEndpointGetTagsResponseStatus500, kind: "empty" },
  } as const;

export type GetPullZoneTagsEndpointGetTagsSuccess = ResponseUnion<typeof GetPullZoneTagsEndpointGetTagsSuccessSchemas>;
export type GetPullZoneTagsEndpointGetTagsError = ResponseUnion<typeof GetPullZoneTagsEndpointGetTagsErrorSchemas>;
export type GetPullZoneTagsEndpointGetTagsResponse = GetPullZoneTagsEndpointGetTagsSuccess | GetPullZoneTagsEndpointGetTagsError;
export type GetPullZoneTagsEndpointGetTagsFailure = OperationFailure<typeof GetPullZoneTagsEndpointGetTagsErrorSchemas>;

const getPullZoneTagsEndpointGetTagsOperation: OperationDescriptor<typeof GetPullZoneTagsEndpointGetTagsSuccessSchemas, typeof GetPullZoneTagsEndpointGetTagsErrorSchemas> = {
    name: "getPullZoneTagsEndpointGetTags",
    method: "GET",
    path: "/pullzone/{id}/tags",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetPullZoneTagsEndpointGetTagsInput,
    success: GetPullZoneTagsEndpointGetTagsSuccessSchemas,
    error: GetPullZoneTagsEndpointGetTagsErrorSchemas,
  };
export const AddPullZoneTagsEndpointAddTagsInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.AddPullZoneTagsModel
  });

export type AddPullZoneTagsEndpointAddTagsInput = SchemaType<typeof AddPullZoneTagsEndpointAddTagsInput>;

export const AddPullZoneTagsEndpointAddTagsResponseStatus200 = Schema.Array(Schemas.PullZoneTagModel);
export const AddPullZoneTagsEndpointAddTagsResponseStatus400 = Schemas.ApiErrorData;
export const AddPullZoneTagsEndpointAddTagsResponseStatus401 = Schema.Unknown;
export const AddPullZoneTagsEndpointAddTagsResponseStatus404 = Schemas.ApiErrorData;
export const AddPullZoneTagsEndpointAddTagsResponseStatus409 = Schemas.ApiErrorData;
export const AddPullZoneTagsEndpointAddTagsResponseStatus500 = Schema.Unknown;
const AddPullZoneTagsEndpointAddTagsSuccessSchemas = {
    "200": { schema: AddPullZoneTagsEndpointAddTagsResponseStatus200, kind: "json" },
  } as const;
const AddPullZoneTagsEndpointAddTagsErrorSchemas = {
    "400": { schema: AddPullZoneTagsEndpointAddTagsResponseStatus400, kind: "json" },
    "401": { schema: AddPullZoneTagsEndpointAddTagsResponseStatus401, kind: "empty" },
    "404": { schema: AddPullZoneTagsEndpointAddTagsResponseStatus404, kind: "json" },
    "409": { schema: AddPullZoneTagsEndpointAddTagsResponseStatus409, kind: "json" },
    "500": { schema: AddPullZoneTagsEndpointAddTagsResponseStatus500, kind: "empty" },
  } as const;

export type AddPullZoneTagsEndpointAddTagsSuccess = ResponseUnion<typeof AddPullZoneTagsEndpointAddTagsSuccessSchemas>;
export type AddPullZoneTagsEndpointAddTagsError = ResponseUnion<typeof AddPullZoneTagsEndpointAddTagsErrorSchemas>;
export type AddPullZoneTagsEndpointAddTagsResponse = AddPullZoneTagsEndpointAddTagsSuccess | AddPullZoneTagsEndpointAddTagsError;
export type AddPullZoneTagsEndpointAddTagsFailure = OperationFailure<typeof AddPullZoneTagsEndpointAddTagsErrorSchemas>;

const addPullZoneTagsEndpointAddTagsOperation: OperationDescriptor<typeof AddPullZoneTagsEndpointAddTagsSuccessSchemas, typeof AddPullZoneTagsEndpointAddTagsErrorSchemas> = {
    name: "addPullZoneTagsEndpointAddTags",
    method: "POST",
    path: "/pullzone/{id}/tags",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: AddPullZoneTagsEndpointAddTagsInput,
    contentType: "application/json",
    success: AddPullZoneTagsEndpointAddTagsSuccessSchemas,
    error: AddPullZoneTagsEndpointAddTagsErrorSchemas,
  };
export const RemovePullZoneTagsEndpointRemoveTagsInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      keys: Schema.optional(Schema.NullOr(Schema.Array(Schema.String)))
    }))
  });

export type RemovePullZoneTagsEndpointRemoveTagsInput = SchemaType<typeof RemovePullZoneTagsEndpointRemoveTagsInput>;

export const RemovePullZoneTagsEndpointRemoveTagsResponseStatus200 = Schema.Array(Schemas.PullZoneTagModel);
export const RemovePullZoneTagsEndpointRemoveTagsResponseStatus400 = Schemas.ApiErrorData;
export const RemovePullZoneTagsEndpointRemoveTagsResponseStatus401 = Schema.Unknown;
export const RemovePullZoneTagsEndpointRemoveTagsResponseStatus404 = Schemas.ApiErrorData;
export const RemovePullZoneTagsEndpointRemoveTagsResponseStatus500 = Schema.Unknown;
const RemovePullZoneTagsEndpointRemoveTagsSuccessSchemas = {
    "200": { schema: RemovePullZoneTagsEndpointRemoveTagsResponseStatus200, kind: "json" },
  } as const;
const RemovePullZoneTagsEndpointRemoveTagsErrorSchemas = {
    "400": { schema: RemovePullZoneTagsEndpointRemoveTagsResponseStatus400, kind: "json" },
    "401": { schema: RemovePullZoneTagsEndpointRemoveTagsResponseStatus401, kind: "empty" },
    "404": { schema: RemovePullZoneTagsEndpointRemoveTagsResponseStatus404, kind: "json" },
    "500": { schema: RemovePullZoneTagsEndpointRemoveTagsResponseStatus500, kind: "empty" },
  } as const;

export type RemovePullZoneTagsEndpointRemoveTagsSuccess = ResponseUnion<typeof RemovePullZoneTagsEndpointRemoveTagsSuccessSchemas>;
export type RemovePullZoneTagsEndpointRemoveTagsError = ResponseUnion<typeof RemovePullZoneTagsEndpointRemoveTagsErrorSchemas>;
export type RemovePullZoneTagsEndpointRemoveTagsResponse = RemovePullZoneTagsEndpointRemoveTagsSuccess | RemovePullZoneTagsEndpointRemoveTagsError;
export type RemovePullZoneTagsEndpointRemoveTagsFailure = OperationFailure<typeof RemovePullZoneTagsEndpointRemoveTagsErrorSchemas>;

const removePullZoneTagsEndpointRemoveTagsOperation: OperationDescriptor<typeof RemovePullZoneTagsEndpointRemoveTagsSuccessSchemas, typeof RemovePullZoneTagsEndpointRemoveTagsErrorSchemas> = {
    name: "removePullZoneTagsEndpointRemoveTags",
    method: "DELETE",
    path: "/pullzone/{id}/tags",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: RemovePullZoneTagsEndpointRemoveTagsInput,
    success: RemovePullZoneTagsEndpointRemoveTagsSuccessSchemas,
    error: RemovePullZoneTagsEndpointRemoveTagsErrorSchemas,
  };
export const ListPullZoneTagsEndpointListTagsInput = Schema.Struct({
    query: Schema.optional(Schema.Struct({
      key: Schema.optional(Schema.NullOr(Schema.String)),
      value: Schema.optional(Schema.NullOr(Schema.String)),
      page: Schema.optional(Schema.Number.pipe(Schema.int())),
      perPage: Schema.optional(Schema.Number.pipe(Schema.int()))
    }))
  });

export type ListPullZoneTagsEndpointListTagsInput = SchemaType<typeof ListPullZoneTagsEndpointListTagsInput>;

export const ListPullZoneTagsEndpointListTagsResponseStatus200 = Schemas.PaginationListModelOfPullZoneTagsModel;
export const ListPullZoneTagsEndpointListTagsResponseStatus401 = Schema.Unknown;
export const ListPullZoneTagsEndpointListTagsResponseStatus500 = Schema.Unknown;
const ListPullZoneTagsEndpointListTagsSuccessSchemas = {
    "200": { schema: ListPullZoneTagsEndpointListTagsResponseStatus200, kind: "json" },
  } as const;
const ListPullZoneTagsEndpointListTagsErrorSchemas = {
    "401": { schema: ListPullZoneTagsEndpointListTagsResponseStatus401, kind: "empty" },
    "500": { schema: ListPullZoneTagsEndpointListTagsResponseStatus500, kind: "empty" },
  } as const;

export type ListPullZoneTagsEndpointListTagsSuccess = ResponseUnion<typeof ListPullZoneTagsEndpointListTagsSuccessSchemas>;
export type ListPullZoneTagsEndpointListTagsError = ResponseUnion<typeof ListPullZoneTagsEndpointListTagsErrorSchemas>;
export type ListPullZoneTagsEndpointListTagsResponse = ListPullZoneTagsEndpointListTagsSuccess | ListPullZoneTagsEndpointListTagsError;
export type ListPullZoneTagsEndpointListTagsFailure = OperationFailure<typeof ListPullZoneTagsEndpointListTagsErrorSchemas>;

const listPullZoneTagsEndpointListTagsOperation: OperationDescriptor<typeof ListPullZoneTagsEndpointListTagsSuccessSchemas, typeof ListPullZoneTagsEndpointListTagsErrorSchemas> = {
    name: "listPullZoneTagsEndpointListTags",
    method: "GET",
    path: "/pullzone/tags",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ListPullZoneTagsEndpointListTagsInput,
    success: ListPullZoneTagsEndpointListTagsSuccessSchemas,
    error: ListPullZoneTagsEndpointListTagsErrorSchemas,
  };
export const GetPriceEstimationEndpointGetPriceEstimationInput = Schema.Struct({
    path: Schema.Struct({
      source: Schemas.PricingEstimationSource,
      resourceId: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      units: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int())))
    }))
  });

export type GetPriceEstimationEndpointGetPriceEstimationInput = SchemaType<typeof GetPriceEstimationEndpointGetPriceEstimationInput>;

export const GetPriceEstimationEndpointGetPriceEstimationResponseStatus200 = Schemas.PriceEstimationModel;
export const GetPriceEstimationEndpointGetPriceEstimationResponseStatus400 = Schemas.ApiErrorData;
export const GetPriceEstimationEndpointGetPriceEstimationResponseStatus401 = Schemas.ApiErrorData;
export const GetPriceEstimationEndpointGetPriceEstimationResponseStatus403 = Schema.Unknown;
export const GetPriceEstimationEndpointGetPriceEstimationResponseStatus404 = Schemas.ApiErrorData;
const GetPriceEstimationEndpointGetPriceEstimationSuccessSchemas = {
    "200": { schema: GetPriceEstimationEndpointGetPriceEstimationResponseStatus200, kind: "json" },
  } as const;
const GetPriceEstimationEndpointGetPriceEstimationErrorSchemas = {
    "400": { schema: GetPriceEstimationEndpointGetPriceEstimationResponseStatus400, kind: "json" },
    "401": { schema: GetPriceEstimationEndpointGetPriceEstimationResponseStatus401, kind: "json" },
    "403": { schema: GetPriceEstimationEndpointGetPriceEstimationResponseStatus403, kind: "empty" },
    "404": { schema: GetPriceEstimationEndpointGetPriceEstimationResponseStatus404, kind: "json" },
  } as const;

export type GetPriceEstimationEndpointGetPriceEstimationSuccess = ResponseUnion<typeof GetPriceEstimationEndpointGetPriceEstimationSuccessSchemas>;
export type GetPriceEstimationEndpointGetPriceEstimationError = ResponseUnion<typeof GetPriceEstimationEndpointGetPriceEstimationErrorSchemas>;
export type GetPriceEstimationEndpointGetPriceEstimationResponse = GetPriceEstimationEndpointGetPriceEstimationSuccess | GetPriceEstimationEndpointGetPriceEstimationError;
export type GetPriceEstimationEndpointGetPriceEstimationFailure = OperationFailure<typeof GetPriceEstimationEndpointGetPriceEstimationErrorSchemas>;

const getPriceEstimationEndpointGetPriceEstimationOperation: OperationDescriptor<typeof GetPriceEstimationEndpointGetPriceEstimationSuccessSchemas, typeof GetPriceEstimationEndpointGetPriceEstimationErrorSchemas> = {
    name: "getPriceEstimationEndpointGetPriceEstimation",
    method: "GET",
    path: "/v1/pricing/{source}/{resourceId}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetPriceEstimationEndpointGetPriceEstimationInput,
    success: GetPriceEstimationEndpointGetPriceEstimationSuccessSchemas,
    error: GetPriceEstimationEndpointGetPriceEstimationErrorSchemas,
  };
export const LoadBalancerOriginEndpointAddOriginInput = Schema.Struct({
    path: Schema.Struct({
      loadBalancerId: Schema.Number.pipe(Schema.int()),
      originGroupId: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.LoadBalancerOriginCreateModel
  });

export type LoadBalancerOriginEndpointAddOriginInput = SchemaType<typeof LoadBalancerOriginEndpointAddOriginInput>;

export const LoadBalancerOriginEndpointAddOriginResponseStatus200 = Schemas.LoadBalancerOriginModel;
export const LoadBalancerOriginEndpointAddOriginResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerOriginEndpointAddOriginResponseStatus401 = Schema.Unknown;
export const LoadBalancerOriginEndpointAddOriginResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerOriginEndpointAddOriginResponseStatus500 = Schema.Unknown;
const LoadBalancerOriginEndpointAddOriginSuccessSchemas = {
    "200": { schema: LoadBalancerOriginEndpointAddOriginResponseStatus200, kind: "json" },
  } as const;
const LoadBalancerOriginEndpointAddOriginErrorSchemas = {
    "400": { schema: LoadBalancerOriginEndpointAddOriginResponseStatus400, kind: "json" },
    "401": { schema: LoadBalancerOriginEndpointAddOriginResponseStatus401, kind: "empty" },
    "404": { schema: LoadBalancerOriginEndpointAddOriginResponseStatus404, kind: "json" },
    "500": { schema: LoadBalancerOriginEndpointAddOriginResponseStatus500, kind: "empty" },
  } as const;

export type LoadBalancerOriginEndpointAddOriginSuccess = ResponseUnion<typeof LoadBalancerOriginEndpointAddOriginSuccessSchemas>;
export type LoadBalancerOriginEndpointAddOriginError = ResponseUnion<typeof LoadBalancerOriginEndpointAddOriginErrorSchemas>;
export type LoadBalancerOriginEndpointAddOriginResponse = LoadBalancerOriginEndpointAddOriginSuccess | LoadBalancerOriginEndpointAddOriginError;
export type LoadBalancerOriginEndpointAddOriginFailure = OperationFailure<typeof LoadBalancerOriginEndpointAddOriginErrorSchemas>;

const loadBalancerOriginEndpointAddOriginOperation: OperationDescriptor<typeof LoadBalancerOriginEndpointAddOriginSuccessSchemas, typeof LoadBalancerOriginEndpointAddOriginErrorSchemas> = {
    name: "loadBalancerOriginEndpointAddOrigin",
    method: "POST",
    path: "/loadbalancer/{loadBalancerId}/origingroup/{originGroupId}/origin",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: LoadBalancerOriginEndpointAddOriginInput,
    contentType: "application/json",
    success: LoadBalancerOriginEndpointAddOriginSuccessSchemas,
    error: LoadBalancerOriginEndpointAddOriginErrorSchemas,
  };
export const LoadBalancerOriginEndpointUpdateOriginInput = Schema.Struct({
    path: Schema.Struct({
      loadBalancerId: Schema.Number.pipe(Schema.int()),
      originGroupId: Schema.Number.pipe(Schema.int()),
      originId: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.LoadBalancerOriginCreateModel
  });

export type LoadBalancerOriginEndpointUpdateOriginInput = SchemaType<typeof LoadBalancerOriginEndpointUpdateOriginInput>;

export const LoadBalancerOriginEndpointUpdateOriginResponseStatus200 = Schemas.LoadBalancerOriginModel;
export const LoadBalancerOriginEndpointUpdateOriginResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerOriginEndpointUpdateOriginResponseStatus401 = Schema.Unknown;
export const LoadBalancerOriginEndpointUpdateOriginResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerOriginEndpointUpdateOriginResponseStatus500 = Schema.Unknown;
const LoadBalancerOriginEndpointUpdateOriginSuccessSchemas = {
    "200": { schema: LoadBalancerOriginEndpointUpdateOriginResponseStatus200, kind: "json" },
  } as const;
const LoadBalancerOriginEndpointUpdateOriginErrorSchemas = {
    "400": { schema: LoadBalancerOriginEndpointUpdateOriginResponseStatus400, kind: "json" },
    "401": { schema: LoadBalancerOriginEndpointUpdateOriginResponseStatus401, kind: "empty" },
    "404": { schema: LoadBalancerOriginEndpointUpdateOriginResponseStatus404, kind: "json" },
    "500": { schema: LoadBalancerOriginEndpointUpdateOriginResponseStatus500, kind: "empty" },
  } as const;

export type LoadBalancerOriginEndpointUpdateOriginSuccess = ResponseUnion<typeof LoadBalancerOriginEndpointUpdateOriginSuccessSchemas>;
export type LoadBalancerOriginEndpointUpdateOriginError = ResponseUnion<typeof LoadBalancerOriginEndpointUpdateOriginErrorSchemas>;
export type LoadBalancerOriginEndpointUpdateOriginResponse = LoadBalancerOriginEndpointUpdateOriginSuccess | LoadBalancerOriginEndpointUpdateOriginError;
export type LoadBalancerOriginEndpointUpdateOriginFailure = OperationFailure<typeof LoadBalancerOriginEndpointUpdateOriginErrorSchemas>;

const loadBalancerOriginEndpointUpdateOriginOperation: OperationDescriptor<typeof LoadBalancerOriginEndpointUpdateOriginSuccessSchemas, typeof LoadBalancerOriginEndpointUpdateOriginErrorSchemas> = {
    name: "loadBalancerOriginEndpointUpdateOrigin",
    method: "POST",
    path: "/loadbalancer/{loadBalancerId}/origingroup/{originGroupId}/origin/{originId}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: LoadBalancerOriginEndpointUpdateOriginInput,
    contentType: "application/json",
    success: LoadBalancerOriginEndpointUpdateOriginSuccessSchemas,
    error: LoadBalancerOriginEndpointUpdateOriginErrorSchemas,
  };
export const LoadBalancerOriginEndpointDeleteOriginInput = Schema.Struct({
    path: Schema.Struct({
      loadBalancerId: Schema.Number.pipe(Schema.int()),
      originGroupId: Schema.Number.pipe(Schema.int()),
      originId: Schema.Number.pipe(Schema.int())
    })
  });

export type LoadBalancerOriginEndpointDeleteOriginInput = SchemaType<typeof LoadBalancerOriginEndpointDeleteOriginInput>;

export const LoadBalancerOriginEndpointDeleteOriginResponseStatus204 = Schema.Undefined;
export const LoadBalancerOriginEndpointDeleteOriginResponseStatus401 = Schema.Unknown;
export const LoadBalancerOriginEndpointDeleteOriginResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerOriginEndpointDeleteOriginResponseStatus500 = Schema.Unknown;
const LoadBalancerOriginEndpointDeleteOriginSuccessSchemas = {
    "204": { schema: LoadBalancerOriginEndpointDeleteOriginResponseStatus204, kind: "empty" },
  } as const;
const LoadBalancerOriginEndpointDeleteOriginErrorSchemas = {
    "401": { schema: LoadBalancerOriginEndpointDeleteOriginResponseStatus401, kind: "empty" },
    "404": { schema: LoadBalancerOriginEndpointDeleteOriginResponseStatus404, kind: "json" },
    "500": { schema: LoadBalancerOriginEndpointDeleteOriginResponseStatus500, kind: "empty" },
  } as const;

export type LoadBalancerOriginEndpointDeleteOriginSuccess = ResponseUnion<typeof LoadBalancerOriginEndpointDeleteOriginSuccessSchemas>;
export type LoadBalancerOriginEndpointDeleteOriginError = ResponseUnion<typeof LoadBalancerOriginEndpointDeleteOriginErrorSchemas>;
export type LoadBalancerOriginEndpointDeleteOriginResponse = LoadBalancerOriginEndpointDeleteOriginSuccess | LoadBalancerOriginEndpointDeleteOriginError;
export type LoadBalancerOriginEndpointDeleteOriginFailure = OperationFailure<typeof LoadBalancerOriginEndpointDeleteOriginErrorSchemas>;

const loadBalancerOriginEndpointDeleteOriginOperation: OperationDescriptor<typeof LoadBalancerOriginEndpointDeleteOriginSuccessSchemas, typeof LoadBalancerOriginEndpointDeleteOriginErrorSchemas> = {
    name: "loadBalancerOriginEndpointDeleteOrigin",
    method: "DELETE",
    path: "/loadbalancer/{loadBalancerId}/origingroup/{originGroupId}/origin/{originId}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: LoadBalancerOriginEndpointDeleteOriginInput,
    success: LoadBalancerOriginEndpointDeleteOriginSuccessSchemas,
    error: LoadBalancerOriginEndpointDeleteOriginErrorSchemas,
  };
export const LoadBalancerOriginGroupEndpointAddOriginGroupInput = Schema.Struct({
    path: Schema.Struct({
      loadBalancerId: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.OriginGroupCreateModel
  });

export type LoadBalancerOriginGroupEndpointAddOriginGroupInput = SchemaType<typeof LoadBalancerOriginGroupEndpointAddOriginGroupInput>;

export const LoadBalancerOriginGroupEndpointAddOriginGroupResponseStatus200 = Schemas.LoadBalancerOriginGroupModel;
export const LoadBalancerOriginGroupEndpointAddOriginGroupResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerOriginGroupEndpointAddOriginGroupResponseStatus401 = Schema.Unknown;
export const LoadBalancerOriginGroupEndpointAddOriginGroupResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerOriginGroupEndpointAddOriginGroupResponseStatus500 = Schema.Unknown;
const LoadBalancerOriginGroupEndpointAddOriginGroupSuccessSchemas = {
    "200": { schema: LoadBalancerOriginGroupEndpointAddOriginGroupResponseStatus200, kind: "json" },
  } as const;
const LoadBalancerOriginGroupEndpointAddOriginGroupErrorSchemas = {
    "400": { schema: LoadBalancerOriginGroupEndpointAddOriginGroupResponseStatus400, kind: "json" },
    "401": { schema: LoadBalancerOriginGroupEndpointAddOriginGroupResponseStatus401, kind: "empty" },
    "404": { schema: LoadBalancerOriginGroupEndpointAddOriginGroupResponseStatus404, kind: "json" },
    "500": { schema: LoadBalancerOriginGroupEndpointAddOriginGroupResponseStatus500, kind: "empty" },
  } as const;

export type LoadBalancerOriginGroupEndpointAddOriginGroupSuccess = ResponseUnion<typeof LoadBalancerOriginGroupEndpointAddOriginGroupSuccessSchemas>;
export type LoadBalancerOriginGroupEndpointAddOriginGroupError = ResponseUnion<typeof LoadBalancerOriginGroupEndpointAddOriginGroupErrorSchemas>;
export type LoadBalancerOriginGroupEndpointAddOriginGroupResponse = LoadBalancerOriginGroupEndpointAddOriginGroupSuccess | LoadBalancerOriginGroupEndpointAddOriginGroupError;
export type LoadBalancerOriginGroupEndpointAddOriginGroupFailure = OperationFailure<typeof LoadBalancerOriginGroupEndpointAddOriginGroupErrorSchemas>;

const loadBalancerOriginGroupEndpointAddOriginGroupOperation: OperationDescriptor<typeof LoadBalancerOriginGroupEndpointAddOriginGroupSuccessSchemas, typeof LoadBalancerOriginGroupEndpointAddOriginGroupErrorSchemas> = {
    name: "loadBalancerOriginGroupEndpointAddOriginGroup",
    method: "POST",
    path: "/loadbalancer/{loadBalancerId}/origingroup",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: LoadBalancerOriginGroupEndpointAddOriginGroupInput,
    contentType: "application/json",
    success: LoadBalancerOriginGroupEndpointAddOriginGroupSuccessSchemas,
    error: LoadBalancerOriginGroupEndpointAddOriginGroupErrorSchemas,
  };
export const LoadBalancerOriginGroupEndpointUpdateOriginGroupInput = Schema.Struct({
    path: Schema.Struct({
      loadBalancerId: Schema.Number.pipe(Schema.int()),
      id: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.OriginGroupCreateModel
  });

export type LoadBalancerOriginGroupEndpointUpdateOriginGroupInput = SchemaType<typeof LoadBalancerOriginGroupEndpointUpdateOriginGroupInput>;

export const LoadBalancerOriginGroupEndpointUpdateOriginGroupResponseStatus200 = Schemas.LoadBalancerOriginGroupModel;
export const LoadBalancerOriginGroupEndpointUpdateOriginGroupResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerOriginGroupEndpointUpdateOriginGroupResponseStatus401 = Schema.Unknown;
export const LoadBalancerOriginGroupEndpointUpdateOriginGroupResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerOriginGroupEndpointUpdateOriginGroupResponseStatus500 = Schema.Unknown;
const LoadBalancerOriginGroupEndpointUpdateOriginGroupSuccessSchemas = {
    "200": { schema: LoadBalancerOriginGroupEndpointUpdateOriginGroupResponseStatus200, kind: "json" },
  } as const;
const LoadBalancerOriginGroupEndpointUpdateOriginGroupErrorSchemas = {
    "400": { schema: LoadBalancerOriginGroupEndpointUpdateOriginGroupResponseStatus400, kind: "json" },
    "401": { schema: LoadBalancerOriginGroupEndpointUpdateOriginGroupResponseStatus401, kind: "empty" },
    "404": { schema: LoadBalancerOriginGroupEndpointUpdateOriginGroupResponseStatus404, kind: "json" },
    "500": { schema: LoadBalancerOriginGroupEndpointUpdateOriginGroupResponseStatus500, kind: "empty" },
  } as const;

export type LoadBalancerOriginGroupEndpointUpdateOriginGroupSuccess = ResponseUnion<typeof LoadBalancerOriginGroupEndpointUpdateOriginGroupSuccessSchemas>;
export type LoadBalancerOriginGroupEndpointUpdateOriginGroupError = ResponseUnion<typeof LoadBalancerOriginGroupEndpointUpdateOriginGroupErrorSchemas>;
export type LoadBalancerOriginGroupEndpointUpdateOriginGroupResponse = LoadBalancerOriginGroupEndpointUpdateOriginGroupSuccess | LoadBalancerOriginGroupEndpointUpdateOriginGroupError;
export type LoadBalancerOriginGroupEndpointUpdateOriginGroupFailure = OperationFailure<typeof LoadBalancerOriginGroupEndpointUpdateOriginGroupErrorSchemas>;

const loadBalancerOriginGroupEndpointUpdateOriginGroupOperation: OperationDescriptor<typeof LoadBalancerOriginGroupEndpointUpdateOriginGroupSuccessSchemas, typeof LoadBalancerOriginGroupEndpointUpdateOriginGroupErrorSchemas> = {
    name: "loadBalancerOriginGroupEndpointUpdateOriginGroup",
    method: "POST",
    path: "/loadbalancer/{loadBalancerId}/origingroup/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: LoadBalancerOriginGroupEndpointUpdateOriginGroupInput,
    contentType: "application/json",
    success: LoadBalancerOriginGroupEndpointUpdateOriginGroupSuccessSchemas,
    error: LoadBalancerOriginGroupEndpointUpdateOriginGroupErrorSchemas,
  };
export const LoadBalancerOriginGroupEndpointDeleteOriginGroupInput = Schema.Struct({
    path: Schema.Struct({
      loadBalancerId: Schema.Number.pipe(Schema.int()),
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type LoadBalancerOriginGroupEndpointDeleteOriginGroupInput = SchemaType<typeof LoadBalancerOriginGroupEndpointDeleteOriginGroupInput>;

export const LoadBalancerOriginGroupEndpointDeleteOriginGroupResponseStatus204 = Schema.Undefined;
export const LoadBalancerOriginGroupEndpointDeleteOriginGroupResponseStatus401 = Schema.Unknown;
export const LoadBalancerOriginGroupEndpointDeleteOriginGroupResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerOriginGroupEndpointDeleteOriginGroupResponseStatus500 = Schema.Unknown;
const LoadBalancerOriginGroupEndpointDeleteOriginGroupSuccessSchemas = {
    "204": { schema: LoadBalancerOriginGroupEndpointDeleteOriginGroupResponseStatus204, kind: "empty" },
  } as const;
const LoadBalancerOriginGroupEndpointDeleteOriginGroupErrorSchemas = {
    "401": { schema: LoadBalancerOriginGroupEndpointDeleteOriginGroupResponseStatus401, kind: "empty" },
    "404": { schema: LoadBalancerOriginGroupEndpointDeleteOriginGroupResponseStatus404, kind: "json" },
    "500": { schema: LoadBalancerOriginGroupEndpointDeleteOriginGroupResponseStatus500, kind: "empty" },
  } as const;

export type LoadBalancerOriginGroupEndpointDeleteOriginGroupSuccess = ResponseUnion<typeof LoadBalancerOriginGroupEndpointDeleteOriginGroupSuccessSchemas>;
export type LoadBalancerOriginGroupEndpointDeleteOriginGroupError = ResponseUnion<typeof LoadBalancerOriginGroupEndpointDeleteOriginGroupErrorSchemas>;
export type LoadBalancerOriginGroupEndpointDeleteOriginGroupResponse = LoadBalancerOriginGroupEndpointDeleteOriginGroupSuccess | LoadBalancerOriginGroupEndpointDeleteOriginGroupError;
export type LoadBalancerOriginGroupEndpointDeleteOriginGroupFailure = OperationFailure<typeof LoadBalancerOriginGroupEndpointDeleteOriginGroupErrorSchemas>;

const loadBalancerOriginGroupEndpointDeleteOriginGroupOperation: OperationDescriptor<typeof LoadBalancerOriginGroupEndpointDeleteOriginGroupSuccessSchemas, typeof LoadBalancerOriginGroupEndpointDeleteOriginGroupErrorSchemas> = {
    name: "loadBalancerOriginGroupEndpointDeleteOriginGroup",
    method: "DELETE",
    path: "/loadbalancer/{loadBalancerId}/origingroup/{id}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: LoadBalancerOriginGroupEndpointDeleteOriginGroupInput,
    success: LoadBalancerOriginGroupEndpointDeleteOriginGroupSuccessSchemas,
    error: LoadBalancerOriginGroupEndpointDeleteOriginGroupErrorSchemas,
  };
export const LoadBalancerProfileEndpointGetLoadBalancersInput = Schema.Struct({
    query: Schema.optional(Schema.Struct({
      page: Schema.optional(Schema.Number.pipe(Schema.int())),
      count: Schema.optional(Schema.Number.pipe(Schema.int()))
    }))
  });

export type LoadBalancerProfileEndpointGetLoadBalancersInput = SchemaType<typeof LoadBalancerProfileEndpointGetLoadBalancersInput>;

export const LoadBalancerProfileEndpointGetLoadBalancersResponseStatus200 = Schema.Array(Schemas.LoadBalancerProfileModel);
export const LoadBalancerProfileEndpointGetLoadBalancersResponseStatus401 = Schema.Unknown;
export const LoadBalancerProfileEndpointGetLoadBalancersResponseStatus500 = Schema.Unknown;
const LoadBalancerProfileEndpointGetLoadBalancersSuccessSchemas = {
    "200": { schema: LoadBalancerProfileEndpointGetLoadBalancersResponseStatus200, kind: "json" },
  } as const;
const LoadBalancerProfileEndpointGetLoadBalancersErrorSchemas = {
    "401": { schema: LoadBalancerProfileEndpointGetLoadBalancersResponseStatus401, kind: "empty" },
    "500": { schema: LoadBalancerProfileEndpointGetLoadBalancersResponseStatus500, kind: "empty" },
  } as const;

export type LoadBalancerProfileEndpointGetLoadBalancersSuccess = ResponseUnion<typeof LoadBalancerProfileEndpointGetLoadBalancersSuccessSchemas>;
export type LoadBalancerProfileEndpointGetLoadBalancersError = ResponseUnion<typeof LoadBalancerProfileEndpointGetLoadBalancersErrorSchemas>;
export type LoadBalancerProfileEndpointGetLoadBalancersResponse = LoadBalancerProfileEndpointGetLoadBalancersSuccess | LoadBalancerProfileEndpointGetLoadBalancersError;
export type LoadBalancerProfileEndpointGetLoadBalancersFailure = OperationFailure<typeof LoadBalancerProfileEndpointGetLoadBalancersErrorSchemas>;

const loadBalancerProfileEndpointGetLoadBalancersOperation: OperationDescriptor<typeof LoadBalancerProfileEndpointGetLoadBalancersSuccessSchemas, typeof LoadBalancerProfileEndpointGetLoadBalancersErrorSchemas> = {
    name: "loadBalancerProfileEndpointGetLoadBalancers",
    method: "GET",
    path: "/loadbalancer",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: LoadBalancerProfileEndpointGetLoadBalancersInput,
    success: LoadBalancerProfileEndpointGetLoadBalancersSuccessSchemas,
    error: LoadBalancerProfileEndpointGetLoadBalancersErrorSchemas,
  };
export const LoadBalancerProfileEndpointCreateLoadBalancerProfileInput = Schema.Struct({
    body: Schemas.LoadBalancerSettingsModel
  });

export type LoadBalancerProfileEndpointCreateLoadBalancerProfileInput = SchemaType<typeof LoadBalancerProfileEndpointCreateLoadBalancerProfileInput>;

export const LoadBalancerProfileEndpointCreateLoadBalancerProfileResponseStatus200 = Schemas.LoadBalancerProfileModel;
export const LoadBalancerProfileEndpointCreateLoadBalancerProfileResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerProfileEndpointCreateLoadBalancerProfileResponseStatus401 = Schema.Unknown;
export const LoadBalancerProfileEndpointCreateLoadBalancerProfileResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerProfileEndpointCreateLoadBalancerProfileResponseStatus500 = Schema.Unknown;
const LoadBalancerProfileEndpointCreateLoadBalancerProfileSuccessSchemas = {
    "200": { schema: LoadBalancerProfileEndpointCreateLoadBalancerProfileResponseStatus200, kind: "json" },
  } as const;
const LoadBalancerProfileEndpointCreateLoadBalancerProfileErrorSchemas = {
    "400": { schema: LoadBalancerProfileEndpointCreateLoadBalancerProfileResponseStatus400, kind: "json" },
    "401": { schema: LoadBalancerProfileEndpointCreateLoadBalancerProfileResponseStatus401, kind: "empty" },
    "404": { schema: LoadBalancerProfileEndpointCreateLoadBalancerProfileResponseStatus404, kind: "json" },
    "500": { schema: LoadBalancerProfileEndpointCreateLoadBalancerProfileResponseStatus500, kind: "empty" },
  } as const;

export type LoadBalancerProfileEndpointCreateLoadBalancerProfileSuccess = ResponseUnion<typeof LoadBalancerProfileEndpointCreateLoadBalancerProfileSuccessSchemas>;
export type LoadBalancerProfileEndpointCreateLoadBalancerProfileError = ResponseUnion<typeof LoadBalancerProfileEndpointCreateLoadBalancerProfileErrorSchemas>;
export type LoadBalancerProfileEndpointCreateLoadBalancerProfileResponse = LoadBalancerProfileEndpointCreateLoadBalancerProfileSuccess | LoadBalancerProfileEndpointCreateLoadBalancerProfileError;
export type LoadBalancerProfileEndpointCreateLoadBalancerProfileFailure = OperationFailure<typeof LoadBalancerProfileEndpointCreateLoadBalancerProfileErrorSchemas>;

const loadBalancerProfileEndpointCreateLoadBalancerProfileOperation: OperationDescriptor<typeof LoadBalancerProfileEndpointCreateLoadBalancerProfileSuccessSchemas, typeof LoadBalancerProfileEndpointCreateLoadBalancerProfileErrorSchemas> = {
    name: "loadBalancerProfileEndpointCreateLoadBalancerProfile",
    method: "POST",
    path: "/loadbalancer",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: LoadBalancerProfileEndpointCreateLoadBalancerProfileInput,
    contentType: "application/json",
    success: LoadBalancerProfileEndpointCreateLoadBalancerProfileSuccessSchemas,
    error: LoadBalancerProfileEndpointCreateLoadBalancerProfileErrorSchemas,
  };
export const LoadBalancerProfileEndpointGetLoadBalancerInput = Schema.Struct({
    path: Schema.Struct({
      loadBalancerId: Schema.Number.pipe(Schema.int())
    })
  });

export type LoadBalancerProfileEndpointGetLoadBalancerInput = SchemaType<typeof LoadBalancerProfileEndpointGetLoadBalancerInput>;

export const LoadBalancerProfileEndpointGetLoadBalancerResponseStatus200 = Schemas.LoadBalancerProfileModel;
export const LoadBalancerProfileEndpointGetLoadBalancerResponseStatus401 = Schema.Unknown;
export const LoadBalancerProfileEndpointGetLoadBalancerResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerProfileEndpointGetLoadBalancerResponseStatus500 = Schema.Unknown;
const LoadBalancerProfileEndpointGetLoadBalancerSuccessSchemas = {
    "200": { schema: LoadBalancerProfileEndpointGetLoadBalancerResponseStatus200, kind: "json" },
  } as const;
const LoadBalancerProfileEndpointGetLoadBalancerErrorSchemas = {
    "401": { schema: LoadBalancerProfileEndpointGetLoadBalancerResponseStatus401, kind: "empty" },
    "404": { schema: LoadBalancerProfileEndpointGetLoadBalancerResponseStatus404, kind: "json" },
    "500": { schema: LoadBalancerProfileEndpointGetLoadBalancerResponseStatus500, kind: "empty" },
  } as const;

export type LoadBalancerProfileEndpointGetLoadBalancerSuccess = ResponseUnion<typeof LoadBalancerProfileEndpointGetLoadBalancerSuccessSchemas>;
export type LoadBalancerProfileEndpointGetLoadBalancerError = ResponseUnion<typeof LoadBalancerProfileEndpointGetLoadBalancerErrorSchemas>;
export type LoadBalancerProfileEndpointGetLoadBalancerResponse = LoadBalancerProfileEndpointGetLoadBalancerSuccess | LoadBalancerProfileEndpointGetLoadBalancerError;
export type LoadBalancerProfileEndpointGetLoadBalancerFailure = OperationFailure<typeof LoadBalancerProfileEndpointGetLoadBalancerErrorSchemas>;

const loadBalancerProfileEndpointGetLoadBalancerOperation: OperationDescriptor<typeof LoadBalancerProfileEndpointGetLoadBalancerSuccessSchemas, typeof LoadBalancerProfileEndpointGetLoadBalancerErrorSchemas> = {
    name: "loadBalancerProfileEndpointGetLoadBalancer",
    method: "GET",
    path: "/loadbalancer/{loadBalancerId}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: LoadBalancerProfileEndpointGetLoadBalancerInput,
    success: LoadBalancerProfileEndpointGetLoadBalancerSuccessSchemas,
    error: LoadBalancerProfileEndpointGetLoadBalancerErrorSchemas,
  };
export const LoadBalancerProfileEndpointUpdateLoadBalancerProfileInput = Schema.Struct({
    path: Schema.Struct({
      loadBalancerId: Schema.Number.pipe(Schema.int())
    }),
    body: Schemas.LoadBalancerSettingsModel
  });

export type LoadBalancerProfileEndpointUpdateLoadBalancerProfileInput = SchemaType<typeof LoadBalancerProfileEndpointUpdateLoadBalancerProfileInput>;

export const LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponseStatus200 = Schemas.LoadBalancerProfileModel;
export const LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponseStatus401 = Schema.Unknown;
export const LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponseStatus500 = Schema.Unknown;
const LoadBalancerProfileEndpointUpdateLoadBalancerProfileSuccessSchemas = {
    "200": { schema: LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponseStatus200, kind: "json" },
  } as const;
const LoadBalancerProfileEndpointUpdateLoadBalancerProfileErrorSchemas = {
    "400": { schema: LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponseStatus400, kind: "json" },
    "401": { schema: LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponseStatus401, kind: "empty" },
    "404": { schema: LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponseStatus404, kind: "json" },
    "500": { schema: LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponseStatus500, kind: "empty" },
  } as const;

export type LoadBalancerProfileEndpointUpdateLoadBalancerProfileSuccess = ResponseUnion<typeof LoadBalancerProfileEndpointUpdateLoadBalancerProfileSuccessSchemas>;
export type LoadBalancerProfileEndpointUpdateLoadBalancerProfileError = ResponseUnion<typeof LoadBalancerProfileEndpointUpdateLoadBalancerProfileErrorSchemas>;
export type LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponse = LoadBalancerProfileEndpointUpdateLoadBalancerProfileSuccess | LoadBalancerProfileEndpointUpdateLoadBalancerProfileError;
export type LoadBalancerProfileEndpointUpdateLoadBalancerProfileFailure = OperationFailure<typeof LoadBalancerProfileEndpointUpdateLoadBalancerProfileErrorSchemas>;

const loadBalancerProfileEndpointUpdateLoadBalancerProfileOperation: OperationDescriptor<typeof LoadBalancerProfileEndpointUpdateLoadBalancerProfileSuccessSchemas, typeof LoadBalancerProfileEndpointUpdateLoadBalancerProfileErrorSchemas> = {
    name: "loadBalancerProfileEndpointUpdateLoadBalancerProfile",
    method: "POST",
    path: "/loadbalancer/{loadBalancerId}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: LoadBalancerProfileEndpointUpdateLoadBalancerProfileInput,
    contentType: "application/json",
    success: LoadBalancerProfileEndpointUpdateLoadBalancerProfileSuccessSchemas,
    error: LoadBalancerProfileEndpointUpdateLoadBalancerProfileErrorSchemas,
  };
export const LoadBalancerProfileEndpointDeleteLoadBalancerProfileInput = Schema.Struct({
    path: Schema.Struct({
      loadBalancerId: Schema.Number.pipe(Schema.int())
    })
  });

export type LoadBalancerProfileEndpointDeleteLoadBalancerProfileInput = SchemaType<typeof LoadBalancerProfileEndpointDeleteLoadBalancerProfileInput>;

export const LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponseStatus204 = Schema.Undefined;
export const LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponseStatus401 = Schema.Unknown;
export const LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponseStatus500 = Schema.Unknown;
const LoadBalancerProfileEndpointDeleteLoadBalancerProfileSuccessSchemas = {
    "204": { schema: LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponseStatus204, kind: "empty" },
  } as const;
const LoadBalancerProfileEndpointDeleteLoadBalancerProfileErrorSchemas = {
    "400": { schema: LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponseStatus400, kind: "json" },
    "401": { schema: LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponseStatus401, kind: "empty" },
    "404": { schema: LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponseStatus404, kind: "json" },
    "500": { schema: LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponseStatus500, kind: "empty" },
  } as const;

export type LoadBalancerProfileEndpointDeleteLoadBalancerProfileSuccess = ResponseUnion<typeof LoadBalancerProfileEndpointDeleteLoadBalancerProfileSuccessSchemas>;
export type LoadBalancerProfileEndpointDeleteLoadBalancerProfileError = ResponseUnion<typeof LoadBalancerProfileEndpointDeleteLoadBalancerProfileErrorSchemas>;
export type LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponse = LoadBalancerProfileEndpointDeleteLoadBalancerProfileSuccess | LoadBalancerProfileEndpointDeleteLoadBalancerProfileError;
export type LoadBalancerProfileEndpointDeleteLoadBalancerProfileFailure = OperationFailure<typeof LoadBalancerProfileEndpointDeleteLoadBalancerProfileErrorSchemas>;

const loadBalancerProfileEndpointDeleteLoadBalancerProfileOperation: OperationDescriptor<typeof LoadBalancerProfileEndpointDeleteLoadBalancerProfileSuccessSchemas, typeof LoadBalancerProfileEndpointDeleteLoadBalancerProfileErrorSchemas> = {
    name: "loadBalancerProfileEndpointDeleteLoadBalancerProfile",
    method: "DELETE",
    path: "/loadbalancer/{loadBalancerId}",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: LoadBalancerProfileEndpointDeleteLoadBalancerProfileInput,
    success: LoadBalancerProfileEndpointDeleteLoadBalancerProfileSuccessSchemas,
    error: LoadBalancerProfileEndpointDeleteLoadBalancerProfileErrorSchemas,
  };
export const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsInput = Schema.Struct({
    path: Schema.Struct({
      loadBalancerId: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      from: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      to: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      hourly: Schema.optional(Schema.Boolean),
      exactRange: Schema.optional(Schema.Boolean)
    }))
  });

export type LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsInput = SchemaType<typeof LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsInput>;

export const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus200 = Schemas.LoadBalancerStatisticsModel;
export const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus401 = Schema.Unknown;
export const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus429 = Schemas.ApiErrorData;
export const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus500 = Schema.Unknown;
const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsSuccessSchemas = {
    "200": { schema: LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus200, kind: "json" },
  } as const;
const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsErrorSchemas = {
    "400": { schema: LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus400, kind: "json" },
    "401": { schema: LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus401, kind: "empty" },
    "404": { schema: LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus404, kind: "json" },
    "429": { schema: LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus429, kind: "json" },
    "500": { schema: LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus500, kind: "empty" },
  } as const;

export type LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsSuccess = ResponseUnion<typeof LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsSuccessSchemas>;
export type LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsError = ResponseUnion<typeof LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsErrorSchemas>;
export type LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponse = LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsSuccess | LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsError;
export type LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsFailure = OperationFailure<typeof LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsErrorSchemas>;

const loadBalancerStatisticsEndpointGetLoadBalancerStatisticsOperation: OperationDescriptor<typeof LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsSuccessSchemas, typeof LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsErrorSchemas> = {
    name: "loadBalancerStatisticsEndpointGetLoadBalancerStatistics",
    method: "GET",
    path: "/loadbalancer/{loadBalancerId}/statistics",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsInput,
    success: LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsSuccessSchemas,
    error: LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsErrorSchemas,
  };
export const LoadBalancerStatisticsEndpointGetAttachedPullZonesInput = Schema.Struct({
    path: Schema.Struct({
      loadBalancerId: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      from: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      to: Schema.optional(Schema.NullOr(Schemas.DateTimeZ))
    }))
  });

export type LoadBalancerStatisticsEndpointGetAttachedPullZonesInput = SchemaType<typeof LoadBalancerStatisticsEndpointGetAttachedPullZonesInput>;

export const LoadBalancerStatisticsEndpointGetAttachedPullZonesResponseStatus200 = Schema.Array(Schemas.LoadBalancerAttachedZoneModel);
export const LoadBalancerStatisticsEndpointGetAttachedPullZonesResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerStatisticsEndpointGetAttachedPullZonesResponseStatus401 = Schema.Unknown;
export const LoadBalancerStatisticsEndpointGetAttachedPullZonesResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerStatisticsEndpointGetAttachedPullZonesResponseStatus500 = Schema.Unknown;
const LoadBalancerStatisticsEndpointGetAttachedPullZonesSuccessSchemas = {
    "200": { schema: LoadBalancerStatisticsEndpointGetAttachedPullZonesResponseStatus200, kind: "json" },
  } as const;
const LoadBalancerStatisticsEndpointGetAttachedPullZonesErrorSchemas = {
    "400": { schema: LoadBalancerStatisticsEndpointGetAttachedPullZonesResponseStatus400, kind: "json" },
    "401": { schema: LoadBalancerStatisticsEndpointGetAttachedPullZonesResponseStatus401, kind: "empty" },
    "404": { schema: LoadBalancerStatisticsEndpointGetAttachedPullZonesResponseStatus404, kind: "json" },
    "500": { schema: LoadBalancerStatisticsEndpointGetAttachedPullZonesResponseStatus500, kind: "empty" },
  } as const;

export type LoadBalancerStatisticsEndpointGetAttachedPullZonesSuccess = ResponseUnion<typeof LoadBalancerStatisticsEndpointGetAttachedPullZonesSuccessSchemas>;
export type LoadBalancerStatisticsEndpointGetAttachedPullZonesError = ResponseUnion<typeof LoadBalancerStatisticsEndpointGetAttachedPullZonesErrorSchemas>;
export type LoadBalancerStatisticsEndpointGetAttachedPullZonesResponse = LoadBalancerStatisticsEndpointGetAttachedPullZonesSuccess | LoadBalancerStatisticsEndpointGetAttachedPullZonesError;
export type LoadBalancerStatisticsEndpointGetAttachedPullZonesFailure = OperationFailure<typeof LoadBalancerStatisticsEndpointGetAttachedPullZonesErrorSchemas>;

const loadBalancerStatisticsEndpointGetAttachedPullZonesOperation: OperationDescriptor<typeof LoadBalancerStatisticsEndpointGetAttachedPullZonesSuccessSchemas, typeof LoadBalancerStatisticsEndpointGetAttachedPullZonesErrorSchemas> = {
    name: "loadBalancerStatisticsEndpointGetAttachedPullZones",
    method: "GET",
    path: "/loadbalancer/{loadBalancerId}/pullzones",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: LoadBalancerStatisticsEndpointGetAttachedPullZonesInput,
    success: LoadBalancerStatisticsEndpointGetAttachedPullZonesSuccessSchemas,
    error: LoadBalancerStatisticsEndpointGetAttachedPullZonesErrorSchemas,
  };
export const LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsInput = Schema.Struct({
    query: Schema.optional(Schema.Struct({
      from: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      to: Schema.optional(Schema.NullOr(Schemas.DateTimeZ))
    }))
  });

export type LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsInput = SchemaType<typeof LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsInput>;

export const LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsResponseStatus200 = Schema.Array(Schemas.LoadBalancerAccountSummaryModel);
export const LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsResponseStatus401 = Schema.Unknown;
export const LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsResponseStatus500 = Schema.Unknown;
const LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsSuccessSchemas = {
    "200": { schema: LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsResponseStatus200, kind: "json" },
  } as const;
const LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsErrorSchemas = {
    "400": { schema: LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsResponseStatus400, kind: "json" },
    "401": { schema: LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsResponseStatus401, kind: "empty" },
    "500": { schema: LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsResponseStatus500, kind: "empty" },
  } as const;

export type LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsSuccess = ResponseUnion<typeof LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsSuccessSchemas>;
export type LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsError = ResponseUnion<typeof LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsErrorSchemas>;
export type LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsResponse = LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsSuccess | LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsError;
export type LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsFailure = OperationFailure<typeof LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsErrorSchemas>;

const loadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsOperation: OperationDescriptor<typeof LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsSuccessSchemas, typeof LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsErrorSchemas> = {
    name: "loadBalancerStatisticsEndpointGetLoadBalancerAccountStatistics",
    method: "GET",
    path: "/loadbalancer/statistics",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsInput,
    success: LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsSuccessSchemas,
    error: LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsErrorSchemas,
  };
export const LoadBalancerUsageEndpointGetLoadBalancerUsageInput = Schema.Struct({
    path: Schema.Struct({
      loadBalancerId: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      year: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int()))),
      month: Schema.optional(Schema.NullOr(Schema.Number.pipe(Schema.int())))
    }))
  });

export type LoadBalancerUsageEndpointGetLoadBalancerUsageInput = SchemaType<typeof LoadBalancerUsageEndpointGetLoadBalancerUsageInput>;

export const LoadBalancerUsageEndpointGetLoadBalancerUsageResponseStatus200 = Schemas.LoadBalancerUsageModel;
export const LoadBalancerUsageEndpointGetLoadBalancerUsageResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerUsageEndpointGetLoadBalancerUsageResponseStatus401 = Schema.Unknown;
export const LoadBalancerUsageEndpointGetLoadBalancerUsageResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerUsageEndpointGetLoadBalancerUsageResponseStatus500 = Schema.Unknown;
const LoadBalancerUsageEndpointGetLoadBalancerUsageSuccessSchemas = {
    "200": { schema: LoadBalancerUsageEndpointGetLoadBalancerUsageResponseStatus200, kind: "json" },
  } as const;
const LoadBalancerUsageEndpointGetLoadBalancerUsageErrorSchemas = {
    "400": { schema: LoadBalancerUsageEndpointGetLoadBalancerUsageResponseStatus400, kind: "json" },
    "401": { schema: LoadBalancerUsageEndpointGetLoadBalancerUsageResponseStatus401, kind: "empty" },
    "404": { schema: LoadBalancerUsageEndpointGetLoadBalancerUsageResponseStatus404, kind: "json" },
    "500": { schema: LoadBalancerUsageEndpointGetLoadBalancerUsageResponseStatus500, kind: "empty" },
  } as const;

export type LoadBalancerUsageEndpointGetLoadBalancerUsageSuccess = ResponseUnion<typeof LoadBalancerUsageEndpointGetLoadBalancerUsageSuccessSchemas>;
export type LoadBalancerUsageEndpointGetLoadBalancerUsageError = ResponseUnion<typeof LoadBalancerUsageEndpointGetLoadBalancerUsageErrorSchemas>;
export type LoadBalancerUsageEndpointGetLoadBalancerUsageResponse = LoadBalancerUsageEndpointGetLoadBalancerUsageSuccess | LoadBalancerUsageEndpointGetLoadBalancerUsageError;
export type LoadBalancerUsageEndpointGetLoadBalancerUsageFailure = OperationFailure<typeof LoadBalancerUsageEndpointGetLoadBalancerUsageErrorSchemas>;

const loadBalancerUsageEndpointGetLoadBalancerUsageOperation: OperationDescriptor<typeof LoadBalancerUsageEndpointGetLoadBalancerUsageSuccessSchemas, typeof LoadBalancerUsageEndpointGetLoadBalancerUsageErrorSchemas> = {
    name: "loadBalancerUsageEndpointGetLoadBalancerUsage",
    method: "GET",
    path: "/loadbalancer/{loadBalancerId}/usage",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: LoadBalancerUsageEndpointGetLoadBalancerUsageInput,
    success: LoadBalancerUsageEndpointGetLoadBalancerUsageSuccessSchemas,
    error: LoadBalancerUsageEndpointGetLoadBalancerUsageErrorSchemas,
  };
export const GetDnsZoneStatisticsEndpointStatisticsInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    }),
    query: Schema.optional(Schema.Struct({
      dateFrom: Schema.optional(Schema.NullOr(Schemas.DateTimeZ)),
      dateTo: Schema.optional(Schema.NullOr(Schemas.DateTimeZ))
    }))
  });

export type GetDnsZoneStatisticsEndpointStatisticsInput = SchemaType<typeof GetDnsZoneStatisticsEndpointStatisticsInput>;

export const GetDnsZoneStatisticsEndpointStatisticsResponseStatus200 = Schemas.DnsZoneStatisticsModel;
export const GetDnsZoneStatisticsEndpointStatisticsResponseStatus401 = Schema.Unknown;
export const GetDnsZoneStatisticsEndpointStatisticsResponseStatus404 = Schema.Unknown;
export const GetDnsZoneStatisticsEndpointStatisticsResponseStatus500 = Schema.Unknown;
const GetDnsZoneStatisticsEndpointStatisticsSuccessSchemas = {
    "200": { schema: GetDnsZoneStatisticsEndpointStatisticsResponseStatus200, kind: "json" },
  } as const;
const GetDnsZoneStatisticsEndpointStatisticsErrorSchemas = {
    "401": { schema: GetDnsZoneStatisticsEndpointStatisticsResponseStatus401, kind: "empty" },
    "404": { schema: GetDnsZoneStatisticsEndpointStatisticsResponseStatus404, kind: "empty" },
    "500": { schema: GetDnsZoneStatisticsEndpointStatisticsResponseStatus500, kind: "empty" },
  } as const;

export type GetDnsZoneStatisticsEndpointStatisticsSuccess = ResponseUnion<typeof GetDnsZoneStatisticsEndpointStatisticsSuccessSchemas>;
export type GetDnsZoneStatisticsEndpointStatisticsError = ResponseUnion<typeof GetDnsZoneStatisticsEndpointStatisticsErrorSchemas>;
export type GetDnsZoneStatisticsEndpointStatisticsResponse = GetDnsZoneStatisticsEndpointStatisticsSuccess | GetDnsZoneStatisticsEndpointStatisticsError;
export type GetDnsZoneStatisticsEndpointStatisticsFailure = OperationFailure<typeof GetDnsZoneStatisticsEndpointStatisticsErrorSchemas>;

const getDnsZoneStatisticsEndpointStatisticsOperation: OperationDescriptor<typeof GetDnsZoneStatisticsEndpointStatisticsSuccessSchemas, typeof GetDnsZoneStatisticsEndpointStatisticsErrorSchemas> = {
    name: "getDnsZoneStatisticsEndpointStatistics",
    method: "GET",
    path: "/dnszone/{id}/statistics",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: GetDnsZoneStatisticsEndpointStatisticsInput,
    success: GetDnsZoneStatisticsEndpointStatisticsSuccessSchemas,
    error: GetDnsZoneStatisticsEndpointStatisticsErrorSchemas,
  };
export const ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneInput = SchemaType<typeof ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneInput>;

export const ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneResponseStatus200 = Schemas.DnsSecDsRecordModel;
export const ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneResponseStatus401 = Schema.Unknown;
export const ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneResponseStatus404 = Schema.Unknown;
export const ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneResponseStatus500 = Schema.Unknown;
const ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneSuccessSchemas = {
    "200": { schema: ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneResponseStatus200, kind: "json" },
  } as const;
const ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneErrorSchemas = {
    "401": { schema: ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneResponseStatus401, kind: "empty" },
    "404": { schema: ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneResponseStatus404, kind: "empty" },
    "500": { schema: ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneResponseStatus500, kind: "empty" },
  } as const;

export type ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneSuccess = ResponseUnion<typeof ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneSuccessSchemas>;
export type ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneError = ResponseUnion<typeof ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneErrorSchemas>;
export type ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneResponse = ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneSuccess | ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneError;
export type ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneFailure = OperationFailure<typeof ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneErrorSchemas>;

const manageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneOperation: OperationDescriptor<typeof ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneSuccessSchemas, typeof ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneErrorSchemas> = {
    name: "manageDnsZoneDnsSecEndpointEnableDnsSecDnsZone",
    method: "POST",
    path: "/dnszone/{id}/dnssec",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneInput,
    success: ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneSuccessSchemas,
    error: ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneErrorSchemas,
  };
export const ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneInput = SchemaType<typeof ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneInput>;

export const ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneResponseStatus200 = Schemas.DnsSecDsRecordModel;
export const ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneResponseStatus401 = Schema.Unknown;
export const ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneResponseStatus404 = Schema.Unknown;
export const ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneResponseStatus500 = Schema.Unknown;
const ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneSuccessSchemas = {
    "200": { schema: ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneResponseStatus200, kind: "json" },
  } as const;
const ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneErrorSchemas = {
    "401": { schema: ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneResponseStatus401, kind: "empty" },
    "404": { schema: ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneResponseStatus404, kind: "empty" },
    "500": { schema: ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneResponseStatus500, kind: "empty" },
  } as const;

export type ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneSuccess = ResponseUnion<typeof ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneSuccessSchemas>;
export type ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneError = ResponseUnion<typeof ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneErrorSchemas>;
export type ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneResponse = ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneSuccess | ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneError;
export type ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneFailure = OperationFailure<typeof ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneErrorSchemas>;

const manageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneOperation: OperationDescriptor<typeof ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneSuccessSchemas, typeof ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneErrorSchemas> = {
    name: "manageDnsZoneDnsSecEndpointDisableDnsSecDnsZone",
    method: "DELETE",
    path: "/dnszone/{id}/dnssec",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneInput,
    success: ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneSuccessSchemas,
    error: ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneErrorSchemas,
  };
export const TriggerDnsZoneRecordScanEndpointTriggerScanInput = Schema.Struct({
    body: Schemas.TriggerDnsZoneRecordScanRequest
  });

export type TriggerDnsZoneRecordScanEndpointTriggerScanInput = SchemaType<typeof TriggerDnsZoneRecordScanEndpointTriggerScanInput>;

export const TriggerDnsZoneRecordScanEndpointTriggerScanResponseStatus200 = Schemas.DnsZoneRecordScanTriggerResponse;
export const TriggerDnsZoneRecordScanEndpointTriggerScanResponseStatus400 = Schema.Unknown;
export const TriggerDnsZoneRecordScanEndpointTriggerScanResponseStatus401 = Schema.Unknown;
export const TriggerDnsZoneRecordScanEndpointTriggerScanResponseStatus404 = Schema.Unknown;
const TriggerDnsZoneRecordScanEndpointTriggerScanSuccessSchemas = {
    "200": { schema: TriggerDnsZoneRecordScanEndpointTriggerScanResponseStatus200, kind: "json" },
  } as const;
const TriggerDnsZoneRecordScanEndpointTriggerScanErrorSchemas = {
    "400": { schema: TriggerDnsZoneRecordScanEndpointTriggerScanResponseStatus400, kind: "empty" },
    "401": { schema: TriggerDnsZoneRecordScanEndpointTriggerScanResponseStatus401, kind: "empty" },
    "404": { schema: TriggerDnsZoneRecordScanEndpointTriggerScanResponseStatus404, kind: "empty" },
  } as const;

export type TriggerDnsZoneRecordScanEndpointTriggerScanSuccess = ResponseUnion<typeof TriggerDnsZoneRecordScanEndpointTriggerScanSuccessSchemas>;
export type TriggerDnsZoneRecordScanEndpointTriggerScanError = ResponseUnion<typeof TriggerDnsZoneRecordScanEndpointTriggerScanErrorSchemas>;
export type TriggerDnsZoneRecordScanEndpointTriggerScanResponse = TriggerDnsZoneRecordScanEndpointTriggerScanSuccess | TriggerDnsZoneRecordScanEndpointTriggerScanError;
export type TriggerDnsZoneRecordScanEndpointTriggerScanFailure = OperationFailure<typeof TriggerDnsZoneRecordScanEndpointTriggerScanErrorSchemas>;

const triggerDnsZoneRecordScanEndpointTriggerScanOperation: OperationDescriptor<typeof TriggerDnsZoneRecordScanEndpointTriggerScanSuccessSchemas, typeof TriggerDnsZoneRecordScanEndpointTriggerScanErrorSchemas> = {
    name: "triggerDnsZoneRecordScanEndpointTriggerScan",
    method: "POST",
    path: "/dnszone/records/scan",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: TriggerDnsZoneRecordScanEndpointTriggerScanInput,
    contentType: "application/json",
    success: TriggerDnsZoneRecordScanEndpointTriggerScanSuccessSchemas,
    error: TriggerDnsZoneRecordScanEndpointTriggerScanErrorSchemas,
  };
export const TriggerDnsZoneRecordScanEndpointGetLatestScanInput = Schema.Struct({
    path: Schema.Struct({
      zoneId: Schema.Number.pipe(Schema.int())
    })
  });

export type TriggerDnsZoneRecordScanEndpointGetLatestScanInput = SchemaType<typeof TriggerDnsZoneRecordScanEndpointGetLatestScanInput>;

export const TriggerDnsZoneRecordScanEndpointGetLatestScanResponseStatus200 = Schemas.DnsZoneRecordScanJobResponse;
export const TriggerDnsZoneRecordScanEndpointGetLatestScanResponseStatus401 = Schema.Unknown;
export const TriggerDnsZoneRecordScanEndpointGetLatestScanResponseStatus404 = Schema.Unknown;
const TriggerDnsZoneRecordScanEndpointGetLatestScanSuccessSchemas = {
    "200": { schema: TriggerDnsZoneRecordScanEndpointGetLatestScanResponseStatus200, kind: "json" },
  } as const;
const TriggerDnsZoneRecordScanEndpointGetLatestScanErrorSchemas = {
    "401": { schema: TriggerDnsZoneRecordScanEndpointGetLatestScanResponseStatus401, kind: "empty" },
    "404": { schema: TriggerDnsZoneRecordScanEndpointGetLatestScanResponseStatus404, kind: "empty" },
  } as const;

export type TriggerDnsZoneRecordScanEndpointGetLatestScanSuccess = ResponseUnion<typeof TriggerDnsZoneRecordScanEndpointGetLatestScanSuccessSchemas>;
export type TriggerDnsZoneRecordScanEndpointGetLatestScanError = ResponseUnion<typeof TriggerDnsZoneRecordScanEndpointGetLatestScanErrorSchemas>;
export type TriggerDnsZoneRecordScanEndpointGetLatestScanResponse = TriggerDnsZoneRecordScanEndpointGetLatestScanSuccess | TriggerDnsZoneRecordScanEndpointGetLatestScanError;
export type TriggerDnsZoneRecordScanEndpointGetLatestScanFailure = OperationFailure<typeof TriggerDnsZoneRecordScanEndpointGetLatestScanErrorSchemas>;

const triggerDnsZoneRecordScanEndpointGetLatestScanOperation: OperationDescriptor<typeof TriggerDnsZoneRecordScanEndpointGetLatestScanSuccessSchemas, typeof TriggerDnsZoneRecordScanEndpointGetLatestScanErrorSchemas> = {
    name: "triggerDnsZoneRecordScanEndpointGetLatestScan",
    method: "GET",
    path: "/dnszone/{zoneId}/records/scan",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: TriggerDnsZoneRecordScanEndpointGetLatestScanInput,
    success: TriggerDnsZoneRecordScanEndpointGetLatestScanSuccessSchemas,
    error: TriggerDnsZoneRecordScanEndpointGetLatestScanErrorSchemas,
  };
export const GetBillingDetailsEndpointGetBillingDetailsResponseStatus200 = Schemas.BillingModel;
export const GetBillingDetailsEndpointGetBillingDetailsResponseStatus401 = Schema.Unknown;
export const GetBillingDetailsEndpointGetBillingDetailsResponseStatus500 = Schema.Unknown;
const GetBillingDetailsEndpointGetBillingDetailsSuccessSchemas = {
    "200": { schema: GetBillingDetailsEndpointGetBillingDetailsResponseStatus200, kind: "json" },
  } as const;
const GetBillingDetailsEndpointGetBillingDetailsErrorSchemas = {
    "401": { schema: GetBillingDetailsEndpointGetBillingDetailsResponseStatus401, kind: "empty" },
    "500": { schema: GetBillingDetailsEndpointGetBillingDetailsResponseStatus500, kind: "empty" },
  } as const;

export type GetBillingDetailsEndpointGetBillingDetailsSuccess = ResponseUnion<typeof GetBillingDetailsEndpointGetBillingDetailsSuccessSchemas>;
export type GetBillingDetailsEndpointGetBillingDetailsError = ResponseUnion<typeof GetBillingDetailsEndpointGetBillingDetailsErrorSchemas>;
export type GetBillingDetailsEndpointGetBillingDetailsResponse = GetBillingDetailsEndpointGetBillingDetailsSuccess | GetBillingDetailsEndpointGetBillingDetailsError;
export type GetBillingDetailsEndpointGetBillingDetailsFailure = OperationFailure<typeof GetBillingDetailsEndpointGetBillingDetailsErrorSchemas>;

const getBillingDetailsEndpointGetBillingDetailsOperation: OperationDescriptor<typeof GetBillingDetailsEndpointGetBillingDetailsSuccessSchemas, typeof GetBillingDetailsEndpointGetBillingDetailsErrorSchemas> = {
    name: "getBillingDetailsEndpointGetBillingDetails",
    method: "GET",
    path: "/billing",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    success: GetBillingDetailsEndpointGetBillingDetailsSuccessSchemas,
    error: GetBillingDetailsEndpointGetBillingDetailsErrorSchemas,
  };
export const DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfInput = Schema.Struct({
    path: Schema.Struct({
      id: Schema.Number.pipe(Schema.int())
    })
  });

export type DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfInput = SchemaType<typeof DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfInput>;

export const DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfResponseStatus200 = Schema.Uint8ArrayFromSelf;
export const DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfResponseStatus404 = Schema.Unknown;
const DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfSuccessSchemas = {
    "200": { schema: DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfResponseStatus200, kind: "binary" },
  } as const;
const DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfErrorSchemas = {
    "404": { schema: DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfResponseStatus404, kind: "empty" },
  } as const;

export type DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfSuccess = ResponseUnion<typeof DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfSuccessSchemas>;
export type DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfError = ResponseUnion<typeof DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfErrorSchemas>;
export type DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfResponse = DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfSuccess | DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfError;
export type DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfFailure = OperationFailure<typeof DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfErrorSchemas>;

const downloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfOperation: OperationDescriptor<typeof DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfSuccessSchemas, typeof DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfErrorSchemas> = {
    name: "downloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdf",
    method: "GET",
    path: "/billing/payment-request-invoice/{id}/pdf",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfInput,
    success: DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfSuccessSchemas,
    error: DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfErrorSchemas,
  };
export const GetPaymentRequestsEndpointGetPaymentRequestsResponseStatus200 = Schema.Array(Schemas.PaymentRequestModel);
export const GetPaymentRequestsEndpointGetPaymentRequestsResponseStatus401 = Schema.Unknown;
export const GetPaymentRequestsEndpointGetPaymentRequestsResponseStatus500 = Schema.Unknown;
const GetPaymentRequestsEndpointGetPaymentRequestsSuccessSchemas = {
    "200": { schema: GetPaymentRequestsEndpointGetPaymentRequestsResponseStatus200, kind: "json" },
  } as const;
const GetPaymentRequestsEndpointGetPaymentRequestsErrorSchemas = {
    "401": { schema: GetPaymentRequestsEndpointGetPaymentRequestsResponseStatus401, kind: "empty" },
    "500": { schema: GetPaymentRequestsEndpointGetPaymentRequestsResponseStatus500, kind: "empty" },
  } as const;

export type GetPaymentRequestsEndpointGetPaymentRequestsSuccess = ResponseUnion<typeof GetPaymentRequestsEndpointGetPaymentRequestsSuccessSchemas>;
export type GetPaymentRequestsEndpointGetPaymentRequestsError = ResponseUnion<typeof GetPaymentRequestsEndpointGetPaymentRequestsErrorSchemas>;
export type GetPaymentRequestsEndpointGetPaymentRequestsResponse = GetPaymentRequestsEndpointGetPaymentRequestsSuccess | GetPaymentRequestsEndpointGetPaymentRequestsError;
export type GetPaymentRequestsEndpointGetPaymentRequestsFailure = OperationFailure<typeof GetPaymentRequestsEndpointGetPaymentRequestsErrorSchemas>;

const getPaymentRequestsEndpointGetPaymentRequestsOperation: OperationDescriptor<typeof GetPaymentRequestsEndpointGetPaymentRequestsSuccessSchemas, typeof GetPaymentRequestsEndpointGetPaymentRequestsErrorSchemas> = {
    name: "getPaymentRequestsEndpointGetPaymentRequests",
    method: "GET",
    path: "/billing/payment-requests",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    success: GetPaymentRequestsEndpointGetPaymentRequestsSuccessSchemas,
    error: GetPaymentRequestsEndpointGetPaymentRequestsErrorSchemas,
  };
export const BillingSummaryPublicGetBillingSummaryPdfInput = Schema.Struct({
    path: Schema.Struct({
      billingRecordId: Schema.Number.pipe(Schema.int())
    })
  });

export type BillingSummaryPublicGetBillingSummaryPdfInput = SchemaType<typeof BillingSummaryPublicGetBillingSummaryPdfInput>;

export const BillingSummaryPublicGetBillingSummaryPdfResponseStatus200 = Schema.Undefined;
export const BillingSummaryPublicGetBillingSummaryPdfResponseStatus403 = Schema.Unknown;
export const BillingSummaryPublicGetBillingSummaryPdfResponseStatus404 = Schema.Unknown;
export const BillingSummaryPublicGetBillingSummaryPdfResponseStatus503 = Schema.Unknown;
const BillingSummaryPublicGetBillingSummaryPdfSuccessSchemas = {
    "200": { schema: BillingSummaryPublicGetBillingSummaryPdfResponseStatus200, kind: "empty" },
  } as const;
const BillingSummaryPublicGetBillingSummaryPdfErrorSchemas = {
    "403": { schema: BillingSummaryPublicGetBillingSummaryPdfResponseStatus403, kind: "empty" },
    "404": { schema: BillingSummaryPublicGetBillingSummaryPdfResponseStatus404, kind: "empty" },
    "503": { schema: BillingSummaryPublicGetBillingSummaryPdfResponseStatus503, kind: "empty" },
  } as const;

export type BillingSummaryPublicGetBillingSummaryPdfSuccess = ResponseUnion<typeof BillingSummaryPublicGetBillingSummaryPdfSuccessSchemas>;
export type BillingSummaryPublicGetBillingSummaryPdfError = ResponseUnion<typeof BillingSummaryPublicGetBillingSummaryPdfErrorSchemas>;
export type BillingSummaryPublicGetBillingSummaryPdfResponse = BillingSummaryPublicGetBillingSummaryPdfSuccess | BillingSummaryPublicGetBillingSummaryPdfError;
export type BillingSummaryPublicGetBillingSummaryPdfFailure = OperationFailure<typeof BillingSummaryPublicGetBillingSummaryPdfErrorSchemas>;

const billingSummaryPublicGetBillingSummaryPdfOperation: OperationDescriptor<typeof BillingSummaryPublicGetBillingSummaryPdfSuccessSchemas, typeof BillingSummaryPublicGetBillingSummaryPdfErrorSchemas> = {
    name: "billingSummaryPublicGetBillingSummaryPdf",
    method: "GET",
    path: "/billing/summary/{billingRecordId}/pdf",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: BillingSummaryPublicGetBillingSummaryPdfInput,
    success: BillingSummaryPublicGetBillingSummaryPdfSuccessSchemas,
    error: BillingSummaryPublicGetBillingSummaryPdfErrorSchemas,
  };
export const GetBillingSummaryEndpointGetSummaryEndpointResponseStatus200 = Schema.Array(Schemas.BillingSummaryItem);
export const GetBillingSummaryEndpointGetSummaryEndpointResponseStatus401 = Schema.Unknown;
export const GetBillingSummaryEndpointGetSummaryEndpointResponseStatus500 = Schema.Unknown;
const GetBillingSummaryEndpointGetSummaryEndpointSuccessSchemas = {
    "200": { schema: GetBillingSummaryEndpointGetSummaryEndpointResponseStatus200, kind: "json" },
  } as const;
const GetBillingSummaryEndpointGetSummaryEndpointErrorSchemas = {
    "401": { schema: GetBillingSummaryEndpointGetSummaryEndpointResponseStatus401, kind: "empty" },
    "500": { schema: GetBillingSummaryEndpointGetSummaryEndpointResponseStatus500, kind: "empty" },
  } as const;

export type GetBillingSummaryEndpointGetSummaryEndpointSuccess = ResponseUnion<typeof GetBillingSummaryEndpointGetSummaryEndpointSuccessSchemas>;
export type GetBillingSummaryEndpointGetSummaryEndpointError = ResponseUnion<typeof GetBillingSummaryEndpointGetSummaryEndpointErrorSchemas>;
export type GetBillingSummaryEndpointGetSummaryEndpointResponse = GetBillingSummaryEndpointGetSummaryEndpointSuccess | GetBillingSummaryEndpointGetSummaryEndpointError;
export type GetBillingSummaryEndpointGetSummaryEndpointFailure = OperationFailure<typeof GetBillingSummaryEndpointGetSummaryEndpointErrorSchemas>;

const getBillingSummaryEndpointGetSummaryEndpointOperation: OperationDescriptor<typeof GetBillingSummaryEndpointGetSummaryEndpointSuccessSchemas, typeof GetBillingSummaryEndpointGetSummaryEndpointErrorSchemas> = {
    name: "getBillingSummaryEndpointGetSummaryEndpoint",
    method: "GET",
    path: "/billing/summary",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    success: GetBillingSummaryEndpointGetSummaryEndpointSuccessSchemas,
    error: GetBillingSummaryEndpointGetSummaryEndpointErrorSchemas,
  };
export const ApiKeyPublicGetApiKeysByAccountEndpointInput = Schema.Struct({
    query: Schema.optional(Schema.Struct({
      page: Schema.optional(Schema.Number.pipe(Schema.int())),
      perPage: Schema.optional(Schema.Number.pipe(Schema.int()))
    }))
  });

export type ApiKeyPublicGetApiKeysByAccountEndpointInput = SchemaType<typeof ApiKeyPublicGetApiKeysByAccountEndpointInput>;

export const ApiKeyPublicGetApiKeysByAccountEndpointResponseStatus200 = Schemas.PaginationListModelOfApiKeyModel;
export const ApiKeyPublicGetApiKeysByAccountEndpointResponseStatus401 = Schema.Unknown;
export const ApiKeyPublicGetApiKeysByAccountEndpointResponseStatus500 = Schema.Unknown;
const ApiKeyPublicGetApiKeysByAccountEndpointSuccessSchemas = {
    "200": { schema: ApiKeyPublicGetApiKeysByAccountEndpointResponseStatus200, kind: "json" },
  } as const;
const ApiKeyPublicGetApiKeysByAccountEndpointErrorSchemas = {
    "401": { schema: ApiKeyPublicGetApiKeysByAccountEndpointResponseStatus401, kind: "empty" },
    "500": { schema: ApiKeyPublicGetApiKeysByAccountEndpointResponseStatus500, kind: "empty" },
  } as const;

export type ApiKeyPublicGetApiKeysByAccountEndpointSuccess = ResponseUnion<typeof ApiKeyPublicGetApiKeysByAccountEndpointSuccessSchemas>;
export type ApiKeyPublicGetApiKeysByAccountEndpointError = ResponseUnion<typeof ApiKeyPublicGetApiKeysByAccountEndpointErrorSchemas>;
export type ApiKeyPublicGetApiKeysByAccountEndpointResponse = ApiKeyPublicGetApiKeysByAccountEndpointSuccess | ApiKeyPublicGetApiKeysByAccountEndpointError;
export type ApiKeyPublicGetApiKeysByAccountEndpointFailure = OperationFailure<typeof ApiKeyPublicGetApiKeysByAccountEndpointErrorSchemas>;

const apiKeyPublicGetApiKeysByAccountEndpointOperation: OperationDescriptor<typeof ApiKeyPublicGetApiKeysByAccountEndpointSuccessSchemas, typeof ApiKeyPublicGetApiKeysByAccountEndpointErrorSchemas> = {
    name: "apiKeyPublicGetApiKeysByAccountEndpoint",
    method: "GET",
    path: "/apikey",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["AccessKey"],
    securityAlternatives: [securitySchemes["AccessKey"], securitySchemes["bearer"]],
    input: ApiKeyPublicGetApiKeysByAccountEndpointInput,
    success: ApiKeyPublicGetApiKeysByAccountEndpointSuccessSchemas,
    error: ApiKeyPublicGetApiKeysByAccountEndpointErrorSchemas,
  };
export const GetAffiliateDetailsEndpointAffiliateDetailsResponseStatus200 = Schemas.BillingAffiliateDetailsModel;
export const GetAffiliateDetailsEndpointAffiliateDetailsResponseStatus401 = Schema.Unknown;
export const GetAffiliateDetailsEndpointAffiliateDetailsResponseStatus500 = Schema.Unknown;
const GetAffiliateDetailsEndpointAffiliateDetailsSuccessSchemas = {
    "200": { schema: GetAffiliateDetailsEndpointAffiliateDetailsResponseStatus200, kind: "json" },
  } as const;
const GetAffiliateDetailsEndpointAffiliateDetailsErrorSchemas = {
    "401": { schema: GetAffiliateDetailsEndpointAffiliateDetailsResponseStatus401, kind: "empty" },
    "500": { schema: GetAffiliateDetailsEndpointAffiliateDetailsResponseStatus500, kind: "empty" },
  } as const;

export type GetAffiliateDetailsEndpointAffiliateDetailsSuccess = ResponseUnion<typeof GetAffiliateDetailsEndpointAffiliateDetailsSuccessSchemas>;
export type GetAffiliateDetailsEndpointAffiliateDetailsError = ResponseUnion<typeof GetAffiliateDetailsEndpointAffiliateDetailsErrorSchemas>;
export type GetAffiliateDetailsEndpointAffiliateDetailsResponse = GetAffiliateDetailsEndpointAffiliateDetailsSuccess | GetAffiliateDetailsEndpointAffiliateDetailsError;
export type GetAffiliateDetailsEndpointAffiliateDetailsFailure = OperationFailure<typeof GetAffiliateDetailsEndpointAffiliateDetailsErrorSchemas>;

const getAffiliateDetailsEndpointAffiliateDetailsOperation: OperationDescriptor<typeof GetAffiliateDetailsEndpointAffiliateDetailsSuccessSchemas, typeof GetAffiliateDetailsEndpointAffiliateDetailsErrorSchemas> = {
    name: "getAffiliateDetailsEndpointAffiliateDetails",
    method: "GET",
    path: "/billing/affiliate",
    baseUrl: "https://api.bunny.net",
    security: securitySchemes["Scoped API Key"],
    securityAlternatives: [securitySchemes["Scoped API Key"], securitySchemes["AccessKey"], securitySchemes["bearer"]],
    success: GetAffiliateDetailsEndpointAffiliateDetailsSuccessSchemas,
    error: GetAffiliateDetailsEndpointAffiliateDetailsErrorSchemas,
  };
/** The operations of `BunnyCore`, one method per spec operation. */
export interface BunnyCoreService {
  readonly countriesPublicGetCountryList: () => Effect.Effect<CountriesPublicGetCountryListSuccess, CountriesPublicGetCountryListFailure | BunnyClientError>
  readonly dnsZonePublicIndex: (input: DnsZonePublicIndexInput) => Effect.Effect<DnsZonePublicIndexSuccess, DnsZonePublicIndexFailure | BunnyClientError>
  readonly dnsZonePublicAdd: (input: DnsZonePublicAddInput) => Effect.Effect<DnsZonePublicAddSuccess, DnsZonePublicAddFailure | BunnyClientError>
  readonly dnsZonePublicIndex2: (input: DnsZonePublicIndex2Input) => Effect.Effect<DnsZonePublicIndex2Success, DnsZonePublicIndex2Failure | BunnyClientError>
  readonly dnsZonePublicUpdate: (input: DnsZonePublicUpdateInput) => Effect.Effect<DnsZonePublicUpdateSuccess, DnsZonePublicUpdateFailure | BunnyClientError>
  readonly dnsZonePublicDelete: (input: DnsZonePublicDeleteInput) => Effect.Effect<DnsZonePublicDeleteSuccess, DnsZonePublicDeleteFailure | BunnyClientError>
  readonly dnsZonePublicResolve: (input: DnsZonePublicResolveInput) => Effect.Effect<DnsZonePublicResolveSuccess, DnsZonePublicResolveFailure | BunnyClientError>
  readonly dnsZonePublicExport: (input: DnsZonePublicExportInput) => Effect.Effect<DnsZonePublicExportSuccess, DnsZonePublicExportFailure | BunnyClientError>
  readonly dnsZonePublicCheckAvailability: (input: DnsZonePublicCheckAvailabilityInput) => Effect.Effect<DnsZonePublicCheckAvailabilitySuccess, DnsZonePublicCheckAvailabilityFailure | BunnyClientError>
  readonly dnsZonePublicListDnsZoneRecords: (input: DnsZonePublicListDnsZoneRecordsInput) => Effect.Effect<DnsZonePublicListDnsZoneRecordsSuccess, DnsZonePublicListDnsZoneRecordsFailure | BunnyClientError>
  readonly dnsZonePublicAddRecord: (input: DnsZonePublicAddRecordInput) => Effect.Effect<DnsZonePublicAddRecordSuccess, DnsZonePublicAddRecordFailure | BunnyClientError>
  readonly dnsZonePublicUpdateRecord: (input: DnsZonePublicUpdateRecordInput) => Effect.Effect<DnsZonePublicUpdateRecordSuccess, DnsZonePublicUpdateRecordFailure | BunnyClientError>
  readonly dnsZonePublicDeleteRecord: (input: DnsZonePublicDeleteRecordInput) => Effect.Effect<DnsZonePublicDeleteRecordSuccess, DnsZonePublicDeleteRecordFailure | BunnyClientError>
  readonly dnsZonePublicImport: (input: DnsZonePublicImportInput) => Effect.Effect<DnsZonePublicImportSuccess, DnsZonePublicImportFailure | BunnyClientError>
  readonly dnsZonePublicIssueWildcardCertificate: (input: DnsZonePublicIssueWildcardCertificateInput) => Effect.Effect<DnsZonePublicIssueWildcardCertificateSuccess, DnsZonePublicIssueWildcardCertificateFailure | BunnyClientError>
  readonly pullZonePublicIndexAll: (input: PullZonePublicIndexAllInput) => Effect.Effect<PullZonePublicIndexAllSuccess, PullZonePublicIndexAllFailure | BunnyClientError>
  readonly pullZonePublicAdd: (input: PullZonePublicAddInput) => Effect.Effect<PullZonePublicAddSuccess, PullZonePublicAddFailure | BunnyClientError>
  readonly pullZonePublicCount: () => Effect.Effect<PullZonePublicCountSuccess, PullZonePublicCountFailure | BunnyClientError>
  readonly pullZonePublicIndex: (input: PullZonePublicIndexInput) => Effect.Effect<PullZonePublicIndexSuccess, PullZonePublicIndexFailure | BunnyClientError>
  readonly pullZonePublicUpdatePullZone: (input: PullZonePublicUpdatePullZoneInput) => Effect.Effect<PullZonePublicUpdatePullZoneSuccess, PullZonePublicUpdatePullZoneFailure | BunnyClientError>
  readonly pullZonePublicDelete: (input: PullZonePublicDeleteInput) => Effect.Effect<PullZonePublicDeleteSuccess, PullZonePublicDeleteFailure | BunnyClientError>
  readonly pullZonePublicDeleteEdgeRule: (input: PullZonePublicDeleteEdgeRuleInput) => Effect.Effect<PullZonePublicDeleteEdgeRuleSuccess, PullZonePublicDeleteEdgeRuleFailure | BunnyClientError>
  readonly pullZonePublicAddEdgeRule: (input: PullZonePublicAddEdgeRuleInput) => Effect.Effect<PullZonePublicAddEdgeRuleSuccess, PullZonePublicAddEdgeRuleFailure | BunnyClientError>
  readonly pullZonePublicSetEdgeRuleEnabled: (input: PullZonePublicSetEdgeRuleEnabledInput) => Effect.Effect<PullZonePublicSetEdgeRuleEnabledSuccess, PullZonePublicSetEdgeRuleEnabledFailure | BunnyClientError>
  readonly pullZonePublicUpdatePrivateKeyType: (input: PullZonePublicUpdatePrivateKeyTypeInput) => Effect.Effect<PullZonePublicUpdatePrivateKeyTypeSuccess, PullZonePublicUpdatePrivateKeyTypeFailure | BunnyClientError>
  readonly pullZonePublicLoadFreeCertificate: (input: PullZonePublicLoadFreeCertificateInput) => Effect.Effect<PullZonePublicLoadFreeCertificateSuccess, PullZonePublicLoadFreeCertificateFailure | BunnyClientError>
  readonly pullZonePublicRequestExternalDnsCertificate: (input: PullZonePublicRequestExternalDnsCertificateInput) => Effect.Effect<PullZonePublicRequestExternalDnsCertificateSuccess, PullZonePublicRequestExternalDnsCertificateFailure | BunnyClientError>
  readonly pullZonePublicCompleteExternalDnsCertificate: (input: PullZonePublicCompleteExternalDnsCertificateInput) => Effect.Effect<PullZonePublicCompleteExternalDnsCertificateSuccess, PullZonePublicCompleteExternalDnsCertificateFailure | BunnyClientError>
  readonly pullZonePublicRequestExternalHttpCertificate: (input: PullZonePublicRequestExternalHttpCertificateInput) => Effect.Effect<PullZonePublicRequestExternalHttpCertificateSuccess, PullZonePublicRequestExternalHttpCertificateFailure | BunnyClientError>
  readonly pullZonePublicCompleteExternalHttpCertificate: (input: PullZonePublicCompleteExternalHttpCertificateInput) => Effect.Effect<PullZonePublicCompleteExternalHttpCertificateSuccess, PullZonePublicCompleteExternalHttpCertificateFailure | BunnyClientError>
  readonly pullZonePublicPurgeCachePostByTag: (input: PullZonePublicPurgeCachePostByTagInput) => Effect.Effect<PullZonePublicPurgeCachePostByTagSuccess, PullZonePublicPurgeCachePostByTagFailure | BunnyClientError>
  readonly pullZonePublicCheckAvailability: (input: PullZonePublicCheckAvailabilityInput) => Effect.Effect<PullZonePublicCheckAvailabilitySuccess, PullZonePublicCheckAvailabilityFailure | BunnyClientError>
  readonly pullZonePublicAddCertificate: (input: PullZonePublicAddCertificateInput) => Effect.Effect<PullZonePublicAddCertificateSuccess, PullZonePublicAddCertificateFailure | BunnyClientError>
  readonly pullZonePublicRemoveCertificate: (input: PullZonePublicRemoveCertificateInput) => Effect.Effect<PullZonePublicRemoveCertificateSuccess, PullZonePublicRemoveCertificateFailure | BunnyClientError>
  readonly pullZonePublicAddHostname: (input: PullZonePublicAddHostnameInput) => Effect.Effect<PullZonePublicAddHostnameSuccess, PullZonePublicAddHostnameFailure | BunnyClientError>
  readonly pullZonePublicRemoveHostname: (input: PullZonePublicRemoveHostnameInput) => Effect.Effect<PullZonePublicRemoveHostnameSuccess, PullZonePublicRemoveHostnameFailure | BunnyClientError>
  readonly pullZonePublicSetForceSSL: (input: PullZonePublicSetForceSSLInput) => Effect.Effect<PullZonePublicSetForceSSLSuccess, PullZonePublicSetForceSSLFailure | BunnyClientError>
  readonly resetSecurityKeyEndpointResetSecurityKey: (input: ResetSecurityKeyEndpointResetSecurityKeyInput) => Effect.Effect<ResetSecurityKeyEndpointResetSecurityKeySuccess, ResetSecurityKeyEndpointResetSecurityKeyFailure | BunnyClientError>
  readonly pullZonePublicAddAllowedReferrer: (input: PullZonePublicAddAllowedReferrerInput) => Effect.Effect<PullZonePublicAddAllowedReferrerSuccess, PullZonePublicAddAllowedReferrerFailure | BunnyClientError>
  readonly pullZonePublicRemoveAllowedReferrer: (input: PullZonePublicRemoveAllowedReferrerInput) => Effect.Effect<PullZonePublicRemoveAllowedReferrerSuccess, PullZonePublicRemoveAllowedReferrerFailure | BunnyClientError>
  readonly pullZonePublicAddBlockedReferrer: (input: PullZonePublicAddBlockedReferrerInput) => Effect.Effect<PullZonePublicAddBlockedReferrerSuccess, PullZonePublicAddBlockedReferrerFailure | BunnyClientError>
  readonly pullZonePublicRemoveBlockedReferrer: (input: PullZonePublicRemoveBlockedReferrerInput) => Effect.Effect<PullZonePublicRemoveBlockedReferrerSuccess, PullZonePublicRemoveBlockedReferrerFailure | BunnyClientError>
  readonly pullZonePublicAddBlockedIp: (input: PullZonePublicAddBlockedIpInput) => Effect.Effect<PullZonePublicAddBlockedIpSuccess, PullZonePublicAddBlockedIpFailure | BunnyClientError>
  readonly pullZonePublicRemoveBlockedIp: (input: PullZonePublicRemoveBlockedIpInput) => Effect.Effect<PullZonePublicRemoveBlockedIpSuccess, PullZonePublicRemoveBlockedIpFailure | BunnyClientError>
  readonly purgePublicIndexPost: (input: PurgePublicIndexPostInput) => Effect.Effect<PurgePublicIndexPostSuccess, PurgePublicIndexPostFailure | BunnyClientError>
  readonly regionPublicIndex: () => Effect.Effect<RegionPublicIndexSuccess, RegionPublicIndexFailure | BunnyClientError>
  readonly storageZonePublicGetStorageZoneRegions: () => Effect.Effect<StorageZonePublicGetStorageZoneRegionsSuccess, StorageZonePublicGetStorageZoneRegionsFailure | BunnyClientError>
  readonly storageZonePublicIndexAll: (input: StorageZonePublicIndexAllInput) => Effect.Effect<StorageZonePublicIndexAllSuccess, StorageZonePublicIndexAllFailure | BunnyClientError>
  readonly storageZonePublicAdd: (input: StorageZonePublicAddInput) => Effect.Effect<StorageZonePublicAddSuccess, StorageZonePublicAddFailure | BunnyClientError>
  readonly storageZonePublicCheckAvailability: (input: StorageZonePublicCheckAvailabilityInput) => Effect.Effect<StorageZonePublicCheckAvailabilitySuccess, StorageZonePublicCheckAvailabilityFailure | BunnyClientError>
  readonly storageZonePublicIndex: (input: StorageZonePublicIndexInput) => Effect.Effect<StorageZonePublicIndexSuccess, StorageZonePublicIndexFailure | BunnyClientError>
  readonly storageZonePublicUpdate: (input: StorageZonePublicUpdateInput) => Effect.Effect<StorageZonePublicUpdateSuccess, StorageZonePublicUpdateFailure | BunnyClientError>
  readonly storageZonePublicDelete: (input: StorageZonePublicDeleteInput) => Effect.Effect<StorageZonePublicDeleteSuccess, StorageZonePublicDeleteFailure | BunnyClientError>
  readonly storageZonePublicResetPassword: (input: StorageZonePublicResetPasswordInput) => Effect.Effect<StorageZonePublicResetPasswordSuccess, StorageZonePublicResetPasswordFailure | BunnyClientError>
  readonly storageZonePublicResetReadOnlyPassword: (input: StorageZonePublicResetReadOnlyPasswordInput) => Effect.Effect<StorageZonePublicResetReadOnlyPasswordSuccess, StorageZonePublicResetReadOnlyPasswordFailure | BunnyClientError>
  readonly addAllowedReferrerEndpointAddAllowedReferrer: (input: AddAllowedReferrerEndpointAddAllowedReferrerInput) => Effect.Effect<AddAllowedReferrerEndpointAddAllowedReferrerSuccess, AddAllowedReferrerEndpointAddAllowedReferrerFailure | BunnyClientError>
  readonly addBlockedReferrerEndpointAddBlockedReferrer: (input: AddBlockedReferrerEndpointAddBlockedReferrerInput) => Effect.Effect<AddBlockedReferrerEndpointAddBlockedReferrerSuccess, AddBlockedReferrerEndpointAddBlockedReferrerFailure | BunnyClientError>
  readonly listVideoLibrariesEndpointListVideoLibraries: (input: ListVideoLibrariesEndpointListVideoLibrariesInput) => Effect.Effect<ListVideoLibrariesEndpointListVideoLibrariesSuccess, ListVideoLibrariesEndpointListVideoLibrariesFailure | BunnyClientError>
  readonly addVideoLibraryEndpointAddVideoLibrary: (input: AddVideoLibraryEndpointAddVideoLibraryInput) => Effect.Effect<AddVideoLibraryEndpointAddVideoLibrarySuccess, AddVideoLibraryEndpointAddVideoLibraryFailure | BunnyClientError>
  readonly addWatermarkEndpointAddWatermark: (input: AddWatermarkEndpointAddWatermarkInput) => Effect.Effect<AddWatermarkEndpointAddWatermarkSuccess, AddWatermarkEndpointAddWatermarkFailure | BunnyClientError>
  readonly deleteWatermarkEndpointDeleteWatermark: (input: DeleteWatermarkEndpointDeleteWatermarkInput) => Effect.Effect<DeleteWatermarkEndpointDeleteWatermarkSuccess, DeleteWatermarkEndpointDeleteWatermarkFailure | BunnyClientError>
  readonly getVideoLibraryEndpointGetVideoLibrary: (input: GetVideoLibraryEndpointGetVideoLibraryInput) => Effect.Effect<GetVideoLibraryEndpointGetVideoLibrarySuccess, GetVideoLibraryEndpointGetVideoLibraryFailure | BunnyClientError>
  readonly updateVideoLibraryEndpointUpdateVideoLibrary: (input: UpdateVideoLibraryEndpointUpdateVideoLibraryInput) => Effect.Effect<UpdateVideoLibraryEndpointUpdateVideoLibrarySuccess, UpdateVideoLibraryEndpointUpdateVideoLibraryFailure | BunnyClientError>
  readonly deleteVideoLibraryEndpointDeleteVideoLibrary: (input: DeleteVideoLibraryEndpointDeleteVideoLibraryInput) => Effect.Effect<DeleteVideoLibraryEndpointDeleteVideoLibrarySuccess, DeleteVideoLibraryEndpointDeleteVideoLibraryFailure | BunnyClientError>
  readonly getVideoLibraryLanguagesEndpointGetVideoLibraryLanguages: () => Effect.Effect<GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesSuccess, GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesFailure | BunnyClientError>
  readonly removeAllowedReferrerEndpointRemoveAllowedReferrer: (input: RemoveAllowedReferrerEndpointRemoveAllowedReferrerInput) => Effect.Effect<RemoveAllowedReferrerEndpointRemoveAllowedReferrerSuccess, RemoveAllowedReferrerEndpointRemoveAllowedReferrerFailure | BunnyClientError>
  readonly removeBlockedReferrerEndpointRemoveBlockedReferrer: (input: RemoveBlockedReferrerEndpointRemoveBlockedReferrerInput) => Effect.Effect<RemoveBlockedReferrerEndpointRemoveBlockedReferrerSuccess, RemoveBlockedReferrerEndpointRemoveBlockedReferrerFailure | BunnyClientError>
  readonly resetVideoLibraryApiKeyEndpointResetVideoLibraryApiKey: (input: ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyInput) => Effect.Effect<ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeySuccess, ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyFailure | BunnyClientError>
  readonly resetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKey: (input: ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyInput) => Effect.Effect<ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeySuccess, ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyFailure | BunnyClientError>
  readonly resetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecret: (input: ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretInput) => Effect.Effect<ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretSuccess, ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretFailure | BunnyClientError>
  readonly getTranscribingStatisticsEndpointStatistics: (input: GetTranscribingStatisticsEndpointStatisticsInput) => Effect.Effect<GetTranscribingStatisticsEndpointStatisticsSuccess, GetTranscribingStatisticsEndpointStatisticsFailure | BunnyClientError>
  readonly addLiveThumbnailEndpointAddThumbnail: (input: AddLiveThumbnailEndpointAddThumbnailInput) => Effect.Effect<AddLiveThumbnailEndpointAddThumbnailSuccess, AddLiveThumbnailEndpointAddThumbnailFailure | BunnyClientError>
  readonly deleteLiveThumbnailEndpointDeleteThumbnail: (input: DeleteLiveThumbnailEndpointDeleteThumbnailInput) => Effect.Effect<DeleteLiveThumbnailEndpointDeleteThumbnailSuccess, DeleteLiveThumbnailEndpointDeleteThumbnailFailure | BunnyClientError>
  readonly addLiveWatermarkEndpointAddWatermark: (input: AddLiveWatermarkEndpointAddWatermarkInput) => Effect.Effect<AddLiveWatermarkEndpointAddWatermarkSuccess, AddLiveWatermarkEndpointAddWatermarkFailure | BunnyClientError>
  readonly deleteLiveWatermarkEndpointDeleteWatermark: (input: DeleteLiveWatermarkEndpointDeleteWatermarkInput) => Effect.Effect<DeleteLiveWatermarkEndpointDeleteWatermarkSuccess, DeleteLiveWatermarkEndpointDeleteWatermarkFailure | BunnyClientError>
  readonly resetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKey: (input: ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyInput) => Effect.Effect<ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeySuccess, ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyFailure | BunnyClientError>
  readonly getDrmStatisticsEndpointStatistics: (input: GetDrmStatisticsEndpointStatisticsInput) => Effect.Effect<GetDrmStatisticsEndpointStatisticsSuccess, GetDrmStatisticsEndpointStatisticsFailure | BunnyClientError>
  readonly closeAccountEndpointCloseAccount: (input: CloseAccountEndpointCloseAccountInput) => Effect.Effect<CloseAccountEndpointCloseAccountSuccess, CloseAccountEndpointCloseAccountFailure | BunnyClientError>
  readonly getUserAuditLogEndpointGetUserAuditLog: (input: GetUserAuditLogEndpointGetUserAuditLogInput) => Effect.Effect<GetUserAuditLogEndpointGetUserAuditLogSuccess, GetUserAuditLogEndpointGetUserAuditLogFailure | BunnyClientError>
  readonly getStoragezoneEgressStatisticsEndpointStorageZoneEgressStatistics: (input: GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsInput) => Effect.Effect<GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsSuccess, GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsFailure | BunnyClientError>
  readonly getStoragezoneStatisticsEndpointStorageZoneStatistics: (input: GetStoragezoneStatisticsEndpointStorageZoneStatisticsInput) => Effect.Effect<GetStoragezoneStatisticsEndpointStorageZoneStatisticsSuccess, GetStoragezoneStatisticsEndpointStorageZoneStatisticsFailure | BunnyClientError>
  readonly getOptimizerStatisticsEndpointGetOptimizerStatistics: (input: GetOptimizerStatisticsEndpointGetOptimizerStatisticsInput) => Effect.Effect<GetOptimizerStatisticsEndpointGetOptimizerStatisticsSuccess, GetOptimizerStatisticsEndpointGetOptimizerStatisticsFailure | BunnyClientError>
  readonly getOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatistics: (input: GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsInput) => Effect.Effect<GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsSuccess, GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsFailure | BunnyClientError>
  readonly getSafeHopStatisticsEndpointGetSafeHopStatistics: (input: GetSafeHopStatisticsEndpointGetSafeHopStatisticsInput) => Effect.Effect<GetSafeHopStatisticsEndpointGetSafeHopStatisticsSuccess, GetSafeHopStatisticsEndpointGetSafeHopStatisticsFailure | BunnyClientError>
  readonly statisticsPublicGetStatistics: (input: StatisticsPublicGetStatisticsInput) => Effect.Effect<StatisticsPublicGetStatisticsSuccess, StatisticsPublicGetStatisticsFailure | BunnyClientError>
  readonly searchPublicGlobalSearchEndpoint: (input: SearchPublicGlobalSearchEndpointInput) => Effect.Effect<SearchPublicGlobalSearchEndpointSuccess, SearchPublicGlobalSearchEndpointFailure | BunnyClientError>
  readonly copyScopedApiKeyEndpointCopyScopedApiKey: (input: CopyScopedApiKeyEndpointCopyScopedApiKeyInput) => Effect.Effect<CopyScopedApiKeyEndpointCopyScopedApiKeySuccess, CopyScopedApiKeyEndpointCopyScopedApiKeyFailure | BunnyClientError>
  readonly listScopedApiKeysEndpointListScopedApiKeys: (input: ListScopedApiKeysEndpointListScopedApiKeysInput) => Effect.Effect<ListScopedApiKeysEndpointListScopedApiKeysSuccess, ListScopedApiKeysEndpointListScopedApiKeysFailure | BunnyClientError>
  readonly createScopedApiKeyEndpointCreateScopedApiKey: (input: CreateScopedApiKeyEndpointCreateScopedApiKeyInput) => Effect.Effect<CreateScopedApiKeyEndpointCreateScopedApiKeySuccess, CreateScopedApiKeyEndpointCreateScopedApiKeyFailure | BunnyClientError>
  readonly getScopedApiKeyEndpointGetScopedApiKey: (input: GetScopedApiKeyEndpointGetScopedApiKeyInput) => Effect.Effect<GetScopedApiKeyEndpointGetScopedApiKeySuccess, GetScopedApiKeyEndpointGetScopedApiKeyFailure | BunnyClientError>
  readonly deleteScopedApiKeyEndpointDeleteScopedApiKey: (input: DeleteScopedApiKeyEndpointDeleteScopedApiKeyInput) => Effect.Effect<DeleteScopedApiKeyEndpointDeleteScopedApiKeySuccess, DeleteScopedApiKeyEndpointDeleteScopedApiKeyFailure | BunnyClientError>
  readonly getScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissions: () => Effect.Effect<GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsSuccess, GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsFailure | BunnyClientError>
  readonly getPullZoneTagsEndpointGetTags: (input: GetPullZoneTagsEndpointGetTagsInput) => Effect.Effect<GetPullZoneTagsEndpointGetTagsSuccess, GetPullZoneTagsEndpointGetTagsFailure | BunnyClientError>
  readonly addPullZoneTagsEndpointAddTags: (input: AddPullZoneTagsEndpointAddTagsInput) => Effect.Effect<AddPullZoneTagsEndpointAddTagsSuccess, AddPullZoneTagsEndpointAddTagsFailure | BunnyClientError>
  readonly removePullZoneTagsEndpointRemoveTags: (input: RemovePullZoneTagsEndpointRemoveTagsInput) => Effect.Effect<RemovePullZoneTagsEndpointRemoveTagsSuccess, RemovePullZoneTagsEndpointRemoveTagsFailure | BunnyClientError>
  readonly listPullZoneTagsEndpointListTags: (input: ListPullZoneTagsEndpointListTagsInput) => Effect.Effect<ListPullZoneTagsEndpointListTagsSuccess, ListPullZoneTagsEndpointListTagsFailure | BunnyClientError>
  readonly getPriceEstimationEndpointGetPriceEstimation: (input: GetPriceEstimationEndpointGetPriceEstimationInput) => Effect.Effect<GetPriceEstimationEndpointGetPriceEstimationSuccess, GetPriceEstimationEndpointGetPriceEstimationFailure | BunnyClientError>
  readonly loadBalancerOriginEndpointAddOrigin: (input: LoadBalancerOriginEndpointAddOriginInput) => Effect.Effect<LoadBalancerOriginEndpointAddOriginSuccess, LoadBalancerOriginEndpointAddOriginFailure | BunnyClientError>
  readonly loadBalancerOriginEndpointUpdateOrigin: (input: LoadBalancerOriginEndpointUpdateOriginInput) => Effect.Effect<LoadBalancerOriginEndpointUpdateOriginSuccess, LoadBalancerOriginEndpointUpdateOriginFailure | BunnyClientError>
  readonly loadBalancerOriginEndpointDeleteOrigin: (input: LoadBalancerOriginEndpointDeleteOriginInput) => Effect.Effect<LoadBalancerOriginEndpointDeleteOriginSuccess, LoadBalancerOriginEndpointDeleteOriginFailure | BunnyClientError>
  readonly loadBalancerOriginGroupEndpointAddOriginGroup: (input: LoadBalancerOriginGroupEndpointAddOriginGroupInput) => Effect.Effect<LoadBalancerOriginGroupEndpointAddOriginGroupSuccess, LoadBalancerOriginGroupEndpointAddOriginGroupFailure | BunnyClientError>
  readonly loadBalancerOriginGroupEndpointUpdateOriginGroup: (input: LoadBalancerOriginGroupEndpointUpdateOriginGroupInput) => Effect.Effect<LoadBalancerOriginGroupEndpointUpdateOriginGroupSuccess, LoadBalancerOriginGroupEndpointUpdateOriginGroupFailure | BunnyClientError>
  readonly loadBalancerOriginGroupEndpointDeleteOriginGroup: (input: LoadBalancerOriginGroupEndpointDeleteOriginGroupInput) => Effect.Effect<LoadBalancerOriginGroupEndpointDeleteOriginGroupSuccess, LoadBalancerOriginGroupEndpointDeleteOriginGroupFailure | BunnyClientError>
  readonly loadBalancerProfileEndpointGetLoadBalancers: (input: LoadBalancerProfileEndpointGetLoadBalancersInput) => Effect.Effect<LoadBalancerProfileEndpointGetLoadBalancersSuccess, LoadBalancerProfileEndpointGetLoadBalancersFailure | BunnyClientError>
  readonly loadBalancerProfileEndpointCreateLoadBalancerProfile: (input: LoadBalancerProfileEndpointCreateLoadBalancerProfileInput) => Effect.Effect<LoadBalancerProfileEndpointCreateLoadBalancerProfileSuccess, LoadBalancerProfileEndpointCreateLoadBalancerProfileFailure | BunnyClientError>
  readonly loadBalancerProfileEndpointGetLoadBalancer: (input: LoadBalancerProfileEndpointGetLoadBalancerInput) => Effect.Effect<LoadBalancerProfileEndpointGetLoadBalancerSuccess, LoadBalancerProfileEndpointGetLoadBalancerFailure | BunnyClientError>
  readonly loadBalancerProfileEndpointUpdateLoadBalancerProfile: (input: LoadBalancerProfileEndpointUpdateLoadBalancerProfileInput) => Effect.Effect<LoadBalancerProfileEndpointUpdateLoadBalancerProfileSuccess, LoadBalancerProfileEndpointUpdateLoadBalancerProfileFailure | BunnyClientError>
  readonly loadBalancerProfileEndpointDeleteLoadBalancerProfile: (input: LoadBalancerProfileEndpointDeleteLoadBalancerProfileInput) => Effect.Effect<LoadBalancerProfileEndpointDeleteLoadBalancerProfileSuccess, LoadBalancerProfileEndpointDeleteLoadBalancerProfileFailure | BunnyClientError>
  readonly loadBalancerStatisticsEndpointGetLoadBalancerStatistics: (input: LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsInput) => Effect.Effect<LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsSuccess, LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsFailure | BunnyClientError>
  readonly loadBalancerStatisticsEndpointGetAttachedPullZones: (input: LoadBalancerStatisticsEndpointGetAttachedPullZonesInput) => Effect.Effect<LoadBalancerStatisticsEndpointGetAttachedPullZonesSuccess, LoadBalancerStatisticsEndpointGetAttachedPullZonesFailure | BunnyClientError>
  readonly loadBalancerStatisticsEndpointGetLoadBalancerAccountStatistics: (input: LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsInput) => Effect.Effect<LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsSuccess, LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsFailure | BunnyClientError>
  readonly loadBalancerUsageEndpointGetLoadBalancerUsage: (input: LoadBalancerUsageEndpointGetLoadBalancerUsageInput) => Effect.Effect<LoadBalancerUsageEndpointGetLoadBalancerUsageSuccess, LoadBalancerUsageEndpointGetLoadBalancerUsageFailure | BunnyClientError>
  readonly getDnsZoneStatisticsEndpointStatistics: (input: GetDnsZoneStatisticsEndpointStatisticsInput) => Effect.Effect<GetDnsZoneStatisticsEndpointStatisticsSuccess, GetDnsZoneStatisticsEndpointStatisticsFailure | BunnyClientError>
  readonly manageDnsZoneDnsSecEndpointEnableDnsSecDnsZone: (input: ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneInput) => Effect.Effect<ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneSuccess, ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneFailure | BunnyClientError>
  readonly manageDnsZoneDnsSecEndpointDisableDnsSecDnsZone: (input: ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneInput) => Effect.Effect<ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneSuccess, ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneFailure | BunnyClientError>
  readonly triggerDnsZoneRecordScanEndpointTriggerScan: (input: TriggerDnsZoneRecordScanEndpointTriggerScanInput) => Effect.Effect<TriggerDnsZoneRecordScanEndpointTriggerScanSuccess, TriggerDnsZoneRecordScanEndpointTriggerScanFailure | BunnyClientError>
  readonly triggerDnsZoneRecordScanEndpointGetLatestScan: (input: TriggerDnsZoneRecordScanEndpointGetLatestScanInput) => Effect.Effect<TriggerDnsZoneRecordScanEndpointGetLatestScanSuccess, TriggerDnsZoneRecordScanEndpointGetLatestScanFailure | BunnyClientError>
  readonly getBillingDetailsEndpointGetBillingDetails: () => Effect.Effect<GetBillingDetailsEndpointGetBillingDetailsSuccess, GetBillingDetailsEndpointGetBillingDetailsFailure | BunnyClientError>
  readonly downloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdf: (input: DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfInput) => Effect.Effect<DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfSuccess, DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfFailure | BunnyClientError>
  readonly getPaymentRequestsEndpointGetPaymentRequests: () => Effect.Effect<GetPaymentRequestsEndpointGetPaymentRequestsSuccess, GetPaymentRequestsEndpointGetPaymentRequestsFailure | BunnyClientError>
  readonly billingSummaryPublicGetBillingSummaryPdf: (input: BillingSummaryPublicGetBillingSummaryPdfInput) => Effect.Effect<BillingSummaryPublicGetBillingSummaryPdfSuccess, BillingSummaryPublicGetBillingSummaryPdfFailure | BunnyClientError>
  readonly getBillingSummaryEndpointGetSummaryEndpoint: () => Effect.Effect<GetBillingSummaryEndpointGetSummaryEndpointSuccess, GetBillingSummaryEndpointGetSummaryEndpointFailure | BunnyClientError>
  readonly apiKeyPublicGetApiKeysByAccountEndpoint: (input: ApiKeyPublicGetApiKeysByAccountEndpointInput) => Effect.Effect<ApiKeyPublicGetApiKeysByAccountEndpointSuccess, ApiKeyPublicGetApiKeysByAccountEndpointFailure | BunnyClientError>
  readonly getAffiliateDetailsEndpointAffiliateDetails: () => Effect.Effect<GetAffiliateDetailsEndpointAffiliateDetailsSuccess, GetAffiliateDetailsEndpointAffiliateDetailsFailure | BunnyClientError>
}
/**
 * `BunnyCore` as an Effect service. Provide `BunnyCore.Default` (or
 * `BunnyCore.layer({ baseUrl })`) together with an `HttpClient` layer and
 * `BunnyCredentials`; every method is an Effect that fails with the
 * operation's typed `BunnyResponseError` or a `BunnyClientError`.
 */
export class BunnyCore extends Context.Tag("@bunny.net/api-client-effect-core/BunnyCore")<BunnyCore, BunnyCoreService>() {
  static readonly make = (options: ClientOptions = {}): Effect.Effect<BunnyCoreService, never, HttpClient.HttpClient | BunnyCredentials> =>
    Effect.gen(function* () {
      const ctx: ClientContext = {
        http: yield* HttpClient.HttpClient,
        credentials: yield* BunnyCredentials,
        options
      }
      return {
        countriesPublicGetCountryList: () => executeOperation(ctx, countriesPublicGetCountryListOperation, undefined),
        dnsZonePublicIndex: (input) => executeOperation(ctx, dnsZonePublicIndexOperation, input),
        dnsZonePublicAdd: (input) => executeOperation(ctx, dnsZonePublicAddOperation, input),
        dnsZonePublicIndex2: (input) => executeOperation(ctx, dnsZonePublicIndex2Operation, input),
        dnsZonePublicUpdate: (input) => executeOperation(ctx, dnsZonePublicUpdateOperation, input),
        dnsZonePublicDelete: (input) => executeOperation(ctx, dnsZonePublicDeleteOperation, input),
        dnsZonePublicResolve: (input) => executeOperation(ctx, dnsZonePublicResolveOperation, input),
        dnsZonePublicExport: (input) => executeOperation(ctx, dnsZonePublicExportOperation, input),
        dnsZonePublicCheckAvailability: (input) => executeOperation(ctx, dnsZonePublicCheckAvailabilityOperation, input),
        dnsZonePublicListDnsZoneRecords: (input) => executeOperation(ctx, dnsZonePublicListDnsZoneRecordsOperation, input),
        dnsZonePublicAddRecord: (input) => executeOperation(ctx, dnsZonePublicAddRecordOperation, input),
        dnsZonePublicUpdateRecord: (input) => executeOperation(ctx, dnsZonePublicUpdateRecordOperation, input),
        dnsZonePublicDeleteRecord: (input) => executeOperation(ctx, dnsZonePublicDeleteRecordOperation, input),
        dnsZonePublicImport: (input) => executeOperation(ctx, dnsZonePublicImportOperation, input),
        dnsZonePublicIssueWildcardCertificate: (input) => executeOperation(ctx, dnsZonePublicIssueWildcardCertificateOperation, input),
        pullZonePublicIndexAll: (input) => executeOperation(ctx, pullZonePublicIndexAllOperation, input),
        pullZonePublicAdd: (input) => executeOperation(ctx, pullZonePublicAddOperation, input),
        pullZonePublicCount: () => executeOperation(ctx, pullZonePublicCountOperation, undefined),
        pullZonePublicIndex: (input) => executeOperation(ctx, pullZonePublicIndexOperation, input),
        pullZonePublicUpdatePullZone: (input) => executeOperation(ctx, pullZonePublicUpdatePullZoneOperation, input),
        pullZonePublicDelete: (input) => executeOperation(ctx, pullZonePublicDeleteOperation, input),
        pullZonePublicDeleteEdgeRule: (input) => executeOperation(ctx, pullZonePublicDeleteEdgeRuleOperation, input),
        pullZonePublicAddEdgeRule: (input) => executeOperation(ctx, pullZonePublicAddEdgeRuleOperation, input),
        pullZonePublicSetEdgeRuleEnabled: (input) => executeOperation(ctx, pullZonePublicSetEdgeRuleEnabledOperation, input),
        pullZonePublicUpdatePrivateKeyType: (input) => executeOperation(ctx, pullZonePublicUpdatePrivateKeyTypeOperation, input),
        pullZonePublicLoadFreeCertificate: (input) => executeOperation(ctx, pullZonePublicLoadFreeCertificateOperation, input),
        pullZonePublicRequestExternalDnsCertificate: (input) => executeOperation(ctx, pullZonePublicRequestExternalDnsCertificateOperation, input),
        pullZonePublicCompleteExternalDnsCertificate: (input) => executeOperation(ctx, pullZonePublicCompleteExternalDnsCertificateOperation, input),
        pullZonePublicRequestExternalHttpCertificate: (input) => executeOperation(ctx, pullZonePublicRequestExternalHttpCertificateOperation, input),
        pullZonePublicCompleteExternalHttpCertificate: (input) => executeOperation(ctx, pullZonePublicCompleteExternalHttpCertificateOperation, input),
        pullZonePublicPurgeCachePostByTag: (input) => executeOperation(ctx, pullZonePublicPurgeCachePostByTagOperation, input),
        pullZonePublicCheckAvailability: (input) => executeOperation(ctx, pullZonePublicCheckAvailabilityOperation, input),
        pullZonePublicAddCertificate: (input) => executeOperation(ctx, pullZonePublicAddCertificateOperation, input),
        pullZonePublicRemoveCertificate: (input) => executeOperation(ctx, pullZonePublicRemoveCertificateOperation, input),
        pullZonePublicAddHostname: (input) => executeOperation(ctx, pullZonePublicAddHostnameOperation, input),
        pullZonePublicRemoveHostname: (input) => executeOperation(ctx, pullZonePublicRemoveHostnameOperation, input),
        pullZonePublicSetForceSSL: (input) => executeOperation(ctx, pullZonePublicSetForceSSLOperation, input),
        resetSecurityKeyEndpointResetSecurityKey: (input) => executeOperation(ctx, resetSecurityKeyEndpointResetSecurityKeyOperation, input),
        pullZonePublicAddAllowedReferrer: (input) => executeOperation(ctx, pullZonePublicAddAllowedReferrerOperation, input),
        pullZonePublicRemoveAllowedReferrer: (input) => executeOperation(ctx, pullZonePublicRemoveAllowedReferrerOperation, input),
        pullZonePublicAddBlockedReferrer: (input) => executeOperation(ctx, pullZonePublicAddBlockedReferrerOperation, input),
        pullZonePublicRemoveBlockedReferrer: (input) => executeOperation(ctx, pullZonePublicRemoveBlockedReferrerOperation, input),
        pullZonePublicAddBlockedIp: (input) => executeOperation(ctx, pullZonePublicAddBlockedIpOperation, input),
        pullZonePublicRemoveBlockedIp: (input) => executeOperation(ctx, pullZonePublicRemoveBlockedIpOperation, input),
        purgePublicIndexPost: (input) => executeOperation(ctx, purgePublicIndexPostOperation, input),
        regionPublicIndex: () => executeOperation(ctx, regionPublicIndexOperation, undefined),
        storageZonePublicGetStorageZoneRegions: () => executeOperation(ctx, storageZonePublicGetStorageZoneRegionsOperation, undefined),
        storageZonePublicIndexAll: (input) => executeOperation(ctx, storageZonePublicIndexAllOperation, input),
        storageZonePublicAdd: (input) => executeOperation(ctx, storageZonePublicAddOperation, input),
        storageZonePublicCheckAvailability: (input) => executeOperation(ctx, storageZonePublicCheckAvailabilityOperation, input),
        storageZonePublicIndex: (input) => executeOperation(ctx, storageZonePublicIndexOperation, input),
        storageZonePublicUpdate: (input) => executeOperation(ctx, storageZonePublicUpdateOperation, input),
        storageZonePublicDelete: (input) => executeOperation(ctx, storageZonePublicDeleteOperation, input),
        storageZonePublicResetPassword: (input) => executeOperation(ctx, storageZonePublicResetPasswordOperation, input),
        storageZonePublicResetReadOnlyPassword: (input) => executeOperation(ctx, storageZonePublicResetReadOnlyPasswordOperation, input),
        addAllowedReferrerEndpointAddAllowedReferrer: (input) => executeOperation(ctx, addAllowedReferrerEndpointAddAllowedReferrerOperation, input),
        addBlockedReferrerEndpointAddBlockedReferrer: (input) => executeOperation(ctx, addBlockedReferrerEndpointAddBlockedReferrerOperation, input),
        listVideoLibrariesEndpointListVideoLibraries: (input) => executeOperation(ctx, listVideoLibrariesEndpointListVideoLibrariesOperation, input),
        addVideoLibraryEndpointAddVideoLibrary: (input) => executeOperation(ctx, addVideoLibraryEndpointAddVideoLibraryOperation, input),
        addWatermarkEndpointAddWatermark: (input) => executeOperation(ctx, addWatermarkEndpointAddWatermarkOperation, input),
        deleteWatermarkEndpointDeleteWatermark: (input) => executeOperation(ctx, deleteWatermarkEndpointDeleteWatermarkOperation, input),
        getVideoLibraryEndpointGetVideoLibrary: (input) => executeOperation(ctx, getVideoLibraryEndpointGetVideoLibraryOperation, input),
        updateVideoLibraryEndpointUpdateVideoLibrary: (input) => executeOperation(ctx, updateVideoLibraryEndpointUpdateVideoLibraryOperation, input),
        deleteVideoLibraryEndpointDeleteVideoLibrary: (input) => executeOperation(ctx, deleteVideoLibraryEndpointDeleteVideoLibraryOperation, input),
        getVideoLibraryLanguagesEndpointGetVideoLibraryLanguages: () => executeOperation(ctx, getVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesOperation, undefined),
        removeAllowedReferrerEndpointRemoveAllowedReferrer: (input) => executeOperation(ctx, removeAllowedReferrerEndpointRemoveAllowedReferrerOperation, input),
        removeBlockedReferrerEndpointRemoveBlockedReferrer: (input) => executeOperation(ctx, removeBlockedReferrerEndpointRemoveBlockedReferrerOperation, input),
        resetVideoLibraryApiKeyEndpointResetVideoLibraryApiKey: (input) => executeOperation(ctx, resetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyOperation, input),
        resetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKey: (input) => executeOperation(ctx, resetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyOperation, input),
        resetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecret: (input) => executeOperation(ctx, resetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretOperation, input),
        getTranscribingStatisticsEndpointStatistics: (input) => executeOperation(ctx, getTranscribingStatisticsEndpointStatisticsOperation, input),
        addLiveThumbnailEndpointAddThumbnail: (input) => executeOperation(ctx, addLiveThumbnailEndpointAddThumbnailOperation, input),
        deleteLiveThumbnailEndpointDeleteThumbnail: (input) => executeOperation(ctx, deleteLiveThumbnailEndpointDeleteThumbnailOperation, input),
        addLiveWatermarkEndpointAddWatermark: (input) => executeOperation(ctx, addLiveWatermarkEndpointAddWatermarkOperation, input),
        deleteLiveWatermarkEndpointDeleteWatermark: (input) => executeOperation(ctx, deleteLiveWatermarkEndpointDeleteWatermarkOperation, input),
        resetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKey: (input) => executeOperation(ctx, resetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyOperation, input),
        getDrmStatisticsEndpointStatistics: (input) => executeOperation(ctx, getDrmStatisticsEndpointStatisticsOperation, input),
        closeAccountEndpointCloseAccount: (input) => executeOperation(ctx, closeAccountEndpointCloseAccountOperation, input),
        getUserAuditLogEndpointGetUserAuditLog: (input) => executeOperation(ctx, getUserAuditLogEndpointGetUserAuditLogOperation, input),
        getStoragezoneEgressStatisticsEndpointStorageZoneEgressStatistics: (input) => executeOperation(ctx, getStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsOperation, input),
        getStoragezoneStatisticsEndpointStorageZoneStatistics: (input) => executeOperation(ctx, getStoragezoneStatisticsEndpointStorageZoneStatisticsOperation, input),
        getOptimizerStatisticsEndpointGetOptimizerStatistics: (input) => executeOperation(ctx, getOptimizerStatisticsEndpointGetOptimizerStatisticsOperation, input),
        getOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatistics: (input) => executeOperation(ctx, getOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsOperation, input),
        getSafeHopStatisticsEndpointGetSafeHopStatistics: (input) => executeOperation(ctx, getSafeHopStatisticsEndpointGetSafeHopStatisticsOperation, input),
        statisticsPublicGetStatistics: (input) => executeOperation(ctx, statisticsPublicGetStatisticsOperation, input),
        searchPublicGlobalSearchEndpoint: (input) => executeOperation(ctx, searchPublicGlobalSearchEndpointOperation, input),
        copyScopedApiKeyEndpointCopyScopedApiKey: (input) => executeOperation(ctx, copyScopedApiKeyEndpointCopyScopedApiKeyOperation, input),
        listScopedApiKeysEndpointListScopedApiKeys: (input) => executeOperation(ctx, listScopedApiKeysEndpointListScopedApiKeysOperation, input),
        createScopedApiKeyEndpointCreateScopedApiKey: (input) => executeOperation(ctx, createScopedApiKeyEndpointCreateScopedApiKeyOperation, input),
        getScopedApiKeyEndpointGetScopedApiKey: (input) => executeOperation(ctx, getScopedApiKeyEndpointGetScopedApiKeyOperation, input),
        deleteScopedApiKeyEndpointDeleteScopedApiKey: (input) => executeOperation(ctx, deleteScopedApiKeyEndpointDeleteScopedApiKeyOperation, input),
        getScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissions: () => executeOperation(ctx, getScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsOperation, undefined),
        getPullZoneTagsEndpointGetTags: (input) => executeOperation(ctx, getPullZoneTagsEndpointGetTagsOperation, input),
        addPullZoneTagsEndpointAddTags: (input) => executeOperation(ctx, addPullZoneTagsEndpointAddTagsOperation, input),
        removePullZoneTagsEndpointRemoveTags: (input) => executeOperation(ctx, removePullZoneTagsEndpointRemoveTagsOperation, input),
        listPullZoneTagsEndpointListTags: (input) => executeOperation(ctx, listPullZoneTagsEndpointListTagsOperation, input),
        getPriceEstimationEndpointGetPriceEstimation: (input) => executeOperation(ctx, getPriceEstimationEndpointGetPriceEstimationOperation, input),
        loadBalancerOriginEndpointAddOrigin: (input) => executeOperation(ctx, loadBalancerOriginEndpointAddOriginOperation, input),
        loadBalancerOriginEndpointUpdateOrigin: (input) => executeOperation(ctx, loadBalancerOriginEndpointUpdateOriginOperation, input),
        loadBalancerOriginEndpointDeleteOrigin: (input) => executeOperation(ctx, loadBalancerOriginEndpointDeleteOriginOperation, input),
        loadBalancerOriginGroupEndpointAddOriginGroup: (input) => executeOperation(ctx, loadBalancerOriginGroupEndpointAddOriginGroupOperation, input),
        loadBalancerOriginGroupEndpointUpdateOriginGroup: (input) => executeOperation(ctx, loadBalancerOriginGroupEndpointUpdateOriginGroupOperation, input),
        loadBalancerOriginGroupEndpointDeleteOriginGroup: (input) => executeOperation(ctx, loadBalancerOriginGroupEndpointDeleteOriginGroupOperation, input),
        loadBalancerProfileEndpointGetLoadBalancers: (input) => executeOperation(ctx, loadBalancerProfileEndpointGetLoadBalancersOperation, input),
        loadBalancerProfileEndpointCreateLoadBalancerProfile: (input) => executeOperation(ctx, loadBalancerProfileEndpointCreateLoadBalancerProfileOperation, input),
        loadBalancerProfileEndpointGetLoadBalancer: (input) => executeOperation(ctx, loadBalancerProfileEndpointGetLoadBalancerOperation, input),
        loadBalancerProfileEndpointUpdateLoadBalancerProfile: (input) => executeOperation(ctx, loadBalancerProfileEndpointUpdateLoadBalancerProfileOperation, input),
        loadBalancerProfileEndpointDeleteLoadBalancerProfile: (input) => executeOperation(ctx, loadBalancerProfileEndpointDeleteLoadBalancerProfileOperation, input),
        loadBalancerStatisticsEndpointGetLoadBalancerStatistics: (input) => executeOperation(ctx, loadBalancerStatisticsEndpointGetLoadBalancerStatisticsOperation, input),
        loadBalancerStatisticsEndpointGetAttachedPullZones: (input) => executeOperation(ctx, loadBalancerStatisticsEndpointGetAttachedPullZonesOperation, input),
        loadBalancerStatisticsEndpointGetLoadBalancerAccountStatistics: (input) => executeOperation(ctx, loadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsOperation, input),
        loadBalancerUsageEndpointGetLoadBalancerUsage: (input) => executeOperation(ctx, loadBalancerUsageEndpointGetLoadBalancerUsageOperation, input),
        getDnsZoneStatisticsEndpointStatistics: (input) => executeOperation(ctx, getDnsZoneStatisticsEndpointStatisticsOperation, input),
        manageDnsZoneDnsSecEndpointEnableDnsSecDnsZone: (input) => executeOperation(ctx, manageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneOperation, input),
        manageDnsZoneDnsSecEndpointDisableDnsSecDnsZone: (input) => executeOperation(ctx, manageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneOperation, input),
        triggerDnsZoneRecordScanEndpointTriggerScan: (input) => executeOperation(ctx, triggerDnsZoneRecordScanEndpointTriggerScanOperation, input),
        triggerDnsZoneRecordScanEndpointGetLatestScan: (input) => executeOperation(ctx, triggerDnsZoneRecordScanEndpointGetLatestScanOperation, input),
        getBillingDetailsEndpointGetBillingDetails: () => executeOperation(ctx, getBillingDetailsEndpointGetBillingDetailsOperation, undefined),
        downloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdf: (input) => executeOperation(ctx, downloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfOperation, input),
        getPaymentRequestsEndpointGetPaymentRequests: () => executeOperation(ctx, getPaymentRequestsEndpointGetPaymentRequestsOperation, undefined),
        billingSummaryPublicGetBillingSummaryPdf: (input) => executeOperation(ctx, billingSummaryPublicGetBillingSummaryPdfOperation, input),
        getBillingSummaryEndpointGetSummaryEndpoint: () => executeOperation(ctx, getBillingSummaryEndpointGetSummaryEndpointOperation, undefined),
        apiKeyPublicGetApiKeysByAccountEndpoint: (input) => executeOperation(ctx, apiKeyPublicGetApiKeysByAccountEndpointOperation, input),
        getAffiliateDetailsEndpointAffiliateDetails: () => executeOperation(ctx, getAffiliateDetailsEndpointAffiliateDetailsOperation, undefined),
      }
    })

  static readonly layer = (options: ClientOptions = {}): Layer.Layer<BunnyCore, never, HttpClient.HttpClient | BunnyCredentials> =>
    Layer.effect(BunnyCore, BunnyCore.make(options))

  /** The service with the spec's own server URL. */
  static readonly Default: Layer.Layer<BunnyCore, never, HttpClient.HttpClient | BunnyCredentials> = BunnyCore.layer()
}
