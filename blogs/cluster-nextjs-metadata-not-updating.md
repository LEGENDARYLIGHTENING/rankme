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


## I updated my Next.js metadata and OG image, but LinkedIn, X, and Google still show old previews. How do I debug and fix it?

Updated titles, meta descriptions, or og:image in Next.js yet LinkedIn, X, or Google still show the old preview? Fix caching, file paths, and head tags cleanly. In practice, teams addressing **next.js metadata not updating** get the strongest results by pairing clear buyer-focused positioning with fast, crawlable HTML pages, verifiable proof, and direct internal links to the relevant service or contact page.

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

## Clearing Stale Social Card Previews After Updating OG Images

When `curl -s` confirms your live HTML already contains the updated `<meta property="og:image">` and `<meta property="og:title">` tags—yet Slack, LinkedIn, or X still displays the *old* thumbnail—the issue is social-network cache, not Next.js:

- **LinkedIn:** Paste the URL into **LinkedIn Post Inspector** to force an immediate cache refresh.
- **Facebook / Meta:** Run the URL through **Meta Sharing Debugger → Scrape Again**.
- **X / Twitter & Slack:** Append a harmless query string when testing (or rename the updated image filename, e.g., `hero-v2.webp`) so external scrapers fetch fresh bytes immediately.

Changing the image filename when doing a major thumbnail overhaul guarantees every network picks up the new visual right away.

---

## Tracing Which Layer Is Serving the Old Tag

Stale metadata has four possible owners, and they fail in a fixed order. Testing them
out of order wastes hours — people usually start with the social platform, which is the
*least* likely culprit.

Walk it from the origin outward:

```bash
URL="https://yourdomain.com/blog/your-post"

# 1. ORIGIN — bypass the CDN entirely. If this is stale, it is a build problem.
curl -sS -H 'Cache-Control: no-cache' -H 'Pragma: no-cache' "$URL" \
  | grep -oE '<title>[^<]*|property="og:(title|image|url)" content="[^"]*'

# 2. CDN — is the edge holding a cached copy?
curl -sSI "$URL" | grep -iE 'x-vercel-cache|age|cache-control|x-nextjs-'
```

| Layer | Signal that it is the culprit | Fix |
| :--- | :--- | :--- |
| **Build output** | Origin fetch with `no-cache` still shows old tag | `generateMetadata` reading stale data; rebuild |
| **ISR / data cache** | `x-nextjs-cache: HIT`, `age` high | `revalidatePath()` or shorter `revalidate` |
| **CDN edge** | `x-vercel-cache: HIT`, origin is correct | Purge, or set `s-maxage` deliberately |
| **Social scraper** | Origin + CDN correct, card still old | Re-scrape in the platform's debugger |

Only the fourth needs a platform debugger — and each caches independently, so clearing
one does nothing for the others:

- **LinkedIn** — Post Inspector (`linkedin.com/post-inspector/`). Caches roughly 7 days
  and will not re-fetch early; a changed `og:image` URL is the only reliable bypass.
- **Facebook / Instagram** — Sharing Debugger, "Scrape Again".
- **X/Twitter** — reads the card fresh more often; usually resolves on its own.
- **Slack / WhatsApp** — append a throwaway query (`?v=2`) to force a new unfurl.

Because LinkedIn's cache is effectively immutable for a week, **version the asset path
rather than overwriting it**:

```js
// Changing the filename guarantees a fresh fetch; overwriting og-image.jpg does not.
export const metadata = {
  openGraph: {
    images: [{ url: 'https://yourdomain.com/og/post-slug-v2.jpg', width: 1200, height: 630 }],
  },
};
```

If `generateMetadata` reads from a CMS, the stale value is usually the fetch cache, not
the renderer. Make the dependency explicit so a content edit actually invalidates it:

```js
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await fetch(`${API}/posts/${slug}`, {
    next: { tags: [`post:${slug}`], revalidate: 3600 },
  }).then((r) => r.json());

  return { title: post.title, description: post.excerpt };
}
```

Then invalidate on publish from your CMS webhook with
`revalidateTag(\`post:${slug}\`)` — targeted, instant, and it does not require a
full redeploy.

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
