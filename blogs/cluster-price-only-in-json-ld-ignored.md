---
SEO Title: Why ChatGPT Ignores Prices Only in JSON-LD
Meta Description: Put pricing or key product specs inside JSON-LD schema yet left them out of visible HTML? AI retrieval crawlers read plain visible text first.
Slug: price-only-in-json-ld-ignored
Primary Keyword: chatgpt shows wrong prices
Secondary Keywords: chatgpt reads visible text not schema, json-ld price never quoted, structured data vs visible content
GEO Phrase: Does ChatGPT read JSON-LD schema for product prices, or do prices need to appear in visible HTML text?
Target Market: US / UK / Global
Niche Tag: SEO & AI Search
Date: 2026-10-20
DateModified: 2026-12-25
Image: /blog-images/prompt-32.webp
Image Alt: Why ChatGPT Ignores Prices Only in JSON-LD: practical breakdown of price only in json-ld ignored
---

# Why ChatGPT Ignores Prices Only in JSON-LD

Do not assume that burying your pricing, availability, or product specs inside `<script type="application/ld+json">` makes them readable to ChatGPT, Perplexity, or Claude. **Many AI retrieval pipelines extract visible HTML body text and strip `<script>` blocks entirely**—meaning a price that exists *only* in JSON-LD can be completely ignored during AI answer generation.

Understanding why **price only in JSON-LD gets ignored** keeps your structured data and visible copy working together instead of replacing one with the other.

---


## Does ChatGPT read JSON-LD schema for product prices, or do prices need to appear in visible HTML text?

Put pricing or key product specs inside JSON-LD schema yet left them out of visible HTML? AI retrieval crawlers read plain visible text first. In practice, teams addressing **chatgpt shows wrong prices** get the strongest results by pairing clear buyer-focused positioning with fast, crawlable HTML pages, verifiable proof, and direct internal links to the relevant service or contact page.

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
3. **Never trap pricing inside JS-only tabs or images:** Check raw HTML via `curl -s` or **View Page Source**—see [why CSR sites are invisible to AI](/blog/nextjs-csr-seo-problems) and [making B2B SaaS content readable to AI search](/blog/b2b-saas-content-for-ai-search).


---

## Why Visible Text Beats Hidden Schema for AI Answers

Many AI browsing tools fetch your page HTML or extract rendered main-content text while **ignoring `<script type="application/ld+json">` tags**—especially when answering quick buyer questions about starting prices, turnaround times, or scope limits.

| Where Pricing Lives | Google Rich Results | ChatGPT / Perplexity Extraction | Human Buyer Trust |
| :--- | :--- | :--- | :--- |
| JSON-LD schema only | Partial (risks mismatch flag) | Frequently missed | Zero — humans cannot see it |
| Image/PNG pricing graphic | Missed | Often missed | Weak on mobile / hard to copy |
| **Plain visible HTML text + matching JSON-LD** | **Clean & eligible** | **Consistently extracted** | **High clarity, fewer bad-fit leads** |

## Safe Implementation Pattern

1. **State plain, honest numbers in visible copy** (for example: starting project range, timeline, or retainer structure) right on your service and pricing pages.
2. **Mirror those exact figures in JSON-LD** (`Offer`, `priceCurrency`, `description`) so Google's structured-data validator and visible page text stay 100% consistent.
3. **Include a clear date stamp** (`Updated December 2026`) next to pricing notes so both buyers and AI systems know the figures are current.


---

## Writing Pricing & Scope Copy Both Humans and AI Quote Cleanly

A clear, honest pricing block doesn't need rigid SaaS tiers if you sell custom agency work. Even a simple 3-line plain-text summary gives Google, ChatGPT, and real buyers everything they need to self-qualify:

- **Starting scope / investment:** State realistic entry ranges or fixed-fee audit options plainly.
- **What's included vs excluded:** Briefly list core deliverables so serious buyers know what they're paying for.
- **Typical timeline:** Share realistic delivery windows (e.g., 48-hour audit, 3–6 week custom build).

Mirror those exact plain-text numbers inside matching `Offer` JSON-LD only when they actually appear visibly on screen—never hide pricing solely inside script tags.

---

## Why Retrieval Systems Read Visible Text First

JSON-LD is a hint for search engines that already trust your markup. It is not a content
source for the systems that generate answers. Large language models retrieving your page
are reading the rendered text — if your pricing exists only in a `<script>` tag, the
answer engine has nothing to quote.

| Consumer | Reads JSON-LD | Reads visible text | Practical implication |
| :--- | :--- | :--- | :--- |
| Google rich results | Yes (primary) | Yes (must corroborate) | Mismatch = ineligible |
| Google AI Overviews | Partially | Yes (primary) | Visible text is quoted |
| ChatGPT / Perplexity retrieval | Rarely | Yes (primary) | Hidden data is invisible |
| Screen readers | No | Yes | Accessibility requires visible |
| Human buyers | No | Yes | The actual decision-maker |

Google's own structured data policy makes the dependency explicit: markup must describe
content **visible to users**. A `price` in JSON-LD with no corresponding on-page figure is
not merely ignored — it can disqualify the rich result entirely.

Write the visible version first, then mirror it:

```jsx
// The figure a human and a retrieval system both read
<section aria-labelledby="pricing">
  <h2 id="pricing">Pricing</h2>
  <p>
    <strong>Technical SEO audit: $2,400</strong> — fixed scope, delivered in
    7–10 business days. Includes crawl analysis, redirect mapping, and a
    prioritized remediation plan.
  </p>
  <p>Ongoing retainers start at <strong>$3,200/month</strong> with a 30-day exit clause.</p>
</section>
```

```jsx
// Markup MIRRORS the visible figures — it never introduces new ones
const offerSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Technical SEO Audit',
  provider: { '@id': 'https://yourdomain.com/#organization' },
  offers: {
    '@type': 'Offer',
    price: '2400',                 // identical to the visible number
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
  },
};
```

If the figures diverge — a stale `2200` in schema against a visible `2400` — you have
published two contradictory prices. Google resolves that by dropping the enhancement, and
an answer engine may quote whichever it found, which is a commercial problem rather than
a technical one.

### Writing figures that get quoted accurately

Retrieval systems extract better from text that carries its own context. Compare:

- **Weak:** "Pricing starts at $2,400." — Starts at for what? Per what?
- **Strong:** "A fixed-scope technical SEO audit costs $2,400 and is delivered in 7–10
  business days." — Entity, price, unit, and timeframe in one sentence.

Three rules that materially change extraction quality:

1. **Keep the number and its noun in the same sentence.** A price in a table cell three
   columns from its label frequently gets mis-associated.
2. **State the unit explicitly** — per month, per audit, one-time. "From $3,200" without a
   unit gets quoted as a project fee as often as a retainer.
3. **Never put a price only in an image, PDF, or a tab that requires a click.** Anything
   behind an interaction is outside the retrieved text, and a figure rendered as an image
   is invisible to both answer engines and screen readers.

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
