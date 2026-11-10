import { describe, expect, it } from "vitest";
import { insertChangelogEntry } from "./changelog.ts";

const name = "@bunny.net/api-client-effect-core";
const first = { version: "1.0.202610290109", body: "First release." };
const second = { version: "1.0.202611090930", body: "Second.\n\n- `GET /x`" };

describe("insertChangelogEntry", () => {
  it("creates the file with the package title when there is none", () => {
    expect(insertChangelogEntry(undefined, name, first)).toBe(
      `# ${name}\n\n## ${first.version}\n\nFirst release.\n`,
    );
    expect(insertChangelogEntry("  \n", name, first)).toBe(
      insertChangelogEntry(undefined, name, first),
    );
  });

  it("puts a new version above the existing sections", () => {
    const one = insertChangelogEntry(undefined, name, first);
    const two = insertChangelogEntry(one, name, second);
    expect(two).toBe(
      `# ${name}\n\n## ${second.version}\n\nSecond.\n\n- \`GET /x\`\n\n## ${first.version}\n\nFirst release.\n`,
    );
  });

  it("leaves the file alone when the version is already there", () => {
    const one = insertChangelogEntry(undefined, name, first);
    expect(insertChangelogEntry(one, name, first)).toBe(one);
    expect(insertChangelogEntry(one, name, { ...first, body: "other" })).toBe(
      one,
    );
  });

  it("appends to a file that has a title but no section yet", () => {
    expect(insertChangelogEntry(`# ${name}\n`, name, first)).toBe(
      `# ${name}\n\n## ${first.version}\n\nFirst release.\n`,
    );
  });
});
