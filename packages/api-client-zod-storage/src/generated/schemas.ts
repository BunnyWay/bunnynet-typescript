import { z } from "zod";
/**
 * `date-time` / `date` values: an ISO string on the wire, a `Date` in memory.
 * `z.decode` parses, `z.encode` serializes; the clients encode inputs with it.
 * A date-time written without a zone (`2026-11-18T10:00:00`) is read as UTC,
 * where `new Date` reads local time: Bunny's API writes some that way and
 * means UTC. Every other string is parsed as `new Date` parses it.
 */
export const DateTime = z.codec(z.string(), z.date(), {
  decode: (value, ctx) => {
    const date = new Date(/^\d{4}-\d{2}-\d{2}[Tt]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/.test(value) ? `${value}Z` : value);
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
    LastChanged: DateTime.optional(),
    IsDirectory: z.boolean().optional(),
    ServerId: z.int().optional(),
    UserId: z.string().optional(),
    DateCreated: DateTime.optional(),
    StorageZoneId: z.int().optional()
  });

export type StorageObject = z.infer<typeof StorageObject>;
