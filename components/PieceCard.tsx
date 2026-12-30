import Link from "next/link";
import { localeDirection } from "@/lib/i18n/config";
import type { WorkStrings } from "@/lib/i18n/strings";
import type { PieceCardData } from "@/lib/work";
import { Categories } from "./Categories";
import { PieceLinks } from "./PieceLinks";
import styles from "./PieceCard.module.css";

export function PieceCard({
  piece,
  t,
  lead = false,
}: {
  piece: PieceCardData;
  t: WorkStrings;
  /** The home page's first piece, with a larger headline. */
  lead?: boolean;
}) {
  return (
    <article className={lead ? `${styles.card} ${styles.lead}` : styles.card}>
      <p className={styles.meta}>
        <bdi className={styles.outlet}>{piece.outlet}</bdi>
        <time dateTime={piece.date}>{piece.dateLabel}</time>
      </p>
      <div>
        <h2 className={styles.title} lang={piece.lang} dir={localeDirection[piece.lang]}>
          <Link href={piece.href}>{piece.title}</Link>
        </h2>
        {piece.summary && <p className={styles.summary}>{piece.summary}</p>}
        <Categories items={[...piece.topics, ...(piece.format ? [piece.format] : [])]} />
        <PieceLinks piece={piece} t={t} />
      </div>
    </article>
  );
}
