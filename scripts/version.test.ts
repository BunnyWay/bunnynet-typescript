import { describe, expect, it } from "vitest";
import {
  nextVersion,
  normalizeSpecVersion,
  nowUtc,
  patchFromFetchedAt,
  versionConsistent,
} from "./version.ts";

const at = "2026-10-29T01:09Z";

describe("normalizeSpecVersion", () => {
  it("pads and strips", () => {
    expect(normalizeSpecVersion("1.0")).toBe("1.0.0");
    expect(normalizeSpecVersion("v2")).toBe("2.0.0");
    expect(normalizeSpecVersion("1.2.3")).toBe("1.2.3");
    expect(() => normalizeSpecVersion("latest")).toThrow();
  });
});

describe("patch from fetch time", () => {
  it("is the UTC minute as digits", () => {
    expect(patchFromFetchedAt(at)).toBe(202610290109);
    expect(nowUtc(new Date("2026-10-29T01:09:59.999Z"))).toBe(at);
  });
});

describe("nextVersion", () => {
  it("first record: spec major.minor + fetch time", () => {
    expect(
      nextVersion({ specVersion: "1.0.0", fetchedAt: at, breaking: false }),
    ).toBe("1.0.202610290109");
  });

  it("non-breaking content change keeps the minor", () => {
    expect(
      nextVersion({
        previous: "1.0.202610290109",
        specVersion: "1.0.0",
        fetchedAt: "2026-11-02T08:30Z",
        breaking: false,
      }),
    )
      .toBe("1.0.202611020830");
  });

  it("breaking content change raises the minor", () => {
    expect(
      nextVersion({
        previous: "1.0.202610290109",
        specVersion: "1.0.0",
        fetchedAt: "2026-11-02T08:30Z",
        breaking: true,
      }),
    )
      .toBe("1.1.202611020830");
  });

  it("the spec's own minor bump wins when higher, and does not double-bump", () => {
    expect(
      nextVersion({
        previous: "1.1.202611020830",
        specVersion: "1.3.0",
        fetchedAt: "2026-12-01T00:00Z",
        breaking: true,
      }),
    )
      .toBe("1.3.202612010000");
    expect(
      nextVersion({
        previous: "1.3.202612010000",
        specVersion: "1.3.0",
        fetchedAt: "2026-12-02T00:00Z",
        breaking: true,
      }),
    )
      .toBe("1.4.202612020000");
  });

  it("a spec major bump starts a fresh line", () => {
    expect(
      nextVersion({
        previous: "1.4.202612020000",
        specVersion: "2.0.0",
        fetchedAt: "2027-01-01T00:00Z",
        breaking: true,
      }),
    )
      .toBe("2.0.202701010000");
  });

  it("a second change within the same minute steps the patch", () => {
    expect(
      nextVersion({
        previous: "1.0.202610290109",
        specVersion: "1.0.0",
        fetchedAt: at,
        breaking: false,
      }),
    )
      .toBe("1.0.202610290110");
    // but a breaking change in the same minute moves the minor, so the time is used as-is
    expect(
      nextVersion({
        previous: "1.0.202610290109",
        specVersion: "1.0.0",
        fetchedAt: at,
        breaking: true,
      }),
    )
      .toBe("1.1.202610290109");
  });
});

describe("versionConsistent", () => {
  it("accepts derived and same-minute stepped versions, rejects stray bumps", () => {
    expect(versionConsistent("1.0.202610290109", "1.0.0", at)).toBe(true);
    expect(versionConsistent("1.0.202610290110", "1.0.0", at)).toBe(true);
    expect(versionConsistent("1.2.202610290109", "1.0.0", at)).toBe(true); // minor raised by breaking changes
    expect(versionConsistent("1.0.202610290109", "1.1.0", at)).toBe(false); // below the spec minor
    expect(versionConsistent("2.0.202610290109", "1.0.0", at)).toBe(false); // wrong major
    expect(versionConsistent("1.0.202610290209", "1.0.0", at)).toBe(false); // patch not derived from fetchedAt
    expect(versionConsistent("1.0.1", "1.0.0", at)).toBe(false);
  });
});
