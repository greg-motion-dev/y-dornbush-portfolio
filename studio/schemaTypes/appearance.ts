import { defineField, defineType } from "sanity";

export const appearance = defineType({
  name: "appearance",
  title: "Media appearance",
  type: "document",
  description: "Radio or TV commentary.",
  fields: [
    defineField({
      name: "show",
      title: "Show",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "outlet",
      title: "Station or channel",
      type: "reference",
      to: [{ type: "outlet" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "Link to the recording",
      type: "url",
      description: "Optional. The site links out to it; it doesn't embed players.",
    }),
    defineField({
      name: "topic",
      title: "Topic",
      type: "reference",
      to: [{ type: "topic" }],
    }),
  ],
  orderings: [
    { title: "Date, newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] },
  ],
  preview: {
    select: { title: "show", outlet: "outlet.nameEn", date: "date" },
    prepare: ({ title, outlet, date }) => ({
      title,
      subtitle: [outlet, date].filter(Boolean).join(" · "),
    }),
  },
});
