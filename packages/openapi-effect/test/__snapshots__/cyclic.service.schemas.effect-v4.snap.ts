import { Schema } from "effect";

export type Entry = { readonly kind: "file" | "folder"; readonly folder?: Folder | null | undefined; readonly [x: string]: unknown };
export type EntryEncoded = { readonly kind: "file" | "folder"; readonly folder?: FolderEncoded | null | undefined; readonly [x: string]: unknown };

export const Entry: Schema.Codec<Entry, EntryEncoded> = Schema.StructWithRest(Schema.Struct({
    kind: Schema.Literals(["file", "folder"]),
    folder: Schema.optional(Schema.NullOr(Schema.suspend((): Schema.Codec<Folder, FolderEncoded> => Folder)))
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type Folder = { readonly id: string; readonly entries: ReadonlyArray<Entry>; readonly [x: string]: unknown };
export type FolderEncoded = { readonly id: string; readonly entries: ReadonlyArray<EntryEncoded>; readonly [x: string]: unknown };

export const Folder: Schema.Codec<Folder, FolderEncoded> = Schema.StructWithRest(Schema.Struct({
    id: Schema.String,
    entries: Schema.Array(Schema.suspend((): Schema.Codec<Entry, EntryEncoded> => Entry))
  }), [Schema.Record(Schema.String, Schema.Unknown)]);
export const Owner = Schema.StructWithRest(Schema.Struct({
    id: Schema.String
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type Owner = typeof Owner.Type;
export type Node = { readonly name: string; readonly createdAt?: Date | undefined; readonly children?: ReadonlyArray<Node> | undefined; readonly owner?: typeof Owner.Type | undefined; readonly [x: string]: unknown };
export type NodeEncoded = { readonly name: string; readonly createdAt?: string | undefined; readonly children?: ReadonlyArray<NodeEncoded> | undefined; readonly owner?: typeof Owner.Encoded | undefined; readonly [x: string]: unknown };

export const Node: Schema.Codec<Node, NodeEncoded> = Schema.StructWithRest(Schema.Struct({
    name: Schema.String,
    createdAt: Schema.optional(Schema.DateFromString),
    children: Schema.optional(Schema.Array(Schema.suspend((): Schema.Codec<Node, NodeEncoded> => Node))),
    owner: Schema.optional(Owner)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);
export const Problem = Schema.StructWithRest(Schema.Struct({
    detail: Schema.optional(Schema.String)
  }), [Schema.Record(Schema.String, Schema.Unknown)]);

export type Problem = typeof Problem.Type;
