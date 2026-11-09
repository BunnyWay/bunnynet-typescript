/**
 * Canonical form + hash of an OpenAPI document (pure; shared by
 * scripts/specs.ts and covered by scripts/canonical.property.test.ts).
 * Keys are sorted recursively and the result minified, so cosmetic
 * reordering upstream hashes identically and only content changes count.
 */

/** Recursively sort object keys so equal specs hash equally regardless of key order. */
export const canonicalize = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    // fromEntries defines own properties, so a literal "__proto__" key (legal in JSON) survives.
    return Object.fromEntries(
      Object.keys(obj).sort().map((k) => [k, canonicalize(obj[k])]),
    );
  }
  return value;
};

export const canonicalJson = (value: unknown): string =>
  JSON.stringify(canonicalize(value));

export const sha256Hex = async (text: string): Promise<string> => {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0"))
    .join("");
};

export const hashSpec = (spec: unknown): Promise<string> =>
  sha256Hex(canonicalJson(spec));
