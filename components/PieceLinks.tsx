import type { WorkStrings } from "@/lib/i18n/strings";
import type { PieceCardData } from "@/lib/work";
import styles from "./PieceCard.module.css";

/** Link out to the outlet and/or to the print scan. Same tab, per CLAUDE.md. */
export function PieceLinks({
  piece,
  t,
}: {
  piece: Pick<PieceCardData, "externalUrl" | "print" | "outlet">;
  t: WorkStrings;
}) {
  if (!piece.externalUrl && !piece.print) return null;
  const [before = "", after = ""] = t.readOn.split("{outlet}");

  return (
    <ul className={styles.links}>
      {piece.externalUrl && (
        <li>
          <a href={piece.externalUrl}>
            {before}
            <bdi>{piece.outlet}</bdi>
            {after}
          </a>
        </li>
      )}
      {piece.print && (
        <li>
          <a href={piece.print.url}>{piece.print.isPdf ? t.printPdf : t.printImage}</a>
        </li>
      )}
    </ul>
  );
}
