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
    createdAt: Schema.optional(DateTimeZ),
    children: Schema.optional(Schema.Array(Schema.suspend((): Schema.Schema<Node, NodeEncoded> => Node))),
    owner: Schema.optional(Owner)
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));
export const Problem = Schema.Struct({
    detail: Schema.optional(Schema.String)
  }, Schema.Record({ key: Schema.String, value: Schema.Unknown }));

export type Problem = typeof Problem.Type;
