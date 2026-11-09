/**
 * Pure version arithmetic for the generated surface packages (no I/O), shared
 * by scripts/specs.ts and covered by scripts/version.test.ts.
 *
 *   <major>.<minor>.<fetchedAt as YYYYMMDDHHmm UTC>
 *
 * major.minor start from the spec's `info.version`; the minor is raised by
 * one past the previous package version whenever the spec change is
 * breaking, and never goes below the spec's own minor.
 */

export const FETCHED_AT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}Z$/;

/**
 * `info.version` as semver: pads missing minor/patch ("1.0" → "1.0.0"),
 * strips a leading "v", rejects anything else.
 */
export const normalizeSpecVersion = (raw: unknown): string => {
  const text = String(raw ?? "").trim().replace(/^v/i, "");
  const match = /^(\d+)(?:\.(\d+))?(?:\.(\d+))?$/.exec(text);
  if (!match) {
    throw new Error(
      `spec info.version ${JSON.stringify(raw)} is not a usable version`,
    );
  }
  return `${match[1]}.${match[2] ?? "0"}.${match[3] ?? "0"}`;
};

export const parseSemver = (version: string): [number, number, number] => {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
  if (!match) throw new Error(`not semver: ${version}`);
  return [Number(match[1]), Number(match[2]), Number(match[3])];
};

export const compareSemver = (a: string, b: string): number => {
  const x = parseSemver(a);
  const y = parseSemver(b);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
  return 0;
};

/** Now, UTC, to the minute (`2026-10-29T00:47Z`) — the only clock input to the derived version. */
export const nowUtc = (date: Date = new Date()): string =>
  date.toISOString().slice(0, 16) + "Z";

/** `2026-10-29T00:47Z` → 202610290047 */
export const patchFromFetchedAt = (fetchedAt: string): number => {
  if (!FETCHED_AT.test(fetchedAt)) {
    throw new Error(
      `fetchedAt ${JSON.stringify(fetchedAt)} is not YYYY-MM-DDTHH:mmZ`,
    );
  }
  return Number(fetchedAt.replace(/\D/g, ""));
};

export interface NextVersionInput {
  /** The package's current version, or undefined on first record. */
  readonly previous?: string;
  /** The live spec's normalized `info.version`. */
  readonly specVersion: string;
  /** Fetch time of the change being recorded. */
  readonly fetchedAt: string;
  /** Whether the diff against the previous snapshot is breaking. */
  readonly breaking: boolean;
}

/**
 * The version to publish for a content change:
 *   - spec major differs from the previous version → spec major.minor (fresh line);
 *   - otherwise minor = max(spec minor, previous minor + (breaking ? 1 : 0));
 *   - patch = the fetch time; if that would not exceed the previous version
 *     (same minute), step the previous patch by one instead.
 */
export const nextVersion = (
  { previous, specVersion, fetchedAt, breaking }: NextVersionInput,
): string => {
  const [specMajor, specMinor] = parseSemver(specVersion);
  const patch = patchFromFetchedAt(fetchedAt);
  if (!previous) return `${specMajor}.${specMinor}.${patch}`;
  const [prevMajor, prevMinor, prevPatch] = parseSemver(previous);
  if (prevMajor !== specMajor) return `${specMajor}.${specMinor}.${patch}`;
  const minor = Math.max(specMinor, prevMinor + (breaking ? 1 : 0));
  if (minor === prevMinor && patch <= prevPatch) {
    return `${prevMajor}.${minor}.${prevPatch + 1}`;
  }
  return `${prevMajor}.${minor}.${patch}`;
};

/**
 * Whether a recorded package version is consistent with its registry entry:
 * same major as the spec, minor at or above the spec's, patch derived from
 * `fetchedAt` (or stepped past it within the same minute).
 */
export const versionConsistent = (
  version: string,
  specVersion: string,
  fetchedAt: string,
): boolean => {
  const [major, minor, patch] = parseSemver(version);
  const [specMajor, specMinor] = parseSemver(specVersion);
  const expectedPatch = patchFromFetchedAt(fetchedAt);
  return major === specMajor && minor >= specMinor && patch >= expectedPatch &&
    patch < expectedPatch + 60;
};
