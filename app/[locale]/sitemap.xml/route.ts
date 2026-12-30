import { isLocale, locales } from "@/lib/i18n/config";
import { getWorkPieces } from "@/lib/sanity/client";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Served at /sitemap.xml on each domain. Public pieces only: the Work query already leaves unlisted ones out. */
export async function GET(_request: Request, { params }: RouteContext<"/[locale]/sitemap.xml">) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });

  const pieces = await getWorkPieces();
  const paths = [
    "/",
    "/work",
    "/about",
    "/contact",
    "/privacy",
    ...pieces.flatMap((p) => (p.slug ? `/work/${p.slug}` : [])),
  ];

  const urls = paths.map((path) => {
    const links = Object.entries(languageAlternates(path))
      .map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${escapeXml(href)}"/>`)
      .join("");
    return `<url><loc>${escapeXml(absoluteUrl(locale, path))}</loc>${links}</url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
