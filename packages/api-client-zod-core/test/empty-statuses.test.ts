import { describe, expectTypeOf, it } from "vitest";
import type { DnsZonePublicAddError, DnsZonePublicAddSuccess } from "../mod.ts";

/**
 * The types of statuses the spec declares without content. Checked by the
 * compiler (`pnpm lint:ts`); the cells only name them.
 */
describe("a status declared without content", () => {
  it("is unknown for an error, so a body the API sends fits it", () => {
    expectTypeOf<Extract<DnsZonePublicAddError, { status: 500 }>["value"]>()
      .toEqualTypeOf<unknown>();
  });

  it("makes an error union mixing it with a typed status unknown until narrowed on status", () => {
    expectTypeOf<DnsZonePublicAddError["value"]>().toEqualTypeOf<unknown>();
    expectTypeOf<Extract<DnsZonePublicAddError, { status: 400 }>["value"]>()
      .not.toEqualTypeOf<unknown>();
  });

  it("is undefined for a success", () => {
    expectTypeOf<Extract<DnsZonePublicAddSuccess, { status: 201 }>["value"]>()
      .toEqualTypeOf<undefined>();
  });
});
