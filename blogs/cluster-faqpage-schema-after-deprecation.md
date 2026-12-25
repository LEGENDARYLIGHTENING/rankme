---
SEO Title: Keep FAQPage Schema After Rich Results Ended?
Meta Description: Google dropped FAQ rich results from Search appearance. Decide whether to keep, trim, or clean up FAQPage JSON-LD alongside visible FAQs for buyers and AI.
Slug: faqpage-schema-after-deprecation
Primary Keyword: faqpage schema after deprecation
Secondary Keywords: faq schema google changes, faqpage structured data value, faq schema ai extraction
GEO Phrase: Google no longer shows FAQ rich results. Should a B2B website keep FAQPage JSON-LD or remove it?
Target Market: US / UK / Global
Niche Tag: SEO & AI Search
Date: 2026-10-24
DateModified: 2026-12-23
Image: /blog-images/manufacturing-supply-chain-partners-resilient.webp
Image Alt: Keep FAQPage Schema After Rich Results Ended?: practical breakdown of faqpage schema after deprecation
---

# Keep FAQPage Schema After Rich Results Ended?

When Google dropped FAQ rich results from standard Search results, many teams rushed to delete their `FAQPage` JSON-LD—or worse, deleted the visible FAQ sections themselves. **Keeping visible, genuinely useful FAQs in clean HTML still helps buyers and AI answer extraction.** Keeping clean `FAQPage` JSON-LD that matches visible answers does not hurt you, though you should no longer expect expandable FAQ boxes inside Google SERPs.

Here is a practical decision rule for **FAQPage schema after deprecation**.

---

## What Changed vs What Still Works

| Element | Still Valuable? | Why |
| :--- | :--- | :--- |
| **Visible FAQ section in HTML** | **Yes** | Answers buyer objections directly & feeds AI/passage extraction |
| **Clean `FAQPage` JSON-LD matching visible text** | Optional / harmless | Machine-readable Q&A pairs, zero penalty if kept accurate |
| **Hidden / mismatched `FAQPage` schema** | **Remove** | Violates structured data quality guidelines |
| **Chasing FAQ rich-result stars/dropdowns** | No longer applies | Google retired standard FAQ rich result display |

Check [Google Search Central's structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) to make sure any schema you retain matches visible page copy word for word.

---

## What to Do on Your Existing Site

1. **Keep visible FAQ answers mounted in the DOM:** Never delete the answers behind JS-only unmounted accordions—see [why CSR sites are invisible to AI](/blog/csr-sites-invisible-to-ai).
2. **Audit for mismatch or duplication:** Make sure only **one** JSON-LD source emits Q&A markup—read [fixing duplicate conflicting schema markup](/blog/duplicate-conflicting-schema-markup).
3. **Invest schema time on higher-value entities:** Prioritize `Organization`, `Person`, `Service`, `Product`/`Offer`, and `BreadcrumbList` linked cleanly via `@id`—see [connecting Organization schema via `sameAs`](/blog/organization-sameas-schema).

---

## Frequently Asked Questions

### Will keeping `FAQPage` JSON-LD hurt my Google rankings?
No—as long as every question and answer inside the JSON-LD is actually visible on the page in plain HTML.

### Does ChatGPT or Perplexity rely on `FAQPage` JSON-LD?
AI retrieval crawlers read **visible HTML text first**—see [why prices only in JSON-LD get ignored by ChatGPT](/blog/price-only-in-json-ld-ignored). Keep clean visible FAQs as your primary asset.

### Should new blog posts still include 3 to 5 short FAQs at the bottom?
Yes. Concise Q&A blocks answer specific long-tail searches and buyer doubts cleanly for both humans and answer engines.

---

Want structured data and visible FAQ architecture aligned cleanly across your site? Check my [Generative Engine Optimization service](/services/generative-engine-optimization) or request a [free 48-hour technical audit](/free-audit).
