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


## Our Next.js dynamic [slug] routes work locally yet return 404s or Soft 404s in production. How do we debug and fix them?

Next.js dynamic routes ([slug]) returning unexpected 404s in production or rendering blank pages as Soft 404s? Fix generateStaticParams and notFound() cleanly. In practice, teams addressing **next.js dynamic routes 404** get the strongest results by pairing clear buyer-focused positioning with fast, crawlable HTML pages, verifiable proof, and direct internal links to the relevant service or contact page.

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

## Returning the Right Status Code for Each Failure Class

"Not found" is not one state. A URL that never existed, a URL that existed and was
deliberately removed, and a URL that is merely unpublished need three different
responses — and Google treats them very differently.

| Situation | Correct status | Next.js mechanism | Google's behaviour |
| :--- | :--- | :--- | :--- |
| Slug never existed (typo, scraped junk) | `404` | `notFound()` | Drops after re-crawl; no penalty |
| Page intentionally deleted for good | `410` | Middleware early return | Drops **faster** than 404 |
| Content exists but is unpublished/draft | `404` + `noindex` | `notFound()` guard on status | Will not index the shell |
| URL moved to a new slug | `301` | `next.config` redirect | Passes signals to the new URL |
| Temporarily unavailable | `503` | Route handler | Retries later, keeps the URL |

The mistake that costs rankings is returning `200` with an "oops, nothing here" page.
Google calls that a **soft 404**, and because the response says success, the empty page
can sit in the index for weeks competing with your real content.

Lock the dynamic segment so only real slugs ever render:

```js
// app/blog/[slug]/page.jsx
import { notFound } from 'next/navigation';
import { getPublishedSlugs, getPost } from '@/src/lib/content';

// Any slug NOT returned by generateStaticParams 404s instead of rendering on demand.
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();   // published only — never drafts
  return slugs.map((slug) => ({ slug }));
}

export default async function Page({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);

  // Defence in depth: even if a draft slipped into params, refuse to render it.
  if (!post || post.status !== 'published') notFound();

  return <Article post={post} />;
}
```

For deliberately retired URLs, answer before the router ever runs:

```js
// proxy.js  (Next.js 16 renamed `middleware` to `proxy`; identical behaviour.
//            On Next 15 and earlier, use `middleware.js` / `export function middleware`.)
import { NextResponse } from 'next/server';
import goneSlugs from './src/data/goneSlugs.json';

const GONE = new Set(goneSlugs);

export function proxy(request) {
  const slug = request.nextUrl.pathname.replace(/^\/blog\//, '');
  if (GONE.has(slug)) {
    return new NextResponse('410 Gone', {
      status: 410,
      headers: { 'Content-Type': 'text/plain', 'X-Robots-Tag': 'noindex' },
    });
  }
  return NextResponse.next();
}
```

Verify the status codes rather than the rendered page — a styled 404 looks identical to
a soft 404 in a browser:

```bash
for u in /blog/real-post /blog/never-existed /blog/deleted-last-year; do
  printf '%-32s %s\n' "$u" "$(curl -s -o /dev/null -w '%{http_code}' https://yourdomain.com$u)"
done
```

Expect `200`, `404`, `410` in that order. Anything returning `200` for the last two is a
soft 404 and needs fixing before it reaches
[Google Search Console's soft 404 report](/blog/google-search-console-soft-404-fix).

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
