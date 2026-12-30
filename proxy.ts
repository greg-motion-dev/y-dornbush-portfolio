import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLocale,
  isLocale,
  localeDomains,
  localeForHost,
  stripLocalePrefix,
  usesDomainRouting,
  type Locale,
} from "@/lib/i18n/config";

/**
 * Maps each request to a locale. See lib/i18n/config.ts for the two modes.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const firstSegment = pathname.split("/")[1] ?? "";
  const prefixLocale: Locale | undefined = isLocale(firstSegment)
    ? firstSegment
    : undefined;

  if (!usesDomainRouting()) {
    // Dev and previews: the prefix is the locale. Add one if missing.
    if (prefixLocale) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = withPrefix(defaultLocale, pathname);
    return NextResponse.redirect(url);
  }

  // Production: the domain is the locale.
  if (prefixLocale) {
    // A prefixed URL such as yanivdr.com/he/work: send it to the clean URL on
    // the right domain, so each page has exactly one address.
    return NextResponse.redirect(
      `https://${localeDomains[prefixLocale]}${stripLocalePrefix(pathname)}${search}`,
      308,
    );
  }

  const hostLocale = localeForHost(request.headers.get("host"));
  if (!hostLocale) {
    // A host we don't own (e.g. the *.vercel.app production URL).
    return NextResponse.redirect(
      `https://${localeDomains[defaultLocale]}${pathname}${search}`,
      308,
    );
  }

  const url = request.nextUrl.clone();
  url.pathname = withPrefix(hostLocale, pathname);
  return NextResponse.rewrite(url);
}

function withPrefix(locale: Locale, pathname: string): string {
  return pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
}

export const config = {
  // Skip API routes, Next.js internals and files with an extension (favicon.ico,
  // images), except robots.txt, sitemap.xml and og.png, which differ per language.
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)", "/robots.txt", "/sitemap.xml", "/og.png"],
};
