import { describe, expect, it } from "vitest";
import { z } from "zod";
import { BunnyDecodeError, BunnyInputError } from "../mod.ts";

/** The `ZodError` of a value the schema must reject. */
const rejection = (schema: z.ZodType, value: unknown): z.ZodError => {
  const result = schema.safeParse(value);
  if (result.success) throw new Error("the schema accepted the value");
  return result.error;
};

const DECODE = "listThings: HTTP 200 body does not match the spec — ";
const INPUT = "listThings: invalid input — ";

const decodeMessage = (schema: z.ZodType, value: unknown): string =>
  new BunnyDecodeError({
    operation: "listThings",
    status: 200,
    cause: rejection(schema, value),
  }).message;

const Owner = z.union([z.string(), z.object({ Id: z.number() })]);
const Item = z.object({
  Id: z.number(),
  Phase: z.literal([0, 1, 2, 3]),
  Owner: Owner.optional(),
});
const Page = z.object({
  Items: z.array(Item).nullable(),
  TotalItems: z.number(),
});
/** A listing that answers a bare array or a page, as the paginated ones do. */
const Listing = z.union([z.array(Item), Page]);

describe("the message of a decode or input error", () => {
  it("is z.prettifyError's, byte for byte, when no union is involved", () => {
    const schema = z.object({
      "a-b": z.number(),
      Name: z.string().min(3),
      Items: z.array(Item),
    });
    const cause = rejection(schema, {
      Name: "x",
      Items: [{ Id: "1", Phase: 9 }],
    });
    expect(cause.issues.map((issue) => issue.code)).not.toContain(
      "invalid_union",
    );
    const pretty = z.prettifyError(cause);
    expect(pretty).toBe(
      [
        "✖ Invalid input: expected number, received undefined",
        '  → at ["a-b"]',
        "✖ Too small: expected string to have >=3 characters",
        "  → at Name",
        "✖ Invalid input: expected number, received string",
        "  → at Items[0].Id",
        "✖ Invalid option: expected one of 0|1|2|3",
        "  → at Items[0].Phase",
      ].join("\n"),
    );
    expect(
      new BunnyDecodeError({ operation: "listThings", status: 200, cause })
        .message,
    ).toBe(DECODE + pretty);
    expect(
      new BunnyInputError({ operation: "listThings", cause }).message,
    ).toBe(INPUT + pretty);
  });

  it("names the bad item of an array reply instead of stopping at the union", () => {
    const reply = [{ Id: 1, Phase: 0 }, { Id: 2, Phase: 9 }];
    expect(z.prettifyError(rejection(Listing, reply))).toBe("✖ Invalid input");
    expect(decodeMessage(Listing, reply)).toBe(
      `${DECODE}✖ Invalid option: expected one of 0|1|2|3\n  → at [1].Phase`,
    );
  });

  it("names the bad item of a page reply", () => {
    const reply = { Items: [{ Id: 1, Phase: 9 }], TotalItems: 1 };
    expect(decodeMessage(Listing, reply)).toBe(
      `${DECODE}✖ Invalid option: expected one of 0|1|2|3\n  → at Items[0].Phase`,
    );
  });

  it("shows the first branch when no branch gets further than another", () => {
    expect(decodeMessage(Listing, "neither")).toBe(
      `${DECODE}✖ Invalid input: expected array, received string`,
    );
  });

  it("prefers one issue deep in a branch to several at the top of another", () => {
    const Flat = z.object({
      Name: z.string(),
      Size: z.number(),
      Tags: z.array(z.string()),
    });
    const Nested = z.object({
      Zone: z.object({ Origin: z.object({ Url: z.string() }) }),
    });
    const reply = { Zone: { Origin: { Url: 1 } } };
    expect(rejection(Flat, reply).issues.map((issue) => issue.path)).toEqual([
      ["Name"],
      ["Size"],
      ["Tags"],
    ]);
    expect(decodeMessage(z.union([Flat, Nested]), reply)).toBe(
      `${DECODE}✖ Invalid input: expected string, received number\n  → at Zone.Origin.Url`,
    );
  });

  it("measures a branch by its deepest issue, not by its shallowest", () => {
    // The first branch's issues all sit at depth 2. The second has one at
    // depth 1 and one at depth 3: its deepest wins it the message, where its
    // shallowest would lose it.
    const Shallow = z.object({
      Zone: z.object({ Name: z.string(), Size: z.number() }),
    });
    const Deep = z.object({
      Total: z.number(),
      Zone: z.object({ Origin: z.object({ Url: z.string() }) }),
    });
    const reply = { Zone: { Origin: { Url: 1 } } };
    expect(rejection(Shallow, reply).issues.map((issue) => issue.path))
      .toEqual([["Zone", "Name"], ["Zone", "Size"]]);
    expect(decodeMessage(z.union([Shallow, Deep]), reply)).toBe(
      DECODE + [
        "✖ Invalid input: expected number, received undefined",
        "  → at Total",
        "✖ Invalid input: expected string, received number",
        "  → at Zone.Origin.Url",
      ].join("\n"),
    );
  });

  it("keeps the union's own message when it has no branch issues", () => {
    const Zone = z.discriminatedUnion("Kind", [
      z.object({ Kind: z.literal("a") }),
      z.object({ Kind: z.literal("b") }),
    ]);
    const cause = rejection(Zone, { Kind: "c" });
    expect(cause.issues).toHaveLength(1);
    expect(cause.issues[0]).toMatchObject({
      code: "invalid_union",
      errors: [],
    });
    expect(decodeMessage(Zone, { Kind: "c" })).toBe(
      `${DECODE}✖ Invalid discriminator value. Expected 'a' | 'b'\n  → at Kind`,
    );
    expect(decodeMessage(Zone, { Kind: "c" })).toBe(
      DECODE + z.prettifyError(cause),
    );
  });

  it("renders a union inside the chosen branch the same way", () => {
    const reply = [{ Id: 1, Phase: 0, Owner: { Id: "x" } }];
    expect(decodeMessage(Listing, reply)).toBe(
      `${DECODE}✖ Invalid input: expected number, received string\n  → at [0].Owner.Id`,
    );
  });

  it("keeps the path the union sits under", () => {
    const Envelope = z.object({ Data: Listing });
    const reply = { Data: [{ Id: 1, Phase: 9 }] };
    expect(z.prettifyError(rejection(Envelope, reply))).toBe(
      "✖ Invalid input\n  → at Data",
    );
    expect(decodeMessage(Envelope, reply)).toBe(
      `${DECODE}✖ Invalid option: expected one of 0|1|2|3\n  → at Data[0].Phase`,
    );
  });

  it("orders the chosen branch's issues with the others, shallowest first", () => {
    const Envelope = z.object({ Data: Listing, Total: z.number() });
    const reply = { Data: { Items: [{ Id: "1", Phase: 9 }] } };
    expect(decodeMessage(Envelope, reply)).toBe(
      DECODE + [
        "✖ Invalid input: expected number, received undefined",
        "  → at Total",
        "✖ Invalid input: expected number, received undefined",
        "  → at Data.TotalItems",
        "✖ Invalid input: expected number, received string",
        "  → at Data.Items[0].Id",
        "✖ Invalid option: expected one of 0|1|2|3",
        "  → at Data.Items[0].Phase",
      ].join("\n"),
    );
  });

  it("gives an input error the same rendering and leaves cause untouched", () => {
    const cause = rejection(Listing, [{ Id: 1, Phase: 9 }]);
    const before = JSON.stringify(cause.issues);
    const error = new BunnyInputError({ operation: "listThings", cause });
    expect(error.message).toBe(
      `${INPUT}✖ Invalid option: expected one of 0|1|2|3\n  → at [0].Phase`,
    );
    expect(error.cause).toBe(cause);
    expect(JSON.stringify(cause.issues)).toBe(before);
    expect(cause.issues[0]).toMatchObject({ code: "invalid_union" });
  });
});
