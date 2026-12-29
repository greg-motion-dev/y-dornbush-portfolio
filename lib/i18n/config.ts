/**
 * Locales, domains and URL building.
 *
 * Production (Vercel production deployment): each language has its own domain
 * and URLs carry no locale prefix. proxy.ts maps the domain to the locale.
 *   dornbush.co.il/work  ->  /he/work
 *   yanivdr.com/work     ->  /en/work
 *
 * Everywhere else (local dev, Vercel previews): there is no real domain to
 * read, so URLs carry a visible prefix: /he/work, /en/work.
 */

export const locales = ["he", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const localeDomains: Record<Locale, string> = {
  he: "dornbush.co.il",
  en: "yanivdr.com",
};

export const localeDirection: Record<Locale, "rtl" | "ltr"> = {
  he: "rtl",
  en: "ltr",
};

/** The other language, for the language switch. */
export function otherLocale(locale: Locale): Locale {
  return locale === "he" ? "en" : "he";
}

/**
 * True only on the Vercel production deployment. Read at build time, so
 * statically rendered pages get the right links for their environment.
 */
export function usesDomainRouting(): boolean {
  return process.env.VERCEL_ENV === "production";
}

/** The locale served on a host, or undefined for hosts we don't own. */
export function localeForHost(host: string | null): Locale | undefined {
  if (!host) return undefined;
  const hostname = host.split(":")[0]?.replace(/^www\./, "");
  return locales.find((locale) => localeDomains[locale] === hostname);
}

/**
 * Href for a path within the current language, e.g. localeHref("en", "/work").
 * `path` must start with "/".
 */
export function localeHref(locale: Locale, path: string): string {
  if (usesDomainRouting()) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/**
 * Base URL of a language's version of the site: the full domain in
 * production, the locale prefix elsewhere. Used for links that cross
 * languages, which in production cross domains too.
 */
export function localeBase(locale: Locale): string {
  return usesDomainRouting() ? `https://${localeDomains[locale]}` : `/${locale}`;
}

/** Removes a leading /he or /en from a pathname, if present. */
export function stripLocalePrefix(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  if (first !== undefined && isLocale(first)) return `/${rest.join("/")}`;
  return pathname;
}
