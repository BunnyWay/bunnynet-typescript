import { describe, expect, it } from "vitest";
import { planRestamp, type RestampEntry } from "./restamp.ts";

const core: RestampEntry = {
  name: "core",
  specVersion: "1.0.0",
  packageVersion: "1.0.202611131919",
  packages: [
    "packages/api-client-effect-core",
    "packages/api-client-effect-v4-core",
    "packages/api-client-zod-core",
  ],
};
const at = "2026-11-17T10:30Z";
const body =
  "`value` of an error status declared without content is `unknown`.";

describe("planRestamp", () => {
  it("restamps every package of an entry at one version, a patch move by default", () => {
    const plan = planRestamp([core], { changed: [], breaking: false }, at);
    expect(plan).toEqual({
      ok: true,
      entries: [{
        name: "core",
        fetchedAt: at,
        version: "1.0.202611171030",
        packages: core.packages.map((p) => ({
          package: p,
          changelog:
            `Republished without a code change (restamped at ${at}): the same generated code as the previous version.`,
        })),
      }],
    });
  });

  it("gives the changed packages the body and the others a sentence true for them", () => {
    const plan = planRestamp([core], {
      changed: ["packages/api-client-effect-v4-core"],
      body,
      breaking: false,
    }, at);
    expect(plan.ok && plan.entries[0]!.packages.map((p) => p.changelog))
      .toEqual([
        `Republished without a code change (restamped at ${at}), to keep every flavour of this spec at one version.`,
        body,
        `Republished without a code change (restamped at ${at}), to keep every flavour of this spec at one version.`,
      ]);
  });

  it("raises the minor of every package under --breaking and says so in the changed ones' changelog", () => {
    const plan = planRestamp([core], {
      changed: core.packages,
      body,
      breaking: true,
    }, at);
    expect(plan.ok && plan.entries[0]!.version).toBe("1.1.202611171030");
    expect(plan.ok && plan.entries[0]!.packages.map((p) => p.changelog))
      .toEqual(
        core.packages.map(() => `**Breaking: the minor was raised.** ${body}`),
      );
  });

  it("refuses --breaking without --changed and --body: a breaking restamp says what broke", () => {
    expect(planRestamp([core], { changed: [], breaking: true }, at)).toEqual({
      ok: false,
      error:
        "restamp: --breaking needs --changed packages/<dir> and --body <what broke>",
    });
    expect(
      planRestamp([core], { changed: core.packages, breaking: true }, at),
    ).toEqual({
      ok: false,
      error:
        "restamp: --breaking needs --changed packages/<dir> and --body <what broke>",
    });
  });

  it("refuses a --changed package that is not one of the restamped entries'", () => {
    expect(
      planRestamp([core], {
        changed: ["api-client-effect-core"],
        body,
        breaking: false,
      }, at),
    ).toEqual({
      ok: false,
      error:
        "restamp: --changed api-client-effect-core is not a package of the restamped entr(y/ies); give the path under packages/",
    });
  });

  it("refuses --changed when a restamped entry has none of its packages in it: run without a name, every other spec would move too", () => {
    const compute: RestampEntry = {
      ...core,
      name: "compute",
      packages: ["packages/api-client-effect-compute"],
    };
    for (const breaking of [true, false]) {
      expect(
        planRestamp([core, compute], {
          changed: ["packages/api-client-effect-core"],
          body,
          breaking,
        }, at),
      ).toEqual({
        ok: false,
        error:
          "restamp: entry compute has no --changed package; name the spec to restamp",
      });
    }
  });
});
