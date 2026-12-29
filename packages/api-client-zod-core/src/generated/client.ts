import { z } from "zod";
import { createContext, executeOperation, type ClientOptions, type OperationDescriptor, type OperationFailure, type ResponseUnion, type SecurityScheme } from "@bunny.net/api-client-zod-runtime";
import * as Schemas from "./schemas.ts";

export const securitySchemes = {
    "Scoped API Key": {"type":"apiKey","description":"A scoped API key with one of the permissions listed in the endpoint description.","name":"AccessKey","in":"header"} as SecurityScheme,
    AccessKey: {"type":"apiKey","description":"API Access Key authorization header","name":"AccessKey","in":"header"} as SecurityScheme,
    bearer: {"type":"apiKey","description":"Bearer token authorization header","name":"Authorization","in":"header"} as SecurityScheme
  } as const;
export const CountriesPublicGetCountryListResponseStatus200 = z.array(Schemas.CountryModel);
export const CountriesPublicGetCountryListResponseStatus401 = z.unknown();
export const CountriesPublicGetCountryListResponseStatus500 = z.unknown();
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
export const DnsZonePublicIndexInput = z.object({
    query: z.object({
      page: z.int().optional(),
      perPage: z.int().optional(),
      search: z.string().nullable().optional(),
      view: Schemas.DnsViewType.optional()
    }).optional()
  });

export type DnsZonePublicIndexInput = z.infer<typeof DnsZonePublicIndexInput>;

export const DnsZonePublicIndexResponseStatus200 = Schemas.PaginationListModelOfDnsZoneModel;
export const DnsZonePublicIndexResponseStatus401 = z.unknown();
export const DnsZonePublicIndexResponseStatus500 = z.unknown();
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
export const DnsZonePublicAddInput = z.object({
    body: Schemas.DnsZoneAddModel
  });

export type DnsZonePublicAddInput = z.infer<typeof DnsZonePublicAddInput>;

export const DnsZonePublicAddResponseStatus201 = z.undefined();
export const DnsZonePublicAddResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicAddResponseStatus401 = z.unknown();
export const DnsZonePublicAddResponseStatus500 = z.unknown();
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
export const DnsZonePublicIndex2Input = z.object({
    path: z.object({
      id: z.int()
    }),
    query: z.object({
      view: Schemas.DnsViewType.optional()
    }).optional()
  });

export type DnsZonePublicIndex2Input = z.infer<typeof DnsZonePublicIndex2Input>;

export const DnsZonePublicIndex2ResponseStatus200 = Schemas.DnsZoneModel;
export const DnsZonePublicIndex2ResponseStatus401 = z.unknown();
export const DnsZonePublicIndex2ResponseStatus404 = z.unknown();
export const DnsZonePublicIndex2ResponseStatus500 = z.unknown();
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
export const DnsZonePublicUpdateInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.UpdateDnsZoneModel
  });

export type DnsZonePublicUpdateInput = z.infer<typeof DnsZonePublicUpdateInput>;

export const DnsZonePublicUpdateResponseStatus200 = Schemas.DnsZoneModel;
export const DnsZonePublicUpdateResponseStatus401 = z.unknown();
export const DnsZonePublicUpdateResponseStatus404 = z.unknown();
export const DnsZonePublicUpdateResponseStatus500 = z.unknown();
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
export const DnsZonePublicDeleteInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type DnsZonePublicDeleteInput = z.infer<typeof DnsZonePublicDeleteInput>;

export const DnsZonePublicDeleteResponseStatus204 = z.undefined();
export const DnsZonePublicDeleteResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicDeleteResponseStatus401 = z.unknown();
export const DnsZonePublicDeleteResponseStatus404 = z.unknown();
export const DnsZonePublicDeleteResponseStatus409 = Schemas.ApiErrorData;
export const DnsZonePublicDeleteResponseStatus500 = z.unknown();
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
export const DnsZonePublicResolveInput = z.object({
    query: z.object({
      domain: z.string().nullable()
    })
  });

export type DnsZonePublicResolveInput = z.infer<typeof DnsZonePublicResolveInput>;

export const DnsZonePublicResolveResponseStatus200 = Schemas.ResolvedDnsZoneModel;
export const DnsZonePublicResolveResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicResolveResponseStatus401 = z.unknown();
export const DnsZonePublicResolveResponseStatus403 = z.unknown();
export const DnsZonePublicResolveResponseStatus404 = z.unknown();
export const DnsZonePublicResolveResponseStatus500 = z.unknown();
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
export const DnsZonePublicExportInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type DnsZonePublicExportInput = z.infer<typeof DnsZonePublicExportInput>;

export const DnsZonePublicExportResponseStatus200 = z.instanceof(Uint8Array);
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
export const DnsZonePublicCheckAvailabilityInput = z.object({
    body: Schemas.ZoneAvailabilityRequestModel
  });

export type DnsZonePublicCheckAvailabilityInput = z.infer<typeof DnsZonePublicCheckAvailabilityInput>;

export const DnsZonePublicCheckAvailabilityResponseStatus200 = z.undefined();
export const DnsZonePublicCheckAvailabilityResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicCheckAvailabilityResponseStatus401 = z.unknown();
export const DnsZonePublicCheckAvailabilityResponseStatus500 = z.unknown();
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
export const DnsZonePublicListDnsZoneRecordsInput = z.object({
    path: z.object({
      zoneId: z.int()
    }),
    query: z.object({
      page: z.int().optional(),
      perPage: z.int().optional(),
      type: Schemas.DnsRecordTypes2.nullable().optional(),
      search: z.string().nullable().optional()
    }).optional()
  });

export type DnsZonePublicListDnsZoneRecordsInput = z.infer<typeof DnsZonePublicListDnsZoneRecordsInput>;

export const DnsZonePublicListDnsZoneRecordsResponseStatus200 = Schemas.PaginationListModelOfDnsRecordModel;
export const DnsZonePublicListDnsZoneRecordsResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicListDnsZoneRecordsResponseStatus401 = z.unknown();
export const DnsZonePublicListDnsZoneRecordsResponseStatus404 = z.unknown();
export const DnsZonePublicListDnsZoneRecordsResponseStatus500 = z.unknown();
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
export const DnsZonePublicAddRecordInput = z.object({
    path: z.object({
      zoneId: z.int()
    }),
    body: Schemas.AddDnsRecordModel
  });

export type DnsZonePublicAddRecordInput = z.infer<typeof DnsZonePublicAddRecordInput>;

export const DnsZonePublicAddRecordResponseStatus201 = Schemas.DnsRecordModel;
export const DnsZonePublicAddRecordResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicAddRecordResponseStatus401 = z.unknown();
export const DnsZonePublicAddRecordResponseStatus404 = z.unknown();
export const DnsZonePublicAddRecordResponseStatus500 = z.unknown();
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
export const DnsZonePublicUpdateRecordInput = z.object({
    path: z.object({
      zoneId: z.int(),
      id: z.int()
    }),
    body: Schemas.UpdateDnsRecordModel
  });

export type DnsZonePublicUpdateRecordInput = z.infer<typeof DnsZonePublicUpdateRecordInput>;

export const DnsZonePublicUpdateRecordResponseStatus204 = z.undefined();
export const DnsZonePublicUpdateRecordResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicUpdateRecordResponseStatus401 = z.unknown();
export const DnsZonePublicUpdateRecordResponseStatus404 = z.unknown();
export const DnsZonePublicUpdateRecordResponseStatus500 = z.unknown();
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
export const DnsZonePublicDeleteRecordInput = z.object({
    path: z.object({
      zoneId: z.int(),
      id: z.int()
    })
  });

export type DnsZonePublicDeleteRecordInput = z.infer<typeof DnsZonePublicDeleteRecordInput>;

export const DnsZonePublicDeleteRecordResponseStatus204 = z.undefined();
export const DnsZonePublicDeleteRecordResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicDeleteRecordResponseStatus401 = z.unknown();
export const DnsZonePublicDeleteRecordResponseStatus404 = z.unknown();
export const DnsZonePublicDeleteRecordResponseStatus409 = Schemas.ApiErrorData;
export const DnsZonePublicDeleteRecordResponseStatus500 = z.unknown();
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
export const DnsZonePublicImportInput = z.object({
    path: z.object({
      zoneId: z.int()
    })
  });

export type DnsZonePublicImportInput = z.infer<typeof DnsZonePublicImportInput>;

export const DnsZonePublicImportResponseStatus200 = Schemas.DnsZoneImportResultModel;
export const DnsZonePublicImportResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicImportResponseStatus401 = z.unknown();
export const DnsZonePublicImportResponseStatus404 = z.unknown();
export const DnsZonePublicImportResponseStatus500 = z.unknown();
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
export const DnsZonePublicIssueWildcardCertificateInput = z.object({
    path: z.object({
      zoneId: z.int()
    }),
    body: Schemas.IssueWildcardCertificateRequestModel.nullable().optional()
  });

export type DnsZonePublicIssueWildcardCertificateInput = z.infer<typeof DnsZonePublicIssueWildcardCertificateInput>;

export const DnsZonePublicIssueWildcardCertificateResponseStatus200 = z.undefined();
export const DnsZonePublicIssueWildcardCertificateResponseStatus400 = Schemas.ApiErrorData;
export const DnsZonePublicIssueWildcardCertificateResponseStatus401 = z.unknown();
export const DnsZonePublicIssueWildcardCertificateResponseStatus404 = z.unknown();
export const DnsZonePublicIssueWildcardCertificateResponseStatus500 = z.unknown();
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
export const PullZonePublicIndexAllInput = z.object({
    query: z.object({
      page: z.int().optional(),
      perPage: z.int().optional(),
      search: z.string().nullable().optional(),
      includeCertificate: z.boolean().optional()
    }).optional()
  });

export type PullZonePublicIndexAllInput = z.infer<typeof PullZonePublicIndexAllInput>;

export const PullZonePublicIndexAllResponseStatus200 = z.union([z.array(Schemas.PullZoneModel), Schemas.PaginationListModelOfPullZoneModel]);
export const PullZonePublicIndexAllResponseStatus401 = z.unknown();
export const PullZonePublicIndexAllResponseStatus429 = Schemas.ApiErrorData;
export const PullZonePublicIndexAllResponseStatus500 = z.unknown();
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
export const PullZonePublicAddInput = z.object({
    body: Schemas.PullZoneAddModel
  });

export type PullZonePublicAddInput = z.infer<typeof PullZonePublicAddInput>;

export const PullZonePublicAddResponseStatus201 = z.undefined();
export const PullZonePublicAddResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicAddResponseStatus401 = z.unknown();
export const PullZonePublicAddResponseStatus500 = z.unknown();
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
export const PullZonePublicCountResponseStatus401 = z.unknown();
export const PullZonePublicCountResponseStatus500 = z.unknown();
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
export const PullZonePublicIndexInput = z.object({
    path: z.object({
      id: z.int()
    }),
    query: z.object({
      includeCertificate: z.boolean().optional()
    }).optional()
  });

export type PullZonePublicIndexInput = z.infer<typeof PullZonePublicIndexInput>;

export const PullZonePublicIndexResponseStatus200 = Schemas.PullZoneModel;
export const PullZonePublicIndexResponseStatus401 = z.unknown();
export const PullZonePublicIndexResponseStatus404 = z.unknown();
export const PullZonePublicIndexResponseStatus500 = z.unknown();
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
export const PullZonePublicUpdatePullZoneInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.PullZoneSettingsModel
  });

export type PullZonePublicUpdatePullZoneInput = z.infer<typeof PullZonePublicUpdatePullZoneInput>;

export const PullZonePublicUpdatePullZoneResponseStatus200 = Schemas.PullZoneModel;
export const PullZonePublicUpdatePullZoneResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicUpdatePullZoneResponseStatus401 = z.unknown();
export const PullZonePublicUpdatePullZoneResponseStatus404 = z.unknown();
export const PullZonePublicUpdatePullZoneResponseStatus500 = z.unknown();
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
export const PullZonePublicDeleteInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type PullZonePublicDeleteInput = z.infer<typeof PullZonePublicDeleteInput>;

export const PullZonePublicDeleteResponseStatus204 = z.undefined();
export const PullZonePublicDeleteResponseStatus401 = z.unknown();
export const PullZonePublicDeleteResponseStatus404 = z.unknown();
export const PullZonePublicDeleteResponseStatus500 = z.unknown();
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
export const PullZonePublicDeleteEdgeRuleInput = z.object({
    path: z.object({
      pullZoneId: z.int(),
      edgeRuleId: z.string().nullable()
    })
  });

export type PullZonePublicDeleteEdgeRuleInput = z.infer<typeof PullZonePublicDeleteEdgeRuleInput>;

export const PullZonePublicDeleteEdgeRuleResponseStatus204 = z.undefined();
export const PullZonePublicDeleteEdgeRuleResponseStatus401 = z.unknown();
export const PullZonePublicDeleteEdgeRuleResponseStatus404 = z.unknown();
export const PullZonePublicDeleteEdgeRuleResponseStatus500 = z.unknown();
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
export const PullZonePublicAddEdgeRuleInput = z.object({
    path: z.object({
      pullZoneId: z.int()
    }),
    body: Schemas.EdgeRuleV2Model
  });

export type PullZonePublicAddEdgeRuleInput = z.infer<typeof PullZonePublicAddEdgeRuleInput>;

export const PullZonePublicAddEdgeRuleResponseStatus201 = z.undefined();
export const PullZonePublicAddEdgeRuleResponseStatus401 = z.unknown();
export const PullZonePublicAddEdgeRuleResponseStatus404 = z.unknown();
export const PullZonePublicAddEdgeRuleResponseStatus500 = z.unknown();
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
export const PullZonePublicSetEdgeRuleEnabledInput = z.object({
    path: z.object({
      pullZoneId: z.int(),
      edgeRuleId: z.string().nullable()
    }),
    body: Schemas.ToggleRequestModel
  });

export type PullZonePublicSetEdgeRuleEnabledInput = z.infer<typeof PullZonePublicSetEdgeRuleEnabledInput>;

export const PullZonePublicSetEdgeRuleEnabledResponseStatus204 = z.undefined();
export const PullZonePublicSetEdgeRuleEnabledResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicSetEdgeRuleEnabledResponseStatus401 = z.unknown();
export const PullZonePublicSetEdgeRuleEnabledResponseStatus404 = z.unknown();
export const PullZonePublicSetEdgeRuleEnabledResponseStatus500 = z.unknown();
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
export const PullZonePublicUpdatePrivateKeyTypeInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.PrivateKeyUpdateModel
  });

export type PullZonePublicUpdatePrivateKeyTypeInput = z.infer<typeof PullZonePublicUpdatePrivateKeyTypeInput>;

export const PullZonePublicUpdatePrivateKeyTypeResponseStatus200 = z.undefined();
export const PullZonePublicUpdatePrivateKeyTypeResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicUpdatePrivateKeyTypeResponseStatus401 = z.unknown();
export const PullZonePublicUpdatePrivateKeyTypeResponseStatus404 = z.unknown();
export const PullZonePublicUpdatePrivateKeyTypeResponseStatus500 = z.unknown();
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
export const PullZonePublicLoadFreeCertificateInput = z.object({
    query: z.object({
      hostname: z.string().nullable(),
      useOnlyHttp01: z.boolean().optional()
    })
  });

export type PullZonePublicLoadFreeCertificateInput = z.infer<typeof PullZonePublicLoadFreeCertificateInput>;

export const PullZonePublicLoadFreeCertificateResponseStatus200 = z.undefined();
export const PullZonePublicLoadFreeCertificateResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicLoadFreeCertificateResponseStatus401 = z.unknown();
export const PullZonePublicLoadFreeCertificateResponseStatus404 = z.unknown();
export const PullZonePublicLoadFreeCertificateResponseStatus500 = z.unknown();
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
export const PullZonePublicRequestExternalDnsCertificateInput = z.object({
    body: Schemas.ExternalDnsCertificateRequest
  });

export type PullZonePublicRequestExternalDnsCertificateInput = z.infer<typeof PullZonePublicRequestExternalDnsCertificateInput>;

export const PullZonePublicRequestExternalDnsCertificateResponseStatus200 = z.unknown();
export const PullZonePublicRequestExternalDnsCertificateResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicRequestExternalDnsCertificateResponseStatus401 = z.unknown();
export const PullZonePublicRequestExternalDnsCertificateResponseStatus404 = z.unknown();
export const PullZonePublicRequestExternalDnsCertificateResponseStatus429 = Schemas.ApiErrorData;
export const PullZonePublicRequestExternalDnsCertificateResponseStatus500 = z.unknown();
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
export const PullZonePublicCompleteExternalDnsCertificateInput = z.object({
    body: Schemas.ExternalDnsCertificateRequest
  });

export type PullZonePublicCompleteExternalDnsCertificateInput = z.infer<typeof PullZonePublicCompleteExternalDnsCertificateInput>;

export const PullZonePublicCompleteExternalDnsCertificateResponseStatus200 = z.undefined();
export const PullZonePublicCompleteExternalDnsCertificateResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicCompleteExternalDnsCertificateResponseStatus401 = z.unknown();
export const PullZonePublicCompleteExternalDnsCertificateResponseStatus404 = z.unknown();
export const PullZonePublicCompleteExternalDnsCertificateResponseStatus429 = Schemas.ApiErrorData;
export const PullZonePublicCompleteExternalDnsCertificateResponseStatus500 = z.unknown();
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
export const PullZonePublicRequestExternalHttpCertificateInput = z.object({
    body: Schemas.ExternalHttpCertificateRequest
  });

export type PullZonePublicRequestExternalHttpCertificateInput = z.infer<typeof PullZonePublicRequestExternalHttpCertificateInput>;

export const PullZonePublicRequestExternalHttpCertificateResponseStatus200 = z.unknown();
export const PullZonePublicRequestExternalHttpCertificateResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicRequestExternalHttpCertificateResponseStatus401 = z.unknown();
export const PullZonePublicRequestExternalHttpCertificateResponseStatus404 = z.unknown();
export const PullZonePublicRequestExternalHttpCertificateResponseStatus429 = Schemas.ApiErrorData;
export const PullZonePublicRequestExternalHttpCertificateResponseStatus500 = z.unknown();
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
export const PullZonePublicCompleteExternalHttpCertificateInput = z.object({
    body: Schemas.ExternalHttpCertificateRequest
  });

export type PullZonePublicCompleteExternalHttpCertificateInput = z.infer<typeof PullZonePublicCompleteExternalHttpCertificateInput>;

export const PullZonePublicCompleteExternalHttpCertificateResponseStatus200 = z.undefined();
export const PullZonePublicCompleteExternalHttpCertificateResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicCompleteExternalHttpCertificateResponseStatus401 = z.unknown();
export const PullZonePublicCompleteExternalHttpCertificateResponseStatus404 = z.unknown();
export const PullZonePublicCompleteExternalHttpCertificateResponseStatus429 = Schemas.ApiErrorData;
export const PullZonePublicCompleteExternalHttpCertificateResponseStatus500 = z.unknown();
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
export const PullZonePublicPurgeCachePostByTagInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.PullZonePurgeModel.nullable().optional()
  });

export type PullZonePublicPurgeCachePostByTagInput = z.infer<typeof PullZonePublicPurgeCachePostByTagInput>;

export const PullZonePublicPurgeCachePostByTagResponseStatus204 = z.undefined();
export const PullZonePublicPurgeCachePostByTagResponseStatus401 = z.unknown();
export const PullZonePublicPurgeCachePostByTagResponseStatus404 = z.unknown();
export const PullZonePublicPurgeCachePostByTagResponseStatus500 = z.unknown();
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
export const PullZonePublicCheckAvailabilityInput = z.object({
    body: Schemas.ZoneAvailabilityRequestModel
  });

export type PullZonePublicCheckAvailabilityInput = z.infer<typeof PullZonePublicCheckAvailabilityInput>;

export const PullZonePublicCheckAvailabilityResponseStatus200 = z.undefined();
export const PullZonePublicCheckAvailabilityResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicCheckAvailabilityResponseStatus401 = z.unknown();
export const PullZonePublicCheckAvailabilityResponseStatus500 = z.unknown();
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
export const PullZonePublicAddCertificateInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.AddCertificateRequestModel
  });

export type PullZonePublicAddCertificateInput = z.infer<typeof PullZonePublicAddCertificateInput>;

export const PullZonePublicAddCertificateResponseStatus204 = z.undefined();
export const PullZonePublicAddCertificateResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicAddCertificateResponseStatus401 = z.unknown();
export const PullZonePublicAddCertificateResponseStatus404 = z.unknown();
export const PullZonePublicAddCertificateResponseStatus500 = z.unknown();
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
export const PullZonePublicRemoveCertificateInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.RemoveCertificateRequestModel
  });

export type PullZonePublicRemoveCertificateInput = z.infer<typeof PullZonePublicRemoveCertificateInput>;

export const PullZonePublicRemoveCertificateResponseStatus204 = z.undefined();
export const PullZonePublicRemoveCertificateResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicRemoveCertificateResponseStatus401 = z.unknown();
export const PullZonePublicRemoveCertificateResponseStatus404 = z.unknown();
export const PullZonePublicRemoveCertificateResponseStatus500 = z.unknown();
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
export const PullZonePublicAddHostnameInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.AddHostnameRequestModel
  });

export type PullZonePublicAddHostnameInput = z.infer<typeof PullZonePublicAddHostnameInput>;

export const PullZonePublicAddHostnameResponseStatus204 = z.undefined();
export const PullZonePublicAddHostnameResponseStatus401 = z.unknown();
export const PullZonePublicAddHostnameResponseStatus404 = z.unknown();
export const PullZonePublicAddHostnameResponseStatus500 = z.unknown();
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
export const PullZonePublicRemoveHostnameInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.RemoveHostnameRequestModel
  });

export type PullZonePublicRemoveHostnameInput = z.infer<typeof PullZonePublicRemoveHostnameInput>;

export const PullZonePublicRemoveHostnameResponseStatus204 = z.undefined();
export const PullZonePublicRemoveHostnameResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicRemoveHostnameResponseStatus401 = z.unknown();
export const PullZonePublicRemoveHostnameResponseStatus404 = z.unknown();
export const PullZonePublicRemoveHostnameResponseStatus500 = z.unknown();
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
export const PullZonePublicSetForceSSLInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.ForceSSLRequestModel
  });

export type PullZonePublicSetForceSSLInput = z.infer<typeof PullZonePublicSetForceSSLInput>;

export const PullZonePublicSetForceSSLResponseStatus204 = z.undefined();
export const PullZonePublicSetForceSSLResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicSetForceSSLResponseStatus401 = z.unknown();
export const PullZonePublicSetForceSSLResponseStatus404 = z.unknown();
export const PullZonePublicSetForceSSLResponseStatus500 = z.unknown();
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
export const ResetSecurityKeyEndpointResetSecurityKeyInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.ResetPullZoneSecurityKeyModel.optional()
  });

export type ResetSecurityKeyEndpointResetSecurityKeyInput = z.infer<typeof ResetSecurityKeyEndpointResetSecurityKeyInput>;

export const ResetSecurityKeyEndpointResetSecurityKeyResponseStatus204 = z.undefined();
export const ResetSecurityKeyEndpointResetSecurityKeyResponseStatus400 = Schemas.ApiErrorData;
export const ResetSecurityKeyEndpointResetSecurityKeyResponseStatus401 = z.unknown();
export const ResetSecurityKeyEndpointResetSecurityKeyResponseStatus404 = z.unknown();
export const ResetSecurityKeyEndpointResetSecurityKeyResponseStatus500 = z.unknown();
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
export const PullZonePublicAddAllowedReferrerInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.AddAllowedReferrerRequestModel
  });

export type PullZonePublicAddAllowedReferrerInput = z.infer<typeof PullZonePublicAddAllowedReferrerInput>;

export const PullZonePublicAddAllowedReferrerResponseStatus204 = z.undefined();
export const PullZonePublicAddAllowedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicAddAllowedReferrerResponseStatus401 = z.unknown();
export const PullZonePublicAddAllowedReferrerResponseStatus404 = z.unknown();
export const PullZonePublicAddAllowedReferrerResponseStatus500 = z.unknown();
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
export const PullZonePublicRemoveAllowedReferrerInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.RemoveAllowedReferrerRequestModel
  });

export type PullZonePublicRemoveAllowedReferrerInput = z.infer<typeof PullZonePublicRemoveAllowedReferrerInput>;

export const PullZonePublicRemoveAllowedReferrerResponseStatus204 = z.undefined();
export const PullZonePublicRemoveAllowedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicRemoveAllowedReferrerResponseStatus401 = z.unknown();
export const PullZonePublicRemoveAllowedReferrerResponseStatus404 = z.unknown();
export const PullZonePublicRemoveAllowedReferrerResponseStatus500 = z.unknown();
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
export const PullZonePublicAddBlockedReferrerInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.AddBlockedReferrerRequestModel
  });

export type PullZonePublicAddBlockedReferrerInput = z.infer<typeof PullZonePublicAddBlockedReferrerInput>;

export const PullZonePublicAddBlockedReferrerResponseStatus204 = z.undefined();
export const PullZonePublicAddBlockedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicAddBlockedReferrerResponseStatus401 = z.unknown();
export const PullZonePublicAddBlockedReferrerResponseStatus404 = z.unknown();
export const PullZonePublicAddBlockedReferrerResponseStatus500 = z.unknown();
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
export const PullZonePublicRemoveBlockedReferrerInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.RemoveAllowedReferrerRequestModel
  });

export type PullZonePublicRemoveBlockedReferrerInput = z.infer<typeof PullZonePublicRemoveBlockedReferrerInput>;

export const PullZonePublicRemoveBlockedReferrerResponseStatus204 = z.undefined();
export const PullZonePublicRemoveBlockedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicRemoveBlockedReferrerResponseStatus401 = z.unknown();
export const PullZonePublicRemoveBlockedReferrerResponseStatus404 = z.unknown();
export const PullZonePublicRemoveBlockedReferrerResponseStatus500 = z.unknown();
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
export const PullZonePublicAddBlockedIpInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.AddBlockedIpRequestModel
  });

export type PullZonePublicAddBlockedIpInput = z.infer<typeof PullZonePublicAddBlockedIpInput>;

export const PullZonePublicAddBlockedIpResponseStatus204 = z.undefined();
export const PullZonePublicAddBlockedIpResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicAddBlockedIpResponseStatus401 = z.unknown();
export const PullZonePublicAddBlockedIpResponseStatus404 = z.unknown();
export const PullZonePublicAddBlockedIpResponseStatus500 = z.unknown();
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
export const PullZonePublicRemoveBlockedIpInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.RemoveBlockedIpRequestModel
  });

export type PullZonePublicRemoveBlockedIpInput = z.infer<typeof PullZonePublicRemoveBlockedIpInput>;

export const PullZonePublicRemoveBlockedIpResponseStatus204 = z.undefined();
export const PullZonePublicRemoveBlockedIpResponseStatus400 = Schemas.ApiErrorData;
export const PullZonePublicRemoveBlockedIpResponseStatus401 = z.unknown();
export const PullZonePublicRemoveBlockedIpResponseStatus404 = z.unknown();
export const PullZonePublicRemoveBlockedIpResponseStatus500 = z.unknown();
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
export const PurgePublicIndexPostInput = z.object({
    query: z.object({
      url: z.string().nullable(),
      async: z.boolean().optional(),
      exactPath: z.boolean().optional()
    })
  });

export type PurgePublicIndexPostInput = z.infer<typeof PurgePublicIndexPostInput>;

export const PurgePublicIndexPostResponseStatus200 = z.undefined();
export const PurgePublicIndexPostResponseStatus401 = z.unknown();
export const PurgePublicIndexPostResponseStatus500 = z.unknown();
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
export const RegionPublicIndexResponseStatus200 = z.array(Schemas.RegionModel);
export const RegionPublicIndexResponseStatus500 = z.unknown();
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
export const StorageZonePublicGetStorageZoneRegionsResponseStatus200 = z.array(Schemas.StorageRegionModel);
export const StorageZonePublicGetStorageZoneRegionsResponseStatus500 = z.unknown();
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
export const StorageZonePublicIndexAllInput = z.object({
    query: z.object({
      page: z.int().optional(),
      perPage: z.int().optional(),
      includeDeleted: z.boolean().optional(),
      search: z.string().nullable().optional()
    }).optional()
  });

export type StorageZonePublicIndexAllInput = z.infer<typeof StorageZonePublicIndexAllInput>;

export const StorageZonePublicIndexAllResponseStatus200 = z.union([z.array(Schemas.StorageZoneModel), Schemas.PaginationListModelOfStorageZoneModel]);
export const StorageZonePublicIndexAllResponseStatus401 = z.unknown();
export const StorageZonePublicIndexAllResponseStatus500 = z.unknown();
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
export const StorageZonePublicAddInput = z.object({
    body: Schemas.StorageZoneModelAdd
  });

export type StorageZonePublicAddInput = z.infer<typeof StorageZonePublicAddInput>;

export const StorageZonePublicAddResponseStatus201 = Schemas.StorageZoneModel;
export const StorageZonePublicAddResponseStatus400 = Schemas.ApiErrorData;
export const StorageZonePublicAddResponseStatus401 = z.unknown();
export const StorageZonePublicAddResponseStatus500 = z.unknown();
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
export const StorageZonePublicCheckAvailabilityInput = z.object({
    body: Schemas.ZoneAvailabilityRequestModel
  });

export type StorageZonePublicCheckAvailabilityInput = z.infer<typeof StorageZonePublicCheckAvailabilityInput>;

export const StorageZonePublicCheckAvailabilityResponseStatus200 = z.undefined();
export const StorageZonePublicCheckAvailabilityResponseStatus400 = Schemas.ApiErrorData;
export const StorageZonePublicCheckAvailabilityResponseStatus401 = z.unknown();
export const StorageZonePublicCheckAvailabilityResponseStatus500 = z.unknown();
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
export const StorageZonePublicIndexInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type StorageZonePublicIndexInput = z.infer<typeof StorageZonePublicIndexInput>;

export const StorageZonePublicIndexResponseStatus200 = Schemas.StorageZoneModel;
export const StorageZonePublicIndexResponseStatus401 = z.unknown();
export const StorageZonePublicIndexResponseStatus404 = z.unknown();
export const StorageZonePublicIndexResponseStatus500 = z.unknown();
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
export const StorageZonePublicUpdateInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.StorageZoneSettingsModel
  });

export type StorageZonePublicUpdateInput = z.infer<typeof StorageZonePublicUpdateInput>;

export const StorageZonePublicUpdateResponseStatus204 = z.undefined();
export const StorageZonePublicUpdateResponseStatus400 = Schemas.ApiErrorData;
export const StorageZonePublicUpdateResponseStatus401 = z.unknown();
export const StorageZonePublicUpdateResponseStatus404 = z.unknown();
export const StorageZonePublicUpdateResponseStatus500 = z.unknown();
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
export const StorageZonePublicDeleteInput = z.object({
    path: z.object({
      id: z.int()
    }),
    query: z.object({
      deleteLinkedPullZones: z.boolean().optional()
    }).optional()
  });

export type StorageZonePublicDeleteInput = z.infer<typeof StorageZonePublicDeleteInput>;

export const StorageZonePublicDeleteResponseStatus204 = z.undefined();
export const StorageZonePublicDeleteResponseStatus401 = z.unknown();
export const StorageZonePublicDeleteResponseStatus404 = z.unknown();
export const StorageZonePublicDeleteResponseStatus500 = z.unknown();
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
export const StorageZonePublicResetPasswordInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type StorageZonePublicResetPasswordInput = z.infer<typeof StorageZonePublicResetPasswordInput>;

export const StorageZonePublicResetPasswordResponseStatus204 = z.undefined();
export const StorageZonePublicResetPasswordResponseStatus401 = z.unknown();
export const StorageZonePublicResetPasswordResponseStatus404 = z.unknown();
export const StorageZonePublicResetPasswordResponseStatus500 = z.unknown();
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
export const StorageZonePublicResetReadOnlyPasswordInput = z.object({
    query: z.object({
      id: z.int()
    })
  });

export type StorageZonePublicResetReadOnlyPasswordInput = z.infer<typeof StorageZonePublicResetReadOnlyPasswordInput>;

export const StorageZonePublicResetReadOnlyPasswordResponseStatus204 = z.undefined();
export const StorageZonePublicResetReadOnlyPasswordResponseStatus401 = z.unknown();
export const StorageZonePublicResetReadOnlyPasswordResponseStatus404 = z.unknown();
export const StorageZonePublicResetReadOnlyPasswordResponseStatus500 = z.unknown();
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
export const AddAllowedReferrerEndpointAddAllowedReferrerInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.AddAllowedReferrerRequestModel
  });

export type AddAllowedReferrerEndpointAddAllowedReferrerInput = z.infer<typeof AddAllowedReferrerEndpointAddAllowedReferrerInput>;

export const AddAllowedReferrerEndpointAddAllowedReferrerResponseStatus200 = z.undefined();
export const AddAllowedReferrerEndpointAddAllowedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const AddAllowedReferrerEndpointAddAllowedReferrerResponseStatus401 = z.unknown();
export const AddAllowedReferrerEndpointAddAllowedReferrerResponseStatus404 = z.unknown();
export const AddAllowedReferrerEndpointAddAllowedReferrerResponseStatus500 = z.unknown();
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
export const AddBlockedReferrerEndpointAddBlockedReferrerInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.AddBlockedReferrerRequestModel
  });

export type AddBlockedReferrerEndpointAddBlockedReferrerInput = z.infer<typeof AddBlockedReferrerEndpointAddBlockedReferrerInput>;

export const AddBlockedReferrerEndpointAddBlockedReferrerResponseStatus200 = z.undefined();
export const AddBlockedReferrerEndpointAddBlockedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const AddBlockedReferrerEndpointAddBlockedReferrerResponseStatus401 = z.unknown();
export const AddBlockedReferrerEndpointAddBlockedReferrerResponseStatus404 = z.unknown();
export const AddBlockedReferrerEndpointAddBlockedReferrerResponseStatus500 = z.unknown();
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
export const ListVideoLibrariesEndpointListVideoLibrariesInput = z.object({
    query: z.object({
      page: z.int().optional(),
      perPage: z.int().optional(),
      search: z.string().nullable().optional()
    }).optional()
  });

export type ListVideoLibrariesEndpointListVideoLibrariesInput = z.infer<typeof ListVideoLibrariesEndpointListVideoLibrariesInput>;

export const ListVideoLibrariesEndpointListVideoLibrariesResponseStatus200 = z.union([z.array(Schemas.VideoLibraryModel), Schemas.PaginationListModelOfVideoLibraryModel]);
export const ListVideoLibrariesEndpointListVideoLibrariesResponseStatus401 = z.unknown();
export const ListVideoLibrariesEndpointListVideoLibrariesResponseStatus500 = z.unknown();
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
export const AddVideoLibraryEndpointAddVideoLibraryInput = z.object({
    body: Schemas.VideoLibraryCreateModel
  });

export type AddVideoLibraryEndpointAddVideoLibraryInput = z.infer<typeof AddVideoLibraryEndpointAddVideoLibraryInput>;

export const AddVideoLibraryEndpointAddVideoLibraryResponseStatus201 = Schemas.VideoLibraryModel;
export const AddVideoLibraryEndpointAddVideoLibraryResponseStatus400 = Schemas.ApiErrorData;
export const AddVideoLibraryEndpointAddVideoLibraryResponseStatus401 = z.unknown();
export const AddVideoLibraryEndpointAddVideoLibraryResponseStatus500 = z.unknown();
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
export const AddWatermarkEndpointAddWatermarkInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type AddWatermarkEndpointAddWatermarkInput = z.infer<typeof AddWatermarkEndpointAddWatermarkInput>;

export const AddWatermarkEndpointAddWatermarkResponseStatus204 = z.undefined();
export const AddWatermarkEndpointAddWatermarkResponseStatus401 = z.unknown();
export const AddWatermarkEndpointAddWatermarkResponseStatus404 = z.unknown();
export const AddWatermarkEndpointAddWatermarkResponseStatus413 = z.unknown();
export const AddWatermarkEndpointAddWatermarkResponseStatus500 = z.unknown();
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
export const DeleteWatermarkEndpointDeleteWatermarkInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type DeleteWatermarkEndpointDeleteWatermarkInput = z.infer<typeof DeleteWatermarkEndpointDeleteWatermarkInput>;

export const DeleteWatermarkEndpointDeleteWatermarkResponseStatus204 = z.undefined();
export const DeleteWatermarkEndpointDeleteWatermarkResponseStatus401 = z.unknown();
export const DeleteWatermarkEndpointDeleteWatermarkResponseStatus404 = z.unknown();
export const DeleteWatermarkEndpointDeleteWatermarkResponseStatus500 = z.unknown();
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
export const GetVideoLibraryEndpointGetVideoLibraryInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type GetVideoLibraryEndpointGetVideoLibraryInput = z.infer<typeof GetVideoLibraryEndpointGetVideoLibraryInput>;

export const GetVideoLibraryEndpointGetVideoLibraryResponseStatus200 = Schemas.VideoLibraryModel;
export const GetVideoLibraryEndpointGetVideoLibraryResponseStatus401 = Schemas.ApiErrorData;
export const GetVideoLibraryEndpointGetVideoLibraryResponseStatus403 = Schemas.ApiErrorData;
export const GetVideoLibraryEndpointGetVideoLibraryResponseStatus404 = Schemas.ApiErrorData;
export const GetVideoLibraryEndpointGetVideoLibraryResponseStatus500 = z.unknown();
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
export const UpdateVideoLibraryEndpointUpdateVideoLibraryInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.VideoLibraryUpdateModel
  });

export type UpdateVideoLibraryEndpointUpdateVideoLibraryInput = z.infer<typeof UpdateVideoLibraryEndpointUpdateVideoLibraryInput>;

export const UpdateVideoLibraryEndpointUpdateVideoLibraryResponseStatus200 = Schemas.VideoLibraryModel;
export const UpdateVideoLibraryEndpointUpdateVideoLibraryResponseStatus400 = Schemas.ApiErrorData;
export const UpdateVideoLibraryEndpointUpdateVideoLibraryResponseStatus401 = z.unknown();
export const UpdateVideoLibraryEndpointUpdateVideoLibraryResponseStatus404 = z.unknown();
export const UpdateVideoLibraryEndpointUpdateVideoLibraryResponseStatus500 = z.unknown();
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
export const DeleteVideoLibraryEndpointDeleteVideoLibraryInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type DeleteVideoLibraryEndpointDeleteVideoLibraryInput = z.infer<typeof DeleteVideoLibraryEndpointDeleteVideoLibraryInput>;

export const DeleteVideoLibraryEndpointDeleteVideoLibraryResponseStatus204 = z.undefined();
export const DeleteVideoLibraryEndpointDeleteVideoLibraryResponseStatus400 = Schemas.ApiErrorData;
export const DeleteVideoLibraryEndpointDeleteVideoLibraryResponseStatus401 = z.unknown();
export const DeleteVideoLibraryEndpointDeleteVideoLibraryResponseStatus404 = z.unknown();
export const DeleteVideoLibraryEndpointDeleteVideoLibraryResponseStatus500 = z.unknown();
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
export const GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesResponseStatus200 = z.array(Schemas.VideoLibraryLanguage);
export const GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesResponseStatus401 = z.unknown();
export const GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesResponseStatus500 = z.unknown();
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
export const RemoveAllowedReferrerEndpointRemoveAllowedReferrerInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.RemoveAllowedReferrerRequestModel
  });

export type RemoveAllowedReferrerEndpointRemoveAllowedReferrerInput = z.infer<typeof RemoveAllowedReferrerEndpointRemoveAllowedReferrerInput>;

export const RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponseStatus200 = z.undefined();
export const RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponseStatus401 = z.unknown();
export const RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponseStatus404 = z.unknown();
export const RemoveAllowedReferrerEndpointRemoveAllowedReferrerResponseStatus500 = z.unknown();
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
export const RemoveBlockedReferrerEndpointRemoveBlockedReferrerInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.RemoveBlockedReferrerRequestModel
  });

export type RemoveBlockedReferrerEndpointRemoveBlockedReferrerInput = z.infer<typeof RemoveBlockedReferrerEndpointRemoveBlockedReferrerInput>;

export const RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponseStatus200 = z.undefined();
export const RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponseStatus400 = Schemas.ApiErrorData;
export const RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponseStatus401 = z.unknown();
export const RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponseStatus404 = z.unknown();
export const RemoveBlockedReferrerEndpointRemoveBlockedReferrerResponseStatus500 = z.unknown();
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
export const ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyInput = z.infer<typeof ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyInput>;

export const ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyResponseStatus204 = z.undefined();
export const ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyResponseStatus401 = z.unknown();
export const ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyResponseStatus404 = z.unknown();
export const ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyResponseStatus500 = z.unknown();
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
export const ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyInput = z.infer<typeof ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyInput>;

export const ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyResponseStatus204 = z.undefined();
export const ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyResponseStatus401 = z.unknown();
export const ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyResponseStatus404 = z.unknown();
export const ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyResponseStatus500 = z.unknown();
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
export const ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretInput = z.infer<typeof ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretInput>;

export const ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponseStatus204 = z.undefined();
export const ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponseStatus401 = Schemas.ApiErrorData;
export const ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponseStatus403 = Schemas.ApiErrorData;
export const ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponseStatus404 = Schemas.ApiErrorData;
export const ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretResponseStatus500 = z.unknown();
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
export const GetTranscribingStatisticsEndpointStatisticsInput = z.object({
    path: z.object({
      id: z.int()
    }),
    query: z.object({
      dateFrom: Schemas.DateTime.nullable().optional(),
      dateTo: Schemas.DateTime.nullable().optional()
    }).optional()
  });

export type GetTranscribingStatisticsEndpointStatisticsInput = z.infer<typeof GetTranscribingStatisticsEndpointStatisticsInput>;

export const GetTranscribingStatisticsEndpointStatisticsResponseStatus200 = Schemas.VideoLibraryTranscriptionStatisticsModel;
export const GetTranscribingStatisticsEndpointStatisticsResponseStatus401 = z.unknown();
export const GetTranscribingStatisticsEndpointStatisticsResponseStatus404 = z.unknown();
export const GetTranscribingStatisticsEndpointStatisticsResponseStatus500 = z.unknown();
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
export const AddLiveThumbnailEndpointAddThumbnailInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type AddLiveThumbnailEndpointAddThumbnailInput = z.infer<typeof AddLiveThumbnailEndpointAddThumbnailInput>;

export const AddLiveThumbnailEndpointAddThumbnailResponseStatus204 = z.undefined();
export const AddLiveThumbnailEndpointAddThumbnailResponseStatus400 = z.unknown();
export const AddLiveThumbnailEndpointAddThumbnailResponseStatus401 = z.unknown();
export const AddLiveThumbnailEndpointAddThumbnailResponseStatus404 = z.unknown();
export const AddLiveThumbnailEndpointAddThumbnailResponseStatus413 = z.unknown();
export const AddLiveThumbnailEndpointAddThumbnailResponseStatus500 = z.unknown();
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
export const DeleteLiveThumbnailEndpointDeleteThumbnailInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type DeleteLiveThumbnailEndpointDeleteThumbnailInput = z.infer<typeof DeleteLiveThumbnailEndpointDeleteThumbnailInput>;

export const DeleteLiveThumbnailEndpointDeleteThumbnailResponseStatus204 = z.undefined();
export const DeleteLiveThumbnailEndpointDeleteThumbnailResponseStatus401 = z.unknown();
export const DeleteLiveThumbnailEndpointDeleteThumbnailResponseStatus404 = z.unknown();
export const DeleteLiveThumbnailEndpointDeleteThumbnailResponseStatus500 = z.unknown();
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
export const AddLiveWatermarkEndpointAddWatermarkInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type AddLiveWatermarkEndpointAddWatermarkInput = z.infer<typeof AddLiveWatermarkEndpointAddWatermarkInput>;

export const AddLiveWatermarkEndpointAddWatermarkResponseStatus204 = z.undefined();
export const AddLiveWatermarkEndpointAddWatermarkResponseStatus400 = z.unknown();
export const AddLiveWatermarkEndpointAddWatermarkResponseStatus401 = z.unknown();
export const AddLiveWatermarkEndpointAddWatermarkResponseStatus404 = z.unknown();
export const AddLiveWatermarkEndpointAddWatermarkResponseStatus413 = z.unknown();
export const AddLiveWatermarkEndpointAddWatermarkResponseStatus500 = z.unknown();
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
export const DeleteLiveWatermarkEndpointDeleteWatermarkInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type DeleteLiveWatermarkEndpointDeleteWatermarkInput = z.infer<typeof DeleteLiveWatermarkEndpointDeleteWatermarkInput>;

export const DeleteLiveWatermarkEndpointDeleteWatermarkResponseStatus204 = z.undefined();
export const DeleteLiveWatermarkEndpointDeleteWatermarkResponseStatus401 = z.unknown();
export const DeleteLiveWatermarkEndpointDeleteWatermarkResponseStatus404 = z.unknown();
export const DeleteLiveWatermarkEndpointDeleteWatermarkResponseStatus500 = z.unknown();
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
export const ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyInput = z.infer<typeof ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyInput>;

export const ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponseStatus204 = z.undefined();
export const ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponseStatus401 = Schemas.ApiErrorData;
export const ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponseStatus403 = Schemas.ApiErrorData;
export const ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponseStatus404 = Schemas.ApiErrorData;
export const ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyResponseStatus500 = z.unknown();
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
export const GetDrmStatisticsEndpointStatisticsInput = z.object({
    path: z.object({
      id: z.int()
    }),
    query: z.object({
      dateFrom: Schemas.DateTime.nullable().optional(),
      dateTo: Schemas.DateTime.nullable().optional()
    }).optional()
  });

export type GetDrmStatisticsEndpointStatisticsInput = z.infer<typeof GetDrmStatisticsEndpointStatisticsInput>;

export const GetDrmStatisticsEndpointStatisticsResponseStatus200 = Schemas.VideoLibraryDrmStatisticsModel;
export const GetDrmStatisticsEndpointStatisticsResponseStatus401 = z.unknown();
export const GetDrmStatisticsEndpointStatisticsResponseStatus404 = z.unknown();
export const GetDrmStatisticsEndpointStatisticsResponseStatus500 = z.unknown();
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
export const CloseAccountEndpointCloseAccountInput = z.object({
    body: Schemas.CloseAccountRequestModel
  });

export type CloseAccountEndpointCloseAccountInput = z.infer<typeof CloseAccountEndpointCloseAccountInput>;

export const CloseAccountEndpointCloseAccountResponseStatus200 = Schemas.CloseAccountResponseModel;
export const CloseAccountEndpointCloseAccountResponseStatus400 = Schemas.CloseAccountResponseModel;
export const CloseAccountEndpointCloseAccountResponseStatus401 = z.unknown();
export const CloseAccountEndpointCloseAccountResponseStatus500 = z.unknown();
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
export const GetUserAuditLogEndpointGetUserAuditLogInput = z.object({
    path: z.object({
      date: Schemas.DateTime
    }),
    query: z.object({
      Product: z.array(z.string()).nullable().optional(),
      ResourceType: z.array(z.string()).nullable().optional(),
      ResourceId: z.array(z.string()).nullable().optional(),
      ActorId: z.array(z.string()).nullable().optional(),
      Order: Schemas.LogOrdering.optional(),
      ContinuationToken: z.string().nullable().optional(),
      Limit: z.int().optional()
    }).optional()
  });

export type GetUserAuditLogEndpointGetUserAuditLogInput = z.infer<typeof GetUserAuditLogEndpointGetUserAuditLogInput>;

export const GetUserAuditLogEndpointGetUserAuditLogResponseStatus200 = Schemas.GetUserAuditLogResponse;
export const GetUserAuditLogEndpointGetUserAuditLogResponseStatus400 = Schemas.ApiErrorData;
export const GetUserAuditLogEndpointGetUserAuditLogResponseStatus401 = z.unknown();
export const GetUserAuditLogEndpointGetUserAuditLogResponseStatus500 = z.unknown();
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
export const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsInput = z.object({
    path: z.object({
      id: z.int()
    }),
    query: z.object({
      dateFrom: Schemas.DateTime.nullable().optional(),
      dateTo: Schemas.DateTime.nullable().optional(),
      hourly: z.boolean().optional()
    }).optional()
  });

export type GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsInput = z.infer<typeof GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsInput>;

export const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus200 = Schemas.StorageZoneEgressStatisticsModel;
export const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus400 = Schemas.ApiErrorData;
export const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus401 = z.unknown();
export const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus403 = z.unknown();
export const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus404 = z.unknown();
export const GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsResponseStatus500 = z.unknown();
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
export const GetStoragezoneStatisticsEndpointStorageZoneStatisticsInput = z.object({
    path: z.object({
      id: z.int()
    }),
    query: z.object({
      dateFrom: Schemas.DateTime.nullable().optional(),
      dateTo: Schemas.DateTime.nullable().optional()
    }).optional()
  });

export type GetStoragezoneStatisticsEndpointStorageZoneStatisticsInput = z.infer<typeof GetStoragezoneStatisticsEndpointStorageZoneStatisticsInput>;

export const GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponseStatus200 = Schemas.StorageZoneStatisticsModel;
export const GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponseStatus401 = z.unknown();
export const GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponseStatus403 = z.unknown();
export const GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponseStatus404 = z.unknown();
export const GetStoragezoneStatisticsEndpointStorageZoneStatisticsResponseStatus500 = z.unknown();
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
export const GetOptimizerStatisticsEndpointGetOptimizerStatisticsInput = z.object({
    path: z.object({
      pullZoneId: z.int()
    }),
    query: z.object({
      dateFrom: Schemas.DateTime.nullable().optional(),
      dateTo: Schemas.DateTime.nullable().optional(),
      hourly: z.boolean().optional()
    }).optional()
  });

export type GetOptimizerStatisticsEndpointGetOptimizerStatisticsInput = z.infer<typeof GetOptimizerStatisticsEndpointGetOptimizerStatisticsInput>;

export const GetOptimizerStatisticsEndpointGetOptimizerStatisticsResponseStatus200 = Schemas.OptimizerStatisticsModel;
export const GetOptimizerStatisticsEndpointGetOptimizerStatisticsResponseStatus400 = Schemas.ApiErrorData;
export const GetOptimizerStatisticsEndpointGetOptimizerStatisticsResponseStatus401 = z.unknown();
export const GetOptimizerStatisticsEndpointGetOptimizerStatisticsResponseStatus500 = z.unknown();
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
export const GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsInput = z.object({
    path: z.object({
      pullZoneId: z.int()
    }),
    query: z.object({
      dateFrom: Schemas.DateTime.nullable().optional(),
      dateTo: Schemas.DateTime.nullable().optional(),
      hourly: z.boolean().optional()
    }).optional()
  });

export type GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsInput = z.infer<typeof GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsInput>;

export const GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsResponseStatus200 = Schemas.OriginShieldConcurrencyStatisticsModel;
export const GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsResponseStatus401 = z.unknown();
export const GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsResponseStatus500 = z.unknown();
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
export const GetSafeHopStatisticsEndpointGetSafeHopStatisticsInput = z.object({
    path: z.object({
      pullZoneId: z.int()
    }),
    query: z.object({
      dateFrom: Schemas.DateTime.nullable().optional(),
      dateTo: Schemas.DateTime.nullable().optional(),
      hourly: z.boolean().optional()
    }).optional()
  });

export type GetSafeHopStatisticsEndpointGetSafeHopStatisticsInput = z.infer<typeof GetSafeHopStatisticsEndpointGetSafeHopStatisticsInput>;

export const GetSafeHopStatisticsEndpointGetSafeHopStatisticsResponseStatus200 = Schemas.SafeHopStatisticsModel;
export const GetSafeHopStatisticsEndpointGetSafeHopStatisticsResponseStatus401 = z.unknown();
export const GetSafeHopStatisticsEndpointGetSafeHopStatisticsResponseStatus500 = z.unknown();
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
export const StatisticsPublicGetStatisticsInput = z.object({
    query: z.object({
      dateFrom: Schemas.DateTime.nullable().optional(),
      dateTo: Schemas.DateTime.nullable().optional(),
      pullZone: z.int().optional(),
      serverZoneId: z.int().optional(),
      loadErrors: z.boolean().optional(),
      hourly: z.boolean().optional(),
      exactRange: z.boolean().optional(),
      loadOriginResponseTimes: z.boolean().optional(),
      loadOriginTraffic: z.boolean().optional(),
      loadRequestsServed: z.boolean().optional(),
      loadBandwidthUsed: z.boolean().optional(),
      loadOriginShieldBandwidth: z.boolean().optional(),
      loadGeographicTrafficDistribution: z.boolean().optional(),
      loadUserBalanceHistory: z.boolean().optional()
    }).optional()
  });

export type StatisticsPublicGetStatisticsInput = z.infer<typeof StatisticsPublicGetStatisticsInput>;

export const StatisticsPublicGetStatisticsResponseStatus200 = Schemas.StatisticsModel;
export const StatisticsPublicGetStatisticsResponseStatus401 = z.unknown();
export const StatisticsPublicGetStatisticsResponseStatus500 = z.unknown();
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
export const SearchPublicGlobalSearchEndpointInput = z.object({
    query: z.object({
      search: z.string().nullable().optional(),
      from: z.int().optional(),
      size: z.int().optional()
    }).optional()
  });

export type SearchPublicGlobalSearchEndpointInput = z.infer<typeof SearchPublicGlobalSearchEndpointInput>;

export const SearchPublicGlobalSearchEndpointResponseStatus200 = Schemas.SearchResultsModel;
export const SearchPublicGlobalSearchEndpointResponseStatus401 = z.unknown();
export const SearchPublicGlobalSearchEndpointResponseStatus429 = z.unknown();
export const SearchPublicGlobalSearchEndpointResponseStatus500 = z.unknown();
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
export const CopyScopedApiKeyEndpointCopyScopedApiKeyInput = z.object({
    path: z.object({
      id: z.string()
    }),
    body: Schemas.CopyScopedApiKeyRequest
  });

export type CopyScopedApiKeyEndpointCopyScopedApiKeyInput = z.infer<typeof CopyScopedApiKeyEndpointCopyScopedApiKeyInput>;

export const CopyScopedApiKeyEndpointCopyScopedApiKeyResponseStatus200 = Schemas.CreateScopedApiKeyResponse;
export const CopyScopedApiKeyEndpointCopyScopedApiKeyResponseStatus400 = Schemas.ApiErrorData;
export const CopyScopedApiKeyEndpointCopyScopedApiKeyResponseStatus401 = z.unknown();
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
export const ListScopedApiKeysEndpointListScopedApiKeysInput = z.object({
    query: z.object({
      page: z.int().optional(),
      perPage: z.int().optional()
    }).optional()
  });

export type ListScopedApiKeysEndpointListScopedApiKeysInput = z.infer<typeof ListScopedApiKeysEndpointListScopedApiKeysInput>;

export const ListScopedApiKeysEndpointListScopedApiKeysResponseStatus200 = Schemas.PaginationListModelOfGetScopedApiKeyResponse;
export const ListScopedApiKeysEndpointListScopedApiKeysResponseStatus400 = Schemas.ApiErrorData;
export const ListScopedApiKeysEndpointListScopedApiKeysResponseStatus401 = z.unknown();
export const ListScopedApiKeysEndpointListScopedApiKeysResponseStatus403 = z.unknown();
export const ListScopedApiKeysEndpointListScopedApiKeysResponseStatus500 = z.unknown();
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
export const CreateScopedApiKeyEndpointCreateScopedApiKeyInput = z.object({
    body: Schemas.CreateScopedApiKeyRequest
  });

export type CreateScopedApiKeyEndpointCreateScopedApiKeyInput = z.infer<typeof CreateScopedApiKeyEndpointCreateScopedApiKeyInput>;

export const CreateScopedApiKeyEndpointCreateScopedApiKeyResponseStatus200 = Schemas.CreateScopedApiKeyResponse;
export const CreateScopedApiKeyEndpointCreateScopedApiKeyResponseStatus400 = Schemas.ApiErrorData;
export const CreateScopedApiKeyEndpointCreateScopedApiKeyResponseStatus401 = z.unknown();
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
export const GetScopedApiKeyEndpointGetScopedApiKeyInput = z.object({
    path: z.object({
      id: z.string()
    })
  });

export type GetScopedApiKeyEndpointGetScopedApiKeyInput = z.infer<typeof GetScopedApiKeyEndpointGetScopedApiKeyInput>;

export const GetScopedApiKeyEndpointGetScopedApiKeyResponseStatus200 = Schemas.GetScopedApiKeyResponse;
export const GetScopedApiKeyEndpointGetScopedApiKeyResponseStatus401 = z.unknown();
export const GetScopedApiKeyEndpointGetScopedApiKeyResponseStatus403 = z.unknown();
export const GetScopedApiKeyEndpointGetScopedApiKeyResponseStatus404 = Schemas.ApiErrorData;
export const GetScopedApiKeyEndpointGetScopedApiKeyResponseStatus500 = z.unknown();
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
export const DeleteScopedApiKeyEndpointDeleteScopedApiKeyInput = z.object({
    path: z.object({
      id: z.string()
    })
  });

export type DeleteScopedApiKeyEndpointDeleteScopedApiKeyInput = z.infer<typeof DeleteScopedApiKeyEndpointDeleteScopedApiKeyInput>;

export const DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponseStatus204 = z.undefined();
export const DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponseStatus401 = z.unknown();
export const DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponseStatus403 = z.unknown();
export const DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponseStatus404 = Schemas.ApiErrorData;
export const DeleteScopedApiKeyEndpointDeleteScopedApiKeyResponseStatus500 = z.unknown();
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
export const GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsResponseStatus200 = z.record(z.string(), Schemas.ScopedResourceTypeInfo);
export const GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsResponseStatus401 = z.unknown();
export const GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsResponseStatus403 = z.unknown();
export const GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsResponseStatus500 = z.unknown();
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
export const GetPullZoneTagsEndpointGetTagsInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type GetPullZoneTagsEndpointGetTagsInput = z.infer<typeof GetPullZoneTagsEndpointGetTagsInput>;

export const GetPullZoneTagsEndpointGetTagsResponseStatus200 = z.array(Schemas.PullZoneTagModel);
export const GetPullZoneTagsEndpointGetTagsResponseStatus401 = z.unknown();
export const GetPullZoneTagsEndpointGetTagsResponseStatus404 = Schemas.ApiErrorData;
export const GetPullZoneTagsEndpointGetTagsResponseStatus500 = z.unknown();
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
export const AddPullZoneTagsEndpointAddTagsInput = z.object({
    path: z.object({
      id: z.int()
    }),
    body: Schemas.AddPullZoneTagsModel
  });

export type AddPullZoneTagsEndpointAddTagsInput = z.infer<typeof AddPullZoneTagsEndpointAddTagsInput>;

export const AddPullZoneTagsEndpointAddTagsResponseStatus200 = z.array(Schemas.PullZoneTagModel);
export const AddPullZoneTagsEndpointAddTagsResponseStatus400 = Schemas.ApiErrorData;
export const AddPullZoneTagsEndpointAddTagsResponseStatus401 = z.unknown();
export const AddPullZoneTagsEndpointAddTagsResponseStatus404 = Schemas.ApiErrorData;
export const AddPullZoneTagsEndpointAddTagsResponseStatus409 = Schemas.ApiErrorData;
export const AddPullZoneTagsEndpointAddTagsResponseStatus500 = z.unknown();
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
export const RemovePullZoneTagsEndpointRemoveTagsInput = z.object({
    path: z.object({
      id: z.int()
    }),
    query: z.object({
      keys: z.array(z.string()).nullable().optional()
    }).optional()
  });

export type RemovePullZoneTagsEndpointRemoveTagsInput = z.infer<typeof RemovePullZoneTagsEndpointRemoveTagsInput>;

export const RemovePullZoneTagsEndpointRemoveTagsResponseStatus200 = z.array(Schemas.PullZoneTagModel);
export const RemovePullZoneTagsEndpointRemoveTagsResponseStatus400 = Schemas.ApiErrorData;
export const RemovePullZoneTagsEndpointRemoveTagsResponseStatus401 = z.unknown();
export const RemovePullZoneTagsEndpointRemoveTagsResponseStatus404 = Schemas.ApiErrorData;
export const RemovePullZoneTagsEndpointRemoveTagsResponseStatus500 = z.unknown();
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
export const ListPullZoneTagsEndpointListTagsInput = z.object({
    query: z.object({
      key: z.string().nullable().optional(),
      value: z.string().nullable().optional(),
      page: z.int().optional(),
      perPage: z.int().optional()
    }).optional()
  });

export type ListPullZoneTagsEndpointListTagsInput = z.infer<typeof ListPullZoneTagsEndpointListTagsInput>;

export const ListPullZoneTagsEndpointListTagsResponseStatus200 = Schemas.PaginationListModelOfPullZoneTagsModel;
export const ListPullZoneTagsEndpointListTagsResponseStatus401 = z.unknown();
export const ListPullZoneTagsEndpointListTagsResponseStatus500 = z.unknown();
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
export const GetPriceEstimationEndpointGetPriceEstimationInput = z.object({
    path: z.object({
      source: Schemas.PricingEstimationSource,
      resourceId: z.int()
    }),
    query: z.object({
      units: z.int().nullable().optional()
    }).optional()
  });

export type GetPriceEstimationEndpointGetPriceEstimationInput = z.infer<typeof GetPriceEstimationEndpointGetPriceEstimationInput>;

export const GetPriceEstimationEndpointGetPriceEstimationResponseStatus200 = Schemas.PriceEstimationModel;
export const GetPriceEstimationEndpointGetPriceEstimationResponseStatus400 = Schemas.ApiErrorData;
export const GetPriceEstimationEndpointGetPriceEstimationResponseStatus401 = Schemas.ApiErrorData;
export const GetPriceEstimationEndpointGetPriceEstimationResponseStatus403 = z.unknown();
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
export const LoadBalancerOriginEndpointAddOriginInput = z.object({
    path: z.object({
      loadBalancerId: z.int(),
      originGroupId: z.int()
    }),
    body: Schemas.LoadBalancerOriginCreateModel
  });

export type LoadBalancerOriginEndpointAddOriginInput = z.infer<typeof LoadBalancerOriginEndpointAddOriginInput>;

export const LoadBalancerOriginEndpointAddOriginResponseStatus200 = Schemas.LoadBalancerOriginModel;
export const LoadBalancerOriginEndpointAddOriginResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerOriginEndpointAddOriginResponseStatus401 = z.unknown();
export const LoadBalancerOriginEndpointAddOriginResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerOriginEndpointAddOriginResponseStatus500 = z.unknown();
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
export const LoadBalancerOriginEndpointUpdateOriginInput = z.object({
    path: z.object({
      loadBalancerId: z.int(),
      originGroupId: z.int(),
      originId: z.int()
    }),
    body: Schemas.LoadBalancerOriginCreateModel
  });

export type LoadBalancerOriginEndpointUpdateOriginInput = z.infer<typeof LoadBalancerOriginEndpointUpdateOriginInput>;

export const LoadBalancerOriginEndpointUpdateOriginResponseStatus200 = Schemas.LoadBalancerOriginModel;
export const LoadBalancerOriginEndpointUpdateOriginResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerOriginEndpointUpdateOriginResponseStatus401 = z.unknown();
export const LoadBalancerOriginEndpointUpdateOriginResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerOriginEndpointUpdateOriginResponseStatus500 = z.unknown();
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
export const LoadBalancerOriginEndpointDeleteOriginInput = z.object({
    path: z.object({
      loadBalancerId: z.int(),
      originGroupId: z.int(),
      originId: z.int()
    })
  });

export type LoadBalancerOriginEndpointDeleteOriginInput = z.infer<typeof LoadBalancerOriginEndpointDeleteOriginInput>;

export const LoadBalancerOriginEndpointDeleteOriginResponseStatus204 = z.undefined();
export const LoadBalancerOriginEndpointDeleteOriginResponseStatus401 = z.unknown();
export const LoadBalancerOriginEndpointDeleteOriginResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerOriginEndpointDeleteOriginResponseStatus500 = z.unknown();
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
export const LoadBalancerOriginGroupEndpointAddOriginGroupInput = z.object({
    path: z.object({
      loadBalancerId: z.int()
    }),
    body: Schemas.OriginGroupCreateModel
  });

export type LoadBalancerOriginGroupEndpointAddOriginGroupInput = z.infer<typeof LoadBalancerOriginGroupEndpointAddOriginGroupInput>;

export const LoadBalancerOriginGroupEndpointAddOriginGroupResponseStatus200 = Schemas.LoadBalancerOriginGroupModel;
export const LoadBalancerOriginGroupEndpointAddOriginGroupResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerOriginGroupEndpointAddOriginGroupResponseStatus401 = z.unknown();
export const LoadBalancerOriginGroupEndpointAddOriginGroupResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerOriginGroupEndpointAddOriginGroupResponseStatus500 = z.unknown();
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
export const LoadBalancerOriginGroupEndpointUpdateOriginGroupInput = z.object({
    path: z.object({
      loadBalancerId: z.int(),
      id: z.int()
    }),
    body: Schemas.OriginGroupCreateModel
  });

export type LoadBalancerOriginGroupEndpointUpdateOriginGroupInput = z.infer<typeof LoadBalancerOriginGroupEndpointUpdateOriginGroupInput>;

export const LoadBalancerOriginGroupEndpointUpdateOriginGroupResponseStatus200 = Schemas.LoadBalancerOriginGroupModel;
export const LoadBalancerOriginGroupEndpointUpdateOriginGroupResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerOriginGroupEndpointUpdateOriginGroupResponseStatus401 = z.unknown();
export const LoadBalancerOriginGroupEndpointUpdateOriginGroupResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerOriginGroupEndpointUpdateOriginGroupResponseStatus500 = z.unknown();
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
export const LoadBalancerOriginGroupEndpointDeleteOriginGroupInput = z.object({
    path: z.object({
      loadBalancerId: z.int(),
      id: z.int()
    })
  });

export type LoadBalancerOriginGroupEndpointDeleteOriginGroupInput = z.infer<typeof LoadBalancerOriginGroupEndpointDeleteOriginGroupInput>;

export const LoadBalancerOriginGroupEndpointDeleteOriginGroupResponseStatus204 = z.undefined();
export const LoadBalancerOriginGroupEndpointDeleteOriginGroupResponseStatus401 = z.unknown();
export const LoadBalancerOriginGroupEndpointDeleteOriginGroupResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerOriginGroupEndpointDeleteOriginGroupResponseStatus500 = z.unknown();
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
export const LoadBalancerProfileEndpointGetLoadBalancersInput = z.object({
    query: z.object({
      page: z.int().optional(),
      count: z.int().optional()
    }).optional()
  });

export type LoadBalancerProfileEndpointGetLoadBalancersInput = z.infer<typeof LoadBalancerProfileEndpointGetLoadBalancersInput>;

export const LoadBalancerProfileEndpointGetLoadBalancersResponseStatus200 = z.array(Schemas.LoadBalancerProfileModel);
export const LoadBalancerProfileEndpointGetLoadBalancersResponseStatus401 = z.unknown();
export const LoadBalancerProfileEndpointGetLoadBalancersResponseStatus500 = z.unknown();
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
export const LoadBalancerProfileEndpointCreateLoadBalancerProfileInput = z.object({
    body: Schemas.LoadBalancerSettingsModel
  });

export type LoadBalancerProfileEndpointCreateLoadBalancerProfileInput = z.infer<typeof LoadBalancerProfileEndpointCreateLoadBalancerProfileInput>;

export const LoadBalancerProfileEndpointCreateLoadBalancerProfileResponseStatus200 = Schemas.LoadBalancerProfileModel;
export const LoadBalancerProfileEndpointCreateLoadBalancerProfileResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerProfileEndpointCreateLoadBalancerProfileResponseStatus401 = z.unknown();
export const LoadBalancerProfileEndpointCreateLoadBalancerProfileResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerProfileEndpointCreateLoadBalancerProfileResponseStatus500 = z.unknown();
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
export const LoadBalancerProfileEndpointGetLoadBalancerInput = z.object({
    path: z.object({
      loadBalancerId: z.int()
    })
  });

export type LoadBalancerProfileEndpointGetLoadBalancerInput = z.infer<typeof LoadBalancerProfileEndpointGetLoadBalancerInput>;

export const LoadBalancerProfileEndpointGetLoadBalancerResponseStatus200 = Schemas.LoadBalancerProfileModel;
export const LoadBalancerProfileEndpointGetLoadBalancerResponseStatus401 = z.unknown();
export const LoadBalancerProfileEndpointGetLoadBalancerResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerProfileEndpointGetLoadBalancerResponseStatus500 = z.unknown();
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
export const LoadBalancerProfileEndpointUpdateLoadBalancerProfileInput = z.object({
    path: z.object({
      loadBalancerId: z.int()
    }),
    body: Schemas.LoadBalancerSettingsModel
  });

export type LoadBalancerProfileEndpointUpdateLoadBalancerProfileInput = z.infer<typeof LoadBalancerProfileEndpointUpdateLoadBalancerProfileInput>;

export const LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponseStatus200 = Schemas.LoadBalancerProfileModel;
export const LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponseStatus401 = z.unknown();
export const LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerProfileEndpointUpdateLoadBalancerProfileResponseStatus500 = z.unknown();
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
export const LoadBalancerProfileEndpointDeleteLoadBalancerProfileInput = z.object({
    path: z.object({
      loadBalancerId: z.int()
    })
  });

export type LoadBalancerProfileEndpointDeleteLoadBalancerProfileInput = z.infer<typeof LoadBalancerProfileEndpointDeleteLoadBalancerProfileInput>;

export const LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponseStatus204 = z.undefined();
export const LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponseStatus401 = z.unknown();
export const LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerProfileEndpointDeleteLoadBalancerProfileResponseStatus500 = z.unknown();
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
export const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsInput = z.object({
    path: z.object({
      loadBalancerId: z.int()
    }),
    query: z.object({
      from: Schemas.DateTime.nullable().optional(),
      to: Schemas.DateTime.nullable().optional(),
      hourly: z.boolean().optional(),
      exactRange: z.boolean().optional()
    }).optional()
  });

export type LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsInput = z.infer<typeof LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsInput>;

export const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus200 = Schemas.LoadBalancerStatisticsModel;
export const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus401 = z.unknown();
export const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus429 = Schemas.ApiErrorData;
export const LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsResponseStatus500 = z.unknown();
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
export const LoadBalancerStatisticsEndpointGetAttachedPullZonesInput = z.object({
    path: z.object({
      loadBalancerId: z.int()
    }),
    query: z.object({
      from: Schemas.DateTime.nullable().optional(),
      to: Schemas.DateTime.nullable().optional()
    }).optional()
  });

export type LoadBalancerStatisticsEndpointGetAttachedPullZonesInput = z.infer<typeof LoadBalancerStatisticsEndpointGetAttachedPullZonesInput>;

export const LoadBalancerStatisticsEndpointGetAttachedPullZonesResponseStatus200 = z.array(Schemas.LoadBalancerAttachedZoneModel);
export const LoadBalancerStatisticsEndpointGetAttachedPullZonesResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerStatisticsEndpointGetAttachedPullZonesResponseStatus401 = z.unknown();
export const LoadBalancerStatisticsEndpointGetAttachedPullZonesResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerStatisticsEndpointGetAttachedPullZonesResponseStatus500 = z.unknown();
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
export const LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsInput = z.object({
    query: z.object({
      from: Schemas.DateTime.nullable().optional(),
      to: Schemas.DateTime.nullable().optional()
    }).optional()
  });

export type LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsInput = z.infer<typeof LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsInput>;

export const LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsResponseStatus200 = z.array(Schemas.LoadBalancerAccountSummaryModel);
export const LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsResponseStatus401 = z.unknown();
export const LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsResponseStatus500 = z.unknown();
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
export const LoadBalancerUsageEndpointGetLoadBalancerUsageInput = z.object({
    path: z.object({
      loadBalancerId: z.int()
    }),
    query: z.object({
      year: z.int().nullable().optional(),
      month: z.int().nullable().optional()
    }).optional()
  });

export type LoadBalancerUsageEndpointGetLoadBalancerUsageInput = z.infer<typeof LoadBalancerUsageEndpointGetLoadBalancerUsageInput>;

export const LoadBalancerUsageEndpointGetLoadBalancerUsageResponseStatus200 = Schemas.LoadBalancerUsageModel;
export const LoadBalancerUsageEndpointGetLoadBalancerUsageResponseStatus400 = Schemas.ApiErrorData;
export const LoadBalancerUsageEndpointGetLoadBalancerUsageResponseStatus401 = z.unknown();
export const LoadBalancerUsageEndpointGetLoadBalancerUsageResponseStatus404 = Schemas.ApiErrorData;
export const LoadBalancerUsageEndpointGetLoadBalancerUsageResponseStatus500 = z.unknown();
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
export const GetDnsZoneStatisticsEndpointStatisticsInput = z.object({
    path: z.object({
      id: z.int()
    }),
    query: z.object({
      dateFrom: Schemas.DateTime.nullable().optional(),
      dateTo: Schemas.DateTime.nullable().optional()
    }).optional()
  });

export type GetDnsZoneStatisticsEndpointStatisticsInput = z.infer<typeof GetDnsZoneStatisticsEndpointStatisticsInput>;

export const GetDnsZoneStatisticsEndpointStatisticsResponseStatus200 = Schemas.DnsZoneStatisticsModel;
export const GetDnsZoneStatisticsEndpointStatisticsResponseStatus401 = z.unknown();
export const GetDnsZoneStatisticsEndpointStatisticsResponseStatus404 = z.unknown();
export const GetDnsZoneStatisticsEndpointStatisticsResponseStatus500 = z.unknown();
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
export const ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneInput = z.infer<typeof ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneInput>;

export const ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneResponseStatus200 = Schemas.DnsSecDsRecordModel;
export const ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneResponseStatus401 = z.unknown();
export const ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneResponseStatus404 = z.unknown();
export const ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneResponseStatus500 = z.unknown();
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
export const ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneInput = z.infer<typeof ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneInput>;

export const ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneResponseStatus200 = Schemas.DnsSecDsRecordModel;
export const ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneResponseStatus401 = z.unknown();
export const ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneResponseStatus404 = z.unknown();
export const ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneResponseStatus500 = z.unknown();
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
export const TriggerDnsZoneRecordScanEndpointTriggerScanInput = z.object({
    body: Schemas.TriggerDnsZoneRecordScanRequest
  });

export type TriggerDnsZoneRecordScanEndpointTriggerScanInput = z.infer<typeof TriggerDnsZoneRecordScanEndpointTriggerScanInput>;

export const TriggerDnsZoneRecordScanEndpointTriggerScanResponseStatus200 = Schemas.DnsZoneRecordScanTriggerResponse;
export const TriggerDnsZoneRecordScanEndpointTriggerScanResponseStatus400 = z.unknown();
export const TriggerDnsZoneRecordScanEndpointTriggerScanResponseStatus401 = z.unknown();
export const TriggerDnsZoneRecordScanEndpointTriggerScanResponseStatus404 = z.unknown();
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
export const TriggerDnsZoneRecordScanEndpointGetLatestScanInput = z.object({
    path: z.object({
      zoneId: z.int()
    })
  });

export type TriggerDnsZoneRecordScanEndpointGetLatestScanInput = z.infer<typeof TriggerDnsZoneRecordScanEndpointGetLatestScanInput>;

export const TriggerDnsZoneRecordScanEndpointGetLatestScanResponseStatus200 = Schemas.DnsZoneRecordScanJobResponse;
export const TriggerDnsZoneRecordScanEndpointGetLatestScanResponseStatus401 = z.unknown();
export const TriggerDnsZoneRecordScanEndpointGetLatestScanResponseStatus404 = z.unknown();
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
export const GetBillingDetailsEndpointGetBillingDetailsResponseStatus401 = z.unknown();
export const GetBillingDetailsEndpointGetBillingDetailsResponseStatus500 = z.unknown();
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
export const DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfInput = z.object({
    path: z.object({
      id: z.int()
    })
  });

export type DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfInput = z.infer<typeof DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfInput>;

export const DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfResponseStatus200 = z.instanceof(Uint8Array);
export const DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfResponseStatus404 = z.unknown();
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
export const GetPaymentRequestsEndpointGetPaymentRequestsResponseStatus200 = z.array(Schemas.PaymentRequestModel);
export const GetPaymentRequestsEndpointGetPaymentRequestsResponseStatus401 = z.unknown();
export const GetPaymentRequestsEndpointGetPaymentRequestsResponseStatus500 = z.unknown();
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
export const BillingSummaryPublicGetBillingSummaryPdfInput = z.object({
    path: z.object({
      billingRecordId: z.int()
    })
  });

export type BillingSummaryPublicGetBillingSummaryPdfInput = z.infer<typeof BillingSummaryPublicGetBillingSummaryPdfInput>;

export const BillingSummaryPublicGetBillingSummaryPdfResponseStatus200 = z.undefined();
export const BillingSummaryPublicGetBillingSummaryPdfResponseStatus403 = z.unknown();
export const BillingSummaryPublicGetBillingSummaryPdfResponseStatus404 = z.unknown();
export const BillingSummaryPublicGetBillingSummaryPdfResponseStatus503 = z.unknown();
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
export const GetBillingSummaryEndpointGetSummaryEndpointResponseStatus200 = z.array(Schemas.BillingSummaryItem);
export const GetBillingSummaryEndpointGetSummaryEndpointResponseStatus401 = z.unknown();
export const GetBillingSummaryEndpointGetSummaryEndpointResponseStatus500 = z.unknown();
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
export const ApiKeyPublicGetApiKeysByAccountEndpointInput = z.object({
    query: z.object({
      page: z.int().optional(),
      perPage: z.int().optional()
    }).optional()
  });

export type ApiKeyPublicGetApiKeysByAccountEndpointInput = z.infer<typeof ApiKeyPublicGetApiKeysByAccountEndpointInput>;

export const ApiKeyPublicGetApiKeysByAccountEndpointResponseStatus200 = Schemas.PaginationListModelOfApiKeyModel;
export const ApiKeyPublicGetApiKeysByAccountEndpointResponseStatus401 = z.unknown();
export const ApiKeyPublicGetApiKeysByAccountEndpointResponseStatus500 = z.unknown();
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
export const GetAffiliateDetailsEndpointAffiliateDetailsResponseStatus401 = z.unknown();
export const GetAffiliateDetailsEndpointAffiliateDetailsResponseStatus500 = z.unknown();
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
/**
 * The operations of `BunnyCore`, one method per spec operation. Each
 * resolves with `{ status, value }` and rejects with the operation's own
 * `*Failure` (a typed `BunnyResponseError`) or a `BunnyClientError`.
 */
export interface BunnyCore {
  readonly countriesPublicGetCountryList: () => Promise<CountriesPublicGetCountryListSuccess>
  readonly dnsZonePublicIndex: (input: DnsZonePublicIndexInput) => Promise<DnsZonePublicIndexSuccess>
  readonly dnsZonePublicAdd: (input: DnsZonePublicAddInput) => Promise<DnsZonePublicAddSuccess>
  readonly dnsZonePublicIndex2: (input: DnsZonePublicIndex2Input) => Promise<DnsZonePublicIndex2Success>
  readonly dnsZonePublicUpdate: (input: DnsZonePublicUpdateInput) => Promise<DnsZonePublicUpdateSuccess>
  readonly dnsZonePublicDelete: (input: DnsZonePublicDeleteInput) => Promise<DnsZonePublicDeleteSuccess>
  readonly dnsZonePublicResolve: (input: DnsZonePublicResolveInput) => Promise<DnsZonePublicResolveSuccess>
  readonly dnsZonePublicExport: (input: DnsZonePublicExportInput) => Promise<DnsZonePublicExportSuccess>
  readonly dnsZonePublicCheckAvailability: (input: DnsZonePublicCheckAvailabilityInput) => Promise<DnsZonePublicCheckAvailabilitySuccess>
  readonly dnsZonePublicListDnsZoneRecords: (input: DnsZonePublicListDnsZoneRecordsInput) => Promise<DnsZonePublicListDnsZoneRecordsSuccess>
  readonly dnsZonePublicAddRecord: (input: DnsZonePublicAddRecordInput) => Promise<DnsZonePublicAddRecordSuccess>
  readonly dnsZonePublicUpdateRecord: (input: DnsZonePublicUpdateRecordInput) => Promise<DnsZonePublicUpdateRecordSuccess>
  readonly dnsZonePublicDeleteRecord: (input: DnsZonePublicDeleteRecordInput) => Promise<DnsZonePublicDeleteRecordSuccess>
  readonly dnsZonePublicImport: (input: DnsZonePublicImportInput) => Promise<DnsZonePublicImportSuccess>
  readonly dnsZonePublicIssueWildcardCertificate: (input: DnsZonePublicIssueWildcardCertificateInput) => Promise<DnsZonePublicIssueWildcardCertificateSuccess>
  readonly pullZonePublicIndexAll: (input: PullZonePublicIndexAllInput) => Promise<PullZonePublicIndexAllSuccess>
  readonly pullZonePublicAdd: (input: PullZonePublicAddInput) => Promise<PullZonePublicAddSuccess>
  readonly pullZonePublicCount: () => Promise<PullZonePublicCountSuccess>
  readonly pullZonePublicIndex: (input: PullZonePublicIndexInput) => Promise<PullZonePublicIndexSuccess>
  readonly pullZonePublicUpdatePullZone: (input: PullZonePublicUpdatePullZoneInput) => Promise<PullZonePublicUpdatePullZoneSuccess>
  readonly pullZonePublicDelete: (input: PullZonePublicDeleteInput) => Promise<PullZonePublicDeleteSuccess>
  readonly pullZonePublicDeleteEdgeRule: (input: PullZonePublicDeleteEdgeRuleInput) => Promise<PullZonePublicDeleteEdgeRuleSuccess>
  readonly pullZonePublicAddEdgeRule: (input: PullZonePublicAddEdgeRuleInput) => Promise<PullZonePublicAddEdgeRuleSuccess>
  readonly pullZonePublicSetEdgeRuleEnabled: (input: PullZonePublicSetEdgeRuleEnabledInput) => Promise<PullZonePublicSetEdgeRuleEnabledSuccess>
  readonly pullZonePublicUpdatePrivateKeyType: (input: PullZonePublicUpdatePrivateKeyTypeInput) => Promise<PullZonePublicUpdatePrivateKeyTypeSuccess>
  readonly pullZonePublicLoadFreeCertificate: (input: PullZonePublicLoadFreeCertificateInput) => Promise<PullZonePublicLoadFreeCertificateSuccess>
  readonly pullZonePublicRequestExternalDnsCertificate: (input: PullZonePublicRequestExternalDnsCertificateInput) => Promise<PullZonePublicRequestExternalDnsCertificateSuccess>
  readonly pullZonePublicCompleteExternalDnsCertificate: (input: PullZonePublicCompleteExternalDnsCertificateInput) => Promise<PullZonePublicCompleteExternalDnsCertificateSuccess>
  readonly pullZonePublicRequestExternalHttpCertificate: (input: PullZonePublicRequestExternalHttpCertificateInput) => Promise<PullZonePublicRequestExternalHttpCertificateSuccess>
  readonly pullZonePublicCompleteExternalHttpCertificate: (input: PullZonePublicCompleteExternalHttpCertificateInput) => Promise<PullZonePublicCompleteExternalHttpCertificateSuccess>
  readonly pullZonePublicPurgeCachePostByTag: (input: PullZonePublicPurgeCachePostByTagInput) => Promise<PullZonePublicPurgeCachePostByTagSuccess>
  readonly pullZonePublicCheckAvailability: (input: PullZonePublicCheckAvailabilityInput) => Promise<PullZonePublicCheckAvailabilitySuccess>
  readonly pullZonePublicAddCertificate: (input: PullZonePublicAddCertificateInput) => Promise<PullZonePublicAddCertificateSuccess>
  readonly pullZonePublicRemoveCertificate: (input: PullZonePublicRemoveCertificateInput) => Promise<PullZonePublicRemoveCertificateSuccess>
  readonly pullZonePublicAddHostname: (input: PullZonePublicAddHostnameInput) => Promise<PullZonePublicAddHostnameSuccess>
  readonly pullZonePublicRemoveHostname: (input: PullZonePublicRemoveHostnameInput) => Promise<PullZonePublicRemoveHostnameSuccess>
  readonly pullZonePublicSetForceSSL: (input: PullZonePublicSetForceSSLInput) => Promise<PullZonePublicSetForceSSLSuccess>
  readonly resetSecurityKeyEndpointResetSecurityKey: (input: ResetSecurityKeyEndpointResetSecurityKeyInput) => Promise<ResetSecurityKeyEndpointResetSecurityKeySuccess>
  readonly pullZonePublicAddAllowedReferrer: (input: PullZonePublicAddAllowedReferrerInput) => Promise<PullZonePublicAddAllowedReferrerSuccess>
  readonly pullZonePublicRemoveAllowedReferrer: (input: PullZonePublicRemoveAllowedReferrerInput) => Promise<PullZonePublicRemoveAllowedReferrerSuccess>
  readonly pullZonePublicAddBlockedReferrer: (input: PullZonePublicAddBlockedReferrerInput) => Promise<PullZonePublicAddBlockedReferrerSuccess>
  readonly pullZonePublicRemoveBlockedReferrer: (input: PullZonePublicRemoveBlockedReferrerInput) => Promise<PullZonePublicRemoveBlockedReferrerSuccess>
  readonly pullZonePublicAddBlockedIp: (input: PullZonePublicAddBlockedIpInput) => Promise<PullZonePublicAddBlockedIpSuccess>
  readonly pullZonePublicRemoveBlockedIp: (input: PullZonePublicRemoveBlockedIpInput) => Promise<PullZonePublicRemoveBlockedIpSuccess>
  readonly purgePublicIndexPost: (input: PurgePublicIndexPostInput) => Promise<PurgePublicIndexPostSuccess>
  readonly regionPublicIndex: () => Promise<RegionPublicIndexSuccess>
  readonly storageZonePublicGetStorageZoneRegions: () => Promise<StorageZonePublicGetStorageZoneRegionsSuccess>
  readonly storageZonePublicIndexAll: (input: StorageZonePublicIndexAllInput) => Promise<StorageZonePublicIndexAllSuccess>
  readonly storageZonePublicAdd: (input: StorageZonePublicAddInput) => Promise<StorageZonePublicAddSuccess>
  readonly storageZonePublicCheckAvailability: (input: StorageZonePublicCheckAvailabilityInput) => Promise<StorageZonePublicCheckAvailabilitySuccess>
  readonly storageZonePublicIndex: (input: StorageZonePublicIndexInput) => Promise<StorageZonePublicIndexSuccess>
  readonly storageZonePublicUpdate: (input: StorageZonePublicUpdateInput) => Promise<StorageZonePublicUpdateSuccess>
  readonly storageZonePublicDelete: (input: StorageZonePublicDeleteInput) => Promise<StorageZonePublicDeleteSuccess>
  readonly storageZonePublicResetPassword: (input: StorageZonePublicResetPasswordInput) => Promise<StorageZonePublicResetPasswordSuccess>
  readonly storageZonePublicResetReadOnlyPassword: (input: StorageZonePublicResetReadOnlyPasswordInput) => Promise<StorageZonePublicResetReadOnlyPasswordSuccess>
  readonly addAllowedReferrerEndpointAddAllowedReferrer: (input: AddAllowedReferrerEndpointAddAllowedReferrerInput) => Promise<AddAllowedReferrerEndpointAddAllowedReferrerSuccess>
  readonly addBlockedReferrerEndpointAddBlockedReferrer: (input: AddBlockedReferrerEndpointAddBlockedReferrerInput) => Promise<AddBlockedReferrerEndpointAddBlockedReferrerSuccess>
  readonly listVideoLibrariesEndpointListVideoLibraries: (input: ListVideoLibrariesEndpointListVideoLibrariesInput) => Promise<ListVideoLibrariesEndpointListVideoLibrariesSuccess>
  readonly addVideoLibraryEndpointAddVideoLibrary: (input: AddVideoLibraryEndpointAddVideoLibraryInput) => Promise<AddVideoLibraryEndpointAddVideoLibrarySuccess>
  readonly addWatermarkEndpointAddWatermark: (input: AddWatermarkEndpointAddWatermarkInput) => Promise<AddWatermarkEndpointAddWatermarkSuccess>
  readonly deleteWatermarkEndpointDeleteWatermark: (input: DeleteWatermarkEndpointDeleteWatermarkInput) => Promise<DeleteWatermarkEndpointDeleteWatermarkSuccess>
  readonly getVideoLibraryEndpointGetVideoLibrary: (input: GetVideoLibraryEndpointGetVideoLibraryInput) => Promise<GetVideoLibraryEndpointGetVideoLibrarySuccess>
  readonly updateVideoLibraryEndpointUpdateVideoLibrary: (input: UpdateVideoLibraryEndpointUpdateVideoLibraryInput) => Promise<UpdateVideoLibraryEndpointUpdateVideoLibrarySuccess>
  readonly deleteVideoLibraryEndpointDeleteVideoLibrary: (input: DeleteVideoLibraryEndpointDeleteVideoLibraryInput) => Promise<DeleteVideoLibraryEndpointDeleteVideoLibrarySuccess>
  readonly getVideoLibraryLanguagesEndpointGetVideoLibraryLanguages: () => Promise<GetVideoLibraryLanguagesEndpointGetVideoLibraryLanguagesSuccess>
  readonly removeAllowedReferrerEndpointRemoveAllowedReferrer: (input: RemoveAllowedReferrerEndpointRemoveAllowedReferrerInput) => Promise<RemoveAllowedReferrerEndpointRemoveAllowedReferrerSuccess>
  readonly removeBlockedReferrerEndpointRemoveBlockedReferrer: (input: RemoveBlockedReferrerEndpointRemoveBlockedReferrerInput) => Promise<RemoveBlockedReferrerEndpointRemoveBlockedReferrerSuccess>
  readonly resetVideoLibraryApiKeyEndpointResetVideoLibraryApiKey: (input: ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeyInput) => Promise<ResetVideoLibraryApiKeyEndpointResetVideoLibraryApiKeySuccess>
  readonly resetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKey: (input: ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeyInput) => Promise<ResetVideoLibraryReadOnlyApiKeyEndpointResetVideoLibraryReadOnlyApiKeySuccess>
  readonly resetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecret: (input: ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretInput) => Promise<ResetVideoLibraryWebhookSigningSecretEndpointResetVideoLibraryWebhookSigningSecretSuccess>
  readonly getTranscribingStatisticsEndpointStatistics: (input: GetTranscribingStatisticsEndpointStatisticsInput) => Promise<GetTranscribingStatisticsEndpointStatisticsSuccess>
  readonly addLiveThumbnailEndpointAddThumbnail: (input: AddLiveThumbnailEndpointAddThumbnailInput) => Promise<AddLiveThumbnailEndpointAddThumbnailSuccess>
  readonly deleteLiveThumbnailEndpointDeleteThumbnail: (input: DeleteLiveThumbnailEndpointDeleteThumbnailInput) => Promise<DeleteLiveThumbnailEndpointDeleteThumbnailSuccess>
  readonly addLiveWatermarkEndpointAddWatermark: (input: AddLiveWatermarkEndpointAddWatermarkInput) => Promise<AddLiveWatermarkEndpointAddWatermarkSuccess>
  readonly deleteLiveWatermarkEndpointDeleteWatermark: (input: DeleteLiveWatermarkEndpointDeleteWatermarkInput) => Promise<DeleteLiveWatermarkEndpointDeleteWatermarkSuccess>
  readonly resetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKey: (input: ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeyInput) => Promise<ResetLiveAutoCreateStreamKeyEndpointResetLiveAutoCreateStreamKeySuccess>
  readonly getDrmStatisticsEndpointStatistics: (input: GetDrmStatisticsEndpointStatisticsInput) => Promise<GetDrmStatisticsEndpointStatisticsSuccess>
  readonly closeAccountEndpointCloseAccount: (input: CloseAccountEndpointCloseAccountInput) => Promise<CloseAccountEndpointCloseAccountSuccess>
  readonly getUserAuditLogEndpointGetUserAuditLog: (input: GetUserAuditLogEndpointGetUserAuditLogInput) => Promise<GetUserAuditLogEndpointGetUserAuditLogSuccess>
  readonly getStoragezoneEgressStatisticsEndpointStorageZoneEgressStatistics: (input: GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsInput) => Promise<GetStoragezoneEgressStatisticsEndpointStorageZoneEgressStatisticsSuccess>
  readonly getStoragezoneStatisticsEndpointStorageZoneStatistics: (input: GetStoragezoneStatisticsEndpointStorageZoneStatisticsInput) => Promise<GetStoragezoneStatisticsEndpointStorageZoneStatisticsSuccess>
  readonly getOptimizerStatisticsEndpointGetOptimizerStatistics: (input: GetOptimizerStatisticsEndpointGetOptimizerStatisticsInput) => Promise<GetOptimizerStatisticsEndpointGetOptimizerStatisticsSuccess>
  readonly getOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatistics: (input: GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsInput) => Promise<GetOriginShieldConcurrencyStatisticsEndpointGetOriginShieldConcurrencyStatisticsSuccess>
  readonly getSafeHopStatisticsEndpointGetSafeHopStatistics: (input: GetSafeHopStatisticsEndpointGetSafeHopStatisticsInput) => Promise<GetSafeHopStatisticsEndpointGetSafeHopStatisticsSuccess>
  readonly statisticsPublicGetStatistics: (input: StatisticsPublicGetStatisticsInput) => Promise<StatisticsPublicGetStatisticsSuccess>
  readonly searchPublicGlobalSearchEndpoint: (input: SearchPublicGlobalSearchEndpointInput) => Promise<SearchPublicGlobalSearchEndpointSuccess>
  readonly copyScopedApiKeyEndpointCopyScopedApiKey: (input: CopyScopedApiKeyEndpointCopyScopedApiKeyInput) => Promise<CopyScopedApiKeyEndpointCopyScopedApiKeySuccess>
  readonly listScopedApiKeysEndpointListScopedApiKeys: (input: ListScopedApiKeysEndpointListScopedApiKeysInput) => Promise<ListScopedApiKeysEndpointListScopedApiKeysSuccess>
  readonly createScopedApiKeyEndpointCreateScopedApiKey: (input: CreateScopedApiKeyEndpointCreateScopedApiKeyInput) => Promise<CreateScopedApiKeyEndpointCreateScopedApiKeySuccess>
  readonly getScopedApiKeyEndpointGetScopedApiKey: (input: GetScopedApiKeyEndpointGetScopedApiKeyInput) => Promise<GetScopedApiKeyEndpointGetScopedApiKeySuccess>
  readonly deleteScopedApiKeyEndpointDeleteScopedApiKey: (input: DeleteScopedApiKeyEndpointDeleteScopedApiKeyInput) => Promise<DeleteScopedApiKeyEndpointDeleteScopedApiKeySuccess>
  readonly getScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissions: () => Promise<GetScopedApiKeyPermissionsEndpointGetScopedApiKeyPermissionsSuccess>
  readonly getPullZoneTagsEndpointGetTags: (input: GetPullZoneTagsEndpointGetTagsInput) => Promise<GetPullZoneTagsEndpointGetTagsSuccess>
  readonly addPullZoneTagsEndpointAddTags: (input: AddPullZoneTagsEndpointAddTagsInput) => Promise<AddPullZoneTagsEndpointAddTagsSuccess>
  readonly removePullZoneTagsEndpointRemoveTags: (input: RemovePullZoneTagsEndpointRemoveTagsInput) => Promise<RemovePullZoneTagsEndpointRemoveTagsSuccess>
  readonly listPullZoneTagsEndpointListTags: (input: ListPullZoneTagsEndpointListTagsInput) => Promise<ListPullZoneTagsEndpointListTagsSuccess>
  readonly getPriceEstimationEndpointGetPriceEstimation: (input: GetPriceEstimationEndpointGetPriceEstimationInput) => Promise<GetPriceEstimationEndpointGetPriceEstimationSuccess>
  readonly loadBalancerOriginEndpointAddOrigin: (input: LoadBalancerOriginEndpointAddOriginInput) => Promise<LoadBalancerOriginEndpointAddOriginSuccess>
  readonly loadBalancerOriginEndpointUpdateOrigin: (input: LoadBalancerOriginEndpointUpdateOriginInput) => Promise<LoadBalancerOriginEndpointUpdateOriginSuccess>
  readonly loadBalancerOriginEndpointDeleteOrigin: (input: LoadBalancerOriginEndpointDeleteOriginInput) => Promise<LoadBalancerOriginEndpointDeleteOriginSuccess>
  readonly loadBalancerOriginGroupEndpointAddOriginGroup: (input: LoadBalancerOriginGroupEndpointAddOriginGroupInput) => Promise<LoadBalancerOriginGroupEndpointAddOriginGroupSuccess>
  readonly loadBalancerOriginGroupEndpointUpdateOriginGroup: (input: LoadBalancerOriginGroupEndpointUpdateOriginGroupInput) => Promise<LoadBalancerOriginGroupEndpointUpdateOriginGroupSuccess>
  readonly loadBalancerOriginGroupEndpointDeleteOriginGroup: (input: LoadBalancerOriginGroupEndpointDeleteOriginGroupInput) => Promise<LoadBalancerOriginGroupEndpointDeleteOriginGroupSuccess>
  readonly loadBalancerProfileEndpointGetLoadBalancers: (input: LoadBalancerProfileEndpointGetLoadBalancersInput) => Promise<LoadBalancerProfileEndpointGetLoadBalancersSuccess>
  readonly loadBalancerProfileEndpointCreateLoadBalancerProfile: (input: LoadBalancerProfileEndpointCreateLoadBalancerProfileInput) => Promise<LoadBalancerProfileEndpointCreateLoadBalancerProfileSuccess>
  readonly loadBalancerProfileEndpointGetLoadBalancer: (input: LoadBalancerProfileEndpointGetLoadBalancerInput) => Promise<LoadBalancerProfileEndpointGetLoadBalancerSuccess>
  readonly loadBalancerProfileEndpointUpdateLoadBalancerProfile: (input: LoadBalancerProfileEndpointUpdateLoadBalancerProfileInput) => Promise<LoadBalancerProfileEndpointUpdateLoadBalancerProfileSuccess>
  readonly loadBalancerProfileEndpointDeleteLoadBalancerProfile: (input: LoadBalancerProfileEndpointDeleteLoadBalancerProfileInput) => Promise<LoadBalancerProfileEndpointDeleteLoadBalancerProfileSuccess>
  readonly loadBalancerStatisticsEndpointGetLoadBalancerStatistics: (input: LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsInput) => Promise<LoadBalancerStatisticsEndpointGetLoadBalancerStatisticsSuccess>
  readonly loadBalancerStatisticsEndpointGetAttachedPullZones: (input: LoadBalancerStatisticsEndpointGetAttachedPullZonesInput) => Promise<LoadBalancerStatisticsEndpointGetAttachedPullZonesSuccess>
  readonly loadBalancerStatisticsEndpointGetLoadBalancerAccountStatistics: (input: LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsInput) => Promise<LoadBalancerStatisticsEndpointGetLoadBalancerAccountStatisticsSuccess>
  readonly loadBalancerUsageEndpointGetLoadBalancerUsage: (input: LoadBalancerUsageEndpointGetLoadBalancerUsageInput) => Promise<LoadBalancerUsageEndpointGetLoadBalancerUsageSuccess>
  readonly getDnsZoneStatisticsEndpointStatistics: (input: GetDnsZoneStatisticsEndpointStatisticsInput) => Promise<GetDnsZoneStatisticsEndpointStatisticsSuccess>
  readonly manageDnsZoneDnsSecEndpointEnableDnsSecDnsZone: (input: ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneInput) => Promise<ManageDnsZoneDnsSecEndpointEnableDnsSecDnsZoneSuccess>
  readonly manageDnsZoneDnsSecEndpointDisableDnsSecDnsZone: (input: ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneInput) => Promise<ManageDnsZoneDnsSecEndpointDisableDnsSecDnsZoneSuccess>
  readonly triggerDnsZoneRecordScanEndpointTriggerScan: (input: TriggerDnsZoneRecordScanEndpointTriggerScanInput) => Promise<TriggerDnsZoneRecordScanEndpointTriggerScanSuccess>
  readonly triggerDnsZoneRecordScanEndpointGetLatestScan: (input: TriggerDnsZoneRecordScanEndpointGetLatestScanInput) => Promise<TriggerDnsZoneRecordScanEndpointGetLatestScanSuccess>
  readonly getBillingDetailsEndpointGetBillingDetails: () => Promise<GetBillingDetailsEndpointGetBillingDetailsSuccess>
  readonly downloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdf: (input: DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfInput) => Promise<DownloadPaymentRequestInvoicePdfEndpointDownloadPaymentRequestInvoicePdfSuccess>
  readonly getPaymentRequestsEndpointGetPaymentRequests: () => Promise<GetPaymentRequestsEndpointGetPaymentRequestsSuccess>
  readonly billingSummaryPublicGetBillingSummaryPdf: (input: BillingSummaryPublicGetBillingSummaryPdfInput) => Promise<BillingSummaryPublicGetBillingSummaryPdfSuccess>
  readonly getBillingSummaryEndpointGetSummaryEndpoint: () => Promise<GetBillingSummaryEndpointGetSummaryEndpointSuccess>
  readonly apiKeyPublicGetApiKeysByAccountEndpoint: (input: ApiKeyPublicGetApiKeysByAccountEndpointInput) => Promise<ApiKeyPublicGetApiKeysByAccountEndpointSuccess>
  readonly getAffiliateDetailsEndpointAffiliateDetails: () => Promise<GetAffiliateDetailsEndpointAffiliateDetailsSuccess>
}
/**
 * Create a `BunnyCore` client over `fetch` with the API key or a bearer token. Pass `baseUrl` to target
 * another host than the spec's, and `fetch` to supply your own transport.
 */
export const createBunnyCore = (options: ClientOptions & ({ readonly accessKey: string; readonly bearerToken?: never } | { readonly bearerToken: string; readonly accessKey?: never })): BunnyCore => {
  const ctx = createContext(options)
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
}
