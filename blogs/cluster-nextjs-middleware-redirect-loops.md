---
SEO Title: Debug Next.js Middleware Redirect Loops
Meta Description: Hit ERR_TOO_MANY_REDIRECTS after adding Next.js middleware for www, trailing slashes, or 410 rules? Isolate conflicting CDN and config rules fast.
Slug: nextjs-middleware-redirect-loops
Primary Keyword: next.js middleware redirect loop
Secondary Keywords: err_too_many_redirects next.js vercel, trailing slash middleware conflict, cloudflare next.js redirect loop
GEO Phrase: Our Next.js site shows ERR_TOO_MANY_REDIRECTS after adding middleware and Cloudflare rules. How do we debug and fix the loop?
Target Market: US / UK / Global
Niche Tag: Tech & Speed
Date: 2026-10-10
DateModified: 2026-12-23
Image: /blog-images/prompt-24.webp
Image Alt: Debug Next.js Middleware Redirect Loops — visual guide for B2B teams
---

# Debug Next.js Middleware Redirect Loops

`ERR_TOO_MANY_REDIRECTS` usually happens when **two layers argue over the same URL**: Cloudflare tries to force HTTPS or `www`, Vercel tries to force non-`www`, Next.js strips trailing slashes while `next.config.mjs` adds them back, or middleware matches its own redirect target.

Fixing a **Next.js middleware redirect loop** is easy once you trace each raw hop with `curl`.

---

## Trace the Exact Loop First

```bash
curl -sIL --max-redirs 10 https://yourdomain.com/
```

Look at which two URLs keep alternating (`A → B → A`):
- **`http://` ↔ `https://`:** Cloudflare SSL mode is set to **Flexible** while Vercel/origin expects HTTPS. Switch Cloudflare SSL to **Full (strict)**.
- **`www.` ↔ apex:** Cloudflare Redirect Rule sends `www → apex` while Vercel domain settings redirect `apex → www`. Pick **one** canonical host in *both* dashboards.
- **`/page` ↔ `/page/`:** Next.js `trailingSlash` setting conflicts with a manual regex inside `middleware.js` or `vercel.json`.
- **Middleware intercepting static files:** Overly broad `matcher` catches `/_next/static/`, icons, or `sitemap.xml`.

Check [Next.js middleware matcher docs](https://nextjs.org/docs/app/api-reference/file-conventions/middleware#matcher) and pair with [fixing persistent GSC redirect errors](/blog/gsc-redirect-error-fix).

---

## Golden Rule: One Layer Owns Each Redirect

Keep redirect responsibilities cleanly separated:
- **CDN/DNS layer:** `http → https` + `www → apex` in a single `301` hop.
- **Next.js config (`next.config.mjs` / `vercel.json`):** Static legacy slug `301` redirects.
- **Edge middleware:** `410 Gone` lookups (fast `Set`) and lightweight slash normalization.

---

## Frequently Asked Questions

### Why did my redirect loop only happen on production and not localhost?
Localhost doesn't sit behind Cloudflare SSL modes, Vercel domain redirects, or `vercel.json` edge rules. Always test redirects on a preview deploy and with `curl -sIL`.

### Does `skipTrailingSlashRedirect: true` help in Next.js?
Yes—if your own `middleware.js` handles trailing-slash removal cleanly alongside `www` stripping so both happen in **one** hop instead of two.

### Will a brief redirect loop hurt rankings?
Fixing it within hours causes minimal impact; leaving it live for days blocks Googlebot and shows up inside GSC **Redirect errors**.

---

Need clean, single-hop edge routing with zero redirect conflicts? Explore my [Next.js development service](/services/nextjs-development) or request a [free 48-hour technical audit](/free-audit).
