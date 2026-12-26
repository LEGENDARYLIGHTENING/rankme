---
SEO Title: Sitemap Says Success but Pages Stay Discovered
Meta Description: Trusting GSC's green "Success" sitemap status? A www vs non-www or trailing-slash mismatch inside sitemap.xml can stall indexing with zero errors reported.
Slug: sitemap-success-pages-not-indexed
Primary Keyword: sitemap success pages not indexed
Secondary Keywords: sitemap www mismatch not indexed, gsc sitemap success but discovered, fix sitemap url mismatch indexing
GEO Phrase: Why does Google Search Console show sitemap status Success while my pages stay stuck in Discovered - currently not indexed?
Target Market: US / UK / Global
Niche Tag: SEO & AI Search
Date: 2026-11-23
DateModified: 2026-12-25
Image: /blog-images/prompt-49.webp
Image Alt: Sitemap Says Success but Pages Stay Discovered: practical breakdown of sitemap success pages not indexed
---

# Sitemap Says Success but Pages Stay Discovered

Google Search Console's green **`Success`** badge on `sitemap.xml` only means one thing: **the XML file downloaded and parsed without syntax errors.** It does **not** mean the URLs inside return `200 OK`, match your canonical domain, or skip redirects.

One of the sneakiest **sitemap success pages not indexed** bugs happens when a generator writes `https://www.domain.com/...` URLs (or `/page/` with trailing slashes) while your live server `301`-redirects every request to `https://domain.com/...`. GSC stays happily green while Googlebot hits redirects on every single sitemap entry.

---


## Why does Google Search Console show sitemap status Success while my pages stay stuck in Discovered - currently not indexed?

Trusting GSC's green "Success" sitemap status? A www vs non-www or trailing-slash mismatch inside sitemap.xml can stall indexing with zero errors reported. In practice, teams addressing **sitemap success pages not indexed** get the strongest results by pairing clear buyer-focused positioning with fast, crawlable HTML pages, verifiable proof, and direct internal links to the relevant service or contact page.

## 4 Sitemap Mismatches GSC Marks as "Success"

| Mismatch Inside `sitemap.xml` | What Happens When Googlebot Reads It |
| :--- | :--- |
| **`www` URLs on a non-`www` site** (or vice versa) | Every URL triggers a `301` redirect before reaching content |
| **Trailing slashes disagree** (`/post/` vs `/post`) | Sitemap conflicts with `<link rel="canonical">` |
| **HTTP instead of HTTPS** | Extra hop + diluted canonical signal |
| **`noindex` or `404`/`410` URLs left in XML** | Mixed signals slow crawl trust across the whole site |

Check [Google Search Central's sitemap guidelines](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) for the exact canonical-only rule.

---

## The 2-Minute Automated Parity Check

Never trust the green badge alone. Inspect the raw XML and test live status codes:

1. Open `https://yourdomain.com/sitemap.xml` directly in your browser (or `curl -s`). Check the exact scheme (`https://`), host (`www` vs apex), and trailing slash on the first 5 `<loc>` entries.
2. Compare one `<loc>` entry **character for character** against that page's rendered `<link rel="canonical">`.
3. Run `curl -sI` on 5 URLs straight from the sitemap. **Every single one must return `HTTP 200` on the very first response**—zero `301`, zero `302`, zero `404`, zero `X-Robots-Tag: noindex`.
4. Automate this check inside CI/CD or post-deploy scripts so a bad sitemap edit—or a [stale Next.js sitemap.xml cache after deploys](/blog/nextjs-sitemap-xml-stale-cache)—can never silently ship to production.

Pair this check with [how to fix Discovered - currently not indexed](/blog/discovered-currently-not-indexed-fix) and [Google chose different canonical fixes](/blog/google-chose-different-canonical-fix).


---

## Why "Sitemap: Success" Still Leaves Pages Unindexed

Search Console showing **Success** in green only confirms Google *downloaded and parsed the XML file* cleanly—it does **not** guarantee every listed URL earned a spot in the index.

| GSC Status | What It Actually Means | Next Action |
| :--- | :--- | :--- |
| **Discovered – currently not indexed** | Google saw the URL but deferred crawling | Improve internal links from strong indexed pages |
| **Crawled – currently not indexed** | Google read the page and held it out | Check thin copy, overlap, or weak differentiation |
| **Alternate page with proper canonical** | Duplicate pointing to another URL | Ensure sitemap lists *only* final canonical URLs |
| **Excluded by 'noindex' tag** | Deliberate or accidental `noindex` | Confirm whether page belongs in sitemap |

Focus first on your highest-intent commercial pages: verify HTTP `200 OK`, self-referencing canonical, strong in-prose internal links from indexed hubs, and genuinely distinct content worth indexing.


---

## Reading the Gap Between `All Known Pages` and `All Submitted Pages`

Inside **GSC → Indexing → Pages**, never panic solely at the default **All known pages** chart—it mixes your real sitemap together with years of retired `410`s, `301` redirects, UTM links, and old staging paths.

- Switch the top dropdown to **All submitted pages** to inspect *only* the canonical URLs currently inside `sitemap.xml`.
- Check the **Last update** timestamp in the top right corner—freshly pushed batches often take several days to appear in that chart.
- Fix only real blockers on submitted canonical pages (`noindex`, accidental `404`, duplicate canonical, or zero inbound links); leave deliberate historical `410`s and `301`s alone.

---

## Auditing Every Sitemap URL for Index Eligibility

"Success" in Search Console means the XML parsed. It says nothing about whether the URLs
inside are eligible for indexing. Four conditions silently disqualify a listed URL, and
all four are checkable from the command line.

```bash
# Extract every URL, then assert the four conditions on each
curl -sS https://yourdomain.com/sitemap.xml \
  | grep -oE '<loc>[^<]+</loc>' | sed -E 's|</?loc>||g' \
  | while read -r url; do
      out=$(curl -sS -o /tmp/p.html -w '%{http_code} %{url_effective}' -L "$url")
      code=$(echo "$out" | cut -d' ' -f1)
      final=$(echo "$out" | cut -d' ' -f2)
      canon=$(grep -oE '<link rel="canonical" href="[^"]+"' /tmp/p.html | sed -E 's|.*href="([^"]+)".*|\1|')
      robots=$(grep -oiE '<meta[^>]+name="robots"[^>]+content="[^"]+"' /tmp/p.html | grep -oiE 'noindex' || true)

      status="OK"
      [ "$code" != "200" ] && status="BAD_STATUS($code)"
      [ "$final" != "$url" ] && status="REDIRECTS_TO($final)"
      [ -n "$canon" ] && [ "$canon" != "$url" ] && status="CANONICAL_ELSEWHERE($canon)"
      [ -n "$robots" ] && status="NOINDEX"

      printf '%-6s %s\n' "$status" "$url"
    done | grep -v '^OK'
```

Anything this prints is a URL you are asking Google to index while simultaneously telling
it not to:

| Finding | Contradiction | Fix |
| :--- | :--- | :--- |
| `BAD_STATUS(404/410)` | Sitemap lists a dead page | Remove from sitemap generator |
| `REDIRECTS_TO(...)` | Sitemap lists a non-final URL | List the destination instead |
| `CANONICAL_ELSEWHERE(...)` | "Index this" + "the real one is over there" | Make canonical self-referencing, or drop the URL |
| `NOINDEX` | Directly contradictory signals | Remove from sitemap, or remove the noindex |

The canonical mismatch is the one that produces the exact symptom in this article's
title — Search Console reports the submission as successful, then files the URL under
"Alternate page with proper canonical tag" and never indexes it. Nothing is broken; you
simply asked for two different things.

### Reading the two coverage numbers correctly

Search Console shows a count for *All known pages* and a separate one for *All submitted
pages*. The gap between them is diagnostic:

- **Known ≫ submitted** — Google has discovered far more URLs than you declared. Usually
  legacy paths, faceted parameters, or orphaned pages. Not inherently bad, but the excess
  consumes crawl budget that your real pages need.
- **Submitted > indexed** — the condition above. Run the audit; it is almost always
  canonical or `noindex` contradictions rather than quality.
- **Submitted ≈ indexed** — healthy. Compare against your build output to confirm the
  sitemap is complete rather than merely consistent.

Automate the audit as a post-deploy gate so the contradictions never accumulate. Catching
one bad canonical the day it ships is a one-line fix; finding two hundred six months
later is a project.

---

## Frequently Asked Questions

### If GSC shows `Discovered pages: 0` or `Success` with zero indexed, is my sitemap broken?
The `indexed` field inside old sitemap reports is often delayed or stale. Always verify actual indexing in **Indexing → Pages** or **URL Inspection**, and verify your sitemap URLs return direct `200 OK`.

### Should I resubmit my sitemap after fixing `www` or trailing-slash mismatches?
Yes. Deploy the corrected sitemap, verify `curl -sI` returns `200 OK` on sample URLs, then resubmit `sitemap.xml` in Search Console so Google fetches the clean list immediately.

### How many URLs belong in one sitemap file?
One XML sitemap supports up to 50,000 URLs, though splitting clean sites into small segmented sitemaps (`core.xml`, `blogs.xml`, `countries.xml`) makes spotting indexing problems inside GSC much faster.

---

Want automated sitemap, redirect, and canonical checks built straight into your deployment pipeline? Explore my [Next.js development service](/services/nextjs-development) or request a [free 48-hour technical audit](/free-audit).
