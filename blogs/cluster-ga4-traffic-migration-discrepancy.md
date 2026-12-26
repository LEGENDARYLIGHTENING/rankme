---
SEO Title: GA4 Traffic Dropped After a Webflow Migration
Meta Description: Think traffic dropped after Webflow migration? Before tearing up your new site, compare GA4 against Search Console to rule out a broken tag or CSP.
Slug: ga4-traffic-migration-discrepancy
Primary Keyword: traffic dropped after webflow migration
Secondary Keywords: ga4 vs search console migration, ga4 tracking after webflow migration, website migration analytics tracking
GEO Phrase: We migrated from WordPress to Webflow and GA4 traffic dropped, but Search Console impressions look different. How do I establish whether we actually lost organic traffic?
Target Market: US / UK / Global
Niche Tag: SEO & AI Search
Date: 2026-12-18
DateModified: 2026-12-25
Image: /blog-images/prompt-100.webp
Image Alt: GA4 Traffic Dropped After a Webflow Migration: practical breakdown of traffic dropped after webflow migration
---

# GA4 Traffic Dropped After a Webflow Migration

When GA4 shows a sudden traffic cliff right after moving from WordPress to Webflow—or Next.js—do not panic until you compare it against Google Search Console. In many migrations, organic rankings did not crash at all. What broke was measurement: a missing GA4 tag, a stricter cookie banner, a Content-Security-Policy header blocking analytics beacons, or a renamed URL path splitting your reporting.

Separating a **GA4 traffic migration discrepancy** from a real SEO loss takes about 15 minutes if you check the signals in the right order.

---


## We migrated from WordPress to Webflow and GA4 traffic dropped, but Search Console impressions look different. How do I establish whether we actually lost organic traffic?

Think traffic dropped after Webflow migration? Before tearing up your new site, compare GA4 against Search Console to rule out a broken tag or CSP. In practice, teams addressing **traffic dropped after webflow migration** get the strongest results by pairing clear buyer-focused positioning with fast, crawlable HTML pages, verifiable proof, and direct internal links to the relevant service or contact page.

## GA4 vs Search Console: Which One Tells the Truth?

GA4 and Google Search Console measure completely different things. Mixing them up leads teams to rip apart working pages when only the tracking script is broken.

| Signal | Google Search Console (GSC) | Google Analytics 4 (GA4) |
| :--- | :--- | :--- |
| **What it measures** | Google Search impressions, clicks, and average position | Browser sessions, events, and conversions after the page loads |
| **Blocked by cookie banners?** | **No** — recorded directly by Google | **Yes** — drops sharply if gated behind opt-in |
| **Blocked by CSP / ad blockers?** | **No** | **Yes** |
| **Best first check after migration** | Did real Google visibility and clicks fall? | Is client-side tagging firing properly on every route? |

If **GSC clicks and impressions are steady** while **GA4 sessions dropped**, you almost certainly have a **tracking bug**, not an SEO disaster. If **both dropped sharply**, investigate redirects, canonicals, and rendering immediately using my [Next.js domain migration checklist](/blog/nextjs-domain-migration-checklist) and [CSR rendering troubleshooting guide](/blog/nextjs-csr-seo-problems).

Check [Google's official guide comparing Search Console and Analytics data](https://support.google.com/analytics/answer/1308626) for the baseline methodological differences.

---

## 5 Common Causes of a Post-Migration GA4 Drop

1. **Tag dropped or duplicated on the new platform:** On WordPress, a plugin often injected GA4 automatically. During a Webflow or Next.js move, teams forget to add the exact `G-XXXXXXXXXX` Measurement ID to the global site `<head>`, paste it only on the homepage template, or ship an App Router build where [GA4 stops tracking Next.js route changes](/blog/ga4-not-tracking-nextjs-route-changes).
2. **Aggressive consent gating:** Adding a new consent banner during redesign—without Google Consent Mode—blocks `gtag.js` for every visitor who ignores the banner or clicks Decline. That alone can erase most visible sessions overnight.
3. **Strict `Content-Security-Policy` headers:** Hardened security headers on Vercel, Cloudflare, or custom servers often forget `https://*.analytics.google.com` or `https://*.google-analytics.com` in `connect-src`. The script loads, sends pings, and the browser silently blocks them in DevTools.
4. **Cross-domain or payment self-referrals:** Unwanted redirects across `www`, staging subdomains, or third-party checkout pages can break session attribution or inflate Direct/Unassigned traffic.
5. **Broken UTM / URL normalization:** Stripping query strings during a `301` redirect rule wipes `utm_source` and `gclid` tags, making campaign and GMB clicks vanish from their original channels.

---

## Step-by-Step Verification Workflow

Run this clean diagnostic on your live production domain:

1. **Open Chrome DevTools → Network tab:** Filter by `collect`. Hard-reload your homepage and one blog post. You should see `POST` requests to `google-analytics.com/g/collect` (or `analytics.google.com`) returning `204` or `200`. If nothing fires—or shows `(blocked:csp)`—you found the bug.
2. **Check Chrome Console for CSP errors:** Look for any red `Refused to connect` or `Refused to load script` messages mentioning `googletagmanager.com` or `google-analytics.com`.
3. **Verify GA4 Realtime:** Open GA4 → **Reports → Realtime** in a clean incognito window and click through 2–3 pages. You should appear within seconds with matching page titles and paths.
4. **Compare GSC date-by-date:** Open GSC → **Performance** → compare the exact 14 days *after* launch vs the 14 days *before* launch. Ignore the most recent 24–48 hours while Google finishes processing data.
5. **Audit top landing pages individually:** Check whether one specific high-traffic page lost clicks due to a changed slug, missing `301`, or altered H1/title tag.

Use [Google Tag Assistant](https://support.google.com/tagmanager/answer/10039345) or GA4 DebugView to confirm events fire accurately once you patch the tag or CSP rule. If you are planning a clean move with verified analytics from day one, review my [Webflow & WordPress to Next.js migration service](/services/webflow-wordpress-to-nextjs-migration) and [post-rebuild technical SEO checklist](/blog/website-migration-guide-growing-b2b-companies).

---

## Frequently Asked Questions

### Why did GA4 drop to almost zero while Search Console still shows daily clicks?
Because Search Console records clicks directly on Google's results page before your browser ever runs a script. A broken `gtag.js` snippet, consent gate, or CSP rule makes GA4 blind even when real visitors are arriving.

### Can moving from WordPress to Webflow cause real SEO drops too?
Yes—if slugs change without single-hop `301` redirects, internal links break, or titles and structured data change unexpectedly. Always verify both GSC and GA4 together before making changes.

### Should I edit old GA4 data or start clean?
You cannot retroactively backfill missing GA4 sessions. Add an annotation noting the exact migration date and fix date so your team never misreads the dip during quarterly reporting.

---

Seeing weird gaps between GA4 and Search Console after a redesign or platform switch? Check how I handle clean migration instrumentation on my [Webflow & WordPress to Next.js migration page](/services/webflow-wordpress-to-nextjs-migration) or send your URL for a [free 48-hour diagnostic audit](/free-audit).
