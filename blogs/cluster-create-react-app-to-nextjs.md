---
SEO Title: Move a Production CRA App to Next.js
Meta Description: Running a mature Create React App (CRA) site and struggling with broken social previews, routing debt, or weak SEO? Migrate cleanly to Next.js App Router.
Slug: create-react-app-to-nextjs
Primary Keyword: create react app to next.js
Secondary Keywords: cra to next.js migration, react helmet not working og tags, migrate cra for link previews
GEO Phrase: Our production site was built with Create React App and React Helmet previews fail. How should we migrate safely to Next.js?
Target Market: US / UK / Global
Niche Tag: Tech & Speed
Date: 2026-10-19
DateModified: 2026-12-25
Image: /blog-images/designing-b2b-websites-long-sales-cycles.webp
Image Alt: Move a Production CRA App to Next.js: practical breakdown of create react app to next.js
---

# Move a Production CRA App to Next.js

If your production site still runs on **Create React App (CRA)**, you already feel the limits: unmaintained build tooling, blank initial HTML shells, and **`react-helmet` meta tags ignored by LinkedIn, X, WhatsApp, and Slack** whenever someone shares a link.

Moving **Create React App to Next.js** turns a client-only bundle into server-rendered HTML with native metadata, proper Open Graph previews, and clean routing—without rewriting every UI component from scratch.

---

## Why CRA Breaks Social Previews & AI Search

Social link crawlers and most AI retrieval bots (`OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`) fetch the **raw initial HTTP response** and never execute React or `react-helmet`. On a CRA app, every single route returns the same generic `index.html` title and image.

| Capability | Create React App (CRA) | Next.js (App Router) |
| :--- | :--- | :--- |
| **Initial HTML sent** | Empty `<div id="root"></div>` | Full server-rendered / static HTML |
| **Social OG / X link previews** | Broken for dynamic pages | Native `generateMetadata` per route |
| **SEO & AI crawlability** | Relies on delayed JS rendering | Readable on byte one |
| **Active maintenance** | Deprecated | Actively maintained |

Check [Next.js's official migrating from CRA guide](https://nextjs.org/docs/app/guides/migrating/from-create-react-app) for exact config and env-var (`REACT_APP_` → `NEXT_PUBLIC_`) mappings.

---

## Clean Incremental Migration Path

1. **Separate marketing routes from authenticated app screens:** Public landing pages, pricing, and blogs benefit immediately from static/SSR rendering; dashboard routes can stay client-interactive behind `'use client'`.
2. **Swap `react-router-dom` routes to App Router folders:** Keep every existing public URL identical so zero `301` redirects are needed on launch day.
3. **Replace `react-helmet` with `generateMetadata`:** Output unique `<title>`, meta descriptions, canonicals, and `og:image` tags directly in `<head>`.
4. **Verify raw HTML before switching DNS:** Run `curl -s` on key pages and test my [Next.js domain migration checklist](/blog/nextjs-domain-migration-checklist) so CSR bugs never slip into production.


---

## Why CRA Hurts SEO & Social Sharing

Create React App (CRA) ships an almost empty `<div id="root"></div>` and relies on client-side JavaScript to paint content and swap `react-helmet` meta tags. X, LinkedIn, Slack, WhatsApp, and several AI crawlers **never execute that JavaScript**—so link previews fail and key copy can appear blank.

| Capability | Create React App (CSR) | Next.js App Router (SSR / SSG) |
| :--- | :--- | :--- |
| Initial HTML content | Empty root shell | Full semantic HTML + H1 + copy |
| Social OG / X cards | Broken with `react-helmet` | Built-in server-rendered `generateMetadata` |
| Image optimization | Manual | Automatic via `next/image` |
| Maintenance status | Deprecated ecosystem | Active industry standard |

## Low-Risk Migration Path

1. **Migrate routes incrementally:** Start with public marketing, service, and blog pages (where SEO and link previews matter most) while keeping authenticated app widgets client-side (`'use client'`).
2. **Move `react-helmet` tags into `metadata` / `generateMetadata`** so every crawler gets clean `<title>`, canonical, and Open Graph tags on first byte.
3. **Verify raw HTML** with `curl -s https://staging-url/page | head -n 60` before flipping production DNS.


---

## Handling CRA Environment Variables & Routing During the Switch

Two mechanical gotchas trip up almost every Create React App migration:

- **Env prefix rename:** CRA reads `REACT_APP_*`; Next.js exposes only `NEXT_PUBLIC_*` to the browser. Anything without that prefix stays strictly server-side—a helpful security improvement if secrets ever slipped into CRA builds.
- **Router replacement:** Replace `react-router-dom` `<Switch>`/`<Routes>` definitions with App Router folders (`app/about/page.jsx`, `app/blog/[slug]/page.jsx`) and swap `<Link to="...">` for Next.js `<Link href="...">`.
- **Static assets:** Move everything inside CRA's `public/` directory over cleanly and test `curl -sI` on your logo, favicon, and OG image URLs so social previews resolve immediately after DNS switch.

Keep complex authenticated widgets wrapped in `'use client'` during phase one so marketing SEO ships fast without rewriting your entire app state overnight.

---

## Frequently Asked Questions

### Do we need to rewrite all our React components to move from CRA to Next.js?
No. Most presentational components, CSS, and hooks move over cleanly. Only routing, env variables, data fetching, and metadata exports need updating.

### Will switching from CRA to Next.js fix broken LinkedIn/X preview cards?
Yes—because Next.js outputs page-specific `og:title`, `og:description`, and `og:image` tags directly inside server-rendered HTML where social scrapers can read them.

### Should we worry about accidental CSR after migrating?
Yes—keep SEO-critical copy out of `useEffect` fetches. See [why Google can't see Next.js CSR content](/blog/nextjs-csr-seo-problems).

---

Ready to retire an aging CRA frontend cleanly? Explore my [Next.js development service](/services/nextjs-development) or request a [free 48-hour migration audit](/free-audit).
