import type { Metadata } from "next";
import { Assistant, Frank_Ruhl_Libre } from "next/font/google";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { localeDirection, localeHref, locales, usesDomainRouting } from "@/lib/i18n/config";
import { getLocale } from "@/lib/i18n/current";
import { getUiStrings } from "@/lib/i18n/strings";
import { getSiteSettings } from "@/lib/sanity/client";
import "../globals.css";
import styles from "./pages.module.css";

// Downloaded at build time and served from our own domain: visitors never contact Google.
const frankRuhl = Frank_Ruhl_Libre({ subsets: ["hebrew", "latin"], variable: "--font-frank-ruhl" });
const assistant = Assistant({ subsets: ["hebrew", "latin"], variable: "--font-assistant" });

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const settings = await getSiteSettings();
  const name = locale === "he" ? settings.nameHe : settings.nameEn;
  return {
    title: { default: name, template: `%s · ${name}` },
    // Previews and local builds stay out of search engines; production pages are indexed.
    ...(!usesDomainRouting() && { robots: { index: false, follow: false } }),
  };
}

export default async function LocaleLayout({
  children,
}: LayoutProps<"/[locale]">) {
  const locale = await getLocale();
  const t = getUiStrings(locale);
  const settings = await getSiteSettings();

  return (
    <html
      lang={locale}
      dir={localeDirection[locale]}
      className={`${frankRuhl.variable} ${assistant.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          {t.skipToContent}
        </a>
        <SiteHeader locale={locale} name={locale === "he" ? settings.nameHe : settings.nameEn} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer className={styles.footer}>
          <Link href={localeHref(locale, "/privacy")}>{t.footer.privacy}</Link>
        </footer>
      </body>
    </html>
  );
}
