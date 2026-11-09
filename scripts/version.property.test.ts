import { describe, expect, it } from "vitest";
import fc from "fast-check";
import {
  compareSemver,
  nextVersion,
  nowUtc,
  parseSemver,
  versionConsistent,
} from "./version.ts";

const minute = (n: number): string =>
  nowUtc(new Date(Date.UTC(2026, 0, 1) + n * 60_000));

/** A run of upstream changes: minute offsets never go backwards, spec major.minor never goes backwards. */
const history = fc
  .array(
    fc.record({
      step: fc.nat({ max: 3 }), // minutes since the previous change (0 = same minute)
      breaking: fc.boolean(),
      minorBump: fc.boolean(),
      majorBump: fc.boolean(),
    }),
    { minLength: 1, maxLength: 15 },
  )
  .map((events) => {
    let t = 0;
    let major = 1;
    let minor = 0;
    return events.map((e) => {
      t += e.step;
      if (e.majorBump) {
        major += 1;
        minor = 0;
      } else if (e.minorBump) minor += 1;
      return {
        fetchedAt: minute(t),
        specVersion: `${major}.${minor}.0`,
        breaking: e.breaking,
      };
    });
  });

describe("nextVersion (property)", () => {
  it("every recorded change produces a strictly greater, registry-consistent version", () => {
    fc.assert(
      fc.property(history, (events) => {
        let previous: string | undefined;
        for (const e of events) {
          const v = nextVersion({ previous, ...e });
          if (previous) expect(compareSemver(v, previous)).toBeGreaterThan(0);
          expect(versionConsistent(v, e.specVersion, e.fetchedAt)).toBe(true);
          previous = v;
        }
      }),
    );
  });

  it("the minor moves exactly when the change is breaking or the spec raised it, never otherwise", () => {
    fc.assert(
      fc.property(history, (events) => {
        let previous: string | undefined;
        for (const e of events) {
          const v = nextVersion({ previous, ...e });
          const [, minor] = parseSemver(v);
          const [specMajor, specMinor] = parseSemver(e.specVersion);
          const [prevMajor, prevMinor] = previous ? parseSemver(previous) : [];
          const expected = prevMajor === specMajor && prevMinor !== undefined
            ? Math.max(specMinor, prevMinor + (e.breaking ? 1 : 0))
            : specMinor;
          expect(minor).toBe(expected);
          previous = v;
        }
      }),
    );
  });
});
