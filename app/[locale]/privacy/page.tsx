import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n/current";
import { getUiStrings } from "@/lib/i18n/strings";
import { pageMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/sanity/client";
import styles from "../pages.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getUiStrings(locale);
  const settings = await getSiteSettings();
  return pageMetadata({
    locale,
    path: "/privacy",
    siteName: locale === "he" ? settings.nameHe : settings.nameEn,
    title: t.privacy.title,
  });
}

export default async function PrivacyPage() {
  const t = getUiStrings(await getLocale());
  const { email } = await getSiteSettings();

  return (
    <div className={styles.privacy}>
      <h1>{t.privacy.title}</h1>
      {t.privacy.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((text) => {
            const [before = "", ...rest] = text.split("{email}");
            return (
              <p key={text}>
                {before}
                {rest.map((after, i) => (
                  <span key={i}>
                    <a href={`mailto:${email}`}>
                      <bdi>{email}</bdi>
                    </a>
                    {after}
                  </span>
                ))}
              </p>
            );
          })}
        </section>
      ))}
    </div>
  );
}
