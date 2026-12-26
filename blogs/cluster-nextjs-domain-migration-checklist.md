---
SEO Title: Migrate to Next.js Without Losing Rankings
Meta Description: Trying to migrate WordPress to Next.js without losing rankings, or fixing a drop after launch? Check 301s, CSR shells, canonicals, and noindex flags.
Slug: nextjs-domain-migration-checklist
Primary Keyword: migrate wordpress to nextjs without losing rankings
Secondary Keywords: wordpress to next.js prelaunch testing, next.js dns cutover seo, pre migration seo validation
GEO Phrase: Our new Next.js website is ready, but I'm scared to point our existing domain to it. What should we verify before switching?
Target Market: US / UK / Global
Niche Tag: Website Strategy
Date: 2026-12-14
DateModified: 2026-12-25
Image: /blog-images/prompt-12.webp
Image Alt: Migrate to Next.js Without Losing Rankings: practical breakdown of migrate wordpress to nextjs without losing rankings
---

# Before You Point Your Domain to Next.js

If your new Next.js site is finished on a staging URL and you are hesitating to switch the domain, that instinct is right. Most migration traffic drops do not happen because Next.js is bad for SEO—they happen during DNS cutover because a `noindex` tag stayed live, legacy URLs turned into 404s, redirects looped, or staging content leaked into production.

This **Next.js domain migration checklist** covers the exact items I verify before pointing a live domain from WordPress, Webflow, a legacy build like [moving off Gatsby to Next.js](/blog/gatsby-to-nextjs-migration), or a hosted builder when [rebuilding a Squarespace site on Next.js](/blog/squarespace-to-nextjs-rebuild) to a new production deployment.

---


## Our new Next.js website is ready, but I'm scared to point our existing domain to it. What should we verify before switching?

Trying to migrate WordPress to Next.js without losing rankings, or fixing a drop after launch? Check 301s, CSR shells, canonicals, and noindex flags. In practice, teams addressing **migrate wordpress to nextjs without losing rankings** get the strongest results by pairing clear buyer-focused positioning with fast, crawlable HTML pages, verifiable proof, and direct internal links to the relevant service or contact page.

## Why DNS Cutover Feels Risky (And Where Launches Actually Break)

Changing DNS takes minutes. Fixing a botched launch takes months. Teams usually lose organic rankings during cutover for five preventable reasons:

- **URL parity broke silently:** Old blog slugs, trailing slashes, or category URLs return `404` instead of a single-hop `301` redirect to the matching new page.
- **Staging protections stayed on:** A `Disallow: /` rule in `robots.txt` or `X-Robots-Tag: noindex` header copied straight from staging blocks Googlebot on launch day.
- **Canonicals point to staging:** Links still reference `project.vercel.app` instead of your live apex domain.
- **Client-only rendering slipped in:** Important text fails to appear in raw HTML—check [why Google can't see Next.js CSR content](/blog/nextjs-csr-seo-problems) if you have not verified SSR/SSG output yet.
- **TLS/DNS host mismatch:** `www` and non-`www` resolve to different certificates or trigger two-hop redirect chains (`http` → `https://www` → `https://apex`).

| Check Stage | What Founders Usually Test | What Actually Protects Rankings |
| :--- | :--- | :--- |
| **Visual QA** | Homepage looks clean on desktop | Every top-traffic URL crawled and verified at `200 OK` |
| **Redirects** | Spot-check 2–3 pages by hand | Complete 1-to-1 single-hop `301` map from GSC + sitemap |
| **Indexing** | Hope Google figures it out | Verified `robots.txt`, `sitemap.xml`, canonicals, and zero `noindex` on keep pages |

Follow [Google Search Central's site move documentation](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) alongside the checklist below.

---

## The Pre-Launch Checklist (Verify Before Touching DNS)

Run every step against your **production preview deployment** before updating A/CNAME records:

1. **Export your real URL inventory first:** Pull every URL with clicks, impressions, or backlinks from Google Search Console (last 16 months), your current `sitemap.xml`, and analytics. Map every single legacy URL to either the exact same path, a single-hop `301` destination, or an intentional `410 Gone`.
2. **Test the full redirect map automatically:** Confirm zero redirect chains (no `A → B → C`), zero loops, and zero bulk redirects dumping unrelated blog posts onto the homepage. For sites with hundreds of URLs, see my [large website SEO migration playbook](/blog/large-website-seo-migration).
3. **Verify `robots.txt`, `sitemap.xml`, and canonicals:** Confirm `robots.txt` allows Googlebot, Bingbot, AI crawlers, and `/_next/static/`. Confirm every canonical tag uses the final `https://` apex domain with consistent trailing-slash behavior.
4. **Check SSL on both `www` and apex:** Make sure both hostnames terminate cleanly with valid HTTPS certificates and `www` redirects directly in one `301` hop to your canonical host (or vice versa).
5. **Confirm raw HTML delivery:** Test your top 10 money pages with `curl -s` to verify `<title>`, meta description, H1, body copy, internal links, and JSON-LD schema appear in the initial server response.
6. **Lock down analytics and forms:** Test one real form submission end to end, verify GA4 hits fire cleanly to your production measurement ID, and note your exact cutover timestamp so you can spot any [GA4 vs Search Console migration discrepancy](/blog/ga4-traffic-migration-discrepancy) quickly.

---

## Launch-Day Sequence (Zero Guesswork)

- **24 hours before:** Lower DNS TTL to `300` seconds so propagation and rollback are fast.
- **At cutover:** Switch DNS records, confirm SSL shows active on both `www` and apex, and run an automated status check across your full sitemap (every URL returning `200 OK`).
- **Within 2 hours:** Submit the fresh `sitemap.xml` in Google Search Console, run URL Inspection on `/` and your top 5 service/blog pages, and verify real-time GA4 traffic is recording.
- **Days 1–14:** Watch GSC's **Pages** report (`404`, `Redirect error`, `Excluded by noindex`) and server logs daily. Keep your old WordPress/Webflow environment intact in read-only backup for at least 30 days.

On Rankur builds, I wire automated prebuild and live sitemap verification scripts directly into the repository so these checks happen programmatically instead of relying on memory. You can also review our [website migration guide for growing B2B companies](/blog/website-migration-guide-growing-b2b-companies) and [Next.js App Router docs on redirects](https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects).

---

## Frequently Asked Questions

### Should I switch DNS on a Friday afternoon?
No. Always launch early in the week (Tuesday or Wednesday morning) so you have full business days to monitor Search Console, SSL, redirects, and form submissions if anything needs a fast fix.

### How long should I keep the old WordPress or Webflow site running?
Keep a read-only backup of the old hosting and database for at least 30 days after launch. Do not leave it indexable on a staging domain—password-protect it or add `noindex` if it stays online.

### Will rankings temporarily dip even on a clean migration?
Sometimes URLs fluctuate slightly for 1–3 weeks while Google re-crawls and re-evaluates the new HTML structure. Clean single-hop `301` redirects, preserved copy, and fast server-rendered delivery keep that window short.

---

Have a finished Next.js build sitting on staging and want a second pair of engineering eyes before you flip DNS? Check my [Webflow & WordPress to Next.js migration service](/services/webflow-wordpress-to-nextjs-migration) or book a [free 48-hour pre-launch audit](/free-audit) so we catch redirect, canonical, or rendering issues before your live traffic feels it.

---

## Moving a Ranking WordPress Site to Next.js

Moving a well-ranking WordPress site to Next.js carries real SEO risk—not because Google dislikes Next.js, but because **every migration changes how HTML, URLs, metadata, and internal links are delivered.** A clean Next.js build often ranks faster and cleaner than a plugin-heavy WordPress site once live. A careless one can hide your content behind client-side JavaScript or drop dozens of indexed URLs overnight.

Here is an honest breakdown of **WordPress to Next.js SEO risk**, when the move is worth taking, and how to de-risk it before touching DNS.

---

### Where the Actual Risk Lives (And Where It Doesn't)

Google does not care whether your HTML comes from PHP/WordPress or Next.js/React. It cares about what arrives in the HTTP response, whether your URLs match, and how fast the page loads.

| Factor | Low Risk (Done Properly) | High Risk (Common Mistake) |
| :--- | :--- | :--- |
| **Rendering** | Server Components / static HTML (`SSG`/`SSR`) | `'use client'` + `useEffect` fetching main copy |
| **URLs & Slugs** | Exact path parity or single-hop `301` | Renamed slugs, dropped trailing slashes, `404`s |
| **Metadata & Schema** | `generateMetadata` + JSON-LD in raw `<head>` | Missing titles, duplicate meta, dropped FAQ/Org schema |
| **Internal Linking** | Real `<a href>` links via Next.js `<Link>` | JS `onClick` navigation handlers Google can't crawl |
| **Staging Safety** | Password-protected preview, zero leaked `noindex` | Staging `noindex` left live on production |

Vanilla client-side React (`SPA`) is genuinely risky for SEO if not prerendered. Modern Next.js App Router avoids that risk **only if** developers keep SEO-critical content server-rendered. Check [Next.js App Router metadata docs](https://nextjs.org/docs/app/getting-started/metadata-and-og-images) and [Google's JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

---

### Should You Even Move Off WordPress Right Now?

Be practical before spending budget on a rebuild. **Stay on WordPress** if:
- Your current site ranks well, loads fast on mobile, and uses under 10 clean plugins.
- Your marketing team publishes complex page layouts weekly without developer support.

**Move to Next.js** when:
- Plugin bloat and visual builders keep pushing LCP past acceptable thresholds even after caching—see [47 WordPress plugins and still poor LCP](/blog/wordpress-plugin-bloat-performance), or how to extract shortcode-heavy layouts when [replacing Divi or Avada on Next.js](/blog/divi-avada-to-nextjs).
- Security updates, plugin conflicts, or agency maintenance eat time every month.
- You want clean edge performance, full Git ownership, and automated prebuild SEO checks that prevent broken deploys.

---

### How to Lower Migration Risk to Near Zero

Follow four guardrails before switching your live domain:

1. **Preserve content and intent on top pages first:** Do not rewrite copy, change H1 angles, remove internal links, and switch frameworks on the same day. Keep winning pages structurally familiar during the move.
2. **Audit raw HTML against WordPress:** Run `curl -s` on your top 15 WordPress pages and compare headings, body word count, canonicals, and schema against the new Next.js staging URLs. See [why Google can't see Next.js CSR content](/blog/nextjs-csr-seo-problems).
3. **Lock down trailing slashes and redirects:** WordPress defaults to `/slug/`; decide up front whether to keep `trailingSlash: true` in Next.js or redirect cleanly in one hop. Read my [trailing slash migration guide](/blog/trailing-slash-wordpress-migration-seo).
4. **Keep a 30-day rollback backup:** Keep your WordPress database and host archived (not publicly indexed) until Search Console stabilizes on the new build. Walk through the full Next.js domain migration checklist right before launch.

---

### Frequently Asked Questions

### Do well-ranking WordPress sites temporarily dip after moving to Next.js?
Minor fluctuations can happen for 1 to 3 weeks while Google re-crawls your updated HTML and response headers. With exact URL parity, clean server-rendered HTML, and fast edge delivery, stable rankings typically hold or improve.

### What about Yoast or Rank Math schema when leaving WordPress?
Reproduce the important schema (`Organization`, `Person`, `BreadcrumbList`, `Article`/`BlogPosting`, `FAQPage`) directly in Next.js JSON-LD components. Verify every page's rendered markup before launch.

### Is headless WordPress + Next.js safer than moving completely off WordPress?
It keeps your editors inside the WordPress dashboard while delivering fast Next.js frontends, though you still maintain two systems (WordPress backend + Next.js frontend). For smaller B2B teams, Markdown or a lean headless CMS is simpler to run long term.

---

Thinking about moving a ranking WordPress site to Next.js without gambling your search traffic? Check my [Webflow & WordPress to Next.js migration service](/services/webflow-wordpress-to-nextjs-migration) or ask for a [free 48-hour risk audit](/free-audit).
