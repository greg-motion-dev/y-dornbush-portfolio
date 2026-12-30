import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { getLocale } from "@/lib/i18n/current";
import { getUiStrings } from "@/lib/i18n/strings";
import { pageMetadata, personJsonLd } from "@/lib/seo";
import { getOutlets, getSiteSettings } from "@/lib/sanity/client";
import { safeUrl } from "@/lib/safe-url";
import styles from "../pages.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getUiStrings(locale);
  const settings = await getSiteSettings();
  return pageMetadata({
    locale,
    path: "/about",
    siteName: locale === "he" ? settings.nameHe : settings.nameEn,
    title: t.nav.about,
    description: locale === "he" ? settings.taglineHe : settings.taglineEn,
  });
}

export default async function AboutPage() {
  const locale = await getLocale();
  const t = getUiStrings(locale);
  const [settings, outlets] = await Promise.all([getSiteSettings(), getOutlets()]);
  const he = locale === "he";
  const bio = he ? settings.bioHe : settings.bioEn;
  const location = he ? settings.locationHe : settings.locationEn;
  const portraitUrl = safeUrl(settings.portrait?.url);
  const outletNames = outlets.flatMap((o) => (he ? o.nameHe : o.nameEn) ?? []);

  return (
    <>
      <JsonLd data={personJsonLd(settings, locale)} />
      <h1>{t.nav.about}</h1>
      <div className={styles.about}>
        {portraitUrl && settings.portrait?.width && settings.portrait.height && (
          // shortcut: one 704px size (2x its 352px slot), hotspot ignored; add srcset if portraits get larger.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className={styles.portrait}
            src={`${portraitUrl}?w=704&fit=max&auto=format`}
            width={704}
            height={Math.round((704 * settings.portrait.height) / settings.portrait.width)}
            alt={he ? settings.nameHe : settings.nameEn}
          />
        )}
        <div>
          {(bio || t.toBeProvided).split(/\n\s*\n/).map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
      <dl className={styles.facts}>
        <div>
          <dt>{t.about.location}</dt>
          <dd>{location || t.toBeProvided}</dd>
        </div>
        <div>
          <dt>{t.about.languages}</dt>
          <dd>{t.about.languageList}</dd>
        </div>
        {outletNames.length > 0 && (
          <div>
            <dt>{t.about.outlets}</dt>
            <dd>
              <ul>
                {outletNames.map((name) => (
                  <li key={name}>
                    <bdi>{name}</bdi>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        )}
      </dl>
    </>
  );
}
