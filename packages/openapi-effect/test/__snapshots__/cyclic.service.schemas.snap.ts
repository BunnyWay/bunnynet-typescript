import { Schema } from "effect";

export type Entry = { readonly kind: "file" | "folder"; readonly folder?: Folder | null | undefined; readonly [x: string]: unknown };
export type EntryEncoded = { readonly kind: "file" | "folder"; readonly folder?: FolderEncoded | null | undefined; readonly [x: string]: unknown };

export const Entry: Schema.Schema<Entry, EntryEncoded> = Schema.Struct({
    kind: Schema.Literal("file", "folder"),
    folder: Schema.optional(Schema.NullOr(Schema.suspend((): Schema.Schema<Folder, FolderEncoded> => Folder)))
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));

export type Folder = { readonly id: string; readonly entries: ReadonlyArray<Entry>; readonly [x: string]: unknown };
export type FolderEncoded = { readonly id: string; readonly entries: ReadonlyArray<EntryEncoded>; readonly [x: string]: unknown };

export const Folder: Schema.Schema<Folder, FolderEncoded> = Schema.Struct({
    id: Schema.String,
    entries: Schema.Array(Schema.suspend((): Schema.Schema<Entry, EntryEncoded> => Entry))
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));
export const Owner = Schema.Struct({
    id: Schema.String
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));

export type Owner = typeof Owner.Type;
export type Node = { readonly name: string; readonly createdAt?: Date | undefined; readonly children?: ReadonlyArray<Node> | undefined; readonly owner?: typeof Owner.Type | undefined; readonly [x: string]: unknown };
export type NodeEncoded = { readonly name: string; readonly createdAt?: string | undefined; readonly children?: ReadonlyArray<NodeEncoded> | undefined; readonly owner?: typeof Owner.Encoded | undefined; readonly [x: string]: unknown };

export const Node: Schema.Schema<Node, NodeEncoded> = Schema.Struct({
    name: Schema.String,
    createdAt: Schema.optional(Schema.Date),
    children: Schema.optional(Schema.Array(Schema.suspend((): Schema.Schema<Node, NodeEncoded> => Node))),
    owner: Schema.optional(Owner)
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));
export const Problem = Schema.Struct({
    detail: Schema.optional(Schema.String)
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));

export type Problem = typeof Problem.Type;
