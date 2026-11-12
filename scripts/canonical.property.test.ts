import { describe, expect, it } from "vitest";
import fc from "fast-check";
import { canonicalize, canonicalJson, hashSpec } from "./canonical.ts";

/** Any parsed JSON document (what we hash): a JSON round-trip folds -0 to 0 and keeps "__proto__" keys as own properties. */
const json = fc.jsonValue({ maxDepth: 4 }).map((v) =>
  JSON.parse(JSON.stringify(v)) as unknown
);

const shuffleKeys = (value: unknown, seed: number): unknown => {
  if (Array.isArray(value)) {
    return value.map((v, i) => shuffleKeys(v, seed + i));
  }
  if (value && typeof value === "object") {
    const keys = Object.keys(value as Record<string, unknown>);
    // deterministic rotation + reverse, so the order differs whenever there are ≥ 2 keys
    const rotated = [
      ...keys.slice(seed % (keys.length || 1)),
      ...keys.slice(0, seed % (keys.length || 1)),
    ].reverse();
    // fromEntries defines own properties and keeps insertion order, so a
    // literal "__proto__" key survives the shuffle instead of setting the prototype.
    return Object.fromEntries(
      rotated.map((k) => [
        k,
        shuffleKeys((value as Record<string, unknown>)[k], seed + 1),
      ]),
    );
  }
  return value;
};

describe("canonical form (property)", () => {
  it("is invariant under key reordering at any depth", () => {
    fc.assert(
      fc.property(json, fc.nat(), (value, seed) => {
        expect(canonicalJson(shuffleKeys(value, seed))).toBe(
          canonicalJson(value),
        );
      }),
    );
  });

  it("is idempotent, round-trips through JSON, and keeps a literal __proto__ key", () => {
    fc.assert(
      fc.property(json, (value) => {
        const once = canonicalize(value);
        expect(canonicalize(once)).toEqual(once);
        expect(JSON.parse(canonicalJson(value))).toEqual(once);
      }),
    );
    const doc = JSON.parse('{"b":1,"__proto__":{"x":1},"a":2}') as Record<
      string,
      unknown
    >;
    expect(canonicalJson(doc)).toBe('{"__proto__":{"x":1},"a":2,"b":1}');
  });

  it("hashes reordered documents identically", async () => {
    await fc.assert(
      fc.asyncProperty(json, fc.nat(), async (value, seed) => {
        expect(await hashSpec(shuffleKeys(value, seed))).toBe(
          await hashSpec(value),
        );
      }),
      { numRuns: 50 },
    );
  });
});
