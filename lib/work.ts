import { isLocale, localeHref, type Locale } from "@/lib/i18n/config";
import { safeUrl } from "@/lib/safe-url";
import type { FILTERS_QUERY_RESULT, WORK_QUERY_RESULT } from "@/sanity.types";

type Named = { slug: string | null; titleHe: string | null; titleEn: string | null };
type PieceResult = WORK_QUERY_RESULT[number];

export type Category = { slug: string; name: string };

/** A piece, checked and resolved for one locale. Plain data, safe to pass to Client Components. */
export type PieceCardData = {
  id: string;
  href: string;
  title: string;
  /** Language of the piece itself, which can differ from the page's. */
  lang: Locale;
  outlet: string;
  date: string;
  dateLabel: string;
  topics: Category[];
  format: Category | null;
  summary: string | null;
  externalUrl: string | null;
  print: { url: string; isPdf: boolean } | null;
};

export function formatDate(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "he" ? "he-IL" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}

export function toCategory(item: Named | null, locale: Locale): Category | null {
  const name = locale === "he" ? item?.titleHe : item?.titleEn;
  return item?.slug && name ? { slug: item.slug, name } : null;
}

export function outletName(outlet: PieceResult["outlet"], locale: Locale): string {
  return (locale === "he" ? outlet?.nameHe : outlet?.nameEn) ?? "";
}

export function toPrint(print: PieceResult["print"]): PieceCardData["print"] {
  const url = safeUrl(print?.url);
  return url ? { url, isPdf: print?.mimeType === "application/pdf" } : null;
}

/** Null when required fields are missing, so a half-filled piece never renders broken. */
export function toCard(piece: PieceResult, locale: Locale): PieceCardData | null {
  if (!piece.title || !piece.publishedAt) return null;
  return {
    id: piece._id,
    href: localeHref(locale, `/work/${piece.slug}`),
    title: piece.title,
    lang: piece.language && isLocale(piece.language) ? piece.language : locale,
    outlet: outletName(piece.outlet, locale),
    date: piece.publishedAt,
    dateLabel: formatDate(piece.publishedAt, locale),
    topics: (piece.topics ?? []).flatMap((t) => toCategory(t, locale) ?? []),
    format: toCategory(piece.format, locale),
    summary: (locale === "he" ? piece.summaryHe : piece.summaryEn) ?? null,
    externalUrl: safeUrl(piece.externalUrl),
    print: toPrint(piece.print),
  };
}

export function toFilterOptions(items: FILTERS_QUERY_RESULT["topics"], locale: Locale): Category[] {
  return items.flatMap((item) => toCategory(item, locale) ?? []);
}
