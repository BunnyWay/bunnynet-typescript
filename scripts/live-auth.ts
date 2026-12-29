/**
 * Does the live API take a JWT where the clients now send one?
 *
 *   pnpm build && BUNNYNET_JWT=<token> node scripts/live-auth.ts
 *
 * The build comes first: the clients load their runtime as a built package.
 * Export the variable in the shell beforehand to keep the token out of its
 * history.
 *
 * The clients send a JWT bare in `Authorization` on every operation of core,
 * compute, magic-containers and database that takes a credential, except the
 * two script-log reads of compute, whose spec names the key alone. For core,
 * compute and database that is Bunny's own spec (core's since the sync of
 * 2026-12-28; three of its rows were patched until then); for all of
 * magic-containers it is
 * `specs/patches/`, which says more than Bunny's spec does. This script
 * measures it: read-only list calls through the generated Zod clients, built
 * with the token alone.
 *
 * For each call it prints what the API answered to three requests:
 *
 * - `jwt`: the client's own request, the token bare in `Authorization`;
 * - `none`: the same URL with no credential, which must be refused, or the
 *   first column proves nothing;
 * - `Bearer`: the same URL with `Authorization: Bearer <token>`, tried only
 *   when the bare token is refused, to tell a wrong header form from a
 *   refused token.
 *
 * A reply the API accepted and the client could not decode is another matter,
 * spec drift, and is listed after the table: the fields the schema rejects and
 * why, never their values. A field inside a map is named by the map's key,
 * which is the account's own data (a label, a variable name): read the output
 * before pasting it elsewhere.
 *
 * It only reads (GET), never prints the token, and exits 1 when a call the
 * clients would make with a JWT is refused or not sent, or when one is
 * answered without any credential and so proves nothing. Not part of any
 * suite: it needs a credential and the network. Set `BUNNYNET_API_KEY` as well
 * to add a column with the key, as a control that the account can make the
 * call at all. On `db  GET /v3/databases` a 403 in that column can mean a
 * scoped key without `Database.Read`, not a refused scheme;
 * `db  GET /v3/config/limits` takes no scoped key, only the account key.
 */
import process from "node:process";
import { createBunnyCore } from "../packages/api-client-zod-core/mod.ts";
import { createBunnyCompute } from "../packages/api-client-zod-compute/mod.ts";
import { createBunnyDatabase } from "../packages/api-client-zod-database/mod.ts";
import { createBunnyMagicContainers } from "../packages/api-client-zod-magic-containers/mod.ts";

const token = process.env.BUNNYNET_JWT;
const apiKey = process.env.BUNNYNET_API_KEY;
if (token === undefined || token === "") {
  console.error(
    "Set BUNNYNET_JWT to a token:  BUNNYNET_JWT=<token> node scripts/live-auth.ts",
  );
  process.exit(2);
}

type Issue = { path: ReadonlyArray<PropertyKey>; message: string };

/**
 * The schema's complaints, when the error is the client's decode error. Told
 * by its name and shape, not `instanceof`: the clients load the runtime as a
 * built package, so a class imported here from its sources is another class.
 */
const decodeIssues = (error: unknown): ReadonlyArray<Issue> | undefined => {
  if (!(error instanceof Error) || error.name !== "BunnyDecodeError") {
    return undefined;
  }
  const cause: unknown = error.cause;
  if (typeof cause !== "object" || cause === null || !("issues" in cause)) {
    return undefined;
  }
  const issues: unknown = cause.issues;
  return Array.isArray(issues) ? issues : undefined;
};

/** What one request sent and got, read off the wire, never off a decoded value. */
type Sent = {
  url: string;
  status: number;
  authorization: boolean;
  accessKey: boolean;
};

/** A `fetch` that records each request's URL, status and credential headers' presence. */
const recording = (log: Sent[]): typeof fetch => async (input, init) => {
  const request = new Request(input, init);
  const response = await fetch(request);
  log.push({
    url: request.url,
    status: response.status,
    authorization: request.headers.has("authorization"),
    accessKey: request.headers.has("accesskey"),
  });
  return response;
};

const sent: Sent[] = [];
const options = { bearerToken: token, fetch: recording(sent) };
const core = createBunnyCore(options);
const compute = createBunnyCompute(options);
const containers = createBunnyMagicContainers(options);
const database = createBunnyDatabase(options);

const page = { query: { page: 1, perPage: 5 } };

/** Why the clients send a JWT to this operation. */
type Source = "spec" | "patch";

const CALLS: ReadonlyArray<
  readonly [string, Source, () => Promise<unknown>]
> = [
  [
    "core  GET /statistics",
    "spec",
    () => core.statisticsPublicGetStatistics({}),
  ],
  [
    "core  GET /videolibrary/languages",
    "spec",
    () => core.getVideoLibraryLanguagesEndpointGetVideoLibraryLanguages(),
  ],
  ["core  GET /pullzone", "spec", () => core.pullZonePublicIndexAll(page)],
  ["core  GET /dnszone", "spec", () => core.dnsZonePublicIndex(page)],
  [
    "core  GET /storagezone",
    "spec",
    () => core.storageZonePublicIndexAll(page),
  ],
  [
    "compute  GET /compute/script",
    "spec",
    () => compute.listEdgeScriptsEndpointListEdgeScriptsByAccount(page),
  ],
  ["mc  GET /apps", "patch", () => containers.listApplications({})],
  ["mc  GET /limits", "patch", () => containers.getLimits()],
  // Reads only, and it stays so: one operation of this API revokes every
  // token of a database.
  ["db  GET /v3/config/limits", "spec", () => database.getLimitsV3()],
  [
    "db  GET /v3/databases",
    "spec",
    () => database.listDatabasesV3({ query: { page: 1 } }),
  ],
];

/** The same URL again, with the headers given; the status, or the failure's name. */
const probe = async (
  url: string,
  headers: Record<string, string>,
): Promise<string> => {
  try {
    const response = await fetch(url, {
      headers: { accept: "application/json", ...headers },
    });
    await response.body?.cancel();
    return String(response.status);
  } catch (error) {
    return error instanceof Error ? error.name : "failed";
  }
};

const ok = (status: string): boolean => /^2\d\d$/.test(status);

type Row = {
  name: string;
  source: Source;
  jwt: string;
  none: string;
  bearer: string;
  key: string;
  note: string;
};
const rows: Row[] = [];
/** Per call, what the schema rejected: `path: reason`, with how many times. */
const drift = new Map<string, Map<string, number>>();

for (const [name, source, call] of CALLS) {
  const before = sent.length;
  let note = "";
  try {
    await call();
  } catch (error) {
    // The status is read off the wire below; what the client made of the
    // body is only a note (a decode failure on a 200 is spec drift, not a
    // refused token).
    note = error instanceof Error ? error.name : "failed";
    const issues = decodeIssues(error);
    if (issues !== undefined) {
      // Array indices are folded, so one bad field on fifty items is one line;
      // the message names types and allowed values, not what the API sent.
      const seen = new Map<string, number>();
      for (const issue of issues) {
        const path = issue.path.map((part) =>
          typeof part === "number" ? "[]" : String(part)
        ).join(".");
        const key = `${path}: ${issue.message}`;
        seen.set(key, (seen.get(key) ?? 0) + 1);
      }
      drift.set(name, seen);
    }
  }
  const request = sent[before];
  if (request === undefined) {
    rows.push({
      name,
      source,
      jwt: "not sent",
      none: "-",
      bearer: "-",
      key: "-",
      note,
    });
    continue;
  }
  if (!request.authorization || request.accessKey) {
    note = "the client did not send the token as planned";
  }
  const jwt = String(request.status);
  rows.push({
    name,
    source,
    jwt,
    none: await probe(request.url, {}),
    bearer: ok(jwt)
      ? "-"
      : await probe(request.url, { authorization: `Bearer ${token}` }),
    key: apiKey === undefined || apiKey === ""
      ? "-"
      : await probe(request.url, { accesskey: apiKey }),
    note: ok(jwt) && note !== "" ? `${note} on the body` : note,
  });
}

const width = Math.max(...rows.map((row) => row.name.length));
const line = (cells: string[]): string =>
  [
    cells[0]!.padEnd(width),
    cells[1]!.padEnd(6),
    cells[2]!.padEnd(8),
    cells[3]!.padEnd(6),
    cells[4]!.padEnd(6),
    cells[5]!.padEnd(6),
    cells[6]!,
  ].join("  ").trimEnd();

console.log(line(["call", "from", "jwt", "none", "Bearer", "key", ""]));
for (const row of rows) {
  console.log(
    line([
      row.name,
      row.source,
      row.jwt,
      row.none,
      row.bearer,
      row.key,
      row.note,
    ]),
  );
}

for (const [name, seen] of drift) {
  console.log("");
  console.log(`${name}: the reply does not match the spec`);
  for (const [issue, count] of seen) {
    console.log(`  ${issue}${count > 1 ? `  (x${count})` : ""}`);
  }
}

const unsent = rows.filter((row) => row.jwt === "not sent");
const refused = rows.filter((row) => !ok(row.jwt) && row.jwt !== "not sent");
const open = rows.filter((row) => ok(row.none));
const prefixed = refused.filter((row) => ok(row.bearer));

console.log("");
if (open.length > 0) {
  console.log(
    `Answered without any credential, so they prove nothing: ${
      open.map((row) => row.name).join("; ")
    }.`,
  );
}
if (unsent.length > 0) {
  console.log(
    `Never sent, the client or fetch refused the request (a token that is not a valid header value does this): ${
      unsent.map((row) => row.name).join("; ")
    }.`,
  );
}
if (refused.length === 0 && unsent.length === 0) {
  console.log("The API took the bare JWT on every call.");
} else if (refused.length > 0) {
  console.log(
    `Refused with the bare JWT: ${refused.map((row) => row.name).join("; ")}.`,
  );
  if (prefixed.length > 0) {
    console.log(
      `Accepted as "Bearer <jwt>" instead: ${
        prefixed.map((row) => row.name).join("; ")
      }. The header form is wrong, not the token.`,
    );
  }
  const patched = refused.filter((row) => row.source === "patch");
  if (patched.length > 0) {
    console.log(
      `Of those, sent because of specs/patches/: ${
        patched.map((row) => row.name).join("; ")
      }.`,
    );
  }
}
process.exit(
  refused.length === 0 && unsent.length === 0 && open.length === 0 ? 0 : 1,
);
