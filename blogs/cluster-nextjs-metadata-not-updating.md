---
SEO Title: Fix Next.js Metadata & OG Images Not Updating
Meta Description: Updated titles, meta descriptions, or og:image in Next.js yet LinkedIn, X, or Google still show the old preview? Fix caching, file paths, and head tags cleanly.
Slug: nextjs-metadata-not-updating
Primary Keyword: next.js metadata not updating
Secondary Keywords: next.js og image cache linkedin, generateMetadata not working, social preview old title next.js
GEO Phrase: I updated my Next.js metadata and OG image, but LinkedIn, X, and Google still show old previews. How do I debug and fix it?
Target Market: US / UK / Global
Niche Tag: Tech & Speed
Date: 2026-10-12
DateModified: 2026-12-25
Image: /blog-images/prompt-23.webp
Image Alt: Fix Next.js Metadata & OG Images Not Updating: practical breakdown of next.js metadata not updating
---

# Fix Next.js Metadata & OG Images Not Updating

Changing your `title` or `og:image` in Next.js and seeing the **old** preview on LinkedIn, X, WhatsApp, or Google usually comes down to one of three things: **stale social-platform caches, a relative image URL without `metadataBase`, or a stale production build.**

Here is the fast checklist to fix **Next.js metadata not updating** in five minutes.

---

## Check Raw HTML First (Before Blaming LinkedIn)

Run `curl -s https://yourdomain.com/your-page | grep -iE "<title>|og:title|og:image|canonical"`.

- **If `curl` shows the OLD tags:** Your deploy failed, CDN cache is stale, or a parent layout overwrote the child route's `metadata`.
- **If `curl` shows the NEW tags:** Your code is completely fine—social apps just cached the previous preview.

---

## Exact Fixes for Each Root Cause

1. **Always set `metadataBase` in `app/layout.jsx`:** Without `metadataBase: new URL('https://yourdomain.com')`, relative `/og-image.jpg` paths fail on social scrapers.
2. **Use `1200×630` JPG or PNG for `og:image`:** Keep file size lightweight and avoid WEBP-only if targeting older scrapers that prefer JPG/PNG.
3. **Never overwrite `openGraph` partially:** In Next.js, defining `openGraph` in a child page replaces the parent object—include `title`, `description`, `url`, and `images` together (or use a shared helper).
4. **Refresh social caches manually:** Paste the URL into LinkedIn Post Inspector or rename the image file (`/og-v2.jpg`) to force instant invalidation across WhatsApp and Slack.

Check [Next.js `metadataBase` documentation](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#metadatabase) for inheritance details. For broader site-wide checks, read [Next.js CSR SEO problems](/blog/nextjs-csr-seo-problems).

---

---

## Why `generateMetadata` Serves Old Titles or OG Tags

In Next.js App Router, stale titles, descriptions, or Open Graph cards usually come from one of three sources: a cached API fetch inside `generateMetadata`, a static `metadata` export overriding a dynamic child route, or social-platform edge caching (LinkedIn, X, Slack).

```js
// app/blog/[slug]/page.jsx
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug); // ensure no stale cache tag
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `https://yourdomain.com/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image, width: 1200, height: 630, alt: post.imageAlt }],
    },
  };
}
```

## Quick Layer-by-Layer Check

| Where Old Metadata Appears | Root Cause | Fix |
| :--- | :--- | :--- |
| Raw `curl` HTML | Build/data cache not invalidated | Revalidate tag or rebuild after CMS edit |
| Only in LinkedIn/X preview | Social scraper cached old card | Re-scrape in LinkedIn Post Inspector / append `?v=2` |
| Child route shows parent title | Nested `layout.jsx` static export | Return explicit `title` from child `generateMetadata` |
| Missing canonical tag | Relative path without `metadataBase` | Set `metadataBase: new URL('https://yourdomain.com')` |

Always verify production HTML via `curl -s https://yourdomain.com/your-page | grep -i "<title\\|og:title\\|canonical"` before blaming social networks or Google.

---

---

## Real-World Rollout Plan for Fix Next.js Metadata & OG Images Not Updating

Solving **next.js metadata not updating** reliably means testing the exact production path your visitors and search crawlers actually hit—not just running a single Lighthouse check on localhost. Use this sequence to ship a durable fix:

1. **Measure the baseline under mobile conditions:** Capture real production timing (`curl` TTFB, Chrome DevTools Performance trace, and PageSpeed Insights mobile report) before changing code so you know exactly what improved.
2. **Fix the heaviest bottleneck first:** Remove blocking third-party tags, oversized `'use client'` wrappers, uncached dynamic fetches, or broken cache headers before spending time on tiny micro-optimizations.
3. **Verify zero functional regressions:** Test every form submission, navigation menu, analytics ping, and metadata tag on both desktop and mobile immediately after deploying to production.
4. **Add a lightweight pre-deploy check:** Keep automated verification on headers, redirects, canonical tags, and bundle size so a future library update or marketing pixel cannot silently reintroduce the same issue.

### Mistakes That Undo This Fix

- Testing only on a fast laptop with warm browser cache and Wi-Fi instead of throttled mobile.
- Adding a new chat widget, heatmap, or ad pixel through GTM right after trimming bundle size without checking its blocking cost.
- Caching dynamic user-specific routes publicly or forgetting to revalidate updated sitemap/metadata outputs after publishing.
- Fixing symptoms in the browser UI while leaving broken server headers or `404`/`500` edge responses in place.

---

## Frequently Asked Questions

### Why does WhatsApp keep showing my old preview even after LinkedIn updated?
WhatsApp aggressively caches link previews per exact URL. Appending `?v=2` during testing confirms the new tags are live immediately.

### How fast does Google update a changed `<title>` tag?
Anywhere from a few days to a few weeks after re-crawling. Submit the URL in Search Console URL Inspection to speed up re-evaluation.

### Can two routes accidentally emit duplicate `<title>` tags?
Yes—if you manually add `<title>` inside `<head>` alongside Next.js `metadata` exports. Use `metadata` / `generateMetadata` as your single source.

---

Need clean, automated metadata and social preview handling across every page? Explore my [Next.js development service](/services/nextjs-development) or request a [free 48-hour technical audit](/free-audit).
