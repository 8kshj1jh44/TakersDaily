import { createHmac, timingSafeEqual } from "crypto";

/**
 * Verifies an HMAC-SHA256 signature over the raw request body.
 * Uses a timing-safe comparison to prevent timing attacks.
 *
 * Many gateways send the signature in a header (e.g. "x-signature" or
 * "x-gcash-signature"). Some sign with the raw body, others sign a
 * payload object. This helper covers the common "sign the raw body with
 * a shared secret" pattern; adapt `body`/`signature` inputs to match your
 * provider's exact signing scheme.
 */
export function verifySignature(
  rawBody: string,
  signature: string | undefined | null,
  secret: string | undefined
): boolean {
  if (!secret || !signature) return false;

  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");

  const a = Buffer.from(signature, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;

  return timingSafeEqual(a, b);
}

/** Pick the first non-empty value among common gateway field names. */
export function pickField(
  obj: Record<string, unknown>,
  keys: string[]
): string | undefined {
  for (const key of keys) {
    const v = obj[key];
    if (typeof v === "string" && v.trim().length > 0) return v.trim();
    if (typeof v === "number") return String(v);
  }
  return undefined;
}