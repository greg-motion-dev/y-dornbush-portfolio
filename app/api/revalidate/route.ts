import { revalidateTag } from "next/cache";
import { isValidSanitySignature } from "@/lib/webhook-signature";

/** Called by a Sanity webhook on publish: expires every cached Sanity read at once. */
export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ error: "Not configured" }, { status: 500 });

  // Verify against the raw body: re-serialised JSON would not match the signature.
  const body = await request.text();
  if (!isValidSanitySignature(body, request.headers.get("sanity-webhook-signature"), secret)) {
    return Response.json({ error: "Invalid signature" }, { status: 401 });
  }

  // Expire now rather than serve stale once: Yaniv should see his change on the next load.
  revalidateTag("sanity", { expire: 0 });
  return Response.json({ revalidated: true });
}
