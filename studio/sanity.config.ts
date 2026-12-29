import { defineConfig } from "sanity";
import { structureTool, type StructureResolver } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";

const SETTINGS_ID = "siteSettings";

/** Site settings is a single document; everything else is a list. */
const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.documentTypeListItem("piece").title("Pieces"),
      S.documentTypeListItem("appearance").title("Media appearances"),
      S.divider(),
      S.documentTypeListItem("outlet").title("Outlets"),
      S.documentTypeListItem("topic").title("Topics"),
      S.documentTypeListItem("format").title("Formats"),
      S.divider(),
      S.listItem()
        .title("Site settings")
        .id(SETTINGS_ID)
        .child(S.document().schemaType(SETTINGS_ID).documentId(SETTINGS_ID)),
    ]);

const dataset = process.env.SANITY_STUDIO_DATASET ?? "production";

export default defineConfig({
  name: "default",
  title: dataset === "production" ? "Yaniv Dornbush" : `Yaniv Dornbush (${dataset})`,
  projectId: "yfehih9m",
  dataset,
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    // No "New site settings" button: there is exactly one.
    templates: (templates) => templates.filter((t) => t.schemaType !== SETTINGS_ID),
  },
  document: {
    actions: (actions, { schemaType }) =>
      schemaType === SETTINGS_ID
        ? actions.filter((a) => a.action !== "duplicate" && a.action !== "delete")
        : actions,
  },
});
