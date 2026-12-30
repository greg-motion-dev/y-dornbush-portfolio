import type { Category } from "@/lib/work";
import styles from "./PieceCard.module.css";

/** Topics and format as a plain list. */
export function Categories({ items }: { items: Category[] }) {
  if (items.length === 0) return null;
  return (
    <ul className={styles.categories}>
      {items.map((c) => (
        <li key={c.slug}>{c.name}</li>
      ))}
    </ul>
  );
}
