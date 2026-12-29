import Link from "next/link";
import { localeDirection } from "@/lib/i18n/config";
import type { WorkStrings } from "@/lib/i18n/strings";
import type { PieceCardData } from "@/lib/work";
import { PieceLinks } from "./PieceLinks";
import styles from "./PieceCard.module.css";

export function PieceCard({ piece, t }: { piece: PieceCardData; t: WorkStrings }) {
  return (
    <article className={styles.card}>
      <h2 className={styles.title} lang={piece.lang} dir={localeDirection[piece.lang]}>
        <Link href={piece.href}>{piece.title}</Link>
      </h2>
      <p className={styles.meta}>
        <bdi>{piece.outlet}</bdi> · <time dateTime={piece.date}>{piece.dateLabel}</time>
      </p>
      {piece.summary && <p className={styles.summary}>{piece.summary}</p>}
      <p className={styles.categories}>
        {[...piece.topics, ...(piece.format ? [piece.format] : [])].map((c) => c.name).join(" · ")}
      </p>
      <PieceLinks piece={piece} t={t} />
    </article>
  );
}
