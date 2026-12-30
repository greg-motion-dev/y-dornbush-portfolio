import { isLocale, localeDomains, locales, usesDomainRouting } from "@/lib/i18n/config";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/** Served at /robots.txt on each domain (proxy.ts rewrites it here). Previews and dev are closed to crawlers. */
export async function GET(_request: Request, { params }: RouteContext<"/[locale]/robots.txt">) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });
  const body = usesDomainRouting()
    ? `User-agent: *\nAllow: /\n\nSitemap: https://${localeDomains[locale]}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
