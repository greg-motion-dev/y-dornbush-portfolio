import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n/current";
import { getUiStrings } from "@/lib/i18n/strings";
import { getOutlets, getSiteSettings } from "@/lib/sanity/client";
import { safeUrl } from "@/lib/safe-url";

export async function generateMetadata(): Promise<Metadata> {
  const t = getUiStrings(await getLocale());
  return { title: t.nav.about };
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
      <h1>{t.nav.about}</h1>
      {portraitUrl && settings.portrait?.width && settings.portrait.height && (
        // shortcut: one 640px size, hotspot ignored; add srcset in the design step if needed.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`${portraitUrl}?w=640&fit=max&auto=format`}
          width={640}
          height={Math.round((640 * settings.portrait.height) / settings.portrait.width)}
          alt={he ? settings.nameHe : settings.nameEn}
        />
      )}
      {(bio || t.toBeProvided).split(/\n\s*\n/).map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
      <dl>
        <dt>{t.about.location}</dt>
        <dd>{location || t.toBeProvided}</dd>
        <dt>{t.about.languages}</dt>
        <dd>{t.about.languageList}</dd>
        {outletNames.length > 0 && (
          <>
            <dt>{t.about.outlets}</dt>
            <dd>
              {outletNames.map((name, i) => (
                <span key={name}>
                  {i > 0 && " · "}
                  <bdi>{name}</bdi>
                </span>
              ))}
            </dd>
          </>
        )}
      </dl>
    </>
  );
}
