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
export const Error = z.looseObject({
    message: z.string()
  });

export type Error = z.infer<typeof Error>;

export const User = z.looseObject({
    id: z.string(),
    name: z.string(),
    age: z.int().optional()
  });

export type User = z.infer<typeof User>;
