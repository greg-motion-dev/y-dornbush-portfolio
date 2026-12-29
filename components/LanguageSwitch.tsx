"use client";

import { usePathname } from "next/navigation";
import { stripLocalePrefix, type Locale } from "@/lib/i18n/config";

/**
 * Links to the same page in the other language. In production that is the
 * other domain, so this is a plain <a>, not next/link. The pathname is
 * stripped of its locale prefix, so the prerendered HTML (/he/work) and the
 * browser (/work) produce the same href.
 */
export function LanguageSwitch({
  base,
  locale,
  label,
}: {
  /** From localeBase(): "https://dornbush.co.il" or "/he". */
  base: string;
  locale: Locale;
  /** The target language's name, written in that language. */
  label: string;
}) {
  const path = stripLocalePrefix(usePathname());
  const href = path === "/" ? base : `${base}${path}`;

  return (
    <a href={href} hrefLang={locale} lang={locale}>
      {label}
    </a>
  );
}
