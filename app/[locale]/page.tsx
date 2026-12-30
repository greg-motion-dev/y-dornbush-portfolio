import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PieceCard } from "@/components/PieceCard";
import { localeHref } from "@/lib/i18n/config";
import { getLocale } from "@/lib/i18n/current";
import { getUiStrings } from "@/lib/i18n/strings";
import { getSiteSettings, getWorkPieces } from "@/lib/sanity/client";
import { pageMetadata, personJsonLd } from "@/lib/seo";
import { toCard } from "@/lib/work";
import styles from "./pages.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const settings = await getSiteSettings();
  return pageMetadata({
    locale,
    path: "/",
    siteName: locale === "he" ? settings.nameHe : settings.nameEn,
    description: locale === "he" ? settings.taglineHe : settings.taglineEn,
  });
}

export default async function HomePage() {
  const locale = await getLocale();
  const t = getUiStrings(locale);
  const [settings, pieces] = await Promise.all([getSiteSettings(), getWorkPieces()]);
  const tagline = locale === "he" ? settings.taglineHe : settings.taglineEn;
  const featured = pieces.filter((p) => p.featured).flatMap((p) => toCard(p, locale) ?? []);

  return (
    <>
      <JsonLd data={personJsonLd(settings, locale)} />
      <h1 className={styles.nameplate} data-nameplate>
        {locale === "he" ? settings.nameHe : settings.nameEn}
      </h1>
      <div className={styles.intro}>
        <p>{tagline || t.toBeProvided}</p>
        <Link href={localeHref(locale, "/contact")}>{t.home.contact}</Link>
      </div>
      {featured.length > 0 && (
        <section aria-label={t.home.featuredLabel}>
          {featured.map((piece, i) => (
            <PieceCard key={piece.id} piece={piece} t={t.work} lead={i === 0} />
          ))}
        </section>
      )}
      <p className={styles.more}>
        <Link href={localeHref(locale, "/work")}>{t.home.allWork}</Link>
      </p>
    </>
  );
}
