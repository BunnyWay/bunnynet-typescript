import { Schema } from "effect";

export const Error = Schema.Struct({
    message: Schema.String
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));

export type Error = typeof Error.Type;

export const User = Schema.Struct({
    id: Schema.String,
    name: Schema.String,
    age: Schema.optional(Schema.Number.pipe(Schema.int()))
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));

export type User = typeof User.Type;
