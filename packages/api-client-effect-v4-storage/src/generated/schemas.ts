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

export const ErrorObject = Schema.StructWithRest(Schema.Struct({
    HttpCode: Schema.optional(Schema.Int),
    Message: Schema.optional(Schema.String)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type ErrorObject = typeof ErrorObject.Type;

export const StorageObject = Schema.StructWithRest(Schema.Struct({
    DateCreated: Schema.optional(DateTimeZ),
    Guid: Schema.optional(Schema.String),
    IsDirectory: Schema.optional(Schema.Boolean),
    LastChanged: Schema.optional(DateTimeZ),
    Length: Schema.optional(Schema.Int),
    ObjectName: Schema.optional(Schema.String),
    Path: Schema.optional(Schema.String),
    ServerId: Schema.optional(Schema.Int),
    StorageZoneId: Schema.optional(Schema.Int),
    StorageZoneName: Schema.optional(Schema.String),
    UserId: Schema.optional(Schema.String)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type StorageObject = typeof StorageObject.Type;
