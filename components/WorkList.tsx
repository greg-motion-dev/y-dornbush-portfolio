"use client";

import { useSearchParams } from "next/navigation";
import type { WorkStrings } from "@/lib/i18n/strings";
import type { Category, PieceCardData } from "@/lib/work";
import { PieceCard } from "./PieceCard";
import styles from "./WorkList.module.css";

type Props = {
  pieces: PieceCardData[];
  topics: Category[];
  formats: Category[];
  t: WorkStrings;
};

/** Reads ?topic= and ?format= from the URL. Render inside <Suspense>. */
export function WorkList(props: Props) {
  const params = useSearchParams();
  return <WorkView {...props} topic={params.get("topic")} format={params.get("format")} />;
}

/**
 * The list with its filters. Also the Suspense fallback (topic and format
 * null), so the prerendered HTML lists every piece, even without JavaScript.
 */
export function WorkView({
  pieces,
  topics,
  formats,
  t,
  topic,
  format,
}: Props & { topic: string | null; format: string | null }) {
  // URL params are untrusted: only values that are real filter options count.
  const activeTopic = topics.some((c) => c.slug === topic) ? topic : null;
  const activeFormat = formats.some((c) => c.slug === format) ? format : null;

  const shown = pieces.filter(
    (p) =>
      (!activeTopic || p.topics.some((c) => c.slug === activeTopic)) &&
      (!activeFormat || p.format?.slug === activeFormat),
  );

  function select(key: "topic" | "format", value: string | null) {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    const query = next.toString();
    // Next.js keeps useSearchParams in sync with the native History API.
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  }

  if (pieces.length === 0) return <p>{t.empty}</p>;

  const count = (shown.length === 1 ? t.resultCount.one : t.resultCount.other).replace(
    "{count}",
    String(shown.length),
  );

  return (
    <>
      {(topics.length > 0 || formats.length > 0) && (
        <form className={styles.filters} aria-label={t.filtersLabel} onSubmit={(e) => e.preventDefault()}>
          <FilterGroup
            name="topic"
            legend={t.topicLegend}
            allLabel={t.allTopics}
            options={topics}
            active={activeTopic}
            onSelect={(v) => select("topic", v)}
          />
          <FilterGroup
            name="format"
            legend={t.formatLegend}
            allLabel={t.allFormats}
            options={formats}
            active={activeFormat}
            onSelect={(v) => select("format", v)}
          />
        </form>
      )}

      <p className={styles.count} aria-live="polite">
        {shown.length > 0 ? count : t.noResults}
      </p>

      <ul className={styles.list}>
        {shown.map((piece) => (
          <li key={piece.id}>
            <PieceCard piece={piece} t={t} />
          </li>
        ))}
      </ul>
    </>
  );
}

/** One single-choice filter: native radios give state, keyboard and labels for free. */
function FilterGroup({
  name,
  legend,
  allLabel,
  options,
  active,
  onSelect,
}: {
  name: string;
  legend: string;
  allLabel: string;
  options: Category[];
  active: string | null;
  onSelect: (value: string | null) => void;
}) {
  if (options.length === 0) return null;
  return (
    <fieldset className={styles.group}>
      <legend>{legend}</legend>
      <div className={styles.options}>
        <label>
          <input type="radio" name={name} checked={active === null} onChange={() => onSelect(null)} />
          {allLabel}
        </label>
        {options.map((option) => (
          <label key={option.slug}>
            <input
              type="radio"
              name={name}
              value={option.slug}
              checked={active === option.slug}
              onChange={() => onSelect(option.slug)}
            />
            {option.name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
