import type { Metadata } from "next";
import { defaultLocale, localeDomains, locales, type Locale } from "@/lib/i18n/config";
import { safeUrl } from "@/lib/safe-url";
import type { getSiteSettings } from "@/lib/sanity/client";

/**
 * Public URL of a page on its language's real domain. Used for canonical and
 * hreflang links in every environment, so a preview never claims to be the page.
 */
export function absoluteUrl(locale: Locale, path: string): string {
  return `https://${localeDomains[locale]}${path}`;
}

/** Both language versions of a path, plus x-default (English). */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((l) => [l, absoluteUrl(l, path)])),
    "x-default": absoluteUrl(defaultLocale, path),
  };
}

/** Canonical, hreflang and Open Graph for one page. Empty fields stay out rather than invented. */
export function pageMetadata({
  locale,
  path,
  siteName,
  title,
  description,
  publishedTime,
}: {
  locale: Locale;
  path: string;
  siteName: string;
  title?: string;
  description?: string | null;
  /** Set for piece pages: makes the preview an article. */
  publishedTime?: string;
}): Metadata {
  const url = absoluteUrl(locale, path);
  const shared = {
    url,
    siteName,
    locale: locale === "he" ? "he_IL" : "en_GB",
    title: title ?? siteName,
    ...(description && { description }),
    images: [{ url: absoluteUrl(locale, "/og.png"), width: 1200, height: 630, alt: siteName }],
  };
  return {
    ...(title && { title }),
    ...(description && { description }),
    alternates: { canonical: url, languages: languageAlternates(path) },
    twitter: { card: "summary_large_image" },
    openGraph: publishedTime
      ? { ...shared, type: "article", publishedTime }
      : { ...shared, type: "website" },
  };
}

type Settings = Awaited<ReturnType<typeof getSiteSettings>>;

/** Who Yaniv is, for search engines: names, the site and his public profiles. Nothing beyond Sanity's fields. */
export function personJsonLd(settings: Settings, locale: Locale) {
  const he = locale === "he";
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: he ? settings.nameHe : settings.nameEn,
    alternateName: he ? settings.nameEn : settings.nameHe,
    url: absoluteUrl(locale, "/"),
    sameAs: [safeUrl(settings.linkedinUrl), safeUrl(settings.muckRackUrl)].filter((u) => u !== null),
  };
}
