#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import process from "node:process";
import { getFlagValue } from "@bunny.net/openapi-effect/openapi";
import { generateFromOpenApi } from "./generator.ts";

const showHelp = () => {
  const text = `openapi-zod

Usage:
  openapi-zod generate --input <path|url> --output <dir>

Emits schemas.ts (one Zod schema per component, plus the DateTime codec) and
client.ts (create<Name>(options) with one async method per operation, over
@bunny.net/api-client-zod-runtime). Breaking-change diffs live in
openapi-effect: \`openapi-effect diff --old <spec> --new <spec>\`.

generate options:
  --input, -i         OpenAPI 3.0/3.1 file path or URL
  --output, -o        Output directory (default: src/generated)
  --client <Name>     Interface and factory name: <Name> / create<Name> (default: Api)
  --runtime <module>  Module the client imports its runtime from
                      (default: @bunny.net/api-client-zod-runtime)
  --schemas-only      Only generate schemas.ts
  --client-only       Only generate client.ts
  --format-map        Path to JSON mapping of OpenAPI formats to Zod expressions
  --patch <file>      JSON merge patch (RFC 7386) applied to the spec before
                      generation, for defects the upstream spec has
  --help              Show help
`;
  process.stdout.write(text);
};

const main = async () => {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || command === "--help" || command === "-h") {
    showHelp();
    return;
  }
  if (command !== "generate") {
    process.stderr.write(`Unknown command: ${command}\n`);
    showHelp();
    process.exitCode = 1;
    return;
  }

  const input = getFlagValue(args, "--input", "-i");
  const output = getFlagValue(args, "--output", "-o") ?? "src/generated";
  const schemasOnly = args.includes("--schemas-only");
  const clientOnly = args.includes("--client-only");
  const formatMapPath = getFlagValue(args, "--format-map");
  const patchPath = getFlagValue(args, "--patch");
  const clientName = getFlagValue(args, "--client");
  const runtimeModule = getFlagValue(args, "--runtime");

  if (!input) {
    process.stderr.write("Missing --input argument.\n");
    showHelp();
    process.exitCode = 1;
    return;
  }
  if (schemasOnly && clientOnly) {
    process.stderr.write(
      "Cannot use --schemas-only and --client-only together.\n",
    );
    process.exitCode = 1;
    return;
  }

  let formatMap: Record<string, string> | undefined;
  if (formatMapPath) {
    const raw = await readFile(resolve(process.cwd(), formatMapPath), "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (
      typeof parsed !== "object" || parsed === null || Array.isArray(parsed) ||
      Object.values(parsed).some((value) => typeof value !== "string")
    ) {
      process.stderr.write(
        "--format-map must be a JSON object of string values.\n",
      );
      process.exitCode = 1;
      return;
    }
    formatMap = parsed as Record<string, string>;
  }

  const patch = patchPath
    ? JSON.parse(await readFile(resolve(process.cwd(), patchPath), "utf8"))
    : undefined;
  const result = await generateFromOpenApi(input, {
    formatMap,
    client: { name: clientName, runtime: runtimeModule },
    patch,
  });
  const outDir = resolve(process.cwd(), output);
  await mkdir(outDir, { recursive: true });
  if (!clientOnly) {
    await writeFile(resolve(outDir, "schemas.ts"), result.schemas, "utf8");
  }
  if (!schemasOnly) {
    await writeFile(resolve(outDir, "client.ts"), result.client, "utf8");
  }
  if (result.warnings.length > 0) {
    process.stderr.write("Warnings:\n");
    for (const warning of result.warnings) {
      process.stderr.write(`- ${warning}\n`);
    }
  }
};

main().catch((error) => {
  process.stderr.write(`${String(error)}\n`);
  process.exitCode = 1;
});
