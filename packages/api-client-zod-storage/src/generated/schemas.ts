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
export const ErrorObject = z.looseObject({
    HttpCode: z.int().optional(),
    Message: z.string().optional()
  });

export type ErrorObject = z.infer<typeof ErrorObject>;

export const StorageObject = z.looseObject({
    Guid: z.string().optional(),
    StorageZoneName: z.string().optional(),
    Path: z.string().optional(),
    ObjectName: z.string().optional(),
    Length: z.int().optional(),
    LastChanged: z.string().optional(),
    IsDirectory: z.boolean().optional(),
    ServerId: z.int().optional(),
    UserId: z.string().optional(),
    DateCreated: z.string().optional(),
    StorageZoneId: z.int().optional()
  });

export type StorageObject = z.infer<typeof StorageObject>;
