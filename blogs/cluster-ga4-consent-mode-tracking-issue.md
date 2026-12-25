---
SEO Title: Fix GA4 Tracking Broken by Cookie Consent
Meta Description: Cookie banner killing GA4 traffic—either firing before consent or tracking zero users after Accept? Debug Consent Mode v2 and CMP triggers cleanly.
Slug: ga4-consent-mode-tracking-issue
Primary Keyword: ga4 consent mode tracking issue
Secondary Keywords: cookie consent killed ga4, consent mode v2 data loss, gdpr banner broke analytics
GEO Phrase: Our GA4 either tracks before consent or stops completely after users click Accept. How do we debug Consent Mode v2 and our cookie banner?
Target Market: US / UK / Global
Niche Tag: Tech & Speed
Date: 2026-11-06
DateModified: 2026-12-23
Image: /blog-images/nutraceutical-distribution-partners-networks.webp
Image Alt: Fix GA4 Tracking Broken by Cookie Consent: practical breakdown of ga4 consent mode tracking issue
---

# Fix GA4 Tracking Broken by Cookie Consent

One of the most common measurement bugs on modern B2B websites is a cookie banner that does the exact opposite of what you intended: **either GA4 ignores "Essential Only" and fires anyway, or it refuses to track even after a visitor clicks "Accept."**

A clean fix for any **GA4 consent mode tracking issue** starts by checking the exact order of execution inside the browser—not just toggling plugin checkboxes.

---

## 3 Bugs That Break Cookie Banners + GA4

| Symptom Observed | Root Cause | Fix |
| :--- | :--- | :--- |
| **GA4 tracks 0 users even after Accept** | `gtag('consent', 'update', ...)` never fires, or `analytics_storage` stays `denied` forever | Verify `update` event fires immediately on click |
| **GA4 tracks visitors who clicked Decline** | Hardcoded `gtag.js` snippet loads unconditionally before the CMP initializes | Remove duplicate hardcoded snippets; enforce single source |
| **80%+ drop in reported traffic overnight** | Banner blocks script entirely for non-EU visitors who ignore the popup | Configure region-appropriate Consent Mode defaults |

Check [Google's official Consent Mode documentation](https://developers.google.com/tag-platform/security/guides/consent) for exact `default` vs `update` timing rules.

---

## 5-Minute Debugging Check in Chrome

1. **Open an Incognito window with DevTools → Network tab** (filter by `collect`).
2. **Before clicking anything on the banner:** Check whether `g/collect` fires, and inspect the `gcs=` query parameter (`G100` = denied, `G101` = analytics granted, `G111` = both granted).
3. **Click "Accept":** Confirm a `consent` `update` call fires cleanly and new pageviews send `gcs=G101` (or `G111`).
4. **Check Console for CSP errors:** Even a valid Accept click fails if your `Content-Security-Policy` blocks `google-analytics.com`—see [CSP headers breaking forms and scripts](/blog/csp-header-blocking-forms).
5. **Check for duplicate plugins/tags:** Running both a cookie plugin's GA integration and a separate GTM tag routinely creates conflicting consent states.

Note: Always confirm your actual privacy and regional consent requirements with qualified legal counsel. Technical settings implement *your* policy; a banner alone never guarantees legal compliance.

---

## Frequently Asked Questions

### Why did switching cookie plugins cut my GA4 numbers by 70%?
Either the new banner is misconfigured (blocking tracking even after Accept), or your previous setup was tracking unconditionally and you are now seeing only explicit opt-ins.

### Should I check Google Search Console alongside GA4?
Yes. Search Console measures Google Search clicks directly without cookies, making it your ground truth when analytics drops suddenly—see [GA4 migration discrepancy checks](/blog/ga4-traffic-migration-discrepancy).

### Where should Google's `consent default` command execute?
Before any `gtag('config', ...)` or GTM tracking tags fire, so tags always inherit the right initial consent state from the first millisecond.

---

Need clean, accurate GA4 and conversion measurement wired without broken banner conflicts? Explore my [Next.js development service](/services/nextjs-development) or request a [free 48-hour tracking audit](/free-audit).
