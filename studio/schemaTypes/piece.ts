import { defineField, defineType, type SlugSourceFn } from "sanity";

/** Latin lowercase words joined by hyphens, e.g. themarker-2025-03. */
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Suggests a slug from the outlet's English name and the publication month. */
const suggestSlug: SlugSourceFn = async (document, context) => {
  const doc = document as { outlet?: { _ref?: string }; publishedAt?: string };
  const ref = doc.outlet?._ref;
  const name = ref
    ? await context
        .getClient({ apiVersion: "2025-01-01" })
        .fetch<string | null>(`*[_id == $ref][0].nameEn`, { ref })
    : null;
  const month = doc.publishedAt?.slice(0, 7) ?? "";
  return [name ?? "", month].filter(Boolean).join(" ");
};

export const piece = defineType({
  name: "piece",
  title: "Piece",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Exactly as published, in the original language. Never translated.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "outlet",
      title: "Outlet",
      type: "reference",
      to: [{ type: "outlet" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "section",
      title: "Section or supplement",
      type: "string",
      description: "As published, e.g. the supplement's name. Optional.",
    }),
    defineField({
      name: "publishedAt",
      title: "Publication date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      description:
        'The end of the page\'s address, in Latin letters: e.g. "themarker-2025-03". Click Generate for a suggestion, then add a word if two pieces share it.',
      options: {
        source: suggestSlug,
        slugify: (input) =>
          input
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "")
            .slice(0, 96),
      },
      validation: (rule) =>
        rule.required().custom((slug) =>
          !slug?.current || SLUG_PATTERN.test(slug.current)
            ? true
            : "Use lowercase Latin letters, numbers and hyphens only.",
        ),
    }),
    defineField({
      name: "language",
      title: "Language of the piece",
      type: "string",
      options: {
        list: [
          { title: "Hebrew", value: "he" },
          { title: "English", value: "en" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "he",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "topics",
      title: "Topics",
      type: "array",
      of: [{ type: "reference", to: [{ type: "topic" }] }],
      validation: (rule) => rule.required().min(1).unique(),
    }),
    defineField({
      name: "format",
      title: "Format",
      type: "reference",
      to: [{ type: "format" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summaryHe",
      title: "Summary in Hebrew",
      type: "text",
      rows: 3,
      description: "One or two sentences, shown on the Hebrew site. Optional.",
    }),
    defineField({
      name: "summaryEn",
      title: "Summary in English",
      type: "text",
      rows: 3,
      description: "One or two sentences, shown on the English site. Optional.",
    }),
    defineField({
      name: "externalUrl",
      title: "Link to the piece",
      type: "url",
      description: "On the outlet's website. Add this, a print scan, or both.",
    }),
    defineField({
      name: "printFile",
      title: "Print scan",
      type: "file",
      description:
        "PDF or image of the printed page. Use it when there's no web version, or the web version may be taken down.",
      options: { accept: "application/pdf,image/*" },
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Image description",
          type: "string",
          description: "What the image shows, for people who can't see it.",
          validation: (rule) =>
            rule.custom((alt, context) => {
              const parent = context.parent as { asset?: unknown } | undefined;
              return parent?.asset && !alt ? "Describe the image." : true;
            }),
        }),
      ],
    }),
    defineField({
      name: "isSponsored",
      title: "Sponsored content",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "featured",
      title: "Show on the home page",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "visibility",
      title: "Visibility",
      type: "string",
      options: {
        list: [
          { title: "Public: listed on the site", value: "public" },
          { title: "Unlisted: only people with the link can see it", value: "unlisted" },
        ],
        layout: "radio",
      },
      initialValue: "public",
      validation: (rule) => rule.required(),
    }),
  ],
  validation: (rule) =>
    rule.custom((doc) => {
      const piece = doc as { externalUrl?: string; printFile?: { asset?: unknown } } | undefined;
      return piece?.externalUrl || piece?.printFile?.asset
        ? true
        : "Add a link to the piece, a print scan, or both.";
    }),
  orderings: [
    {
      title: "Publication date, newest first",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      outlet: "outlet.nameEn",
      date: "publishedAt",
      visibility: "visibility",
      media: "image",
    },
    prepare: ({ title, outlet, date, visibility, media }) => ({
      title,
      subtitle: [outlet, date, visibility === "unlisted" ? "unlisted" : null]
        .filter(Boolean)
        .join(" · "),
      media,
    }),
  },
});
