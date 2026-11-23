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

export const ErrorObject = Schema.Struct({
    HttpCode: Schema.optional(Schema.Number.pipe(Schema.int())),
    Message: Schema.optional(Schema.String)
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));

export type ErrorObject = typeof ErrorObject.Type;

export const StorageObject = Schema.Struct({
    Guid: Schema.optional(Schema.String),
    StorageZoneName: Schema.optional(Schema.String),
    Path: Schema.optional(Schema.String),
    ObjectName: Schema.optional(Schema.String),
    Length: Schema.optional(Schema.Number.pipe(Schema.int())),
    LastChanged: Schema.optional(DateTimeZ),
    IsDirectory: Schema.optional(Schema.Boolean),
    ServerId: Schema.optional(Schema.Number.pipe(Schema.int())),
    UserId: Schema.optional(Schema.String),
    DateCreated: Schema.optional(DateTimeZ),
    StorageZoneId: Schema.optional(Schema.Number.pipe(Schema.int()))
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));

export type StorageObject = typeof StorageObject.Type;
