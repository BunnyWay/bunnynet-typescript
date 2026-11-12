import { expect, test } from "vitest";
import { Schema } from "effect";
import * as Compute from "../mod.ts";

test("EdgeScriptModel decodes a spec-shaped body and rejects a wrong-typed field", () => {
  const decoded = Schema.decodeUnknownSync(Compute.EdgeScriptModel)({
    Id: 42,
    Name: "my-edge-script",
    ScriptType: 1,
    CurrentReleaseId: 7,
    Deleted: false,
    DefaultHostname: "my-edge-script.bunny.run",
    DeploymentKey: "dk",
  });
  expect(decoded.Id).toBe(42);
  expect(() =>
    Schema.decodeUnknownSync(Compute.EdgeScriptModel)({ Id: "not-a-number" })
  ).toThrow();
});

test("securitySchemes carry real spec data, not a type name", () => {
  const accessKey = Compute.securitySchemes.AccessKey;
  expect(accessKey.type).toBe("apiKey");
  expect("name" in accessKey && accessKey.name).toBe("AccessKey");
  expect("in" in accessKey && accessKey.in).toBe("header");
});
