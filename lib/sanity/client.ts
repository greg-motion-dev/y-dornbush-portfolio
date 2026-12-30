import { createClient } from "@sanity/client";
import { cacheLife, cacheTag } from "next/cache";
import {
  FILTERS_QUERY,
  OUTLETS_QUERY,
  PIECE_QUERY,
  PIECE_SLUGS_QUERY,
  SITE_SETTINGS_QUERY,
  WORK_QUERY,
} from "./queries";

// Server only: the token is not NEXT_PUBLIC_, so it never reaches the browser.
const client = createClient({
  projectId: "yfehih9m",
  dataset: process.env.SANITY_DATASET ?? "production",
  apiVersion: "2025-01-01",
  useCdn: false,
  perspective: "published",
  token: process.env.SANITY_API_READ_TOKEN,
});

if (!process.env.SANITY_API_READ_TOKEN) {
  throw new Error("SANITY_API_READ_TOKEN is missing: the Sanity datasets are private. See README.");
}

// Each read is cached and tagged "sanity". Publishing in Sanity calls /api/revalidate,
// which expires the tag; the hourly refresh is only the fallback if the webhook fails.

export async function getWorkPieces() {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity");
  return client.fetch(WORK_QUERY);
}

export async function getPiece(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity");
  return client.fetch(PIECE_QUERY, { slug });
}

export async function getPieceSlugs() {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity");
  return client.fetch(PIECE_SLUGS_QUERY);
}

export async function getFilters() {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity");
  return client.fetch(FILTERS_QUERY);
}

export async function getSiteSettings() {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity");
  const settings = await client.fetch(SITE_SETTINGS_QUERY);
  // Fail the build loudly rather than render a site with no name.
  if (!settings?.nameHe || !settings.nameEn || !settings.email) {
    throw new Error("The siteSettings document is missing or incomplete in Sanity (name and email are required).");
  }
  return { ...settings, nameHe: settings.nameHe, nameEn: settings.nameEn, email: settings.email };
}

export async function getOutlets() {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity");
  return client.fetch(OUTLETS_QUERY);
}
