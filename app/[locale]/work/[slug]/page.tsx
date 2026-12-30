import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Categories } from "@/components/Categories";
import { JsonLd } from "@/components/JsonLd";
import { PieceLinks } from "@/components/PieceLinks";
import { PrintViewer } from "@/components/PrintViewer";
import { localeDirection, localeHref, isLocale } from "@/lib/i18n/config";
import { getLocale } from "@/lib/i18n/current";
import { getUiStrings } from "@/lib/i18n/strings";
import { getPiece, getPieceSlugs, getSiteSettings } from "@/lib/sanity/client";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { safeUrl } from "@/lib/safe-url";
import { formatDate, outletName, toCategory, toPrint } from "@/lib/work";
import styles from "../../pages.module.css";

export async function generateStaticParams() {
  const slugs = await getPieceSlugs();
  // Cache Components fails the build on an empty list, and production has no pieces yet.
  // shortcut: a placeholder slug that renders 404; harmless once real pieces exist.
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: PageProps<"/[locale]/work/[slug]">): Promise<Metadata> {
  const locale = await getLocale();
  const slug = (await params).slug;
  const [piece, settings] = await Promise.all([getPiece(slug), getSiteSettings()]);
  if (!piece?.title || !piece.publishedAt) return {};
  return {
    ...pageMetadata({
      locale,
      path: `/work/${slug}`,
      siteName: locale === "he" ? settings.nameHe : settings.nameEn,
      title: piece.title,
      description: locale === "he" ? piece.summaryHe : piece.summaryEn,
      publishedTime: piece.publishedAt,
    }),
    // Unlisted pieces keep their URL but stay out of search engines (CLAUDE.md section 11).
    robots: piece.visibility === "unlisted" ? { index: false, follow: false } : undefined,
  };
}

export default async function PiecePage({ params }: PageProps<"/[locale]/work/[slug]">) {
  const locale = await getLocale();
  const t = getUiStrings(locale);
  const slug = (await params).slug;
  const [piece, settings] = await Promise.all([getPiece(slug), getSiteSettings()]);
  if (!piece?.title || !piece.publishedAt) notFound();

  const lang = piece.language && isLocale(piece.language) ? piece.language : locale;
  const outlet = outletName(piece.outlet, locale);
  const summary = locale === "he" ? piece.summaryHe : piece.summaryEn;
  const categories = [
    ...(piece.topics ?? []).map((c) => toCategory(c, locale)),
    toCategory(piece.format, locale),
  ].flatMap((c) => c ?? []);
  const print = toPrint(piece.print);
  const dateLabel = formatDate(piece.publishedAt, locale);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: piece.title,
    datePublished: piece.publishedAt,
    inLanguage: lang,
    url: absoluteUrl(locale, `/work/${slug}`),
    author: { "@type": "Person", name: locale === "he" ? settings.nameHe : settings.nameEn },
    ...(outlet && { publisher: { "@type": "Organization", name: outlet } }),
  };

  return (
    <article className={styles.piece}>
      <JsonLd data={articleJsonLd} />
      <h1 lang={lang} dir={localeDirection[lang]}>
        {piece.title}
      </h1>
      <p className={styles.meta}>
        <bdi>{outlet}</bdi>
        {piece.section && <bdi>{piece.section}</bdi>}
        <time dateTime={piece.publishedAt}>{dateLabel}</time>
      </p>
      {summary && <p className={styles.summary}>{summary}</p>}
      <Categories items={categories} />
      <PieceLinks
        piece={{ outlet, externalUrl: safeUrl(piece.externalUrl), print }}
        t={t.work}
      />
      {print && !print.isPdf && (
        <PrintViewer
          src={print.url}
          label={[piece.title, outlet, dateLabel].join(", ")}
          openLabel={t.work.viewPrint}
          closeLabel={t.work.closeViewer}
          fullLabel={t.work.printImage}
        />
      )}
      <p className={styles.back}>
        <Link href={localeHref(locale, "/work")}>{t.work.backToWork}</Link>
      </p>
    </article>
  );
}
