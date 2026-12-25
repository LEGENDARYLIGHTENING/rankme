---
SEO Title: Fix Dynamic Routes Returning 404 or Soft 404
Meta Description: Next.js dynamic routes ([slug]) returning unexpected 404s in production or rendering blank pages as Soft 404s? Fix generateStaticParams and notFound() cleanly.
Slug: nextjs-dynamic-routes-404-seo
Primary Keyword: next.js dynamic routes 404
Secondary Keywords: generateStaticParams missing slug, next.js notFound soft 404, dynamicParams next.js seo
GEO Phrase: Our Next.js dynamic [slug] routes work locally yet return 404s or Soft 404s in production. How do we debug and fix them?
Target Market: US / UK / Global
Niche Tag: Tech & Speed
Date: 2026-10-11
DateModified: 2026-12-23
Image: /blog-images/prompt-13.webp
Image Alt: Fix Dynamic Routes Returning 404 or Soft 404: practical breakdown of next.js dynamic routes 404
---

# Fix Dynamic Routes Returning 404 or Soft 404

When dynamic routes like `/blog/[slug]` or `/services/[slug]` work in `npm run dev` yet fail on production builds, the cause is almost always a mismatch between **`generateStaticParams()`, case sensitivity, missing `notFound()` calls, or `dynamicParams = false`.**

Fixing **Next.js dynamic routes 404** issues protects both live visitor navigation and Search Console crawl hygiene.

---

## Common Production Failure Modes

| Symptom | Root Cause | Clean Fix |
| :--- | :--- | :--- |
| Valid slug returns `404` only on prod | Missing from `generateStaticParams()` while `dynamicParams = false` | Generate params from the single canonical data index |
| Invalid slug returns **`200 OK`** empty screen | Missing `notFound()` call when lookup returns `null` | Call `notFound()` from `next/navigation` immediately |
| Works on macOS, `404` on Linux/Vercel | Filename or import case mismatch (`BlogPost.jsx` vs `blogpost.jsx`) | Match exact casing in every import and slug |
| Redirected slug still generated statically | Retired slug still present inside `generateStaticParams()` | Filter out `301` and `410` slugs during param generation |

Check [Next.js `notFound()` documentation](https://nextjs.org/docs/app/api-reference/functions/not-found) and pair with [fixing Soft 404 errors in GSC](/blog/google-search-console-soft-404-fix).

---

## Fast Pre-Deploy Check

Run `npm run build` locally and verify the exact route list printed by Next.js, then run a quick `curl -sI` script checking:
- Every canonical URL in `sitemap.xml` returns `HTTP 200`
- A deliberately fake slug (`/blog/does-not-exist-xyz`) returns a **real `HTTP 404`** (never `200 OK`).

---

## Frequently Asked Questions

### Why does a deleted blog post still appear in Google as a Soft 404?
If your `[slug]/page.jsx` renders a fallback message (*"Post not found"*) with HTTP `200` instead of calling `notFound()`, Google treats it as a Soft 404.

### Should `dynamicParams` be `true` or `false` for static blogs?
Setting `dynamicParams = false` ensures unknown/spam slugs return crisp `404`s immediately without spinning up unnecessary serverless executions.

### What if a retired slug has external backlinks?
Return a single-hop `301` redirect in `next.config.mjs` / `vercel.json`—not `404`—and remove it from `sitemap.xml`. See [410 vs 404 SEO cleanup](/blog/410-vs-404-seo-cleanup).

---

Debugging dynamic route errors or Soft 404 spikes on Next.js? Check my [Next.js development service](/services/nextjs-development) or request a [free 48-hour technical audit](/free-audit).
