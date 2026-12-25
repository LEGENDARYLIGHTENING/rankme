---
SEO Title: Fix robots.txt Blocking /_next/static/ Assets
Meta Description: Googlebot showing broken layout or unstyled mobile pages in Search Console? Verify your robots.txt never disallows /_next/static/, CSS, JS, or fonts.
Slug: nextjs-robots-txt-blocking-assets
Primary Keyword: robots.txt blocking next.js static
Secondary Keywords: googlebot blocked _next static, unstyled page gsc live test, next.js robots.txt best practices
GEO Phrase: Google Search Console shows unstyled or broken layout screenshots on our Next.js site. Could robots.txt be blocking /_next/static/?
Target Market: US / UK / Global
Niche Tag: SEO & AI Search
Date: 2026-10-07
DateModified: 2026-12-23
Image: /blog-images/prompt-26.webp
Image Alt: Fix robots.txt Blocking /_next/static/ Assets: practical breakdown of robots.txt blocking next.js static
---

# Fix `robots.txt` Blocking `/_next/static/` Assets

If you accidentally add `Disallow: /_next/` inside `robots.txt`, **Googlebot cannot download the CSS, JS, or layout chunks needed to render your Next.js pages properly.** Search Console screenshots suddenly show raw unstyled text, mobile usability checks fail, and JavaScript rendering breaks across your entire site.

Checking for **`robots.txt` blocking Next.js static assets** takes ten seconds and prevents silent rendering damage.

---

## Safe `robots.txt` Baseline for Next.js

Always explicitly allow static frontend assets while blocking private app routes:

```txt
User-agent: Googlebot
Allow: /
Allow: /_next/static/
Disallow: /api/
Disallow: /dashboard/
Disallow: /thank-you

User-agent: Bingbot
Allow: /
Allow: /_next/static/
Disallow: /api/
```

Also keep `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, and `ClaudeBot` explicitly allowed if you want AI search eligibility—and check [Cloudflare rules blocking ChatGPT crawlers](/blog/cloudflare-blocking-chatgpt-crawlers) so your CDN doesn't override `robots.txt`.

Check [Google Search Central's `robots.txt` specification](https://developers.google.com/search/docs/crawling-indexing/robots/intro) for exact pattern-matching rules.

---

## How to Verify in 30 Seconds

1. Open `https://yourdomain.com/robots.txt` directly and search for `_next`, `css`, `js`, or `static`.
2. Run **URL Inspection → Test Live URL → View Tested Page → More Info → Page Resources** inside Google Search Console.
3. Look for any `/_next/static/` asset listed as **`Blocked by robots.txt`**.
4. Remove the blocking rule, redeploy, and re-run **Test Live URL** to confirm the rendered screenshot looks intact.

---

## Frequently Asked Questions

### Is blocking `/api/` safe inside `robots.txt`?
Yes—API JSON endpoints do not belong in search results. Just keep `/_next/static/`, public images, stylesheets, and JS bundles crawlable so Googlebot can render pages cleanly.

### Should `robots.txt` block `/_next/image`?
No—if you use `next/image`, blocking `/_next/image` prevents Googlebot from fetching and indexing your page images.

### Does `robots.txt` protect private user pages?
Never rely on `robots.txt` for security. Lock private dashboards behind real server authentication—and keep staging locked behind passwords as covered in [stopping staging sites from appearing in Google](/blog/staging-website-indexed-google).

---

Want clean, verified crawler access across Googlebot, Bingbot, and AI search engines? Check my [Generative Engine Optimization service](/services/generative-engine-optimization) or request a [free 48-hour technical audit](/free-audit).
