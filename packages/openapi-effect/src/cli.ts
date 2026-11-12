#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import process from "node:process";
import { getFlagValue } from "./utils.ts";
import SwaggerParser from "@apidevtools/swagger-parser";
import {
  diffOpenApi,
  formatSpecDiff,
  generateFromOpenApi,
  type Target,
  targets,
} from "./index.ts";

const showHelp = () => {
  const text = `openapi-effect

Usage:
  openapi-effect generate --input <path|url> --output <dir>
  openapi-effect diff --old <path|url> --new <path|url>

diff prints the changes that would break a consumer of code generated from
--old (markdown), plus purely additive changes, and exits 1 when there is at
least one breaking change.

generate options:
  --input, -i         OpenAPI 3.0 file path or URL
  --output, -o        Output directory (default: src/generated)
  --schemas-only      Only generate schemas.ts
  --client-only       Only generate client.ts
  --format-map        Path to JSON mapping of OpenAPI formats to Schema expressions,
                      written in the dialect of the selected --target
  --patch <file>      JSON merge patch (RFC 7386) applied to the spec before
                      generation, for defects the upstream spec has
  --target <major>    effect-v3 (default) or effect-v4: the Effect major the
                      emitted code is written for; effect-v4 requires --service
  --service <Name>    Emit an Effect service class (a Context service + layer)
                      over Effect's HttpClient instead of makeClient(config)
  --service-tag <id>  Service tag identifier for --service (default: the name)
  --runtime <module>  Module the service imports its runtime from (default:
                      the target's runtime package)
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

  if (command === "diff") {
    const oldInput = getFlagValue(args, "--old");
    const newInput = getFlagValue(args, "--new");
    if (!oldInput || !newInput) {
      process.stderr.write("diff needs --old and --new.\n");
      process.exitCode = 1;
      return;
    }
    const parser = new SwaggerParser();
    const [oldSpec, newSpec] = await Promise.all([
      parser.parse(oldInput),
      parser.parse(newInput),
    ]);
    const diff = diffOpenApi(oldSpec, newSpec);
    process.stdout.write(formatSpecDiff(diff) + "\n");
    if (diff.breaking.length > 0) process.exitCode = 1;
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
  const serviceName = getFlagValue(args, "--service");
  const serviceTag = getFlagValue(args, "--service-tag");
  const runtimeModule = getFlagValue(args, "--runtime");
  const targetFlag = getFlagValue(args, "--target");
  if (targetFlag !== undefined && !targets.includes(targetFlag as Target)) {
    process.stderr.write(
      `--target must be one of ${targets.join(", ")}; got ${targetFlag}.\n`,
    );
    process.exitCode = 1;
    return;
  }
  const target = targetFlag as Target | undefined;
  if (target === "effect-v4" && !serviceName) {
    process.stderr.write("--target effect-v4 requires --service <Name>.\n");
    process.exitCode = 1;
    return;
  }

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
      typeof parsed !== "object" || parsed === null || Array.isArray(parsed)
    ) {
      process.stderr.write("--format-map must be a JSON object.\n");
      process.exitCode = 1;
      return;
    }
    const entries = Object.entries(parsed);
    const invalid = entries.find(([, value]) => typeof value !== "string");
    if (invalid) {
      process.stderr.write("--format-map values must be strings.\n");
      process.exitCode = 1;
      return;
    }
    formatMap = Object.fromEntries(entries) as Record<string, string>;
  }

  const patch = patchPath
    ? JSON.parse(await readFile(resolve(process.cwd(), patchPath), "utf8"))
    : undefined;
  const service = serviceName
    ? { name: serviceName, tagId: serviceTag, runtime: runtimeModule }
    : undefined;
  const result = await generateFromOpenApi(input, {
    formatMap,
    service,
    patch,
    target,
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
