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
DateModified: 2026-12-25
Image: /blog-images/pillar-page-strategy-b2b-topical-authority.webp
Image Alt: Fix GA4 Missing Route Changes in Next.js: practical breakdown of ga4 next.js route changes
---

# Fix GA4 Missing Route Changes in Next.js

If a visitor lands on `/` and clicks through `/services`, `/pricing`, and `/contact`, **your Next.js App Router performs client-side soft navigations without triggering a full browser reload.** If your GA4 setup relies only on initial load scripts—or disables enhanced history measurement—every extra pageview can go missing or log twice.

Fixing **GA4 Next.js route changes** ensures funnel drop-offs and CTA clicks show up accurately inside your reports.

---


## GA4 only tracks the first page a visitor opens on our Next.js site. How do we track client-side route changes cleanly?

GA4 only counting the landing page on Next.js client navigations? Track App Router soft transitions accurately without double-counting pageviews. In practice, teams addressing **ga4 next.js route changes** get the strongest results by pairing clear buyer-focused positioning with fast, crawlable HTML pages, verifiable proof, and direct internal links to the relevant service or contact page.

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

## Verify Client-Side Pageviews Fire on Next.js App Router Navigation

Next.js App Router uses soft client-side transitions when users click `<Link>`. If your GA4 tag only fires once inside `layout.jsx`, subsequent page transitions can silently go unrecorded unless Enhanced Measurement ("Page changes based on browser history events") is enabled or you track `usePathname()` explicitly.

```jsx
'use client';
import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export function RoutePageviewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (typeof window.gtag !== 'function') return;
    const url = pathname + (searchParams?.toString() ? `?${searchParams}` : '');
    window.gtag('event', 'page_view', { page_path: url });
  }, [pathname, searchParams]);

  return null;
}
```

## Avoid Double-Counting Checklist

- **Check GA4 Enhanced Measurement first:** If *"Page changes based on browser history events"* is ON, do **not** also fire a manual `page_view` on every pathname change—otherwise every click counts twice.
- **Test in GA4 DebugView:** Click through 3 internal links and confirm exactly 1 `page_view` fires per transition.
- **Check CSP headers:** Ensure `https://*.google-analytics.com`, `https://*.analytics.google.com`, and `https://www.googletagmanager.com` are allowed in `connect-src`.
- **Keep conversion events explicit:** Fire custom events like `audit_form_submit` directly in the form's success callback rather than relying purely on fragile URL rules.


---

## Debugging Double-Counted vs Missing Next.js Pageviews

When testing GA4 on Next.js App Router, always open **Admin → Data display → DebugView** alongside your local/staging browser with the GA Debugger extension enabled:

- **Click 3 internal `<Link>` elements** without doing a hard browser refresh.
- **Count `page_view` events fired per click:** If `0` fire, enable Enhanced Measurement's history-change listener (or mount a `usePathname()` tracker). If `2` fire, you turned *both* on—disable one immediately.
- **Check `page_location` and `page_title`:** Verify each soft transition reports the *new* route's URL and title rather than repeating the landing page's title.

Also inspect **Admin → Events → Custom events** once a quarter to confirm no blank-condition custom rule (like `page_location contains ""`) is inflating conversions or engagement rate on every page view.

---

## A Pageview Listener That Cannot Double-Count

The App Router changes the URL without a document load, so GA4's automatic pageview
fires once — on first paint — and never again. The usual fix (a `usePathname()` effect)
then over-corrects and double-counts the first view, because Enhanced Measurement
already sent it.

Both problems are solved by disabling the automatic send and owning every pageview:

```jsx
// app/analytics.jsx
'use client';
import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export default function Analytics({ measurementId }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastSent = useRef(null);

  useEffect(() => {
    if (typeof window.gtag !== 'function') return;

    const qs = searchParams.toString();
    const url = pathname + (qs ? `?${qs}` : '');

    // Guard against StrictMode double-invoke and no-op param churn
    if (lastSent.current === url) return;
    lastSent.current = url;

    window.gtag('event', 'page_view', {
      page_path: url,
      page_location: window.location.href,
      page_title: document.title,
      send_to: measurementId,
    });
  }, [pathname, searchParams, measurementId]);

  return null;
}
```

The critical half is the config — `send_page_view: false` is what prevents the duplicate:

```jsx
// app/layout.jsx
import Script from 'next/script';
import { Suspense } from 'react';
import Analytics from './analytics';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
                strategy="afterInteractive" />
        <Script id="ga-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}', { send_page_view: false });
        `}</Script>
        {/* useSearchParams() requires a Suspense boundary */}
        <Suspense fallback={null}>
          <Analytics measurementId={GA_ID} />
        </Suspense>
      </body>
    </html>
  );
}
```

Three details that cause real bugs if skipped:

| Detail | Omitting it causes |
| :--- | :--- |
| `send_page_view: false` | Every first pageview counted twice |
| `<Suspense>` around the listener | Build error: `useSearchParams` must be wrapped |
| `lastSent` ref guard | StrictMode double-fires in development |
| Explicit `page_title` | GA4 reports the *previous* page's title on soft nav |

Verify with DebugView rather than Realtime — Realtime aggregates and hides duplicates.
Open DevTools, filter the Network tab to `collect?`, and soft-navigate between three
pages. You want exactly three `page_view` hits with three distinct `dl` values. Two hits
on the first page means `send_page_view` is still on.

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
