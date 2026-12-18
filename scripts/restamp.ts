/**
 * What `specs.ts restamp` writes, decided without touching a file: the new
 * version of each restamped entry and the changelog section of each of its
 * packages. `specs.ts` reads the registry and writes the result.
 */
import { nextVersion } from "./version.ts";

/** The part of a registry entry a restamp reads. */
export interface RestampEntry {
  readonly name: string;
  /** `info.version` of the spec at the last record, normalized to semver. */
  readonly specVersion: string;
  /** The version every package of the entry carries now. */
  readonly packageVersion: string;
  /** The entry's packages, as their paths under the repository root. */
  readonly packages: ReadonlyArray<string>;
}

export interface RestampOptions {
  /** The packages whose generated code or shipped files (a README) moved. */
  readonly changed: ReadonlyArray<string>;
  /** Their changelog section: what moved. */
  readonly body?: string;
  /** Raise the minor: what moved breaks a consumer. */
  readonly breaking: boolean;
}

export interface RestampedEntry {
  readonly name: string;
  readonly fetchedAt: string;
  readonly version: string;
  readonly packages: ReadonlyArray<
    { readonly package: string; readonly changelog: string }
  >;
}

export type RestampPlan =
  | { readonly ok: true; readonly entries: ReadonlyArray<RestampedEntry> }
  | { readonly ok: false; readonly error: string };

/**
 * The restamp of `entries` at `fetchedAt`, or why the options are refused.
 * Every package of an entry gets the entry's one version; the packages in
 * `changed` get `body` as their changelog section, the others a sentence
 * saying they republish without a code change.
 */
export const planRestamp = (
  entries: ReadonlyArray<RestampEntry>,
  options: RestampOptions,
  fetchedAt: string,
): RestampPlan => {
  const { changed, body, breaking } = options;
  if (breaking && (changed.length === 0 || body === undefined)) {
    return {
      ok: false,
      error:
        "restamp: --breaking needs --changed packages/<dir> and --body <what broke>",
    };
  }
  if (changed.length > 0 && body === undefined) {
    return { ok: false, error: "restamp: --changed needs --body <what moved>" };
  }
  if (body !== undefined && changed.length === 0) {
    return {
      ok: false,
      error:
        "restamp: --body needs --changed packages/<dir> (e.g. packages/api-client-effect-v4-core)",
    };
  }
  // Only the packages of the entries being restamped qualify: a typo would
  // otherwise give the one package whose code moved the "no code change" line.
  const known = new Set(entries.flatMap((e) => e.packages));
  const unknown = changed.find((name) => !known.has(name));
  if (unknown !== undefined) {
    return {
      ok: false,
      error:
        `restamp: --changed ${unknown} is not a package of the restamped entr(y/ies); give the path under packages/`,
    };
  }
  const changedSet = new Set(changed);
  // An entry none of whose packages moved would republish, and under
  // `--breaking` take a minor, for a change it does not carry.
  const untouched = changed.length === 0
    ? undefined
    : entries.find((e) => !e.packages.some((p) => changedSet.has(p)));
  if (untouched !== undefined) {
    return {
      ok: false,
      error:
        `restamp: entry ${untouched.name} has no --changed package; name the spec to restamp`,
    };
  }
  const moved = breaking ? `**Breaking: the minor was raised.** ${body}` : body;
  return {
    ok: true,
    entries: entries.map((entry) => ({
      name: entry.name,
      fetchedAt,
      version: nextVersion({
        previous: entry.packageVersion,
        specVersion: entry.specVersion,
        fetchedAt,
        breaking,
      }),
      packages: entry.packages.map((pkg) => ({
        package: pkg,
        changelog: changedSet.has(pkg)
          ? moved!
          : changedSet.size > 0
          ? `Republished without a code change (restamped at ${fetchedAt}), to keep every flavour of this spec at one version.`
          : `Republished without a code change (restamped at ${fetchedAt}): the same generated code as the previous version.`,
      })),
    })),
  };
};
