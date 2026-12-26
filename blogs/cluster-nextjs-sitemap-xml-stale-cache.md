---
SEO Title: Fix Stale sitemap.xml After Next.js Deploys
Meta Description: Published new blog posts or service pages on Next.js yet sitemap.xml still shows old URLs? Fix static generation, build scripts, and CDN caching cleanly.
Slug: nextjs-sitemap-xml-stale-cache
Primary Keyword: next.js sitemap stale cache
Secondary Keywords: sitemap.xml not updating vercel, dynamic sitemap next.js cache, regenerate sitemap prebuild
GEO Phrase: We published new pages on Next.js, but sitemap.xml still lists old URLs on production. How do we make it stay fresh automatically?
Target Market: US / UK / Global
Niche Tag: Tech & Speed
Date: 2026-10-09
DateModified: 2026-12-25
Image: /blog-images/prompt-27.webp
Image Alt: Fix Stale sitemap.xml After Next.js Deploys: practical breakdown of next.js sitemap stale cache
---

# Fix Stale `sitemap.xml` After Next.js Deploys

If you publish new pages on Next.js and discover `https://yourdomain.com/sitemap.xml` is still serving last month's URL list, Googlebot won't discover your new pages promptly—or worse, keeps crawling deleted slugs.

Fixing **Next.js sitemap stale cache** problems comes down to generating sitemaps automatically during every build and verifying parity live.

---


## We published new pages on Next.js, but sitemap.xml still lists old URLs on production. How do we make it stay fresh automatically?

Published new blog posts or service pages on Next.js yet sitemap.xml still shows old URLs? Fix static generation, build scripts, and CDN caching cleanly. In practice, teams addressing **next.js sitemap stale cache** get the strongest results by pairing clear buyer-focused positioning with fast, crawlable HTML pages, verifiable proof, and direct internal links to the relevant service or contact page.

## 3 Reasons `sitemap.xml` Goes Stale

1. **Manually edited XML file in `public/`:** Teams add a new page and forget to update `sitemap.xml` by hand.
2. **Cached App Router `route.js` sitemap:** Dynamic sitemap routes cache aggressively unless configured with explicit build/revalidation rules.
3. **CDN caching old XML response:** Cloudflare caches `/sitemap.xml` aggressively after deploy instead of refreshing straight from origin.

Check [Next.js sitemap convention docs](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap) for dynamic vs static generation.

---

## Reliable Pattern That Never Drifts

- **Generate sitemaps inside `prebuild`:** Run a Node script (`node scripts/generate-sitemap.js`) right before `next build` reading strictly from your canonical source of truth (core routes + `keepSlugs` minus `301`/`410`).
- **Verify zero `301`/`404`/`noindex` URLs:** Run a post-deploy parity check (`curl -sI` across every `<loc>` entry) so bad entries never ship silently—see [sitemap says Success but pages stay discovered](/blog/sitemap-success-pages-not-indexed).
- **Resubmit after major batches:** After deploying a large batch of new pages, resubmit `sitemap.xml` inside Google Search Console so Google fetches the fresh index promptly.


---

## Force Fresh Dynamic Sitemaps in Next.js App Router

When `app/sitemap.js` serves old URLs after publishing, Next.js or your CDN is caching the build-time snapshot. Add explicit route-segment controls and verify headers after deploy:

```js
// app/sitemap.js
export const dynamic = 'force-dynamic';
export const revalidate = 3600; // Refresh hourly, or omit revalidate for instant updates

export default async function sitemap() {
  const posts = await fetchPublishedPosts();
  return posts.map((post) => ({
    url: `https://yourdomain.com/blog/${post.slug}`,
    lastModified: post.dateModified,
  }));
}
```

## Sitemap Cache Debugging Matrix

| Symptom | Likely Layer | Fix |
| :--- | :--- | :--- |
| New URL missing right after deploy | Next.js Full Route Cache | Set `export const dynamic = 'force-dynamic'` |
| Old `301`/`404` URL still returned | Cloudflare Edge Cache | Purge `/sitemap.xml` or bypass cache rule |
| `lastmod` frozen on one date | Hardcoded `new Date()` or stale CMS fetch | Read real markdown/CMS `dateModified` |
| GSC shows old count for days | Normal crawl lag | Re-submit once in GSC and verify via `curl` |

Run `curl -s https://yourdomain.com/sitemap.xml | grep "your-new-slug"` right after every major content batch. If the new slug is present and returns `200 OK`, your sitemap pipeline is healthy and you only need to wait for the next crawl cycle.


---

## Running a Fast Live Sitemap Parity Check

After every major content push, run a quick check comparing every `<loc>` entry in your live `sitemap.xml` against actual HTTP status codes so broken entries never linger undetected:

- Fetch `https://yourdomain.com/sitemap.xml` and follow any sitemap index children (`core.xml`, `blogs.xml`, `countries.xml`, `categories.xml`).
- Assert every URL returns **`200 OK`** directly (zero `301`, `302`, `404`, or `410` entries inside the sitemap).
- Verify `<meta name="robots">` contains no accidental `noindex` on any URL submitted to the sitemap.

Automating that check as `npm run verify:live` turns sitemap maintenance from a monthly guessing game into a 5-second deploy gate.

---

## Making Sitemap Freshness a Build Gate, Not a Hope

A sitemap goes stale silently. Nothing errors, nothing 500s — the file simply keeps
serving yesterday's URL set until somebody notices impressions flattening. The durable
fix is to make the build itself refuse to ship a sitemap that disagrees with the routes
it just generated.

Generate the sitemap from the same source the router uses, then reconcile the two:

```js
// scripts/check-sitemap-parity.mjs — run this in your build pipeline
import fs from 'fs';
import path from 'path';

const sitemapXml = fs.readFileSync('public/sitemap.xml', 'utf8');
const inSitemap = new Set(
  [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
);

// Walk the built output and collect every indexable page
const builtDir = '.next/server/app';
const built = new Set();
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(full); continue; }
    if (!entry.name.endsWith('.html')) continue;

    const html = fs.readFileSync(full, 'utf8');
    // Respect the page's own robots meta — noindex pages must NOT be in the sitemap
    if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html)) continue;

    const rel = path.relative(builtDir, full).replace(/\\/g, '/');
    const route = rel === 'index.html' ? '' : '/' + rel.replace(/\.html$/, '');
    built.add(`https://yourdomain.com${route}`);
  }
}
walk(builtDir);

const missing = [...built].filter((u) => !inSitemap.has(u));
const stale = [...inSitemap].filter((u) => !built.has(u));

if (missing.length || stale.length) {
  console.error('Sitemap parity FAILED');
  missing.forEach((u) => console.error('  built but not in sitemap:', u));
  stale.forEach((u) => console.error('  in sitemap but not built:', u));
  process.exit(1);
}
console.log(`Sitemap parity OK (${built.size} indexable pages)`);
```

Wire it into `package.json` so it cannot be skipped:

```json
{
  "scripts": {
    "build": "next build",
    "postbuild": "node scripts/check-sitemap-parity.mjs"
  }
}
```

Two failure classes this catches that a cache-header fix never will:

| Failure | What the gate sees | Why headers don't help |
| :--- | :--- | :--- |
| Page deleted, sitemap still lists it | `in sitemap but not built` | The stale URL is *in* the freshly generated file |
| New page shipped, generator missed it | `built but not in sitemap` | Revalidation serves a correct-but-incomplete sitemap |
| `noindex` page leaked into sitemap | `in sitemap but not built` | Conflicting signals; Google drops the URL |

The exit code is the point. A sitemap that is merely *fresh* can still be *wrong*; a
sitemap that reconciles against built output cannot be wrong without failing the build.

---

## Frequently Asked Questions

### Is a static `prebuild` sitemap better than a dynamic SSR sitemap?
For B2B sites under a few thousand pages, yes—it builds in milliseconds, serves fast `200 OK` responses, never hits runtime DB timeouts, and stays diffable inside Git.

### Should `lastmod` update on every page on every deploy?
No—only update `lastmod` when a page's actual meaningful content changed, so Google trusts your freshness signal.

### How fast does Cloudflare refresh a redeployed `sitemap.xml`?
Usually within seconds if HTML/XML isn't pinned with long `Edge Cache TTL` rules. If you see stale XML, purge `/sitemap.xml` specifically in Cloudflare.

---

Want automated sitemap generation and live parity checks built into your Next.js repo? Check my [Next.js development service](/services/nextjs-development) or request a [free 48-hour technical audit](/free-audit).
