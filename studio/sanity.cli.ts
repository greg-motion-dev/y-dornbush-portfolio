import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: "yfehih9m",
    dataset: process.env.SANITY_STUDIO_DATASET ?? "production",
  },
  typegen: {
    // Queries in the Next.js app; types go to the repo root for the app to import.
    path: ["../app/**/*.{ts,tsx}", "../components/**/*.{ts,tsx}", "../lib/**/*.ts"],
    schema: "./schema.json",
    generates: "../sanity.types.ts",
  },
});
