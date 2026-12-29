import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkList, WorkView } from "@/components/WorkList";
import { getLocale } from "@/lib/i18n/current";
import { getUiStrings } from "@/lib/i18n/strings";
import { getFilters, getWorkPieces } from "@/lib/sanity/client";
import { toCard, toFilterOptions } from "@/lib/work";

export async function generateMetadata(): Promise<Metadata> {
  const t = getUiStrings(await getLocale());
  return { title: t.nav.work };
}

export default async function WorkPage() {
  const locale = await getLocale();
  const t = getUiStrings(locale);
  const [results, filters] = await Promise.all([getWorkPieces(), getFilters()]);

  const props = {
    pieces: results.flatMap((piece) => toCard(piece, locale) ?? []),
    topics: toFilterOptions(filters.topics, locale),
    formats: toFilterOptions(filters.formats, locale),
    t: t.work,
  };

  return (
    <>
      <h1>{t.nav.work}</h1>
      <Suspense fallback={<WorkView {...props} topic={null} format={null} />}>
        <WorkList {...props} />
      </Suspense>
    </>
  );
}
