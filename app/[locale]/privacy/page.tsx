import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n/current";
import { getUiStrings } from "@/lib/i18n/strings";
import { getSiteSettings } from "@/lib/sanity/client";

export async function generateMetadata(): Promise<Metadata> {
  const t = getUiStrings(await getLocale());
  return { title: t.privacy.title };
}

export default async function PrivacyPage() {
  const t = getUiStrings(await getLocale());
  const { email } = await getSiteSettings();

  return (
    <>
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
    </>
  );
}
