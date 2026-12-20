# Yaniv Dornbush: portfolio site

A bilingual portfolio for Yaniv Dornbush, a freelance journalist and content writer working in Hebrew and English. It shows his published work by topic and format, and makes it easy for editors and clients to get in touch.

- Hebrew (right-to-left): `dornbush.co.il`
- English: `yanivdr.com`

One site, two languages. Content is entered once in Sanity and shown on both domains.

**Status:** planning. No application code yet.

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
