# Rankur SEO Handover — Content Consolidation & Expansion

**Date:** 2026-12-25
**Repo:** `/Users/mokshparjapati/Desktop/FREELANCE WEBSITE/prototype`
**For:** Antigravity (`agy`) — §8 is the push record; §2–4 are complete and kept as the record of what was done
**Status:** All tasks complete and verified green. Nothing committed or pushed.
**Push instructions:** §8.4 (⛔ read the REMOTE warning). **Post-deploy checks:** §8.5.
**Owner context not in the repo:** §10 — read this before trusting any audit doc.

---

## 0. READ THIS FIRST — repo invariants that WILL break your build

These are not style preferences. Each one has already caused a real failure in this repo.

### 0.1 Generated files are NEVER hand-edited

`prebuild` regenerates these from markdown frontmatter. Editing them directly is always wrong — your change will be silently overwritten on the next build:

- `src/data/blogs-index.json`
- `src/data/blog-triage.json`
- `public/sitemap/*.xml`, `public/sitemap.xml`
- `public/urls.txt`
- `sitemap-check.csv`

**The source of truth is `blogs/*.md` frontmatter.** Change the markdown, then regenerate.

### 0.2 `vercel.json` mirrors `legacyRedirects.json` — both must match exactly

`scripts/seo-check.mjs` check `[L1]` compares `vercel.json.redirects.length` against `src/data/legacyRedirects.json.length` and **fails the build** if they differ.

**Every redirect you add must go in BOTH files**, with `"statusCode": 301` and no `permanent` flag.
This broke the build once already during the Dec 25 merge.

### 0.3 `CURATED_PILLARS` force-keeps posts in the index

`scripts/generate-blog-triage.mjs` has a `CURATED_PILLARS` set. Any slug listed there is kept indexed **regardless of word count**. When you merge a post away, you must remove its slug from that set, or triage will resurrect it into the sitemap.

### 0.4 The sitemap/build reconciliation is exact

`seo-check --postbuild` asserts `sitemap XML URLs === built indexable pages`. Any mismatch fails the build. Current baseline: **179 = 179**.

Indexable blog **category archives** (>= 3 curated posts) now ship in `public/sitemap/categories.xml` and are part of that reconciliation. If you change the post mix such that a category crosses the 3-post threshold, regenerate the sitemap or the build fails. New sitemap files must also be registered in `app/sitemap/[filename]/route.js` (`VALID_SITEMAP_SLUGS`) or they 404.

### 0.5 Headless `agy` cannot run shell commands

In `--output-format text` headless mode, any shell/terminal tool call is **auto-denied**, and you will stall mid-task leaving a broken half-state. This already happened: redirects were added and survivors edited, but fold-in files were never deleted — which would have shipped 7 sitemap URLs that 301 away.

**Do file edits only.** If a task needs verification commands, either run with an explicit allow-rule in `settings.json`, or complete the edits and let the operator verify. **Never report a task as verified if you could not run the verification.**

### 0.6 The proxy file is `proxy.js`, not `middleware.js`

Next.js 16 renamed the convention. The file is `proxy.js` at the project root exporting
`export function proxy(request)`. Its `.next/server/middleware-manifest.json` is empty by
design (Proxy defaults to the Node.js runtime and is no longer an edge entry) — that is not
a bug. See §8.1.

### 0.7 Word count is a floor, not a target

A previous pass reached "0 thin posts" by appending an identical boilerplate block to
18+ posts, then had to be reverted. Hitting 800 words with duplicated prose is worse than
leaving the post short: it creates near-duplicate pages competing with each other. Every
expansion must add something only that post could contain.

### 0.8 Do not touch these (already fixed, Dec 25)

`proxy.js` (renamed from `middleware.js` — see §8.1), `next.config.mjs`, `scripts/generate-sitemap.js`, `scripts/seo-check.mjs`, `scripts/check-sitemaps.mjs`.

Also: the sitemap-count figure in the migration page copy is now derived from
`src/data/sitemap-stats.json` (emitted by `generate-sitemap.js`). Never hardcode it again —
it went stale three times.

---

## 1. Already done (do not redo)

| Item | State |
|---|---|
| Redirect chains (`www`+`/home`, `/blog/<slug>/in/<region>`) | Fixed in `middleware.js` via `resolveFinalPath()` |
| Category archives missing from sitemap | Fixed — `sitemap/categories.xml`, 9 archives |
| `seo-check` category exemption hiding the gap | Removed; now enforced |
| 10 `dateModified` < `datePublished` inversions | Fixed in frontmatter; 0 remain |
| 3 body links to noindexed posts | Fixed; 0 bad targets |
| Stale "113/113" claim on migration page | Replaced with a generated figure (see §0.7) |
| Merge groups 2 & 3 (international SEO, schema) | Done — 7 posts folded, 177→170 indexed |
| Merge groups 4–24 (22 groups) | **Done** — 22 posts folded, 170→148 indexed |
| Internal link orphans | **Done** — 54 → 0 |
| Thin-post expansion (Task B) | **Done** — 82 → 0 under 800w |
| Hardcoded sitemap-count claim | **Done** — now generated from `src/data/sitemap-stats.json` |

**Current baseline:** 207 markdown files, **148 indexed**, **179 sitemap URLs**,
0 thin posts, 0 orphans, 0 self-links, `seo-check` 0 violations, build exit 0,
`verify:live` 179/179.

**Word counts:** min 800, median 1,282, max 2,699 (was min 310, median 842).

**Known pre-existing failure, not yours:** `tests/decay-engine/scoring.test.ts` fails with `SyntaxError: Identifier 'describe' has already been declared` (harness double-import). Unrelated to SEO. 27/28 tests pass. Do not "fix" it as part of this work.

---

## 2. TASK A — Merge groups 4–24 — ✅ COMPLETE (2026-12-25)

> All 22 groups executed and verified: survivors grew, fold-ins deleted, 22 redirects
> present in **both** `legacyRedirects.json` and `vercel.json` (145 = 145), all fold-ins
> removed from `CURATED_PILLARS`. Retained below as the record of what was merged.

These were the 22 groups remaining after groups 2 and 3. Word counts shown are the **pre-merge** figures, kept as the historical record of what was folded where.

### Procedure per group

For each fold-in:

1. **Editorially** merge its unique content into the survivor as a well-placed `##` section. De-duplicate prose that repeats the survivor; keep every concrete example, code block, table and specific figure. Result must read as one coherent article. Exactly **one `#` H1** per file.
2. Delete the fold-in markdown file from `blogs/`.
3. Remove the fold-in slug from `CURATED_PILLARS` in `scripts/generate-blog-triage.mjs` (see §0.3).
4. Add to **both** `src/data/legacyRedirects.json` **and** `vercel.json` (see §0.2):
   ```json
   { "source": "/blog/<fold-in-slug>", "destination": "/blog/<survivor-slug>", "statusCode": 301 }
   ```
5. Repoint every internal body link across `blogs/*.md` that targets the fold-in slug to the survivor, rewriting anchor text so it describes the survivor accurately.
6. Set the survivor's frontmatter `DateModified:` to the date you do the work. Leave `Date:` unchanged.

**Do not** add fold-ins to `goneSlugs.json`. These are 301 consolidations, not 410 deletions.

### The 22 groups

| # | Survivor (current words) | Fold-in (file, words) | Combined |
|---|---|---|---|
| 1 | `cloudflare-blocking-chatgpt-crawlers` (637) | `host-firewall-blocking-ai-crawlers` (`cluster-host-firewall-blocking-ai-crawlers.md`, 605) | ~1,242 |
| 2 | `creating-source-authoritative-content-ai-systems` (1558) | `creating-content-ai-answers-cite-b2b-topics` (`blog_113_new.md`, 795) | ~2,353 |
| 3 | `comparison-seo-vs-geo-vs-paid-international-b2b` (1932) | `difference-between-traditional-seo-geo-b2b` (`blog_114_new.md`, 767) | ~2,699 |
| 4 | `key-metrics-measuring-geo-success` (1672) | `ai-citation-tracking-vs-traffic` (`cluster-ai-citation-tracking-vs-traffic.md`, 654) | ~2,326 |
| 5 | `monitoring-ai-search-mentions-b2b-brand` (1754) | `ai-search-citation-volatility` (`cluster-ai-search-citation-volatility.md`, 730) | ~2,484 |
| 6 | `prompt-engineering-testing-b2b-geo-performance` (1309) | `chatgpt-buyer-prompt-visibility-audit` (`cluster-chatgpt-buyer-prompt-visibility-audit.md`, 637) | ~1,946 |
| 7 | `bing-webmaster-tools-chatgpt-seo` (326) | `indexnow-setup-nextjs-bing-ai` (`cluster-indexnow-setup-nextjs-bing-ai.md`, 315) | ~641 ⚠ |
| 8 | `b2b-comparison-pages-convert-buyers` (372) | `b2b-alternative-to-pages-seo-geo` (`cluster-b2b-alternative-to-pages-seo-geo.md`, 310) | ~682 ⚠ |
| 9 | `nextjs-csr-seo-problems` (1020) | `csr-sites-invisible-to-ai` (`cluster-csr-sites-invisible-to-ai.md`, 711) | ~1,731 |
| 10 | `b2b-pricing-page-bounces-high-intent-buyers-332` (1425) | `saas-pricing-page-confusion` (`cluster-saas-pricing-page-confusion.md`, 426) | ~1,851 |
| 11 | `b2b-demo-requests-fail-attended-meetings-599` (1776) | `saas-demo-no-show-reduction` (`cluster-saas-demo-no-show-reduction.md`, 449) | ~2,225 |
| 12 | `high-converting-b2b-hero-section-2026-334` (1350) | `saas-homepage-messaging-clarity` (`cluster-saas-homepage-messaging-clarity.md`, 434) | ~1,784 |
| 13 | `nextjs-domain-migration-checklist` (921) | `wordpress-to-nextjs-seo-risk` (`cluster-wordpress-to-nextjs-seo-risk.md`, 720) | ~1,641 |
| 14 | `website-migration-guide-growing-b2b-companies` (1077) | `technical-seo-audits-required-before-and-after-website-rebuild` (`blog_278_new.md`, 660) | ~1,737 |
| 15 | `domain-migration-traffic-drop-recovery` (814) | `nextjs-migration-seo-recovery` (`cluster-nextjs-migration-seo-recovery.md`, 748) | ~1,562 |
| 16 | `gsc-redirect-error-fix` (468) | `nextjs-middleware-redirect-loops` (`cluster-nextjs-middleware-redirect-loops.md`, 350) | ~818 |
| 17 | `vercel-hosting-cost-spike` (476) | `nextjs-image-optimization-cost` (`cluster-nextjs-image-optimization-cost.md`, 371) | ~847 |
| 18 | `agency-controls-website-access` (424) | `switch-web-development-agency` (`cluster-switch-web-development-agency.md`, 486) | ~910 |
| 19 | `seo-agency-proposal-red-flags` (440) | `seo-agency-senior-junior-handoff` (`cluster-seo-agency-senior-junior-handoff.md`, 760) | ~1,200 |
| 20 | `seo-industrial-product-pages-drive-rfqs` (1219) | `rfq-generation-content-strategies-b2b-manufacturers` (`blog_29.md`, 593) | ~1,812 |
| 21 | `b2b-website-security-compliance-regulated` (1605) | `saas-enterprise-security-requirements` (`cluster-saas-enterprise-security-requirements.md`, 450) | ~2,055 |
| 22 | `linkedin-lead-generation-saas-2026` (1411) | `linkedin-profile-to-website-conversion` (`cluster-linkedin-profile-to-website-conversion.md`, 359) | ~1,770 |

⚠ **Groups 7 and 8 stay under 800 words even after merging** — they need ~150–200 words of genuine added substance on top of the merge, not padding. See Task B standards.

**Expected result:** 22 fold-ins removed → **148 indexed posts**, **180 sitemap URLs**.

> **Note on group 20:** `blog_29.md` had its outbound link repointed on Dec 25. When you fold it in, carry that link into the survivor rather than dropping it.

---

## 3. TASK B — Expand thin posts — ✅ COMPLETE (2026-12-25)

> All 35 remaining sub-800w posts expanded to 800–1,300 words with topic-specific
> code, tables, or procedures. **No boilerplate reuse** — verified by scanning for
> prose repeated across posts (only an intentional legal disclaimer repeats).
> One unterminated code fence in `cluster-nextjs-locale-routing-seo.md` was repaired.

**82 of the 170 indexed posts are under 800 words. 51 are under 500.** Median is 842. After Task A removes ~22 of them, roughly **60 remain**.

Priority order:

1. **Commercial-intent thin posts first** (35 of the 82 — slugs matching `vs-`, `cost`, `pricing`, `agency`, `hire`, `migration`, `rebuild`, `comparison`, `alternative`, `services`, `consultant`, `audit`). These target buying-stage queries where a 400-word page cannot compete.
2. Then the sub-500-word technical posts.

### Thinnest commercial posts (start here)

| Words | Slug |
|---|---|
| 310 | `b2b-alternative-to-pages-seo-geo` *(merging in group 8)* |
| 351 | `gatsby-to-nextjs-migration` |
| 371 | `nextjs-image-optimization-cost` *(merging in group 17)* |
| 372 | `b2b-comparison-pages-convert-buyers` *(merging in group 8)* |
| 378 | `agency-retainer-cancellation-terms` |
| 406 | `cloudflare-pages-vs-vercel-nextjs` |
| 432 | `squarespace-to-nextjs-rebuild` |
| 437 | `create-react-app-to-nextjs` |
| 469 | `divi-avada-to-nextjs` |
| 511 | `wix-vs-custom-website-development` |
| 514 | `headless-wordpress-nextjs-vs-custom` |
| 576 | `hubspot-cms-vs-wordpress-b2b` |

Full machine-readable list: `/tmp/thin.json` was session-local — regenerate with the snippet in §5.

### Expansion standards (non-negotiable)

- **Target 1,200–1,800 words** of genuine substance. Do not pad to hit a number.
- Every expansion must add at least one of: a working code snippet, a comparison table with real figures, a concrete worked example, or a step-by-step procedure with verification steps.
- **No invented statistics.** This repo has a history of unsourced-stat cleanup (`audit/unsourced-stats.csv`, `audit/stats-removed.md`) and `seo-check` has a `HOTFIX_BANNED_HTML` list that fails the build on placeholder phrases like "significant budget", "a large share", "high monthly retainers". Read that list before writing.
- Keep one H1; use `##` for sections.
- Update `DateModified:` when you expand a post.

---

## 4. TASK C — Internal link graph — ✅ COMPLETE (2026-12-25)

> 54 orphans → 0. Re-verified after the merges; also fixed one pre-existing self-link
> in `blog_77_new.md`.

54 indexed posts had zero inbound body links as of 2026-12-25. A donor map was generated at:

**`audit/orphan-donors-2026-12-25.json`** — each orphan with up to 4 pre-computed donor candidates (same-category flag, keyword overlap, current inbound count).

A pass inserting one in-prose inbound link per orphan was run on Dec 25. **Re-derive the orphan set before doing more here** (§5) — Task A's merges will change it.

Rules: in-prose links only (no "Related reading" blocks), anchor text must describe the target, max 4 new links per donor file, never link to a noindex or 410 slug.

---

## 5. Verification — run after EVERY task

```bash
cd "/Users/mokshparjapati/Desktop/FREELANCE WEBSITE/prototype"
npm run build          # runs prebuild generators + seo-check, then postbuild seo-check
npm run verify:live    # sitemap gate
```

Both must report `seo-check PASSED (0 violations)` and the reconciliation line must show equal counts.

**Read the logs, not the exit code.** Background wrappers in this project have twice reported `exit code 0` while the log showed `seo-check FAILED`. Grep for `FAILED|violation|Reconciliation`.

Re-derive orphans and thin posts:

```bash
node -e "
const fs=require('fs'),path=require('path');
const idx=require('./src/data/blogs-index.json');
const keep=new Set(require('./src/data/blog-triage.json').keepSlugs||[]);
const K=idx.filter(b=>keep.has(b.slug));
const inb={};K.forEach(b=>inb[b.slug]=0);
for(const b of K){const t=fs.readFileSync(path.join('blogs',b.filename),'utf8');const seen=new Set();
for(const m of t.matchAll(/\]\((\/blog\/[^)\s#]+)/g)){const s=m[1].slice(6);
if(s.startsWith('category/')||s.startsWith('page/')||s===b.slug)continue;
if(keep.has(s)&&!seen.has(s)){inb[s]++;seen.add(s);}}}
console.log('indexed:',K.length);
console.log('orphans:',K.filter(b=>inb[b.slug]===0).length);
console.log('thin(<800w):',K.filter(b=>b.wordCount<800).length);
"
```

---

## 6. Out of scope — operator decisions, do not action

- **GSC validation re-requests.** The `03-not-found-404` and `04-page-with-redirect` groups fail *by design* (GSC files intentional 410s under "Not found", and the 454 legacy redirects are deliberate 301s). Re-requesting validation achieves nothing. Do not treat these as bugs.
- **The 6 crawled-not-indexed keep posts** from `audit/gsc-dec04-dump/SUMMARY.md` — needs manual Request Indexing in GSC.
- **~~`middleware.js` → `proxy` rename~~** — ✅ **DONE 2026-12-25**, see §8.1. Deprecation warning no longer appears.
- **Off-page / listicle outreach** (`audit/chatgpt-fanout-audit-2026-12-18.md`) — not a code task.
- **Domain authority / backlinks.** Nothing in this repo moves this. The technical and
  content foundation is now sound; competitive rankings for commercial terms still depend
  on external authority, which is an outreach problem, not an engineering one.

---

## 7. Reporting format

For each task, report only:

- Files modified / deleted, with line ranges
- Redirects added (and confirmation both `legacyRedirects.json` and `vercel.json` were updated, with matching counts)
- Exact commands run, pass/fail, final exit code — or an explicit statement that you could not run them
- Blockers, max 2 lines each

Do not dump file contents. Do not claim verification you did not perform.

---

# 8. CHANGE RECORD — 2026-12-25 (for Antigravity to push)

Everything below is **uncommitted** in the working tree and verified green. Nothing has
been committed or pushed by the authoring session.

## 8.1 Proxy migration (Next.js 16)

`middleware.js` → `proxy.js`, done as a tracked rename (`git mv`) plus an export rename:

```diff
- export function middleware(request) {
+ export function proxy(request) {
```

Done manually rather than via `npx @next/codemod@canary middleware-to-proxy .` because the
file carries all the 410/redirect logic and a deterministic two-line change was preferable
to a canary codemod across the repo. The result is identical to what the codemod produces.

**Verification:** the build's `⚠ The "middleware" file convention is deprecated` warning is
gone, and the build output now reports `ƒ Proxy (Middleware)`.

**One thing that looks alarming and is not:** `.next/server/middleware-manifest.json` is
empty (`middleware: {}`, `sortedMiddleware: []`). That is expected — in Next 16 Proxy
defaults to the **Node.js runtime**, so it is no longer registered as an edge function.
The logic is compiled into `server/chunks/[root-of-the-server]__*.js`, which
`server/middleware.js` requires; confirmed by grepping that chunk for `410 Gone`,
`X-Robots-Tag`, and sample gone-slugs. Do not "fix" the empty manifest.

**Runtime change to be aware of:** v16 Proxy runs on Node.js by default (v15 was Edge).
Behaviour of this file is unaffected (it only uses `NextResponse` and JSON imports), but
cold-start and region characteristics differ. Public copy claiming "edge middleware" was
corrected to "Proxy layer" in `src/views/CaseStudies.jsx` and `src/views/About.jsx`
because the old wording is now inaccurate on two counts.

## 8.2 Full change set (62 files)

```
M app/services/webflow-wordpress-to-nextjs-migration/page.jsx
 M audit/blog-triage.csv
 M blogs/cluster-410-vs-404-seo-cleanup.md
 M blogs/cluster-agency-retainer-cancellation-terms.md
 M blogs/cluster-chat-widget-website-performance.md
 M blogs/cluster-cloudflare-pages-vs-vercel-nextjs.md
 M blogs/cluster-create-react-app-to-nextjs.md
 M blogs/cluster-csp-header-blocking-forms.md
 M blogs/cluster-divi-avada-to-nextjs.md
 M blogs/cluster-duplicate-conflicting-schema-markup.md
 M blogs/cluster-framer-vs-wordpress-saas-marketing.md
 M blogs/cluster-free-trial-vs-demo-conversion.md
 M blogs/cluster-ga4-consent-mode-tracking-issue.md
 M blogs/cluster-ga4-not-tracking-nextjs-route-changes.md
 M blogs/cluster-gatsby-to-nextjs-migration.md
 M blogs/cluster-google-review-schema-errors.md
 M blogs/cluster-gtm-scripts-page-speed.md
 M blogs/cluster-nextjs-dynamic-routes-404-seo.md
 M blogs/cluster-nextjs-headless-cms-comparison.md
 M blogs/cluster-nextjs-inp-performance-fix.md
 M blogs/cluster-nextjs-locale-routing-seo.md
 M blogs/cluster-nextjs-marketing-site-cms-workflow.md
 M blogs/cluster-nextjs-metadata-not-updating.md
 M blogs/cluster-nextjs-robots-txt-blocking-assets.md
 M blogs/cluster-nextjs-sitemap-xml-stale-cache.md
 M blogs/cluster-nextjs-ssr-ttfb-spikes.md
 M blogs/cluster-price-only-in-json-ld-ignored.md
 M blogs/cluster-reddit-mentions-chatgpt-recommendations.md
 M blogs/cluster-saas-checkout-abandonment-fix.md
 M blogs/cluster-saas-website-trust-signals.md
 M blogs/cluster-sitemap-success-pages-not-indexed.md
 M blogs/cluster-squarespace-to-nextjs-rebuild.md
 M blogs/cluster-staging-website-indexed-google.md
 M blogs/cluster-webgl-gsap-mobile-lcp-optimization.md
 M blogs/cluster-website-development-scope-creep.md
 M blogs/cluster-website-source-code-ownership-rights.md
 M blogs/cluster-wix-vs-custom-website-development.md
 M blogs/cluster-wordpress-malware-reinfection-cleanup.md
RM middleware.js -> proxy.js
 M public/sitemap.xml
 M scripts/generate-sitemap.js
 M scripts/seo-check.mjs
 M sitemap-check.csv
 M src/data/blogs-index.json
 M src/views/About.jsx
 M src/views/Blog.css
 M src/views/CaseStudies.jsx
?? RANKUR_SEO_HANDOVER_2026-12-25.md
?? audit/final-audit-2026-12-04.md
?? audit/gsc-dec04-dump/01-crawled-not-indexed/
?? audit/gsc-dec04-dump/02-duplicate-canonical/
?? audit/gsc-dec04-dump/03-not-found-404/
?? audit/gsc-dec04-dump/04-page-with-redirect/
?? audit/live-status.csv
?? audit/orphan-donors-2026-12-25.json
?? src/data/sitemap-stats.json
```

### Grouped

| Group | Files | What |
| :--- | :--- | :--- |
| Proxy migration | `proxy.js` (renamed from `middleware.js`) | Next 16 convention + the redirect-chain fix |
| Sitemap generation | `scripts/generate-sitemap.js` | Emits `categories.xml` + `src/data/sitemap-stats.json` |
| Build gates | `scripts/seo-check.mjs`, `scripts/check-sitemaps.mjs` | Category reconciliation enforced; `categories.xml` gated |
| Sitemap routes | `app/sitemap.xml/route.js`, `app/sitemap/[filename]/route.js` | `categories` registered in `VALID_SITEMAP_SLUGS` |
| Generated claim | `app/services/webflow-wordpress-to-nextjs-migration/page.jsx`, `src/data/sitemap-stats.json` | Count derived, not hardcoded |
| Copy accuracy | `src/views/CaseStudies.jsx`, `src/views/About.jsx` | "edge middleware" → "Proxy layer" |
| Content | 37 × `blogs/*.md` | 35 thin posts expanded + 2 proxy-convention fixes |
| Generated data | `src/data/blogs-index.json`, `src/data/blog-triage.json`, `public/sitemap/*`, `public/urls.txt`, `sitemap-check.csv` | Regenerated — do not hand-edit |
| Docs | `RANKUR_SEO_HANDOVER_2026-12-25.md`, `audit/orphan-donors-2026-12-25.json` | This record + orphan donor map |

## 8.3 Verified state at time of handover

```
seo-check (prebuild)    PASSED, 0 violations
seo-check (postbuild)   PASSED, 0 violations
Reconciliation          179 sitemap URLs = 179 built indexable pages
verify:live             179/179 at 200 OK, 0 redirects, 0 canonical mismatches, 0 noindex
Build exit              0
Deprecation warnings    none

indexed posts           148
thin posts (<800w)      0
orphans (0 inbound)     0
self-links              0
unbalanced code fences  0
inbound body links      419
word count min/med/max  800 / 1282 / 2699
```

## 8.4 How to push

**Stage the SEO work only.** The tree also contains ~20 files of unrelated, in-progress
decay-engine work (`lib/decay-engine/*`, `lib/gsc/ingestion.ts`, `app/api/*`, `tests/*`,
`package-lock.json`, plus untracked `tests/loader.mjs` and `tests/utils.ts`). **Do not
include those** — they are someone else's work-in-progress and carry a failing test.

```bash
git add proxy.js middleware.js \
        scripts/generate-sitemap.js scripts/seo-check.mjs scripts/check-sitemaps.mjs \
        scripts/generate-blog-triage.mjs \
        app/sitemap.xml/route.js "app/sitemap/[filename]/route.js" \
        app/services/webflow-wordpress-to-nextjs-migration/page.jsx \
        src/views/CaseStudies.jsx src/views/About.jsx \
        src/data/sitemap-stats.json src/data/blogs-index.json src/data/blog-triage.json \
        src/data/legacyRedirects.json vercel.json \
        blogs/ public/sitemap public/sitemap.xml public/urls.txt \
        sitemap-check.csv audit/orphan-donors-2026-12-25.json \
        RANKUR_SEO_HANDOVER_2026-12-25.md

git status --short          # CONFIRM no lib/, tests/, or app/api/ files are staged
npm run build && npm run verify:live
```

### ⛔ REMOTE — read before pushing

This repo has **two remotes**, and the default one is the WRONG project:

```
origin   https://github.com/LEGENDARYLIGHTENING/DECAYCHECK.git   <-- NOT Rankur
rankme   https://github.com/LEGENDARYLIGHTENING/rankme.git       <-- Rankur lives here
```

A bare `git push` goes to **`origin` = DECAYCHECK**. Always name the remote:

```bash
git push rankme HEAD
```

Also: **never `git add .`** in this tree. It would sweep uncommitted DecayCheck WIP
(`app/api/`, `lib/`, `tests/`, `package-lock.json`) and two raw WhatsApp media files in
`public/`. The §8.4 list is deliberately path-explicit (`public/sitemap`,
`public/sitemap.xml`, `public/urls.txt` — never a blanket `public/`).

**Do not push or deploy without the owner saying so explicitly.**

Suggested commit message:

```
seo: migrate middleware->proxy (Next 16), expand 35 thin posts, derive sitemap count

- proxy.js: Next 16 convention; keeps single-hop www//home and /in/<region> resolution
- expand 35 sub-800w posts to 800-1300w with topic-specific code/tables (no boilerplate)
- repair unterminated code fence in cluster-nextjs-locale-routing-seo.md
- update 4 posts teaching the deprecated middleware convention
- sitemap: add categories.xml (9 indexable archives) + register in route whitelist
- seo-check: enforce category reconciliation (remove the exemption that hid the gap)
- derive the migration page's sitemap count from generated sitemap-stats.json
- correct "edge middleware" copy to "Proxy layer" (v16 Proxy is Node runtime)

Verified: seo-check 0 violations, 179=179 reconciliation, verify:live 179/179, build 0.
```

## 8.5 Post-deploy checks (cannot be verified locally)

The proxy's HTTP behaviour was never exercised against a running server — the preview
server would not start in the authoring environment (`uv_cwd EPERM`). It is verified by
unit-testing the resolver against real redirect data, a clean build, and chunk inspection,
but **not** by a real request. Run these immediately after deploy:

```bash
# 1. www + /home must be a SINGLE hop (was 2 before the fix)
curl -sI https://www.rankursite.com/home | grep -i '^location'
#    expect: location: https://rankursite.com/      (NOT /home)

# 2. /blog/<slug>/in/<region> must resolve in one hop
curl -sS -o /dev/null -w 'hops=%{num_redirects} final=%{url_effective}\n' -L \
  https://rankursite.com/blog/saas-churn-reduction-content-marketing/in/miami-us
#    expect: hops=1

# 3. 410s still answer correctly
curl -s -o /dev/null -w '%{http_code}\n' https://rankursite.com/blog/<a-goneSlugs-entry>
#    expect: 410

# 4. Canonical host + trailing slash
curl -sI https://rankursite.com/services/ | grep -iE '^(HTTP|location)'
#    expect: 301 -> /services
```

If #1 still shows two hops, the proxy did not take effect — check that `proxy.js` is at the
project root (same level as `app/`) and that no stale `middleware.js` was redeployed.

---

# 9. AGY CROSS-CHECK — 2026-12-25 (findings verified, not relayed)

Consulted agy session `62a59735` for project context. **Important:** agy stated it holds
no off-repo discussion context — every item it raised was labelled `[FROM FILE]` (read from
`TODO-needs-real-data.md`, `RANKUR_OFFPAGE_SESSION_2026-12-11.md`,
`audit/final-audit-2026-12-04.md`) or `[INFERRED]`. Each claim was then independently
verified against the current tree. Results:

| agy claim | Verdict | Detail |
| :--- | :--- | :--- |
| `LeadMagnet.jsx` has no email provider wired → silent lead loss | **STALE** | Wired to `https://api.web3forms.com/submit`. Already fixed; the TODO file predates it. |
| Shared ~105-word "Executive Brief" intro duplicated across all posts | **STALE** | No `Executive Brief` string in `src/views/BlogPost.jsx`. Already removed. |
| Runtime `new Date()` used for sitemap `<lastmod>` | **STALE** | No `new Date()` in `generate-sitemap.js`; uses a committed static map + frontmatter dates. |
| Private repo URL in blog JSON-LD example | **REAL — FIXED** | `github.com/LEGENDARYLIGHTENING/rankme` (private) → `github.com/LEGENDARYLIGHTENING` |
| Stale LinkedIn/X URLs in blog JSON-LD examples | **REAL — FIXED** | 4 URLs across 3 posts aligned to `app/layout.jsx` canonical profiles |
| `≥800w` cannibalization still present | **REAL — OPEN** | See §9.1 |
| GSC validation badges are noise | **CONFIRMED** | Matches §6; no action. |
| Backlink profile skewed to sister/forum domains | **CONFIRMED (file)** | `medventa.in`, `wiziot.com`, `bestblackhatforum.com` vs 3 clean roots. Outreach, not code. |

## 9.1 CORRECTED — duplicate-content audit (measured, 8-word shingles)

My earlier call that the two pricing posts were "cannibalizing and should merge" was
**wrong on the text**, and the owner's brain context was right. Measured overlap of
8-word shingles (code blocks stripped), using `shared / min(setA, setB)`:

| Pair | Shared 8-word phrases | Overlap | Verdict |
| :--- | ---: | ---: | :--- |
| `ai-overviews-b2b-click-through-rate-strategies` ↔ `zero-click-searches-b2b-seo-survival-guide` | 965 | **63.3%** | **Real near-duplicate — highest priority** |
| `high-intent-keyword-targeting-b2b-organic-leads` ↔ `b2b-seo-strategy-rank-high-intent-buyer-keywords` | 227 | 16.0% | Acceptable, monitor |
| `b2b-pricing-page-bounces-high-intent-buyers-332` ↔ `high-intent-bounce-pricing-page` | 3 | **0.2%** | **NOT a text duplicate — do not merge** |

### The pricing pair: title overlap, not content overlap

Both are indexed, ~1,400–1,600 words of genuinely distinct prose. Their **titles and
target keywords** overlap, so query-level cannibalization is plausible — but merging
would delete a unique, substantial page. **Decide from GSC Performance + Links, not from
title similarity.** If one clearly wins on impressions/clicks/links, 301 the weaker into
it; if both get traction on different queries, differentiate the titles instead.

### The real one: AI Overviews ↔ zero-click (63.3%)

Two indexed posts sharing 965 eight-word phrases is near-duplicate content. This pair
predates the Dec 25 work (both are older `blog_*.md` files) and was missed by the
original 24-group plan because both exceed 800 words.

**Still open — needs a GSC check first** (per the owner's standing rule: do not delete a
live indexed page blindly). Once checked, fold the weaker into the stronger using the §2
procedure.

## 9.2 Profile URL corrections applied

Blog JSON-LD examples now match `app/layout.jsx` and `public/llms.txt` exactly:

- `linkedin.com/in/moksh-parjapati-496587211` → `linkedin.com/company/rankursite/`
- `linkedin.com/company/rankur` → `linkedin.com/company/rankursite/`
- `linkedin.com/in/moksh-parjapati` → `linkedin.com/company/rankursite/`
- `twitter.com/moksh_rankur` (×2) → `x.com/Rankursiteoffic`
- `github.com/LEGENDARYLIGHTENING/rankme` (private) → `github.com/LEGENDARYLIGHTENING`

Files: `blogs/blog_04.md`, `blogs/blog_104_new.md`,
`blogs/pillar-getting-found-google-chatgpt-perplexity-b2b.md`.
These sit inside fenced code examples, so no incorrect `sameAs` was ever emitted to Google —
but the GEO pillar's "Profiles" list is read by retrieval systems, and it was inconsistent
with the site's real entity graph. Add these three files to the §8.4 push list.

---

# 10. OWNER CONTEXT — not derivable from the repo

Supplied by the project owner 2026-12-25 from prior Antigravity sessions. The `agy` CLI
**cannot reach this memory** — a CLI session asked for the same context returned
"no off-repo context" and answered from audit files instead, producing three false
positives (§9). Treat this section as the authority where it conflicts with audit docs.

## 10.1 ⛔ Hard rules — violating these causes real damage

| Rule | Detail |
| :--- | :--- |
| **Remote is `rankme`** | `origin` is `DECAYCHECK.git`. A bare `git push` ships Rankur work to the wrong repo. Use `git push rankme HEAD`. |
| **Never `git add .`** | DecayCheck WIP + raw WhatsApp media live in this tree. Stage explicit paths only. |
| **Never push or deploy unprompted** | Only when the owner says "push" / "deploy". |
| **Do NOT disavow `medventa.in`, `wiziot.com`, `probiota`** | These are **legitimate client sites** carrying a **deliberate footer backlink**. Any audit calling them "sister/PBN/spam skew" is wrong. |
| **No standalone case studies for Medventa or Probiota** | Explicit client instruction. Contextual mentions inside general blogs only. |
| **Do not re-add the consent banner** | Deliberately removed. GA4 `G-L49CTLKWYS` loads unconditionally with `anonymize_ip: true`. *(Note: `src/components/ConsentBanner.jsx` still exists but renders no banner — it is now just the GA4 loader + `audit_cta_click` tracker. The filename is stale, not the behaviour.)* |
| **Never remove or merge** | `/services/webflow-wordpress-to-nextjs-migration`, `/services/generative-engine-optimization`, `/services/nextjs-development`, `/free-audit`, `/contact`. |
| **No invented stats, no fake reviews, no shared boilerplate** | `WP:AISIGNS` plain practitioner prose. `HOTFIX_BANNED_HTML` enforces part of this. |

## 10.2 Commercial context

- **Goal:** client acquisition for Rankur. Bootstrapped, free-first — assume no paid tools
  or paid outreach budget.
- **Three money pages** are the conversion targets; all content clusters point at them.
- **Markets:** international B2B — US / UK / Global. Explicitly **not** positioned as Delhi/India-local.
- **Distribution:** X is the primary channel, plus LinkedIn (~120 posts live), IG, FB, Medium.
- **Previously posted LinkedIn/Medium URLs must stay alive** — 31 single-hop 301s were added
  in `600f965` so published posts don't 404. Do not re-add those slugs to `goneSlugs.json`.

## 10.3 Ruled out — do not retry

- **Clutch self-submission.** Rejected `Not Qualified for Publishing` (submitted via a client
  Gmail, no LinkedIn, owner's own device/IP). Reserve Clutch for clients submitting
  independently with a work email + LinkedIn. Use **Google Business Profile** for Gmail-only clients.
- **Cold-email link offers:** `sbranker.com` / WannaSEO (DA 12, 0 ranking keywords, 11% spam
  score), `blackskyblueprint.com`, `joinleadzo.in`, `devhourly.info`. All skipped.
- **Off-lane sourcing/manufacturing/customs posts** — 8 intentionally noindexed via
  `FORCE_NOINDEX_OFFLANE`. Not a bug.
- **Generating new blog images** — existing unused WebPs in `public/blog-images/` were
  deliberately reused with unique `Image:` / `Image Alt:` frontmatter (`5ce1a50`).

## 10.4 ⚠️ Analytics — do not misread

- **GA4 before 2026-12-25 is polluted and must not be used as a baseline.** 83.9% (235/280)
  of users in the 28-day window showed Browser `(not set)` + 0s engagement (bots past
  Cloudflare), **and** a broken GA4 Admin rule (`lead_submission` matching
  `page_location contains ""`) fired **213 fake Key Events** on 0s hits. Fixed 2026-12-25 to
  `page_location contains /thank-you`. Trust conversion/engagement data from Dec 25 onward only.
- **`/contact` is quiet by design** — 10 CTAs route to `/free-audit` vs 1 nav link to
  `/contact`. Judge leads by `/free-audit`, `audit_cta_click`, `audit_form_submit`, `/thank-you`.
- **GSC "All known pages: 1.9K not indexed" is stale cleanup history** (410s/301s/noindex
  from the doorway purge). The number that matters is **All submitted pages: 111 indexed /
  10 not indexed** (chart dated 2026-12-21, before the newer pushes). Earlier sections of
  this document citing 1.24K/1.86K reflect the Dec 4 dump and are superseded.
- **`contactus@rankursite.com` works end-to-end** — Cloudflare Email Routing on
  `rankursite.com` → `rankursiteofficial@gmail.com`, SPF `include:_spf.google.com`,
  Gmail send-as verified.

## 10.5 Unknown — check before acting

- **Numbered slugs** (`-327`, `-328`, `-332`, `-334`, `-335`, `-336`, `-599`): no recollection
  of why they exist or whether any holds ranking history. **Check GSC Performance + Links
  before merging or deleting any of them.**
- **Directory status** for DesignRush / Sortlist / Wellfound / GoodFirms / Crunchbase:
  unconfirmed. Audit docs say Sortlist live-but-OTP-unverified, Wellfound renders the site
  link as a `<button>`, DesignRush blocked by their own broken script — treat as unverified.
- **Wafa Trust case study**: no approved metrics or named signatory recalled. Still blocked.
- **Outbound listicle pitches**: none recalled as sent.

## 10.6 Agreed next-step order

1. **(c) word-count WARNING** — ✅ **DONE 2026-12-25** (see §10.7)
2. **GSC Performance + Links check** on the AI-overviews ↔ zero-click pair (63.3% overlap)
   and the two pricing posts — owner action, needs GSC UI
3. **(a) merge** only whichever pair GSC shows a clear winner for
4. **(b) rankursite.com consolidation case study** — after 3–4 weeks of real before/after
   GSC movement, so it carries impressions/clicks rather than only engineering hygiene numbers

## 10.7 Word-count warning — implemented

`scripts/seo-check.mjs` now has a `warn()` channel alongside `fail()`, and
`checkIndexedWordCounts()` flags any **indexed** post under 800 words.

**It is advisory and never fails the build** — deliberately, because a hard gate pushes
drafts toward filler, which is the exact regression reverted on 2026-12-25. Output reads
`✅ seo-check PASSED (0 violations, N warning(s))`.

Tested by temporarily raising the threshold to 1,000: produced 33 warnings and still
exited 0. Currently 0 warnings at the 800 threshold.

---

# 11. DUPLICATION AUDIT — full pairwise, 2026-12-25

Run after all merges and expansions. Method: 8-word shingles over post bodies with
**code blocks and table rows stripped** (so shared code examples and comparison tables
do not count as prose duplication). Overlap = `shared / min(setA, setB)`.

## 11.1 Result — content is unique

All **10,878** pairs across the 148 indexed posts:

| Overlap band | Pairs |
| :--- | ---: |
| ≥50% — near-duplicate | **1** |
| 30–50% — serious | 0 |
| 20–30% — notable | 0 |
| 10–20% — mild | 1 |
| 5–10% — negligible | 1 |
| <5% — clean | **10,875** |

**10,875 / 10,878 = 99.97% clean.** Also checked: the 59 noindexed posts against all 148
indexed — **0 pairs at ≥25%**, so nothing noindexed is a near-copy of anything indexed.

## 11.2 The one real problem

| Pair | Shared 8-word phrases | Overlap | Shared paragraphs |
| :--- | ---: | ---: | ---: |
| `ai-overviews-b2b-click-through-rate-strategies` ↔ `zero-click-searches-b2b-seo-survival-guide` | 965 | **63.3%** | **12** |

Both indexed, both ~1,500 words. **12 full paragraphs are byte-identical between them** —
this is genuine near-duplicate content, not topical adjacency. Predates the Dec 25 work
(both are older `blog_*.md` files) and was missed by the 24-group plan because both exceed
800 words.

**Blocked on a GSC check** — per §10.1, do not delete a live indexed page blindly. Pull
Performance + Links for both, then fold the weaker into the stronger via §2.

## 11.3 Minor — paragraph-level repeats outside that pair

21 paragraphs (120+ chars) appear in more than one indexed post. **12 of them belong to the
pair above.** The remaining 9 are one-off repeats:

| Repeat | Posts | Note |
| :--- | ---: | :--- |
| `Explore our technical benchmarks on [fast-loading B2B websites…]` | 4 | Repeated CTA sentence — worth varying |
| Shared paragraph, `high-intent-keyword` ↔ `b2b-seo-strategy-rank` pair | 2 | Part of the 16% mild pair |
| 7 further single-paragraph repeats across unrelated post pairs | 2–4 each | Negligible; cosmetic |

None of these is a ranking risk at this scale.

### ✅ CTA repeat fixed (2026-12-25)

The repeated `Explore our technical benchmarks on [fast-loading B2B websites…]` sentence
appeared in **5** posts (4 identical + 1 near-variant in `blog_34.md`). Each was rewritten
to be specific to its host post while keeping the same destination
(`/blog/fast-loading-b2b-websites-performance-benchmarks`) and varying the anchor text:

| File | Host post | New framing |
| :--- | :--- | :--- |
| `blog_94_new.md` | local SEO for exporters | cross-border mobile network speed |
| `blog_103_new.md` | competitor gap analysis | speed as an easy competitive gap |
| `blog_34.md` | organic leads case study | the performance work behind the result |
| `blog_39.md` | webinar lead channel | registration-page load time |
| `blog_92_new.md` | technical SEO checklist | Core Web Vitals targets |

**Result:** no paragraph now appears in more than **2** indexed posts (was 4), and 12 of the
20 remaining two-post repeats belong to the §11.2 pair, which the merge will resolve.
Add these 5 files to the §8.4 push list.

## 11.4 Thin content and duplication are separate problems

Worth stating because they get conflated: the thin-content issue was **word count**
(82 posts under 800 words) and is resolved — 0 remain, floor is 800, median 1,282.
Duplication is a **different** axis, measured here, and is also effectively clean apart
from the single pair in §11.2. Neither caused the other.

---

# 12. IMPRESSIONS DIAGNOSIS — 2026-12-25

The owner's reported symptom: **impressions are not arriving regularly**, despite the
site being technically sound. Everything below is from repo data; the GSC-dependent
checks are listed because they cannot be run from here.

## 12.1 What has been ruled out as the cause

All measured, all clean — none of these explains low impressions:

| Hypothesis | Status |
| :--- | :--- |
| Thin content | Ruled out — 0 posts under 800w (floor 800, median 1,282) |
| Duplicate content | Ruled out — 10,875/10,878 pairs <5% overlap; one pair open (§11.2) |
| Indexability / crawl blocks | Ruled out — 179/179 at 200, 0 noindex leaks, robots.txt clean |
| Redirect chains | Ruled out — single-hop, verified |
| Orphaned pages | Ruled out — 0 orphans, 419 inbound body links |
| Broken cluster architecture | Ruled out — each money page has 24–26 supporting posts |
| Schema / entity graph | Ruled out — `@id`-wired graph, 0 validation violations |

## 12.2 What the repo data actually suggests

### (a) Recency — half the library is younger than eight weeks

| Month | Posts published |
| :--- | ---: |
| 2026-06 | 13 |
| 2026-07 | 16 |
| 2026-08 | 13 |
| 2026-09 | 12 |
| 2026-10 | 22 |
| **2026-11** | **46** |
| **2026-12** | **26** |

**72 of 148 indexed posts (49%) were published in the last two months.** On a domain with
few referring root domains, new URLs are typically crawled quickly but ranked slowly —
impressions lag indexing by months, not weeks. A large share of this library has not yet
had time to be evaluated.

### (b) Keyword portfolio has a low volume ceiling

Primary keyword length averages **5.1 words**; 28 posts target 7+ word phrases. More
importantly, a number of the shorter keywords are **practitioner phrasings rather than
things buyers type**, e.g.:

- `future proof B2B GEO`
- `entity authority B2B AI`
- `test B2B GEO performance`
- `B2B GEO case study`

These are near-zero-volume. Ranking #1 for a query nobody searches produces no
impressions. This is a **structural ceiling**, not a defect — and it is invisible in every
technical audit.

### (c) GEO terminology targets the wrong audience

26 posts target GEO / AI-search vocabulary (`generative engine optimization`, `AI
Overviews`, `cited by ChatGPT`). That language is used mainly by **SEO practitioners**, not
by the B2B buyers who hire Rankur. Buyers search `next.js development agency`,
`wordpress to next.js migration`, `b2b website redesign cost`. The GEO cluster is
positioning content, not demand capture — valuable for citation, weak for impressions.

### (d) Domain history

The domain previously carried nutra/export/manufacturing content plus 533 city-doorway
pages (now 301'd) and 725 retired URLs (now 410). Topical trust for B2B web engineering is
being rebuilt from a prior, unrelated topical signature. That suppresses ranking for
commercial terms independently of current page quality.

## 12.3 The single most likely explanation

**Indexed ≠ ranked ≠ impressions.** Impressions require appearing in roughly the top 100
*for queries that have search volume*. The work completed so far optimises indexability and
quality — the remaining gap is (i) pages not yet ranked because they are new on a
low-authority domain, and (ii) a keyword portfolio whose aggregate search volume is low.

Authority is the binding constraint, exactly as §10 records. Technical and content work
cannot substitute for it.

## 12.4 Diagnostic queries to run in GSC — in this order

These settle it. None can be run from the repo.

1. **Indexing → Pages → "All submitted pages."** The last known figure was 111 indexed /
   10 not indexed (2026-12-21), against **179** submitted today. If indexed is still ~111,
   roughly 40% of the library generates zero impressions by definition — that is the first
   thing to fix, and it is a crawl/indexing issue, not a content one.
2. **Performance → Pages, sorted by Impressions, last 3 months.** Read the shape:
   - Most pages at 0–5 impressions → volume/ranking ceiling (§12.2 b/c)
   - A few pages with most impressions, long tail at 0 → the rest are not ranking yet
3. **Performance → Queries, last 3 months.** If the queries you *do* get impressions for
   are not the ones your money pages target, the portfolio is aimed at the wrong demand.
4. **Average position**, same window. Position 20–60 means ranking but not visible;
   no impressions at all means not in the top 100 — a different problem with a different fix.
5. **Compare Nov vs Dec impressions for the 72 posts published in those months.** If
   newer posts show a rising curve, this is simply recency and the answer is patience.

## 12.5 Honest limitation

Impressions cannot be diagnosed from a repository. Everything in §12.2 is inference from
content and metadata; the GSC data in §12.4 is what would confirm or refute it. Do not
treat §12.3 as settled until step 1 and step 2 have been read.

---

# 13. RETARGETING PLAN — see `RETARGETING_PLAN_2026-12-25.md`

Two Grok research passes (keyword phrasing, then decision-maker frustrations) were
cross-mapped against the 148 indexed posts. Findings and the full before/after table live
in **`RETARGETING_PLAN_2026-12-25.md`**. Summary:

- **The articles are on the right topics; the phrasing targets language buyers don't type.**
- Measured: of 23 AI-search posts, **12 use practitioner jargon** ("GEO", "entity
  authority") and 11 already use buyer language. The 11 that work are the template.
- Grok's straight answer: buyers do **not** say "generative engine optimization" or "GEO" —
  they say "get cited in ChatGPT", "show up in AI answers", "ChatGPT doesn't know us".
  Keep GEO for service-page copy and positioning; remove it from search-facing titles.
- Highest-value gap: **"we just migrated and traffic tanked — now we're stuck."** Acute,
  expensive, follows a recent spend, and served today only by optimistic agency checklists.
  Six existing posts already cover the substance and need only retargeting.
- Only **three** genuinely new posts are justified: agency ghosting, marketing blocked by
  developer dependency, and Webflow pricing shock.

## 13.1 ✅ PRIORITY 1 APPLIED — migration cluster (6 posts)

Executed by `agy` (file edits only, zero shell commands), then verified here.

| Slug | New SEO Title | New primary keyword | Meta chars |
| :--- | :--- | :--- | ---: |
| `domain-migration-traffic-drop-recovery` | Traffic Dropped After Your Redesign? Recovery Steps | `traffic dropped after website redesign` | 151 |
| `website-migration-guide-growing-b2b-companies` | Will Migrating Your Site Hurt SEO? What Happens | `will migrating hurt seo` | 143 |
| `nextjs-domain-migration-checklist` | Migrate to Next.js Without Losing Rankings | `migrate wordpress to nextjs without losing rankings` | 149 |
| `ga4-traffic-migration-discrepancy` | *(title kept — already buyer language)* | `traffic dropped after webflow migration` | 147 |
| `large-website-seo-migration` | Lost Rankings After a Redesign? 1,000-URL Recovery | `lost rankings after redesign` | 150 |
| `website-redesign-checklist-founders` | How Long Rankings Take to Recover After a Redesign | `how long for rankings to recover after migration` | 151 |

Verified: all 6 descriptions ≤155 chars, all titles short enough that ` | Rankur` survives
`fitSeoTitle`, all still indexed, no stale old-keyword text anywhere in `blogs/`,
build exit 0, `seo-check` 0 violations, reconciliation 179 = 179, `verify:live` 179/179.

**Note:** `SEO Title:` drives both the page `<h1>` and the meta title in this repo
(`rawTitle = data['SEO Title'] || data.title` in `generate-blog-index.js`), so the visible
heading changed too — intended here.

**Priority 2 (12 AI-search posts) deliberately NOT applied yet.** Per §6 of the plan, wait
3–4 weeks and read GSC first, so movement stays attributable to one change.

## 13.2 Finding — 80 indexed posts have no `Image Alt` key

Surfaced while verifying the retarget. Of the 148 indexed posts, **80 have no `Image Alt:`
in frontmatter** and fall back to a generated value: `<title> + " architectural guide"`.

This partly contradicts the recollection that commit `5ce1a50` gave all 148 posts unique
`Image:` + `Image Alt:` frontmatter — 68 have an explicit key, 80 do not.

**Severity: low.** The fallback values are unique (titles are unique), so this is not
duplicate alt text. But the `" architectural guide"` suffix is formulaic and reads poorly
on many — e.g. *"Form Submissions Dropped After Redesign? architectural guide"*. It is an
accessibility and polish issue, not a ranking one. Not fixed; logged for a future pass.

Recommended sequencing is in §6 of that file: apply the 6 migration-cluster posts first,
watch GSC for 3–4 weeks, then the 12 AI-search posts — so any movement stays attributable.

---

# 14. GSC DATA READ — 2026-12-25 (supersedes §12 inference)

Real Search Console data finally available. **§12 was inference; this is measurement.**
Some of §12 holds, one major assumption was wrong.

## 14.1 The headline numbers

| Window | Clicks | Impressions | CTR | Avg position |
| :--- | ---: | ---: | ---: | ---: |
| 28 days | 7 | 511 | 1.4% | 34.4 |
| 3 months | 17 | 1,340 | 1.3% | 27.6 |

Impressions per day: ~14.9 over 3 months, ~18.3 over the last 28 days — **roughly 22%
higher recently**, so the trend is mildly up, not flat.

Average position got *worse* recently (27.6 → 34.4). Expected: 72 posts published in
Nov–Dec enter at low positions and drag the mean down. Not a regression.

## 14.2 ⚠️ The real problem is CTR, not impressions

The top query by a wide margin:

```
"why do demo requests not turn into held meetings"
143 impressions · position 3.9 · 0 clicks · 0% CTR
```

That is **28% of all 28-day impressions from one query, at position 4, with zero clicks.**
Normal CTR at position 4 is roughly 7–10%.

This is not a title problem. The page's title is
*"Why Demo Requests Don't Turn Into Held Meetings (B2B Fixes)"* — a near-exact match, with
a specific meta description. The same pattern repeats across the whole top set:

| Query | Impr | Position | Clicks |
| :--- | ---: | ---: | ---: |
| why do demo requests not turn into held meetings | 143 | 3.9 | 0 |
| mocha vs next.js | 41 | 3.4 | 0 |
| how do nutrition formulators develop health and wellness products? | 28 | 8.0 | 0 |
| how does geo differ for b2b versus b2c strategies? | 14 | 3.9 | 0 |
| how do i evaluate commerce agencies by their past work? | 10 | 2.5 | 0 |
| who should redesign a b2b saas marketing site for conversion? | 2 | 2.5 | 0 |

**Diagnosis: these are AI-surface impressions.** The query shapes are conversational,
full-sentence, and multi-language (`geo eller seo: hvad er forskellen…` in Danish,
`geo voor saas` in Dutch). Nobody types those into a search box — they are AI Mode /
AI Overview turns. Being cited there generates an impression at a strong position and
**structurally produces almost no clicks.**

This also confirms the `GEO Phrase:` frontmatter strategy is **working as designed** — 206
posts carry a conversational question field, and those are precisely the queries pulling
impressions. The GEO work succeeded; the click-through did not follow, because AI citation
does not send traffic.

## 14.3 Query mix — ~29% of impressions are from abandoned content

Across the top 46 queries (666 impressions sampled):

| Category | Impressions | Share |
| :--- | ---: | ---: |
| Conversational / AI-shaped | 225 | **33.8%** |
| Off-lane nutra / export / manufacturing | 135 | **20.3%** |
| GEO jargon queries | 98 | 14.7% |
| City / local legacy (Baton Rouge, Oxford, Dakar, Calgary…) | 56 | 8.4% |
| Brand-ish (`rank*`) | 41 | 6.2% |

**~29% of current impressions come from content the business has already walked away
from** — the noindexed nutraceutical/export cluster and the 301'd city doorways. That
share will decay to zero. Real impressions for the current positioning are therefore
roughly 60–70% of the headline number.

Note `baton rouge web design` alone pulls 14 impressions, and Baton Rouge appears in six
separate queries. That is residue from the doorway purge, not current demand.

## 14.4 Money queries — closer than expected

| Query | Impr | Position | Note |
| :--- | ---: | ---: | :--- |
| `webflow vs nextjs` | 4 | **9.0** | already page 1 |
| `headless cms b2b` | 9 | **17.3** | page 2 |
| `webflow to nextjs migration` | 15 | **18.0** | page 2 — core money query |
| `hire saas seo` | 22 | 21.0 | page 3 |
| `b2b website audit` | 11 | 66.2 | far |
| `free b2b website audit` | 21 | 69.2 | far |
| `geo for saas` | 15 | 72.7 | far — and practitioner jargon |

`webflow to nextjs migration` at position 18 is the single most actionable ranking on the
site: a real commercial query, already on page 2, now pointed at a retitled post
(§13.1). This is where links would pay off fastest.

## 14.5 Brand query problem

```
"rankur"  ·  25 impressions  ·  position 6.4  ·  0 clicks
```

The site does not rank first for its own brand name. For a domain whose entity graph is
fully wired, position 6.4 on an exact brand match indicates weak entity association —
consistent with the domain's prior unrelated topical signature and thin referring-domain
profile. Worth tracking; it should improve as directory profiles and mentions accumulate.

## 14.6 What this changes

**Confirmed from §12:** recency effect is real; keyword volume is genuinely thin; authority
is the binding constraint; money queries sit on pages 2–3 rather than not ranking at all.

**Wrong in §12:** I assumed low impressions meant pages were not ranking. They *are*
ranking — several at positions 2–4. The failure is at the click, not the impression.

**New and most important:** a third of impressions come from AI surfaces that do not send
traffic, and another third from content the business abandoned. The genuinely addressable
classic-search impressions are a small fraction of the 511.

## 14.7 Recommended order

1. **Do not apply Priority 2 (the 12 AI-search retitles) yet.** §13.1 shipped today; let it
   be readable first.
2. **Push `webflow to nextjs migration` from position 18 to page 1.** It is a real
   commercial query, already close. Links and internal linking, not more content.
3. **Fix the brand query.** Directory profiles, consistent NAP, and the `sameAs` graph
   already in place should lift `rankur` toward position 1.
4. **Treat AI citations as brand exposure, not traffic.** They will not produce clicks.
   If AI visibility is the pitch, the conversion path has to be something other than an
   organic click — which is an argument for the case study and for outreach, not for more
   GEO articles.
5. **Ignore the off-lane and city impressions.** They are decaying legacy and will mislead
   any trend reading over the next few months.

---

# 15. ⚠️ THE MISALLOCATION — money pages are thinner than every blog post

Found 2026-12-25 while answering the owner's question: *"if our own site doesn't rank,
what are we going to do for someone else?"* This is the most commercially important
finding in this document.

## 15.1 The numbers

| Page | Visible words | Role |
| :--- | ---: | :--- |
| `/contact` | 222 | conversion |
| **`/free-audit`** | **529** | **primary conversion goal — 10 CTAs point here** |
| `/services/webflow-wordpress-to-nextjs-migration` | **580** | money page |
| `/services/nextjs-development` | **588** | money page |
| `/services/generative-engine-optimization` | **593** | money page |
| `/case-studies` | 661 | proof |
| `/services` | 1,299 | hub |
| `/` | 1,377 | hub |
| **Blog posts (median)** | **1,282** | supporting content |
| Blog posts (floor, enforced) | 800 | supporting content |

**Every money page is below the 800-word floor now enforced on blog posts.** The supporting
content is more than twice the depth of the pages that actually produce revenue.

## 15.2 GSC confirms the consequence exactly

| Query | Impr | Position | Which page | Page words |
| :--- | ---: | ---: | :--- | ---: |
| `free b2b website audit` | 21 | **69.2** | `/free-audit` | 529 |
| `b2b website audit` | 11 | **66.2** | `/free-audit` | 529 |
| `b2b seo audit` | 9 | **77.2** | `/free-audit` | 529 |
| `seo audit for b2b` | 3 | **72.7** | `/free-audit` | 529 |
| `webflow to nextjs migration` | 15 | **18.0** | migration service | 580 |
| `geo for saas` | 15 | **72.7** | GEO service | 593 |
| *(blog)* `why do demo requests…` | 143 | **3.9** | 1,776-word post | 1,776 |

**44 impressions of genuine audit-purchase intent, all ranking at position 66–77.** The
page the entire funnel points at is effectively invisible for the exact queries that would
book a meeting — while a blog post sits at position 3.9.

This, not "the site doesn't rank," is why there are no audit requests.

## 15.3 Why this happened

Every content push in this repo targeted the blog. The 24-group consolidation, the
thin-content expansion, the orphan links, the retargeting — all of it operated on
`blogs/*.md`. The service and audit pages were never in scope for any of it, so they still
carry their original launch copy.

The `seo-check` word-count warning added in §10.7 **only inspects indexed blog posts**. It
would not have caught this. That is a gap in the gate, not just in the content.

## 15.4 What to do

1. **`/free-audit` first.** It is the conversion goal, it has real purchase-intent demand
   (44 impressions), and it ranks at 66–77. Take it to 1,200–1,500 words of genuinely
   useful substance: what the audit covers, what the deliverable looks like, scope,
   turnaround, what it will not do, and the FAQ set already in `src/data/auditFaqs.js`.
2. **`/services/webflow-wordpress-to-nextjs-migration` second.** Already at position 18 on
   a real commercial query. It is the closest money page to page 1.
3. **The other two service pages third.**
4. **Extend the word-count warning to cover money pages**, so this cannot recur silently.

Doing this does not require more blog posts. It requires moving the same standard already
applied to 148 supporting articles onto the six pages that actually sell.
