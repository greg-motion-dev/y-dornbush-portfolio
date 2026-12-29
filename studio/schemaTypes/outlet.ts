import { defineField, defineType } from "sanity";

export const outlet = defineType({
  name: "outlet",
  title: "Outlet",
  type: "document",
  description: "A publication, station or channel, e.g. Haaretz or Radio 103.",
  fields: [
    defineField({
      name: "nameHe",
      title: "Name in Hebrew",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "nameEn",
      title: "Name in English",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "Website",
      type: "url",
    }),
  ],
  preview: { select: { title: "nameEn", subtitle: "nameHe" } },
});
