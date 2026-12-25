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
DateModified: 2026-12-25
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

## Locking Down Dynamic Routes So Garbage URLs Return True 404/410

One common SEO leak in Next.js happens when a catch-all route renders a blank shell with `HTTP 200 OK` (creating soft 404s) instead of returning a true `404` or `410`.

```js
// app/blog/[slug]/page.jsx
import { notFound } from 'next/navigation';

export const dynamicParams = false; // Only pre-built valid slugs resolve

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound(); // Returns HTTP 404
  return <article>{post.content}</article>;
}
```

## Dynamic Route Audit Table

| URL Test Case | Expected Status | What Goes Wrong Without Guardrails |
| :--- | :--- | :--- |
| Valid live slug | `200 OK` | Normal |
| Renamed/merged slug | `301` to survivor | Link equity drops if left as 404 |
| Deleted doorway/junk slug | `410 Gone` or `404` | Soft 404 waste if returned as `200` |
| Unknown random path `/blog/asdf-123` | `404 Not Found` | Crawl trap if client-side router shows "Loading..." |

Test three random non-existent slugs with `curl -sI` after every deployment. If any unknown path returns `200`, check your middleware/rewrites and verify `notFound()` executes on the server before streaming begins.


---

## Preventing Middleware & Catch-All Conflicts on 404s

Even when your page component calls `notFound()`, a broad rewrite rule or catch-all folder (`app/[...slug]/page.jsx`) can intercept bad URLs and turn them into accidental redirects or `200 OK` blank shells.

- Prefer explicit segments (`app/blog/[slug]/page.jsx`, `app/[region]/page.jsx`) with `export const dynamicParams = false;` wherever the valid slug list is known at build time.
- Check `middleware.js` / `proxy.js` so unknown paths pass through to Next.js's `not-found.jsx` cleanly without extra `307` bounces.
- Test one valid slug (`200`), one merged slug (`301`), one deleted slug (`410`), and one gibberish slug (`404`) after every routing change.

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
