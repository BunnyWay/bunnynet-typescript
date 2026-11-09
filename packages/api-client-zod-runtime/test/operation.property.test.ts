import { describe, expect, it } from "vitest";
import fc from "fast-check";
import { z } from "zod";
import {
  createContext,
  executeOperation,
  type OperationDescriptor,
} from "../mod.ts";
import { stubFetch, type TestTransport } from "../src/testing.ts";

const op = {
  name: "echo",
  method: "GET",
  path: "/zones/{zone}/files/{name}",
  baseUrl: "https://api.example.test",
  input: z.object({
    path: z.object({ zone: z.string(), name: z.string() }),
    query: z.record(z.string(), z.string()).optional(),
  }),
  success: { 200: { schema: z.undefined(), kind: "empty" } },
} as const satisfies OperationDescriptor<
  { 200: { schema: z.ZodUndefined; kind: "empty" } }
>;

/**
 * Any non-empty string except `.` and `..`: WHATWG URL parsing normalizes
 * those segments away (`/zones/../files/x` → `/files/x`) even when
 * percent-encoded by the executor, which is the URL standard's behaviour,
 * not the client's.
 */
const segment = fc.string({ minLength: 1, maxLength: 24 }).filter((s) =>
  !/^\.{1,2}$/.test(s)
);
const queryKey = fc.stringMatching(/^[a-zA-Z][a-zA-Z0-9_]{0,10}$/);

/** One stub per property; `send` returns the URL the executor built for `input`. */
const withStub = async (
  body: (send: (input: unknown) => Promise<URL>) => Promise<void>,
): Promise<void> => {
  const t: TestTransport = stubFetch();
  const ctx = createContext({ accessKey: "k", fetch: t.fetch });
  await body(async (input) => {
    t.requests.length = 0;
    await executeOperation(ctx, op, input).catch(() => undefined);
    return new URL(t.requests[0]!.url);
  });
};

describe("executeOperation URL building (property, zod)", () => {
  it("path parameters survive a URL round-trip, one segment each, for any string", () =>
    withStub((send) =>
      fc.assert(
        fc.asyncProperty(segment, segment, async (zone, name) => {
          const segments = (await send({ path: { zone, name } })).pathname
            .split("/").slice(1);
          expect(segments).toHaveLength(4);
          expect(decodeURIComponent(segments[1]!)).toBe(zone);
          expect(decodeURIComponent(segments[3]!)).toBe(name);
        }),
        { numRuns: 200 },
      )
    ));

  it("query values survive a URL round-trip, for any key/value pairs", () =>
    withStub((send) =>
      fc.assert(
        fc.asyncProperty(
          fc.dictionary(queryKey, fc.string({ maxLength: 20 }), { maxKeys: 5 }),
          async (query) => {
            const url = await send({ path: { zone: "z", name: "n" }, query });
            expect(Object.fromEntries(url.searchParams.entries())).toEqual(
              query,
            );
          },
        ),
        { numRuns: 200 },
      )
    ));
});
