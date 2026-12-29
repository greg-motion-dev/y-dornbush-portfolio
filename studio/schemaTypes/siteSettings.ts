import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({
      name: "nameHe",
      title: "Your name in Hebrew",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "nameEn",
      title: "Your name in English",
      type: "string",
      initialValue: "Yaniv Dornbush",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "taglineHe",
      title: "One line on what you do, in Hebrew",
      type: "string",
      description: "Shown on the home page.",
    }),
    defineField({
      name: "taglineEn",
      title: "One line on what you do, in English",
      type: "string",
      description: "Shown on the home page.",
    }),
    defineField({ name: "bioHe", title: "Bio in Hebrew", type: "text", rows: 5 }),
    defineField({ name: "bioEn", title: "Bio in English", type: "text", rows: 5 }),
    defineField({ name: "locationHe", title: "Location in Hebrew", type: "string" }),
    defineField({
      name: "locationEn",
      title: "Location in English",
      type: "string",
      initialValue: "Berlin",
    }),
    defineField({
      name: "portrait",
      title: "Portrait",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      description: "The only contact address shown on the site.",
      initialValue: "yanivdr@gmail.com",
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "linkedinUrl",
      title: "LinkedIn",
      type: "url",
      initialValue: "https://www.linkedin.com/in/yanivdornbush",
    }),
    defineField({
      name: "muckRackUrl",
      title: "Muck Rack",
      type: "url",
      initialValue: "https://muckrack.com/yaniv-dornbush/articles",
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
