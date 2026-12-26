---
SEO Title: Fix Conflicting Schema Blocks Across Plugins
Meta Description: Running Yoast, Rank Math, a review plugin, and hardcoded theme JSON-LD all at once? Consolidate duplicate schema into one clean source of truth.
Slug: duplicate-conflicting-schema-markup
Primary Keyword: duplicate conflicting schema markup
Secondary Keywords: multiple json-ld sources, wordpress schema plugin conflict, localbusiness review schema errors
GEO Phrase: Our site outputs Organization and Review schema from multiple plugins and theme code. How do we consolidate conflicting JSON-LD?
Target Market: US / UK / Global
Niche Tag: Website Strategy
Date: 2026-10-21
DateModified: 2026-12-25
Image: /blog-images/linkedin-thought-leadership-strategy-generates-b2b-meetings.webp
Image Alt: Fix Conflicting Schema Blocks Across Plugins: practical breakdown of duplicate conflicting schema markup
---

# Fix Conflicting Schema Blocks Across Plugins

A surprisingly common bug on established WordPress and agency-rebuilt sites is **schema collision**: a theme outputs one `Organization` block with your old phone number, an SEO plugin outputs a second one with a slightly different legal name, and a review widget injects a third. Instead of clarity, Google gets contradicting facts about who you are.

Eliminating **duplicate conflicting schema markup** establishes **one** reliable source of truth across every page template.

---


## Our site outputs Organization and Review schema from multiple plugins and theme code. How do we consolidate conflicting JSON-LD?

Running Yoast, Rank Math, a review plugin, and hardcoded theme JSON-LD all at once? Consolidate duplicate schema into one clean source of truth. In practice, teams addressing **duplicate conflicting schema markup** get the strongest results by pairing clear buyer-focused positioning with fast, crawlable HTML pages, verifiable proof, and direct internal links to the relevant service or contact page.

## How to Spot Schema Collisions in 60 Seconds

1. Run your homepage and one service page through **Google's Rich Results Test** and the **Schema.org Validator**.
2. Count how many `Organization`, `LocalBusiness`, `Product`, or `BreadcrumbList` objects appear in the detected items list.
3. **Fail condition:** More than one entity describing the same business with conflicting names, addresses, logos, URLs, or ratings.

Common culprits:
- Hardcoded JSON-LD inside `header.php` or a layout file running alongside Yoast / Rank Math
- Duplicate review/rating plugins outputting conflicting `AggregateRating` values
- Old staging/template names left inside one snippet after a rebrand

---

## Clean Consolidation Rules

- **Pick ONE owner per schema type:** Keep global entities (`WebSite`, `Organization`, `Person`) inside your root layout only—see [structuring B2B schema markup and `@graph` entity graphs](/blog/schema-markup-b2b-product-service-pages).
- **Emit page-specific schema strictly on that route:** `Service`, `Product`, `Article`/`BlogPosting`, and `BreadcrumbList` belong only inside their respective templates.
- **Disable duplicate plugin outputs:** If you render custom JSON-LD inside Next.js or a clean theme, strip unused plugin schema generators so zero duplicate blocks compete.
- **Verify visible parity:** Every price, review, FAQ, and contact detail inside JSON-LD must match the rendered HTML—see [why ChatGPT ignores prices only in JSON-LD](/blog/price-only-in-json-ld-ignored).


---

## How Conflicting JSON-LD Happens (and How to Clean It Up)

Duplicate structured data usually appears when two layers inject schema independently: for example, a WordPress SEO plugin outputs `Article` + `Organization`, while a theme or Google Tag Manager script injects a second, slightly different `Organization` block with missing fields or a different URL.

## Common Conflicts to Audit

| Conflict Type | Symptom in Validator | Clean Fix |
| :--- | :--- | :--- |
| **Two `Organization` blocks** | Different `@id`, logo, or `sameAs` arrays | Keep one sitewide `@id` graph in root layout |
| **Duplicate `Article` schema** | Missing `author` on one copy | Remove theme/GTM duplicate; emit once server-side |
| **Stale template copy** | Schema describes wrong page or old brand name | Bind JSON-LD directly to page metadata object |
| **Mismatch with visible UI** | Prices, FAQs, or dates absent from page text | Only mark up facts actually rendered on screen |

## Verification Routine

1. Run **Schema Markup Validator** on your homepage, one service page, and one blog post.
2. Count how many `<script type="application/ld+json">` tags render per page—ideally one unified `@graph` connected via consistent `@id` URIs (`#organization`, `#website`, `#webpage`).
3. Confirm every `url`, `name`, `image`, and `dateModified` matches the visible HTML on the live production URL.
4. Re-inspect modified templates inside Search Console to confirm zero parsing errors.


---

## Building One Unified `@graph` JSON-LD Block

The cleanest way to prevent competing schema fragments is emitting a single root `@graph` connecting your `Organization`, `WebSite`, and `WebPage`/`Article` nodes via stable `@id` references:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://yourdomain.com/#org", "name": "Your Brand", "url": "https://yourdomain.com" },
    { "@type": "WebSite", "@id": "https://yourdomain.com/#site", "url": "https://yourdomain.com", "publisher": { "@id": "https://yourdomain.com/#org" } }
  ]
}
```

Check your WordPress plugins, theme header scripts, and Google Tag Manager containers for leftover `application/ld+json` snippets before shipping—removing duplicate blocks immediately eliminates contradictory brand names, broken logo URLs, and missing required fields.

---

## Auditing Every JSON-LD Block a URL Actually Emits

Conflicts are invisible in source view because the blocks come from different places —
the framework layout, a plugin, a page component, and sometimes a tag manager. Extract
them from the rendered HTML and count the types:

```bash
curl -sS https://yourdomain.com/your-page \
  | python3 -c "
import sys, re, json, collections
html = sys.stdin.read()
blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', html, re.S)
print(f'{len(blocks)} JSON-LD block(s)')
types = collections.Counter()
def walk(node):
    if isinstance(node, dict):
        t = node.get('@type')
        if isinstance(t, str): types[t] += 1
        elif isinstance(t, list):
            for x in t: types[x] += 1
        for v in node.values(): walk(v)
    elif isinstance(node, list):
        for v in node: walk(v)
for b in blocks:
    try: walk(json.loads(b))
    except json.JSONDecodeError as e: print('  INVALID JSON:', e)
for t, n in types.most_common():
    flag = '  <-- DUPLICATE' if n > 1 and t in {'Organization','WebSite','BreadcrumbList','Article','BlogPosting','Product','FAQPage','AggregateRating'} else ''
    print(f'  {n:>2}  {t}{flag}')
"
```

Types where more than one instance on a single URL is a genuine conflict:

| Type | Allowed per URL | Conflict symptom |
| :--- | :--- | :--- |
| `Organization` | 1 (site-wide) | Google picks one arbitrarily; logo/name flip |
| `WebSite` | 1 | Sitelinks searchbox stops appearing |
| `BreadcrumbList` | 1 per trail | Breadcrumbs vanish from SERP |
| `Article` / `BlogPosting` | 1 | Article rich result dropped |
| `AggregateRating` | 1 per item | Ratings suppressed entirely |
| `FAQPage` | 1 | Only one set parsed, usually the first |

The fix is architectural, not cosmetic: emit **one** `@graph` per page, with stable `@id`
values that other nodes reference instead of re-declaring.

```jsx
// Site-wide entities live once, in the root layout
const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': 'https://yourdomain.com/#organization',
      name: 'Your Company', url: 'https://yourdomain.com' },
    { '@type': 'WebSite', '@id': 'https://yourdomain.com/#website',
      url: 'https://yourdomain.com',
      publisher: { '@id': 'https://yourdomain.com/#organization' } },
  ],
};
```

```jsx
// Page-level schema REFERENCES those ids — it never repeats them
const articleGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'BlogPosting',
      '@id': `https://yourdomain.com/blog/${slug}#article`,
      headline: post.title,
      publisher: { '@id': 'https://yourdomain.com/#organization' },  // reference, not copy
      author: { '@id': 'https://yourdomain.com/#founder' },
      mainEntityOfPage: { '@type': 'WebPage', '@id': `https://yourdomain.com/blog/${slug}` } },
  ],
};
```

That `{ '@id': ... }` reference is the whole technique. It gives Google one
unambiguous entity graph instead of four competing descriptions, and it keeps payload
down — a page emitting `Organization` four times is shipping the same facts repeatedly
while making them less trustworthy, not more.

If a plugin or tag manager injects its own block, disable it there rather than trying to
reconcile both. Two valid blocks still conflict.

---

## Frequently Asked Questions

### Can two separate JSON-LD `<script>` tags exist on the same page?
Yes—as long as they describe distinct entities (or connect cleanly via matching `@id` values) and never contradict each other.

### Does moving to Next.js make schema management cleaner?
Yes—you replace 4 competing WordPress plugins with one typed, version-controlled JSON-LD component checked automatically on every build.

### Should I delete old `Review` schema if it triggers GSC warnings?
Yes—fix invalid nesting (like redundant `itemReviewed`) or remove unsupported/unverified review markup cleanly. See [Google review schema errors](/blog/google-review-schema-errors).

---

Want one clean, version-controlled JSON-LD schema architecture with zero plugin conflicts? Explore my [Webflow & WordPress to Next.js migration service](/services/webflow-wordpress-to-nextjs-migration) or request a [free 48-hour technical audit](/free-audit).
