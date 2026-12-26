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
DateModified: 2026-12-25
Image: /blog-images/prompt-26.webp
Image Alt: Fix robots.txt Blocking /_next/static/ Assets: practical breakdown of robots.txt blocking next.js static
---

# Fix `robots.txt` Blocking `/_next/static/` Assets

If you accidentally add `Disallow: /_next/` inside `robots.txt`, **Googlebot cannot download the CSS, JS, or layout chunks needed to render your Next.js pages properly.** Search Console screenshots suddenly show raw unstyled text, mobile usability checks fail, and JavaScript rendering breaks across your entire site.

Checking for **`robots.txt` blocking Next.js static assets** takes ten seconds and prevents silent rendering damage.

---


## Google Search Console shows unstyled or broken layout screenshots on our Next.js site. Could robots.txt be blocking /_next/static/?

Googlebot showing broken layout or unstyled mobile pages in Search Console? Verify your robots.txt never disallows /_next/static/, CSS, JS, or fonts. In practice, teams addressing **robots.txt blocking next.js static** get the strongest results by pairing clear buyer-focused positioning with fast, crawlable HTML pages, verifiable proof, and direct internal links to the relevant service or contact page.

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

## Production `robots.txt` Template for Next.js App Router

Use Next.js's built-in `app/robots.js` so you never accidentally ship stale static rules or block `/_next/static/`:

```js
// app/robots.js
export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/_next/static/', '/_next/image'],
        disallow: ['/api/', '/dashboard/', '/onboarding/'],
      },
    ],
    sitemap: 'https://yourdomain.com/sitemap.xml',
  };
}
```

## Quick Verification Before Deploying

| Check | Command / Tool | Expected Result |
| :--- | :--- | :--- |
| Live `robots.txt` response | `curl -sI https://yourdomain.com/robots.txt` | `HTTP/2 200`, `content-type: text/plain` |
| CSS & JS bundle access | GSC URL Inspection → Live Test | Screenshot matches desktop/mobile layout |
| Blocked resources tab | GSC → View tested page → More info | Zero `/_next/static/` files blocked |
| AI crawler access | Cloudflare Security Events | Zero `403`/`429` on `GPTBot` or `OAI-SearchBot` |

After editing `app/robots.js`, deploy to production, fetch `/robots.txt` directly in an incognito tab (checking that no preview-domain `Disallow: /` leaked via environment variables), and re-run Live Test in Search Console on one money page and one blog post. If you recently fixed blocked assets on a staging branch, clear CDN cache so Googlebot immediately receives the updated rules.


---

## Double-Checking Preview vs Production `robots.txt`

One quiet disaster happens when developers hardcode `Disallow: /` in `robots.txt` during staging and accidentally merge it to `main`—deindexing the entire site overnight. Tie your rules explicitly to the deployment environment:

```js
// app/robots.js
export default function robots() {
  const isProd = process.env.VERCEL_ENV === 'production' || process.env.NODE_ENV === 'production';
  if (!isProd) {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  return {
    rules: [{ userAgent: '*', allow: ['/', '/_next/static/', '/_next/image'], disallow: ['/api/'] }],
    sitemap: 'https://yourdomain.com/sitemap.xml',
  };
}
```

Add one line to your post-deploy sanity check: `curl -s https://yourdomain.com/robots.txt` to confirm production *never* ships `Disallow: /`.

---

## What Actually Breaks When You Block `/_next/`

Blocking `/_next/static/` does not stop Google indexing your pages — it stops Google
*rendering* them. The HTML still gets fetched; the CSS and JS that turn it into a layout
do not. What Googlebot then evaluates is an unstyled document.

| Blocked path | Immediate consequence | Where it surfaces |
| :--- | :--- | :--- |
| `/_next/static/css/*` | Renders unstyled; mobile-friendliness fails | URL Inspection screenshot shows raw text |
| `/_next/static/chunks/*` | Client components never hydrate | Interactive content missing from rendered HTML |
| `/_next/image*` | Every optimized image is unfetchable | Images absent from Google Images entirely |
| `/_next/data/*` | Client-side route payloads blocked | Soft navigation content invisible |
| `/_vercel/insights/*` | Harmless — analytics only | Nothing; safe to disallow |

The tell is specific: rankings drift down over weeks while impressions hold, and the
URL Inspection "Screenshot" tab shows a wall of unstyled text. That is a rendering
failure, not a content problem, and no amount of on-page work will fix it.

Generate the file from code so the risky paths cannot be hand-typed back in:

```ts
// app/robots.ts — typed, versioned, reviewable in PRs
import type { MetadataRoute } from 'next';

const ORIGIN = 'https://yourdomain.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        // Only genuinely private surfaces. Never /_next/static or /_next/image.
        disallow: ['/api/', '/dashboard/', '/admin/', '/*?*preview=true'],
        allow: '/',
      },
    ],
    sitemap: `${ORIGIN}/sitemap.xml`,
    host: ORIGIN,
  };
}
```

Then assert the dangerous patterns are absent, so a future edit fails CI instead of
quietly degrading rendering:

```js
// scripts/check-robots.mjs
const res = await fetch('https://yourdomain.com/robots.txt');
const txt = await res.text();

const FORBIDDEN = [/Disallow:\s*\/_next\/static/i, /Disallow:\s*\/_next\/image/i,
                   /Disallow:\s*\/_next\/?\s*$/im, /Disallow:\s*\/\s*$/im];

const hits = FORBIDDEN.filter((re) => re.test(txt));
if (hits.length) {
  console.error('robots.txt blocks render-critical assets:', hits.map(String));
  process.exit(1);
}
console.log('robots.txt OK');
```

That last pattern — a bare `Disallow: /` — is the one that ships by accident when a
staging config reaches production. It is worth a dedicated assertion.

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
