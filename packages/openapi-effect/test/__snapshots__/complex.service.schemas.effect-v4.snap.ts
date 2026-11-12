import { Schema } from "effect";

export const Coordinates = Schema.Tuple([Schema.Number, Schema.Number]);

export type Coordinates = typeof Coordinates.Type;

export const Labels = Schema.StructWithRest(Schema.Struct({
    kind: Schema.optional(Schema.String)
  }), [Schema.Record(Schema.String, Schema.String)]);

export type Labels = typeof Labels.Type;

export const Trail = Schema.TupleWithRest(Schema.Tuple([Schema.String]), [Schema.Int]);

export type Trail = typeof Trail.Type;

export const Asset = Schema.StructWithRest(Schema.Struct({
    id: Schema.String.check(Schema.isUUID()),
    bytes: Schema.optional(Schema.Uint8Array),
    where: Schema.optional(Coordinates),
    trail: Schema.optional(Trail),
    labels: Schema.optional(Labels)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type Asset = typeof Asset.Type;

export const Attachment = Schema.StructWithRest(Schema.Struct({
    name: Schema.String,
    size: Schema.optional(Schema.Int)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type Attachment = typeof Attachment.Type;

export const Cat = Schema.StructWithRest(Schema.Struct({
    type: Schema.Literal("cat"),
    meows: Schema.Boolean
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type Cat = typeof Cat.Type;

export const Dog = Schema.StructWithRest(Schema.Struct({
    type: Schema.Literal("dog"),
    barks: Schema.Boolean
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type Dog = typeof Dog.Type;

export const Error = Schema.StructWithRest(Schema.Struct({
    message: Schema.String,
    code: Schema.optional(Schema.String)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type Error = typeof Error.Type;

export const Note = Schema.StructWithRest(Schema.Struct({
    id: Schema.String,
    body: Schema.String,
    meta: Schema.optional(Schema.Struct({})),
    tags: Schema.optional(Schema.Array(Schema.String))
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type Note = typeof Note.Type;

export const SearchRequest = Schema.StructWithRest(Schema.Struct({
    term: Schema.String,
    filter: Schema.optional(Schema.NullOr(Schema.Union([Schema.String, Schema.Int]))),
    tags: Schema.optional(Schema.Array(Schema.String)),
    status: Schema.optional(Schema.Literals(["active", "disabled", "pending"])),
    range: Schema.optional(Schema.StructWithRest(Schema.Struct({
      min: Schema.optional(Schema.Number),
      max: Schema.optional(Schema.Number)
    }), [Schema.Record(Schema.String, Schema.Unknown)]))
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type SearchRequest = typeof SearchRequest.Type;

export const User = Schema.StructWithRest(Schema.Struct({
    id: Schema.String,
    name: Schema.String,
    age: Schema.optional(Schema.NullOr(Schema.Int)),
    status: Schema.Literals(["active", "disabled", "pending"]),
    tags: Schema.optional(Schema.Array(Schema.String)),
    metadata: Schema.optional(Schema.Record(Schema.String, Schema.String)),
    preferences: Schema.optional(Schema.Record(Schema.String, Schema.Unknown))
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type User = typeof User.Type;

export const SearchResponse = Schema.StructWithRest(Schema.Struct({
    results: Schema.Array(User),
    next: Schema.optional(Schema.NullOr(Schema.String)),
    facets: Schema.optional(Schema.Record(Schema.String, Schema.Array(Schema.String)))
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type SearchResponse = typeof SearchResponse.Type;

export const UpdateUserRequest = Schema.Struct({
    name: Schema.String,
    age: Schema.optional(Schema.NullOr(Schema.Int)),
    status: Schema.optional(Schema.Literals(["active", "disabled", "pending"]))
  });

export type UpdateUserRequest = typeof UpdateUserRequest.Type;
