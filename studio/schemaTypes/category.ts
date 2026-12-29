import { defineField, defineType } from "sanity";

/** Topic and format share one shape: a bilingual name, a slug and a sort order. */
function category(name: "topic" | "format", title: string, description: string) {
  return defineType({
    name,
    title,
    type: "document",
    description,
    fields: [
      defineField({
        name: "titleHe",
        title: "Name in Hebrew",
        type: "string",
        validation: (rule) => rule.required(),
      }),
      defineField({
        name: "titleEn",
        title: "Name in English",
        type: "string",
        validation: (rule) => rule.required(),
      }),
      defineField({
        name: "slug",
        title: "Slug",
        type: "slug",
        description: "Used in filter links, e.g. ?topic=health. Lowercase Latin letters and hyphens.",
        options: { source: "titleEn" },
        validation: (rule) => rule.required(),
      }),
      defineField({
        name: "order",
        title: "Order",
        type: "number",
        description: "Lower numbers come first in the filters.",
        initialValue: 100,
      }),
    ],
    orderings: [
      { title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] },
    ],
    preview: { select: { title: "titleEn", subtitle: "titleHe" } },
  });
}

export const topic = category("topic", "Topic", "What a piece is about, e.g. Health and medicine.");
export const format = category("format", "Format", "What kind of piece it is, e.g. Expert column.");
