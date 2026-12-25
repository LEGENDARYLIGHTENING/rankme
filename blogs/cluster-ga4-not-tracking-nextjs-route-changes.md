---
SEO Title: Fix GA4 Missing Route Changes in Next.js
Meta Description: GA4 only counting the landing page on Next.js client navigations? Track App Router soft transitions accurately without double-counting pageviews.
Slug: ga4-not-tracking-nextjs-route-changes
Primary Keyword: ga4 next.js route changes
Secondary Keywords: ga4 app router pageviews, next.js soft navigation analytics, ga4 double counting page_view
GEO Phrase: GA4 only tracks the first page a visitor opens on our Next.js site. How do we track client-side route changes cleanly?
Target Market: US / UK / Global
Niche Tag: Tech & Speed
Date: 2026-10-06
DateModified: 2026-12-23
Image: /blog-images/pillar-page-strategy-b2b-topical-authority.webp
Image Alt: Fix GA4 Missing Route Changes in Next.js: practical breakdown of ga4 next.js route changes
---

# Fix GA4 Missing Route Changes in Next.js

If a visitor lands on `/` and clicks through `/services`, `/pricing`, and `/contact`, **your Next.js App Router performs client-side soft navigations without triggering a full browser reload.** If your GA4 setup relies only on initial load scripts—or disables enhanced history measurement—every extra pageview can go missing or log twice.

Fixing **GA4 Next.js route changes** ensures funnel drop-offs and CTA clicks show up accurately inside your reports.

---

## Check Enhanced Measurement First

Before writing custom React listeners, open **GA4 Admin → Data Streams → Web Stream → Enhanced measurement → Page views → Advanced settings**:
- Confirm **Page changes based on browser history events** is **ON**.
- Verify in **GA4 Realtime** while clicking 3 internal links inside a clean incognito tab.

| Observed Realtime Result | Cause | Clean Fix |
| :--- | :--- | :--- |
| Only initial landing page appears | History event tracking off or blocked | Turn on history events OR track `usePathname()` manually |
| Every click counts **2** pageviews | Both history events AND custom `page_view` firing | Pick **one** method (never both!) |
| Zero hits at all | Script missing, consent gate, or CSP block | Check [GA4 consent mode bugs](/blog/ga4-consent-mode-tracking-issue) & [CSP headers](/blog/csp-header-blocking-forms) |

Check [Google Analytics 4 SPA measurement docs](https://support.google.com/analytics/answer/9216061) for exact history-change behavior.

---

## When to Add a Dedicated `usePathname()` Listener

If you want explicit control over query parameters, route titles, or custom conversion events, create a tiny client component reading `usePathname()` and `useSearchParams()` (wrapped in `<Suspense>`), firing `window.gtag('config', ID, { page_path })`—and disable duplicate automatic history tracking in GA4 Admin.

---

## Frequently Asked Questions

### Does missing route tracking affect Google Search Console?
No. Search Console tracks Google Search clicks independently on the SERP, not client-side browser routing.

### Should `gtag.js` load with `strategy="afterInteractive"`?
Yes—in Next.js, `afterInteractive` keeps analytics from blocking initial hero painting while capturing visits reliably.

### How can I test quickly without skewing live GA4 data?
Use **GA4 DebugView** via Tag Assistant or filter out your own office IP inside GA4 Data Stream internal-traffic rules.

---

Need reliable, clean conversion measurement wired into Next.js? Explore my [Next.js development service](/services/nextjs-development) or request a [free 48-hour tracking audit](/free-audit).
