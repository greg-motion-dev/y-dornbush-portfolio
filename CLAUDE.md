# CLAUDE.md: Portfolio site for Yaniv Dornbush

This file briefs Claude Code on Yaniv Dornbush's portfolio site. Greg Telakis builds the site; Yaniv owns the content and edits it himself after launch. TypeScript and accessibility rules are in section 10. Greg's other engineering rules (code style, SSR patterns, definition of done) apply as Greg defines them in his setup; this file covers what is specific to this project.

Private, client-sensitive notes (open questions for Yaniv, decisions still pending) live in `CLAUDE.local.md`, which is gitignored. Read it when present; never copy its contents into committed files.

Stack: Next.js, TypeScript, Sanity as CMS, hosted on Vercel unless Greg decides otherwise.

---

## 1. Who Yaniv is

- Freelance journalist and content writer, writing in Hebrew and English.
- Writes mainly for Haaretz and TheMarker, including special supplements and sponsored content. Earlier roles at Walla! NEWS.
- Eurovision specialist: media commentator on radio and TV, and writes about the contest.
- Also writes studio interview scripts, podcast scripts and expert columns.
- Location shown on the site: Berlin.
- Native Hebrew, native-level English.

## 2. Purpose of the site

- A public portfolio that shows editors, outlets and commercial clients what Yaniv writes, by topic and by format, and makes it easy to contact him.
- One of its goals is to help him win additional outlets and clients, so it must be public and indexed by search engines.
- Not a blog. He adds published pieces as they come out; no posting schedule.

**Do not copy from Greg's portfolio:** the noindex rule, the dark-only 3D visual identity, the discipline shapes and colours, the hero portrait-on-yellow. Yaniv needs a clean, calm editorial design where headlines and outlets do the work, with excellent Hebrew typography.

## 3. Domains and languages

- Two domains: `yanivdr.com` (English) and `dornbush.co.il` (Hebrew). Check that the `.co.il` registration is active before wiring DNS.
- One site, two languages, not two sites. Content is entered once in Sanity.
- `dornbush.co.il` lands on the Hebrew version; `yanivdr.com` lands on the English version; a visible language switch on every page.
- Hebrew is right-to-left: use `dir="rtl"` and `lang="he"` on the Hebrew version, logical CSS properties (start/end, not left/right), and a typeface with proper Hebrew support. Mixed Hebrew and Latin text (outlet names, acronyms) must render correctly. Test with real Hebrew article titles before launch.
- Never auto-translate article titles. A Hebrew piece keeps its Hebrew title on both versions; an optional English one-line summary can appear on the English version.
- His English-language bylines are collected on Muck Rack: `https://muckrack.com/yaniv-dornbush/articles`. Link to it from the English version; whether to also import those pieces is TO BE DECIDED.

## 4. CMS: Sanity

Sanity fits this setup: Greg defines schemas in code, Yaniv edits in Sanity Studio with no code and no git, and the content is structured (every piece has the same fields). Keep the Studio minimal so Yaniv can add a piece in a few minutes without a manual. No extra plugins at launch.

Considered and not chosen: Payload (good, but self-hosting adds maintenance), Contentful (costly and built for teams), Notion as CMS (loose structure), Markdown in the repo (every new piece would need a developer).

## 5. Content model

**Critical:** many pieces appeared in printed supplements and have no web page, and sponsored pieces are sometimes removed from the outlet's site over time. An external link alone is not enough. Every piece must support an uploaded PDF or image of the printed page, and the site must display it (for example a viewer or a downloadable PDF).

`piece` (main document type):
- `title` (required, original language, as published)
- `outlet` (required, reference: Haaretz, TheMarker, Walla, etc.)
- `section` (optional: supplement or section name, as published)
- `publishedAt` (required, date)
- `language` (required: `he` or `en`)
- `topics` (required, one or more references to `topic`)
- `format` (required, reference to `format`)
- `slug` (required, Latin; see section 11)
- `summaryHe`, `summaryEn` (optional, one or two sentences written by Yaniv, each shown on its own language version)
- `externalUrl` (optional)
- `printFile` (optional: PDF or image of the printed page)
- Validation: at least one of `externalUrl` or `printFile` must be filled.
- `isSponsored` (boolean); how it is shown on the site is TO BE DECIDED.
- `visibility`: `public` or `unlisted` (unlisted pieces stay out of listings and sitemap but keep their URL)
- `featured` (boolean, for the home page)
- `image` (optional)

`topic` and `format` are editable lists in Sanity, so Yaniv can add or rename categories without a developer.

`appearance` (media commentary, for Eurovision and other topics): `show`, `outlet`, `date`, `url`, `topic`. Link out to recordings; do not embed third-party players at launch.

## 6. Categories

Confirmed by Yaniv (2026-12-25), with Hebrew names as entered in Sanity. Sponsored content is "תוכן שיווקי" in Hebrew. Outlet names: Haaretz / הארץ, TheMarker (Latin letters on both versions), Walla / וואלה.

**Topics:**
1. Health and medicine
2. Real estate, architecture and urban renewal
3. Finance, investment and insurance
4. Law
5. Technology and hi-tech
6. Energy and infrastructure
7. Eurovision and culture

**Formats:**
1. Journalistic features
2. Sponsored content
3. Expert columns
4. Studio scripts (video)
5. Podcast scripts
6. Media commentary (radio and TV appearances)

Rules:
- Topic is the main filter on the Work page; format is a second filter.
- Do not publish an empty category page. A topic or format with fewer than three pieces at launch stays out of the filters until it grows.
- Eurovision may get its own featured section (pieces plus media appearances); TO BE DECIDED. Otherwise it is a normal topic.

## 7. Sections

- **Home:** name, one line on what he does, a few featured pieces, links to Work and Contact.
- **Work:** all public pieces, newest first, filterable by topic and format. Each card: title, outlet, date, topic, format, and a link out or a view of the printed page.
- **Eurovision:** featured section, if confirmed.
- **About:** short bio, outlets, languages, location. TO BE PROVIDED.
- **Contact:** email as a `mailto:` link, LinkedIn (`https://www.linkedin.com/in/yanivdornbush`), Muck Rack. No contact form at launch.

## 8. Content rules

- Never invent pieces, outlets, dates, clients, quotes or outcomes. If data is missing, use "TO BE PROVIDED" and list the missing fields.
- Only published work appears on the site. No in-progress assignments, deadlines or client correspondence.
- All copy lives in Sanity or in typed constants for UI strings, one source of truth.
- Plan before code, small reviewable diffs, ask rather than assume, no new dependencies without saying what, why and the bundle impact.
- Greg runs git himself: do not commit or push unless he asks for that specific commit or push.

## 9. Privacy

- Published contact: `yanivdr@gmail.com` only, plus LinkedIn and Muck Rack. No phone number and no postal address anywhere on the site.
- No tracking at launch: no analytics, no cookies, no third-party embeds. If simple visitor stats are wanted later, propose a cookieless option first.
- Legal pages: a short privacy policy in Hebrew and English. Whether a German Impressum is required is TO BE CHECKED; do not publish any address until this is decided.

## 10. Engineering rules

### TypeScript

- `strict: true` in `tsconfig.json`, plus `noUncheckedIndexedAccess`.
- No `any`. Use `unknown` and narrow it. No `@ts-ignore`; if a suppression is truly unavoidable, use `@ts-expect-error` with a comment saying why.
- Avoid non-null assertions (`!`). Handle the missing case instead.
- Sanity document and query result types are generated from the schemas with Sanity TypeGen (part of the Sanity CLI). Never hand-write types that duplicate a schema.
- Treat data from outside the code (CMS, URL params) as untrusted: check optional fields before rendering them.
- UI strings are typed per locale (for example `Record<Locale, …>`), so a missing Hebrew or English string is a type error, not a blank on the page.
- A change is not done until `tsc --noEmit` and the linter pass with zero errors.

### Accessibility

- Target WCAG 2.2 AA on both language versions.
- Semantic HTML first: landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, headings in order, each piece as an `article`, dates in `<time datetime>`. ARIA only where HTML has no equivalent.
- Language and direction: `lang` and `dir` on `<html>`, and on any element whose language differs from the page. A Hebrew title on the English version gets `lang="he" dir="rtl"`. Use `<bdi>` or `dir="auto"` where Hebrew and Latin text mix, so screen readers pronounce it correctly and punctuation lands in the right place.
- Language switch: a real link labelled in the target language ("English", "עברית") with matching `lang` and `hreflang` attributes.
- Keyboard: everything works without a mouse, with a visible focus style and a skip link to the main content. The print-page viewer traps focus while open, closes on Escape and returns focus to the button that opened it.
- Contrast: at least 4.5:1 for body text, 3:1 for large text and interface elements.
- Images: meaningful `alt` text; decorative images use `alt=""`. A print-page scan is labelled with the piece's title, outlet and date, and always comes with a link to the full PDF or image.
- Filters on the Work page use real buttons or checkboxes that expose their selected state, and announce the updated result count with a polite live region.
- Links say where they go. Avoid opening new tabs; if one is needed, say so in the link text.
- Respect `prefers-reduced-motion`. Text must stay usable when zoomed to 200%.
- Before launch, test both versions with the keyboard alone and with VoiceOver in Hebrew and English. Any automated checker (for example axe) is a new dependency and goes through the dependency rule in section 8.

## 11. Technical decisions

- **Package manager:** npm.
- **Styling:** CSS Modules plus CSS custom properties. No CSS framework. Logical properties only (`inline`/`block`, `start`/`end`).
- **Design:** a newspaper nameplate over an index of headlines. Frank Ruhl Libre for headlines, Assistant for everything else, both through `next/font` (self-hosted, no request to Google from visitors). Colours, type sizes, spacing and the shared side column are tokens in `app/globals.css`; never write a literal colour or font elsewhere, except in `og.png/route.tsx`, which can't read CSS variables. Dark mode follows the system setting by redefining the colour tokens. Metadata is laid out in columns and lists, not joined with "·".
- **Languages and domains:** no i18n library. Locales are `he` and `en`, under `app/[locale]/`. `proxy.ts` maps the domain to the locale on the Vercel production deployment (clean URLs, no prefix); everywhere else URLs carry a `/he` or `/en` prefix. Build every internal link with `localeHref()` and cross-language links with `localeBase()` from `lib/i18n/config.ts`.
- **UI strings:** typed per locale in `lib/i18n/strings.ts`.
- **Slugs:** each piece has a required Latin slug that Yaniv types; the Studio pre-fills a suggestion from the outlet and date (for example `themarker-2025-03`).
- **Unlisted pieces:** left out of listings and the sitemap, and marked `noindex`.
- **Sanity:** project `yfehih9m`, in Yaniv's own Sanity organization. Two private datasets: `production` (real content only) and `development` (SAMPLE content from `studio/seed/samples.ts`; never seed production). The Studio is its own package in `studio/`; types are generated into `sanity.types.ts` with `npm run typegen` in `studio/`.
- **Reading content:** `lib/sanity/client.ts` with `@sanity/client` (server only) and a read token with the `viewer-published` role, so drafts never reach the site. Every read is a `"use cache"` function tagged `sanity`. Next.js keeps those cached results across builds, so new content needs `revalidateTag("sanity")` (the publish webhook), not just a redeploy. Locally, `rm -rf .next` forces fresh content.
- **Print scans:** an image scan opens in `components/PrintViewer.tsx`, a native modal `<dialog>` (focus stays inside, Escape closes, focus returns to the opener). PDFs open in the browser's own PDF viewer via a plain link. `printFile` is a file field, so scans load at full size with no resizing.
- **Site settings:** Yaniv's name in both languages, tagline, bio, location, portrait and contact links live in the `siteSettings` document in Sanity, not in code. The header name and page titles come from it too; the build fails if the name or email is missing. Empty tagline, bio or location show "TO BE PROVIDED".
- **Publish webhook:** `app/api/revalidate/route.ts` checks Sanity's `sanity-webhook-signature` against `SANITY_REVALIDATE_SECRET` (`lib/webhook-signature.ts`, Node crypto, no dependency), then calls `revalidateTag("sanity", { expire: 0 })`. The webhook in Sanity is created at launch (step 8), on publish of any document.
- **Search engines:** canonical and hreflang links always use the real domains (`lib/seo.ts`). Each domain serves its own `/robots.txt` and `/sitemap.xml` from `app/[locale]/`, which `proxy.ts` rewrites to. Outside the Vercel production deployment, robots.txt disallows everything and every page is `noindex`. Structured data: `Person` on Home and About, `Article` on piece pages, built only from fields in Sanity. The link preview image is `/og.png` per language (`app/[locale]/og.png/route.tsx`): the name only, because the renderer has no right-to-left support and the Hebrew is reversed by hand.
- **Privacy policy:** `/privacy`, linked from the footer. Its text is typed per locale in `lib/i18n/strings.ts`; update it whenever hosting, the CDN or tracking changes.
