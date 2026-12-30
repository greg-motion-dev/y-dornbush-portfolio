import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Checks Sanity's `sanity-webhook-signature` header ("t=<ms>,v1=<sig>"):
 * an HMAC-SHA256 of "<t>.<raw body>" with the shared secret, base64url, no padding.
 * Same format as @sanity/webhook, without the dependency.
 */
export function isValidSanitySignature(body: string, header: string | null, secret: string): boolean {
  if (!header || !secret) return false;
  const match = header.trim().match(/^t=(\d+)[, ]+v1=([^, ]+)$/);
  if (!match?.[1] || !match[2]) return false;
  const expected = createHmac("sha256", secret).update(`${match[1]}.${body}`).digest("base64url");
  const given = Buffer.from(match[2]);
  const wanted = Buffer.from(expected);
  return given.length === wanted.length && timingSafeEqual(given, wanted);
}
