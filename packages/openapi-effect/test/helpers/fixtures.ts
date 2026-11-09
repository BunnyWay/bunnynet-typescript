import { fileURLToPath } from "node:url";

/** Absolute path of `fixtures/<name>.json`. */
export const fixturePath = (name: string): string =>
  fileURLToPath(new URL(`../../fixtures/${name}.json`, import.meta.url));
