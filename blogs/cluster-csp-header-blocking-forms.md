---
SEO Title: Fix CSP Headers That Break Forms & Embeds
Meta Description: Hardened Content-Security-Policy blocking contact forms, GA4, YouTube embeds, or Turnstile? Debug exact CSP directives without weakening security.
Slug: csp-header-blocking-forms
Primary Keyword: csp header blocking forms
Secondary Keywords: content security policy breaks embeds, csp script-src errors, turnstile form integration csp
GEO Phrase: Our Content-Security-Policy header is blocking contact forms, analytics, or Turnstile scripts. How do we fix it safely?
Target Market: US / UK / Global
Niche Tag: Tech & Speed
Date: 2026-11-08
DateModified: 2026-12-25
Image: /blog-images/commenting-strategies-linkedin-b2b-lead-generation.webp
Image Alt: Fix CSP Headers That Break Forms & Embeds: practical breakdown of csp header blocking forms
---

# Fix CSP Headers That Break Forms & Embeds

Strict **Content-Security-Policy (CSP)** headers are great for security—until one missing directive silently kills your contact form, blocks Cloudflare Turnstile, hides YouTube embeds, or drops every GA4 analytics hit. Visitors click "Submit," nothing happens, and you lose real leads with zero server-side error logs.

Debugging a **CSP header blocking forms** takes two minutes inside Chrome DevTools once you know which directive maps to which request.

---


## Our Content-Security-Policy header is blocking contact forms, analytics, or Turnstile scripts. How do we fix it safely?

Hardened Content-Security-Policy blocking contact forms, GA4, YouTube embeds, or Turnstile? Debug exact CSP directives without weakening security. In practice, teams addressing **csp header blocking forms** get the strongest results by pairing clear buyer-focused positioning with fast, crawlable HTML pages, verifiable proof, and direct internal links to the relevant service or contact page.

## Common CSP Directive Map

| What Broke | Exact Console Error Keyword | Directive to Update |
| :--- | :--- | :--- |
| **Form POST blocked** (Web3Forms, Formspree, HubSpot) | `violates ... form-action` / `connect-src` | Add form endpoint to `form-action` **and** `connect-src` |
| **GA4 hits silently dropped** | `Refused to connect ... analytics` | Add `https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com` to `connect-src` |
| **Turnstile / reCAPTCHA broken** | `Refused to load script` / `frame` | Add widget origin to `script-src` and `frame-src` |
| **YouTube / Loom embeds blank** | `Refused to frame` | Add embed origin to `frame-src` |
| **Google Fonts missing** | `Refused to load font/style` | Add `fonts.googleapis.com` (`style-src`) & `fonts.gstatic.com` (`font-src`) |

Check [MDN's Content-Security-Policy reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP) for exact syntax and inheritance rules.

---

## Clean Debugging Workflow (Without Turning CSP Off)

1. **Test first with `Content-Security-Policy-Report-Only`:** Deploy new policies in report-only mode on staging so real browser errors log cleanly in DevTools without breaking live users.
2. **Submit one real form and inspect Console + Network:** Copy the **exact** blocked origin printed by Chrome (`Refused to connect to 'https://...'`).
3. **Allowlist only the exact host you need:** Avoid lazy wildcards like `script-src *`—they defeat the point of CSP.
4. **Keep headers defined in ONE place:** If both `next.config.mjs` and `vercel.json` (or Cloudflare Transform Rules) emit CSP headers, browsers enforce the *intersection* of both policies—meaning one stale rule still blocks your form!

If GA4 stopped recording right after a redesign or header update, also check [GA4 migration discrepancy checks](/blog/ga4-traffic-migration-discrepancy).


---

## How to Fix Blocked Embeds Without Disabling CSP

When a strict Content Security Policy (CSP) breaks YouTube embeds, calendar widgets, contact forms, or GA4 tracking, do **not** delete the header entirely—allowlist only the exact domains you actually use.

```js
// Minimal clean CSP directive snippet (extend only for services you use)
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-src 'self' https://www.youtube.com https://cal.com",
  "img-src 'self' data: https:",
].join('; ');
```

## Fast Debugging Routine

1. Open **Chrome DevTools → Console** on the broken page and look for `Refused to load / Refused to connect / Refused to frame`.
2. Note the **exact directive** mentioned (`script-src`, `connect-src`, `frame-src`, or `img-src`) and the exact blocked domain.
3. Add *only* that domain to the matching directive in `next.config.mjs` and `vercel.json` (keep both headers in sync!).
4. Redeploy and re-test every form submission and embed in an incognito window.


---

## Keeping `next.config.mjs` and `vercel.json` CSP Headers Aligned

A subtle production bug happens when developers relax CSP rules inside `next.config.mjs` locally, test forms successfully, deploy—and forget that `vercel.json` overrides the exact same `Content-Security-Policy` header at the edge.

Test the *live* response header directly after every CSP edit:

```bash
curl -sI https://yourdomain.com/contact | grep -i content-security-policy
```

Confirm the exact hostnames required for analytics, form endpoints, reCAPTCHA/Turnstile (if used), and embedded video/calendar iframes appear once in both config files. When tightening policies later, use `Content-Security-Policy-Report-Only` first for a few days so you catch any broken third-party widget in console logs without interrupting live customer submissions.

---

## Reading a CSP Violation Before You Loosen Anything

Every blocked embed announces exactly what it needs. The console message names the
directive, the blocked URI, and the policy that rejected it — which is enough to write a
precise allowance instead of a broad one.

```
Refused to load the script 'https://challenges.cloudflare.com/turnstile/v0/api.js'
because it violates the following Content Security Policy directive: "script-src 'self'".
```

That maps to one host on one directive. The wrong response is `script-src *`; the right
one is adding `https://challenges.cloudflare.com` to `script-src`.

Collect violations in production without blocking anything, by running a report-only
policy alongside the enforced one:

```js
// next.config.mjs — ship both headers during a CSP tightening cycle
const headers = async () => [{
  source: '/(.*)',
  headers: [
    { key: 'Content-Security-Policy', value: ENFORCED_POLICY },
    { key: 'Content-Security-Policy-Report-Only', value: `${CANDIDATE_POLICY}; report-uri /api/csp-report` },
  ],
}];
```

```js
// app/api/csp-report/route.js — log what the stricter candidate WOULD have blocked
export async function POST(request) {
  const body = await request.json().catch(() => null);
  const r = body?.['csp-report'] ?? body;
  if (r) {
    console.warn('[CSP]', {
      directive: r['violated-directive'],
      blocked: r['blocked-uri'],
      document: r['document-uri'],
    });
  }
  return new Response(null, { status: 204 });
}
```

### Hosts the common B2B form stack actually needs

| Tool | Directive | Host |
| :--- | :--- | :--- |
| Cloudflare Turnstile | `script-src`, `frame-src` | `https://challenges.cloudflare.com` |
| reCAPTCHA v2/v3 | `script-src`, `frame-src` | `https://www.google.com`, `https://www.gstatic.com` |
| HubSpot forms | `script-src`, `frame-src`, `connect-src` | `https://js.hsforms.net`, `https://forms.hsforms.com` |
| Calendly | `frame-src`, `script-src` | `https://assets.calendly.com`, `https://calendly.com` |
| Stripe Checkout | `script-src`, `frame-src` | `https://js.stripe.com` |
| Any form POST target | `form-action` | The endpoint's origin |

The directive teams forget is **`form-action`**. A policy can allow the script, render
the form, and still silently refuse the submission — the form appears to do nothing on
click, with no visible error. If a form posts to a third-party endpoint, that origin must
appear in `form-action` explicitly; `default-src` does not cover it.

Verify the shipped header rather than the config file, since a platform-level header can
override or duplicate the framework's:

```bash
curl -sSI https://yourdomain.com/contact | grep -i content-security-policy | tr ';' '\n'
```

If you define CSP in both `next.config.mjs` and `vercel.json`, the platform header wins
and the framework one is ignored — keep the policy in exactly one place.

---

## Frequently Asked Questions

### Why did CSP break my form only after moving to production?
Many frameworks only attach production security headers (`vercel.json`, CDN rules, `next.config.mjs`) on deployed previews or live domains—not during local `npm run dev`.

### Does a strict CSP header improve Google SEO rankings directly?
Not directly as a ranking boost. It protects against XSS and script injection, which helps avoid security warnings and keeps client trust strong.

### What if two different CSP headers exist on the same response?
Check `curl -sI https://yourdomain.com/` for duplicate `content-security-policy:` lines. Remove duplicates so you maintain one clear source of truth.

---

Need hardened security headers that never break your forms, embeds, or GA4 tracking? Check my [Next.js development service](/services/nextjs-development) or request a [free 48-hour technical audit](/free-audit).
