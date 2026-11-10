/**
 * CHANGELOG.md entries for the generated clients.
 *
 * Changesets do not version these packages: the version is derived from the
 * spec by scripts/specs.ts, and a changeset would bump it to something
 * specs:verify rejects. (A runtime major still makes `changeset version` bump
 * a client whose peer range went out of range; `restamp` then replaces the
 * version, and the section changesets wrote stays as history.) So the sync writes the changelog itself, in the shape
 * `changeset version` gives the hand-maintained packages: a `# <package>`
 * title, then one `## <version>` section per release, newest first.
 */

export interface ChangelogEntry {
  readonly version: string;
  /** Markdown body of the section, without the `## <version>` heading. */
  readonly body: string;
}

const heading = (version: string): string => `## ${version}`;

/**
 * Insert `entry` as the newest section of a changelog. `existing` is the
 * current file, or undefined when the package has none yet. Re-inserting a
 * version the file already has returns the file unchanged, so a re-run does
 * not duplicate the section.
 */
export const insertChangelogEntry = (
  existing: string | undefined,
  packageName: string,
  entry: ChangelogEntry,
): string => {
  const section = `${heading(entry.version)}\n\n${entry.body.trim()}\n`;
  const title = `# ${packageName}`;
  if (existing === undefined || existing.trim() === "") {
    return `${title}\n\n${section}`;
  }
  const lines = existing.split("\n");
  if (lines.some((line) => line === heading(entry.version))) return existing;
  const first = lines.findIndex((line) => line.startsWith("## "));
  if (first === -1) return `${existing.trimEnd()}\n\n${section}`;
  return [
    ...lines.slice(0, first),
    ...section.split("\n"),
    ...lines.slice(first),
  ].join("\n");
};
