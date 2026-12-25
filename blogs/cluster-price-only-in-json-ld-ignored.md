---
SEO Title: Why ChatGPT Ignores Prices Only in JSON-LD
Meta Description: Put pricing or key product specs inside JSON-LD schema yet left them out of visible HTML? AI retrieval crawlers read plain visible text first.
Slug: price-only-in-json-ld-ignored
Primary Keyword: price only in json-ld ignored
Secondary Keywords: chatgpt reads visible text not schema, json-ld price never quoted, structured data vs visible content
GEO Phrase: Does ChatGPT read JSON-LD schema for product prices, or do prices need to appear in visible HTML text?
Target Market: US / UK / Global
Niche Tag: SEO & AI Search
Date: 2026-10-20
DateModified: 2026-12-23
Image: /blog-images/prompt-32.webp
Image Alt: Why ChatGPT Ignores Prices Only in JSON-LD: practical breakdown of price only in json-ld ignored
---

# Why ChatGPT Ignores Prices Only in JSON-LD

Do not assume that burying your pricing, availability, or product specs inside `<script type="application/ld+json">` makes them readable to ChatGPT, Perplexity, or Claude. **Many AI retrieval pipelines extract visible HTML body text and strip `<script>` blocks entirely**—meaning a price that exists *only* in JSON-LD can be completely ignored during AI answer generation.

Understanding why **price only in JSON-LD gets ignored** keeps your structured data and visible copy working together instead of replacing one with the other.

---

## Visible Text vs JSON-LD: Who Reads What?

| Consumer | Reads Visible HTML Text? | Relies on JSON-LD Schema? |
| :--- | :--- | :--- |
| **Human buyers** | **Yes** | No |
| **Google Search / Rich Results** | **Yes** | **Yes** (validates against visible text) |
| **ChatGPT / Perplexity / Claude retrieval** | **Yes (primary source)** | Often skipped or secondary |

Even Google explicitly requires structured data to **mirror visible page content**—hiding prices, FAQs, or specs inside schema alone breaks both user trust and eligibility. Check [Google Search Central's Product/Offer schema docs](https://developers.google.com/search/docs/appearance/structured-data/product) for exact parity rules.

---

## Clean Rule for Every Commercial Page

1. **Always display key facts in plain server-rendered HTML first:** Price, currency, billing interval, key deliverables, plan limits, and regional availability.
2. **Mirror those exact same numbers inside `Product` / `Offer` JSON-LD:** Keep values dynamically generated from the same data object so visible text and schema can never drift out of sync.
3. **Never trap pricing inside JS-only tabs or images:** Check raw HTML via `curl -s` or **View Page Source**—see [why CSR sites are invisible to AI](/blog/csr-sites-invisible-to-ai) and [making B2B SaaS content readable to AI search](/blog/b2b-saas-content-for-ai-search).

---

## Frequently Asked Questions

### Should we stop writing JSON-LD schema completely?
No. JSON-LD still powers Google entity disambiguation (`Organization`, `sameAs`, `@id`), breadcrumbs, and rich results—it just **supports** visible text rather than replacing it.

### Why do AI engines sometimes quote a competitor's price instead of mine?
If their price sits in plain server-rendered HTML with currency and update date clearly stated—while yours is hidden behind "Contact Sales" or buried inside scripts—AI pulls the verifiable visible figure.

### How can I check quickly whether AI bots can see my price?
Open **View Page Source** in Chrome (not Inspect Element) and search for your price figure inside the visible body HTML outside any `<script>` tag.

---

Want commercial pages structured cleanly for both Google rich results and AI answer engines? Check my [Generative Engine Optimization service](/services/generative-engine-optimization) or request a [free 48-hour technical audit](/free-audit).
