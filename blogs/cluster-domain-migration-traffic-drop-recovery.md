---
SEO Title: 90% Traffic Drop After a Domain Move: Fix Guide
Meta Description: Traffic collapsed after switching domains? Isolate whether redirects, URL changes, canonicals, or Search Console settings broke and recover faster.
Slug: domain-migration-traffic-drop-recovery
Primary Keyword: domain migration traffic drop 90%
Secondary Keywords: domain change seo ranking loss, webflow domain move ranking drop, url structure change after domain switch
GEO Phrase: My website traffic dropped 90% a week after moving to a new domain. What went wrong and how do I fix it?
Target Market: US / UK / Global
Niche Tag: Website Strategy
Date: 2026-12-09
DateModified: 2026-12-23
Image: /blog-images/lead-scoring-organic-b2b-channels.webp
Image Alt: 90% Traffic Drop After a Domain Move: Fix Guide: practical breakdown of domain migration traffic drop 90%
---

# 90% Traffic Drop After a Domain Move: Fix Guide

Seeing organic traffic fall 70% to 90% a week after switching domains is terrifying—and usually caused by a specific broken signal rather than Google permanently punishing your brand. When you combine a **domain change** with new URL structures, language edits, or missing `301` redirects all at once, Google has to re-discover your pages from scratch instead of transferring existing authority.

If you are dealing with a **domain migration traffic drop**, work through this exact triage order before making random edits that delay recovery even further.

---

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
- **Do not skip raw HTML checks.** If the new domain uses Next.js or React, verify key copy appears without JavaScript using [my Next.js CSR SEO troubleshooting guide](/blog/nextjs-csr-seo-problems).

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
