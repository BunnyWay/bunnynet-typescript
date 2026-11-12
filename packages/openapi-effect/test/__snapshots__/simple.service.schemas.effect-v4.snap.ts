import { Schema } from "effect";

export const Error = Schema.StructWithRest(Schema.Struct({
    message: Schema.String
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type Error = typeof Error.Type;

export const User = Schema.StructWithRest(Schema.Struct({
    id: Schema.String,
    name: Schema.String,
    age: Schema.optional(Schema.Int)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type User = typeof User.Type;
