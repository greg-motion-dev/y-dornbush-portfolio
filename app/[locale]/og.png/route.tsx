import { ImageResponse } from "next/og";
import { cacheLife } from "next/cache";
import { isLocale, locales } from "@/lib/i18n/config";
import { getSiteSettings } from "@/lib/sanity/client";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/** The image renderer needs a TTF, which next/font doesn't expose. Fetched at build time, like the page fonts. */
async function loadFont(): Promise<ArrayBuffer> {
  "use cache";
  cacheLife("max");
  const css = await fetch("https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@700");
  const url = (await css.text()).match(/src: url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.ttf)\)/)?.[1];
  if (!url) throw new Error("Google Fonts returned no TTF for Frank Ruhl Libre.");
  const font = await fetch(url);
  if (!font.ok) throw new Error(`Font download failed: ${font.status}`);
  return font.arrayBuffer();
}

/** Link preview: the name as a nameplate. Served at /og.png on each domain (see proxy.ts). */
export async function GET(_request: Request, { params }: RouteContext<"/[locale]/og.png">) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });
  const [settings, font] = await Promise.all([getSiteSettings(), loadFont()]);
  // shortcut: the renderer has no right-to-left support, so the Hebrew is reversed by hand;
  // fine for a name in Hebrew letters only, not for text mixed with Latin or digits.
  const name = locale === "he" ? [...settings.nameHe].reverse().join("") : settings.nameEn;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: locale === "he" ? "flex-end" : "flex-start",
          padding: 80,
          background: "#f9fafc",
          color: "#14181e",
          fontFamily: "Frank Ruhl Libre",
          fontSize: 140,
        }}
      >
        <div style={{ display: "flex", lineHeight: 1.2 }}>{name}</div>
        <div style={{ width: "100%", height: 12, borderTop: "4px solid #14181e", borderBottom: "4px solid #14181e" }} />
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Frank Ruhl Libre", data: font, weight: 700 }] },
  );
}
