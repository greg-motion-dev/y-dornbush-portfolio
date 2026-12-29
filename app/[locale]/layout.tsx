import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { localeDirection, localeHref, locales } from "@/lib/i18n/config";
import { getLocale } from "@/lib/i18n/current";
import { getUiStrings } from "@/lib/i18n/strings";
import { getSiteSettings } from "@/lib/sanity/client";
import "../globals.css";

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const settings = await getSiteSettings();
  const name = locale === "he" ? settings.nameHe : settings.nameEn;
  return { title: { default: name, template: `%s · ${name}` } };
}

export default async function LocaleLayout({
  children,
}: LayoutProps<"/[locale]">) {
  const locale = await getLocale();
  const t = getUiStrings(locale);
  const settings = await getSiteSettings();

  return (
    <html lang={locale} dir={localeDirection[locale]}>
      <body>
        <a className="skip-link" href="#main">
          {t.skipToContent}
        </a>
        <SiteHeader locale={locale} name={locale === "he" ? settings.nameHe : settings.nameEn} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <Link href={localeHref(locale, "/privacy")}>{t.footer.privacy}</Link>
        </footer>
      </body>
    </html>
  );
}
