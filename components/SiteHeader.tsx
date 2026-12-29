import Link from "next/link";
import {
  localeBase,
  localeHref,
  otherLocale,
  type Locale,
} from "@/lib/i18n/config";
import { getUiStrings } from "@/lib/i18n/strings";
import { LanguageSwitch } from "./LanguageSwitch";
import { NavLink } from "./NavLink";
import styles from "./SiteHeader.module.css";

export function SiteHeader({ locale, name }: { locale: Locale; name: string }) {
  const t = getUiStrings(locale);
  const target = otherLocale(locale);

  return (
    <header className={styles.header}>
      <Link className={styles.name} href={localeHref(locale, "/")}>
        {name}
      </Link>
      <nav aria-label={t.nav.label}>
        <ul className={styles.list}>
          <li>
            <NavLink href={localeHref(locale, "/work")}>{t.nav.work}</NavLink>
          </li>
          <li>
            <NavLink href={localeHref(locale, "/about")}>{t.nav.about}</NavLink>
          </li>
          <li>
            <NavLink href={localeHref(locale, "/contact")}>
              {t.nav.contact}
            </NavLink>
          </li>
        </ul>
      </nav>
      <LanguageSwitch
        base={localeBase(target)}
        locale={target}
        label={getUiStrings(target).languageName}
      />
    </header>
  );
}
