import Link from "next/link";
import { PieceCard } from "@/components/PieceCard";
import { localeHref } from "@/lib/i18n/config";
import { getLocale } from "@/lib/i18n/current";
import { getUiStrings } from "@/lib/i18n/strings";
import { getSiteSettings, getWorkPieces } from "@/lib/sanity/client";
import { toCard } from "@/lib/work";

export default async function HomePage() {
  const locale = await getLocale();
  const t = getUiStrings(locale);
  const [settings, pieces] = await Promise.all([getSiteSettings(), getWorkPieces()]);
  const tagline = locale === "he" ? settings.taglineHe : settings.taglineEn;
  const featured = pieces.filter((p) => p.featured).flatMap((p) => toCard(p, locale) ?? []);

  return (
    <>
      <h1>{locale === "he" ? settings.nameHe : settings.nameEn}</h1>
      <p>{tagline || t.toBeProvided}</p>
      {featured.length > 0 && (
        <section aria-label={t.home.featuredLabel}>
          {featured.map((piece) => (
            <PieceCard key={piece.id} piece={piece} t={t.work} />
          ))}
        </section>
      )}
      <ul>
        <li>
          <Link href={localeHref(locale, "/work")}>{t.home.allWork}</Link>
        </li>
        <li>
          <Link href={localeHref(locale, "/contact")}>{t.home.contact}</Link>
        </li>
      </ul>
    </>
  );
}
