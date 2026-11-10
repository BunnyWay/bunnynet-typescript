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
export const Attachment = z.looseObject({
    name: z.string(),
    size: z.int().optional()
  });

export type Attachment = z.infer<typeof Attachment>;

export const Cat = z.looseObject({
    type: z.literal("cat"),
    meows: z.boolean()
  });

export type Cat = z.infer<typeof Cat>;

export const Dog = z.looseObject({
    type: z.literal("dog"),
    barks: z.boolean()
  });

export type Dog = z.infer<typeof Dog>;

export const Error = z.looseObject({
    message: z.string(),
    code: z.string().optional()
  });

export type Error = z.infer<typeof Error>;

export const Note = z.looseObject({
    id: z.string(),
    body: z.string(),
    meta: z.object({}).optional(),
    tags: z.array(z.string()).optional()
  });

export type Note = z.infer<typeof Note>;

export const SearchRequest = z.looseObject({
    term: z.string(),
    filter: z.union([z.string(), z.int()]).nullable().optional(),
    tags: z.array(z.string()).optional(),
    status: z.literal(["active", "disabled", "pending"]).optional(),
    range: z.looseObject({
      min: z.number().optional(),
      max: z.number().optional()
    }).optional()
  });

export type SearchRequest = z.infer<typeof SearchRequest>;

export const User = z.looseObject({
    id: z.string(),
    name: z.string(),
    age: z.int().nullable().optional(),
    status: z.literal(["active", "disabled", "pending"]),
    tags: z.array(z.string()).optional(),
    metadata: z.record(z.string(), z.string()).optional(),
    preferences: z.record(z.string(), z.unknown()).optional()
  });

export type User = z.infer<typeof User>;

export const SearchResponse = z.looseObject({
    results: z.array(User),
    next: z.string().nullable().optional(),
    facets: z.record(z.string(), z.array(z.string())).optional()
  });

export type SearchResponse = z.infer<typeof SearchResponse>;

export const UpdateUserRequest = z.object({
    name: z.string(),
    age: z.int().nullable().optional(),
    status: z.literal(["active", "disabled", "pending"]).optional()
  });

export type UpdateUserRequest = z.infer<typeof UpdateUserRequest>;
