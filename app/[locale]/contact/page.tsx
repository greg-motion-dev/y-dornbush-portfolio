import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n/current";
import { getUiStrings } from "@/lib/i18n/strings";
import { pageMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/sanity/client";
import { safeUrl } from "@/lib/safe-url";
import styles from "../pages.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getUiStrings(locale);
  const settings = await getSiteSettings();
  return pageMetadata({
    locale,
    path: "/contact",
    siteName: locale === "he" ? settings.nameHe : settings.nameEn,
    title: t.nav.contact,
  });
}

export default async function ContactPage() {
  const t = getUiStrings(await getLocale());
  const settings = await getSiteSettings();
  const linkedin = safeUrl(settings.linkedinUrl);
  const muckRack = safeUrl(settings.muckRackUrl);

  return (
    <>
      <h1>{t.nav.contact}</h1>
      <p className={styles.email}>
        <a href={`mailto:${settings.email}`} aria-label={`${t.contact.email}: ${settings.email}`}>
          <bdi>{settings.email}</bdi>
        </a>
      </p>
      <ul className={styles.profiles}>
        {linkedin && (
          <li>
            <a href={linkedin}>{t.contact.linkedin}</a>
          </li>
        )}
        {muckRack && (
          <li>
            <a href={muckRack}>{t.contact.muckRack}</a>
          </li>
        )}
      </ul>
    </>
  );
}
