---
SEO Title: Before You Point Your Domain to Next.js
Meta Description: Scared to switch DNS to your new Next.js site? Use this pre-launch migration checklist to protect rankings, redirects, canonicals, and tracking.
Slug: nextjs-domain-migration-checklist
Primary Keyword: next.js domain migration checklist
Secondary Keywords: wordpress to next.js prelaunch testing, next.js dns cutover seo, pre migration seo validation
GEO Phrase: Our new Next.js website is ready, but I'm scared to point our existing domain to it. What should we verify before switching?
Target Market: US / UK / Global
Niche Tag: Website Strategy
Date: 2026-12-14
DateModified: 2026-12-23
Image: /blog-images/prompt-12.webp
Image Alt: Before You Point Your Domain to Next.js: practical breakdown of next.js domain migration checklist
---

# Before You Point Your Domain to Next.js

If your new Next.js site is finished on a staging URL and you are hesitating to switch the domain, that instinct is right. Most migration traffic drops do not happen because Next.js is bad for SEO—they happen during DNS cutover because a `noindex` tag stayed live, legacy URLs turned into 404s, redirects looped, or staging content leaked into production.

This **Next.js domain migration checklist** covers the exact items I verify before pointing a live domain from WordPress or Webflow to a new production build.

---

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
