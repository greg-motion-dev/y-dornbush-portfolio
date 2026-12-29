import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n/current";
import { getUiStrings } from "@/lib/i18n/strings";
import { getSiteSettings } from "@/lib/sanity/client";
import { safeUrl } from "@/lib/safe-url";

export async function generateMetadata(): Promise<Metadata> {
  const t = getUiStrings(await getLocale());
  return { title: t.nav.contact };
}

export default async function ContactPage() {
  const t = getUiStrings(await getLocale());
  const settings = await getSiteSettings();
  const linkedin = safeUrl(settings.linkedinUrl);
  const muckRack = safeUrl(settings.muckRackUrl);

  return (
    <>
      <h1>{t.nav.contact}</h1>
      <ul>
        <li>
          {t.contact.email}:{" "}
          <a href={`mailto:${settings.email}`}>
            <bdi>{settings.email}</bdi>
          </a>
        </li>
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
