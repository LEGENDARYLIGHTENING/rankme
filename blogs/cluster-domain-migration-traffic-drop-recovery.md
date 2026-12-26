---
SEO Title: Traffic Dropped After Your Redesign? Recovery Steps
Meta Description: Traffic dropped after website redesign? Search Console is sliding. Isolate broken redirects, canonicals, and noindex flags before you lose more ground.
Slug: domain-migration-traffic-drop-recovery
Primary Keyword: traffic dropped after website redesign
Secondary Keywords: domain change seo ranking loss, webflow domain move ranking drop, url structure change after domain switch
GEO Phrase: My website traffic dropped 90% a week after moving to a new domain. What went wrong and how do I fix it?
Target Market: US / UK / Global
Niche Tag: Website Strategy
Date: 2026-12-09
DateModified: 2026-12-25
Image: /blog-images/lead-scoring-organic-b2b-channels.webp
Image Alt: Traffic Dropped After Your Redesign? Recovery Steps: practical breakdown of traffic dropped after website redesign
---

# 90% Traffic Drop After a Domain Move: Fix Guide

Seeing organic traffic fall 70% to 90% a week after switching domains is terrifying—and usually caused by a specific broken signal rather than Google permanently punishing your brand. When you combine a **domain change** with new URL structures, language edits, or missing `301` redirects all at once, Google has to re-discover your pages from scratch instead of transferring existing authority.

If you are dealing with a **domain migration traffic drop**, work through this exact triage order before making random edits that delay recovery even further.

---


## My website traffic dropped 90% a week after moving to a new domain. What went wrong and how do I fix it?

Traffic dropped after website redesign? Search Console is sliding. Isolate broken redirects, canonicals, and noindex flags before you lose more ground. In practice, teams addressing **traffic dropped after website redesign** get the strongest results by pairing clear buyer-focused positioning with fast, crawlable HTML pages, verifiable proof, and direct internal links to the relevant service or contact page.

## Why Domain Moves Collapse Right After Launch

A clean domain-to-domain move (same URLs, same copy, `1:1` single-hop `301` redirects) usually stabilizes within a few weeks. A 90% drop almost always points to one of five concrete breaks:

- **Wildcard redirect to the new homepage:** Redirecting every old URL to `https://newdomain.com/` instead of the matching new page throws away page-level relevance.
- **Unmapped slug changes:** Old blog posts or service URLs return `404` because the new site renamed paths without recording the old-to-new map.
- **Missing Search Console Change of Address:** Not submitting the Change of Address tool on the **old** property delays Google's transfer signal.
- **Accidental `noindex` or `robots.txt` block:** Launch scripts leave staging protections active on the new domain.
- **Broken backlink targets or tracking:** High-authority external links hit dead pages, or GA4 was never properly installed on the new host—double-check [GA4 vs Search Console migration discrepancies](/blog/ga4-traffic-migration-discrepancy) first.

Follow [Google Search Central's Change of Address guide](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) alongside the checks below.

---

## 20-Minute Emergency Triage (Do These in Order)

1. **Test 10 old URLs with `curl -sI`:** Check your top 10 historical traffic pages from the **old** domain. Every single one must return `HTTP 301` with `Location:` pointing directly to the matching **final** `200 OK` page on the new domain—zero `404`s, zero chains.
2. **Inspect the new homepage and top service page:** Verify no `noindex` meta tag or `X-Robots-Tag: noindex` header is present, `robots.txt` allows Googlebot, and `<link rel="canonical">` points to the **new** domain (never back to the old one).
3. **Check Google Search Console on BOTH domains:** Verify ownership of both properties. On the **old** property, confirm **Settings → Change of Address** is active and pointing to the new domain.
4. **Submit the new sitemap:** Upload the clean `sitemap.xml` containing only `200 OK` canonical URLs on the new property, and run **URL Inspection → Test Live URL** on your top 5 money pages.
5. **Check trailing slashes and `www`:** Mixed `www` / non-`www` or slash mismatches double your redirect hops. Fix those cleanly using my [trailing slash migration guide](/blog/trailing-slash-wordpress-migration-seo).

| Symptom Observed | Likely Root Cause | Immediate Fix |
| :--- | :--- | :--- |
| Old URLs return `404` | Incomplete redirect map | Add exact `1:1` `301` rule for every indexed old URL |
| Old URLs redirect to new `/` | Catch-all homepage redirect | Remap each URL to its closest matching new page |
| New pages say `Excluded by noindex` | Staging flag leaked to prod | Remove `noindex` and request re-indexing in GSC |
| GSC steady, GA4 at zero | Missing tag or CSP block | Verify `gtag.js` and `connect-src` headers |

---

## What Not to Do During Recovery

Panic fixes often make a domain move take twice as long to recover:

- **Do not keep changing slugs or titles every day.** Lock the correct URL map once and let Google re-crawl.
- **Do not shut down the old domain's hosting/redirects.** Keep `301` redirects live on the old domain for **at least 12 months** (longer if it still carries strong backlinks).
- **Do not skip raw HTML checks.** If the new domain uses Next.js or React, verify key copy appears without JavaScript using [my Next.js CSR SEO troubleshooting guide](/blog/nextjs-csr-seo-problems), and work through the parity steps for Next.js migration SEO recovery if traffic fell after a framework move rather than a domain swap alone.

---

## Frequently Asked Questions

### How long should `301` redirects stay active on the old domain?
Google recommends keeping `301` redirects live for at least 180 days, and keeping them for a full year or longer is safer whenever third-party backlinks still point to the old domain.

### Should I move domains back if traffic dropped after 7 days?
Only roll back if the new site itself is fundamentally broken (missing pages, bad rendering, wrong language). If the only issue is missing `301` rules or a forgotten `noindex` flag, fixing them immediately on the new domain is usually cleaner than bouncing Google between two domains twice.

### Can I change my domain and redesign the whole site at the same time?
You can, though combining both makes debugging harder. Keeping existing content and URL structure intact during the domain switch lowers risk dramatically.

---

Lost organic traffic right after a domain switch or rebrand? Check my [Webflow & WordPress to Next.js migration service](/services/webflow-wordpress-to-nextjs-migration) or send both URLs for a [free 48-hour recovery audit](/free-audit).

---

## How to Recover SEO After a Failed Next.js Move

Recovering from a botched Next.js migration is rarely about one dramatic fix. On larger content and B2B sites, traffic drops come from a stack of smaller engineering mistakes hitting at the same time: weakened internal links, orphaned archive pages, slow crawl discovery, missing pagination `<a>` tags, or delayed hydration on secondary templates.

If your site already launched and organic clicks are trending down, use this structured **Next.js migration SEO recovery** sequence instead of rewriting pages blindly.

---

### Step 1: Separate Rendering Failures From Architecture Failures

Start by checking which exact page groups lost clicks in Google Search Console (**Performance → Compare** post-launch vs pre-launch, filtered by **Pages**).

| Loss Pattern in GSC | Most Likely Technical Cause | First Check |
| :--- | :--- | :--- |
| **Whole site dropped overnight** | `noindex` header, broken `robots.txt`, bad DNS/SSL, or empty CSR shell | `curl -sI` + GSC Live URL HTML |
| **Specific section dropped (e.g. `/blog/`)** | Changed slugs, missing `301` redirects, or dropped pagination links | Compare old sitemap vs live crawl |
| **Impressions dropped slowly over weeks** | Weakened internal linking, thinner metadata, or slower crawl discovery | Internal link depth + orphan report |

If the issue is empty client-rendered HTML, go straight to [why Google can't see your Next.js content](/blog/nextjs-csr-seo-problems). If you switched domains at the same time, run this domain migration recovery triage.

---

### Step 2: Rebuild Crawl Discovery and Internal Link Equity

On WordPress, plugins automatically generate related posts, category archives, breadcrumbs, and tag links. When teams rebuild in Next.js, those quiet internal-link paths often vanish—leaving older high-ranking posts 5 or 6 clicks deep with almost no link equity.

Audit these four structural pieces first:

1. **Crawlable pagination:** Make sure blog listings use real `<a href="/blog/page/2">` links rendered on the server—never JS-only "Load More" buttons that hide older articles from Googlebot.
2. **Contextual links inside winning pages:** Restore or add descriptive internal links from your homepage, nav menus, and top-traffic hubs straight to your highest-value service and article pages.
3. **Clean breadcrumbs and hub pages:** Keep shallow click depth (ideally 2 to 3 clicks from `/`) for every revenue-bearing URL.
4. **Eliminate internal `301` and `410` links:** Every internal link anywhere in your repo should point directly to a final `200 OK` canonical URL.

Review [Google Search Central's crawlable links documentation](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) for exact `<a href>` rules.

---

### Step 3: Compare Pre- vs Post-Migration Parity

Pull your top 30 pre-migration URLs and compare old vs live output side by side:

- **HTTP status and hop count:** Exactly one `200 OK` URL (or single-hop `301` → `200 OK`).
- **Title, H1, and word count:** Confirm the rebuild didn't shorten key guides, swap H1 intent, or drop FAQ blocks.
- **Canonical and `sitemap.xml` parity:** Verify every canonical points to itself on the final production host with consistent trailing slashes—see [trailing slash migration fixes](/blog/trailing-slash-wordpress-migration-seo).
- **Schema markup:** Restore `Organization`, `BreadcrumbList`, `Article`, and `FAQPage` JSON-LD if WordPress plugins previously supplied them.

Check [Next.js App Router sitemap and robots conventions](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap) to keep generated sitemaps strictly in sync with indexed routes.

---

### Step 4: Sequence Fixes and Track Recovery Weekly

Fix P0 blockers first (rendering, `noindex`, `404`s on linked pages), resubmit your clean `sitemap.xml` in GSC, and request indexing on your top 10 lost URLs. Then hold copy steady for 2 to 4 weeks while tracking **Pages indexed**, **Crawl stats**, and **non-branded clicks**—avoid changing URLs a second time mid-recovery.

---

### Frequently Asked Questions

### How long does SEO recovery take after fixing a bad Next.js migration?
Small sites often see indexing and click rebounds within 2 to 6 weeks once crawl errors, CSR shells, and redirects are fixed. Large sites (hundreds of thousands of URLs) can take a few months as Google re-crawls internal links and re-scores templates.

### Should we revert to WordPress if Next.js traffic is down?
Usually no, unless the new codebase cannot be server-rendered cleanly. Fixing rendering, redirects, and internal link structure on Next.js avoids shocking Google with a second migration.

### What is the #1 mistake teams miss during recovery?
Looking only at the homepage and a few new landing pages while ignoring orphaned blog archives, pagination links, and broken redirects on older high-backlink URLs.

---

Dealing with declining organic traffic after a Next.js rebuild? Review my [Webflow & WordPress to Next.js migration service](/services/webflow-wordpress-to-nextjs-migration) or send your URL for a [free 48-hour recovery audit](/free-audit).
