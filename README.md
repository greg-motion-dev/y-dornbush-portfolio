# Yaniv Dornbush: portfolio site

A bilingual portfolio for Yaniv Dornbush, a freelance journalist and content writer working in Hebrew and English. It shows his published work by topic and format, and makes it easy for editors and clients to get in touch.

- Hebrew (right-to-left): `dornbush.co.il`
- English: `yanivdr.com`

One site, two languages. Content is entered once in Sanity and shown on both domains.

**Status:** in development. Domain routing, the Sanity Studio, the Work and piece pages with filters, the print-scan viewer, the Home, About, Contact and privacy pages, search-engine setup, the publish webhook and the visual design are in place; deployment comes next.

## Running it locally

```bash
npm install
cp .env.example .env.local   # then add the Sanity read token
npm run dev
```

Open http://localhost:3002/en or http://localhost:3002/he. Locally, URLs carry a `/en` or `/he` prefix; in production each language has its own domain.

Before committing: `npm run typecheck`, `npm run lint`, and the self-checks `node lib/safe-url.test.mjs` and `node lib/webhook-signature.test.mjs`.

### Sanity Studio

The Studio is a separate package in `studio/`:

```bash
cd studio
npm install
npm run dev           # real content (production dataset), http://localhost:3333
npm run dev:samples   # sample content (development dataset)
npm run seed:samples  # (re)create the sample content in the development dataset
npm run typegen       # regenerate ../sanity.types.ts after changing a schema
```

## Stack

- [Next.js](https://nextjs.org) with TypeScript
- [Sanity](https://www.sanity.io) as the CMS, so Yaniv can add pieces himself without code or git
- [Vercel](https://vercel.com) for hosting

## Built with Claude Code

This site is built by [Greg Telakis](https://github.com/greg-motion-dev) with [Claude Code](https://claude.com/claude-code) as a pair-programming partner.

[`CLAUDE.md`](./CLAUDE.md) is the project brief Claude Code works from. It sets the rules for the work:

- **Content integrity:** never invent pieces, outlets, dates or quotes. Missing data is marked "TO BE PROVIDED".
- **Bilingual and right-to-left from the start:** `dir="rtl"` and `lang="he"`, logical CSS properties, and article titles that are never auto-translated.
- **Privacy by default:** no analytics, no cookies, no third-party embeds, and no phone number or address on the site.
- **Print archive:** every piece can carry a scan of the printed page, because supplements and sponsored pieces often have no lasting web page.
- **How we work:** plan before code, small reviewable diffs, and no new dependency without stating what it is, why it's needed and its bundle cost.
- **Human in charge of git:** Greg reviews every change and makes the commits and pushes himself.

Client-sensitive notes are kept in a local, gitignored file and are not part of this repository.
