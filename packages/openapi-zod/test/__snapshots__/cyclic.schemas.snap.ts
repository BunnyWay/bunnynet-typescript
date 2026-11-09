import { z } from "zod";
/**
 * `date-time` / `date` values: an ISO string on the wire, a `Date` in memory.
 * `z.decode` parses, `z.encode` serializes; the clients encode inputs with it.
 */
export const DateTime = z.codec(z.string(), z.date(), {
  decode: (value, ctx) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      ctx.issues.push({
        code: "invalid_format",
        format: "date-time",
        input: value,
        message: `Invalid date: ${value}`,
      });
      return z.NEVER;
    }
    return date;
  },
  encode: (date) => date.toISOString(),
});

export type Entry = { kind: "file" | "folder"; folder?: Folder | null; [key: string]: unknown };

export const Entry: z.ZodType<Entry> = z.looseObject({
    kind: z.literal(["file", "folder"]),
    folder: z.lazy(() => Folder).nullable().optional()
  });

export type Folder = { id: string; entries: Array<Entry>; [key: string]: unknown };

export const Folder: z.ZodType<Folder> = z.looseObject({
    id: z.string(),
    entries: z.array(z.lazy(() => Entry))
  });
export const Owner = z.looseObject({
    id: z.string()
  });

export type Owner = z.infer<typeof Owner>;
export type Node = { name: string; createdAt?: Date; children?: Array<Node>; owner?: Owner; [key: string]: unknown };

export const Node: z.ZodType<Node> = z.looseObject({
    name: z.string(),
    createdAt: DateTime.optional(),
    children: z.array(z.lazy(() => Node)).optional(),
    owner: Owner.optional()
  });
export const Problem = z.looseObject({
    detail: z.string().optional()
  });

export type Problem = z.infer<typeof Problem>;
