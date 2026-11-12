import { Schema } from "effect";

export const ErrorObject = Schema.StructWithRest(Schema.Struct({
    HttpCode: Schema.optional(Schema.Int),
    Message: Schema.optional(Schema.String)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type ErrorObject = typeof ErrorObject.Type;

export const StorageObject = Schema.StructWithRest(Schema.Struct({
    DateCreated: Schema.optional(Schema.String),
    Guid: Schema.optional(Schema.String),
    IsDirectory: Schema.optional(Schema.Boolean),
    LastChanged: Schema.optional(Schema.String),
    Length: Schema.optional(Schema.Int),
    ObjectName: Schema.optional(Schema.String),
    Path: Schema.optional(Schema.String),
    ServerId: Schema.optional(Schema.Int),
    StorageZoneId: Schema.optional(Schema.Int),
    StorageZoneName: Schema.optional(Schema.String),
    UserId: Schema.optional(Schema.String)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type StorageObject = typeof StorageObject.Type;
