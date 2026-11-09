import { Schema } from "effect";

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
    LastChanged: Schema.optional(Schema.String),
    IsDirectory: Schema.optional(Schema.Boolean),
    ServerId: Schema.optional(Schema.Number.pipe(Schema.int())),
    UserId: Schema.optional(Schema.String),
    DateCreated: Schema.optional(Schema.String),
    StorageZoneId: Schema.optional(Schema.Number.pipe(Schema.int()))
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));

export type StorageObject = typeof StorageObject.Type;
