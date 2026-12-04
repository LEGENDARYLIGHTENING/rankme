# GSC Indexing Dump & Audit (2026-12-04)

- **GSC Indexing Last Update:** `11/30/26` (newer than previous `11/27/26`)
- **All Known Pages:** `1.24K` Indexed | `1.86K` Not Indexed (9 reasons)
- **All Submitted Pages (`sitemap.xml`):** `206` Indexed | `40` Not Indexed (computed before `sitemap/blogs.xml` refreshed from `226 -> 110` on Dec 1)

## Exported CSVs in `audit/gsc-dec04-dump/`
1. `01-crawled-not-indexed/` (`561` URLs, Validation: Started `11/29/26`):
   - `533` legacy city/region doorway URLs
   - `20` deleted `410` URLs (`goneSlugs.json`) + `1` `noindex` blog
   - **`8` real `KEEP` / sitemap blogs** (need Request Indexing):
     - `/blog/monitoring-ai-search-mentions-b2b-brand` (last crawl `2026-10-14`)
     - `/blog/saas-website-development-agency-us` (`2026-09-30`)
     - `/blog/geo-optimization-saas-ai-search-2026` (`2026-09-29`)
     - `/blog/ai-overviews-b2b-click-through-rate-strategies` (`2026-09-13`)
     - `/blog/website-migration-guide-growing-b2b-companies` (`2026-09-13`)
     - `/blog/b2b-website-roi-calculator-framework` (`2026-09-13`)
     - `/blog/export-lead-generation-tactics-manufacturers` (`2026-09-13`)
     - `/blog/oem-manufacturing-services-procurement` (`2026-09-10`)
2. `02-duplicate-canonical/` (`336` URLs, Validation: Started `11/29/26`):
   - `327` deleted `410` clone URLs + `5` `noindex` blogs
   - **`4` real `KEEP` / sitemap blogs** (stuck on `Aug 30, 2026`; `-376 -> -332`, `-379 -> -335`, `-358 -> -336` 301s already pushed on Dec 1):
     - `/blog/b2b-pricing-page-bounces-high-intent-buyers-332`
     - `/blog/high-converting-b2b-hero-section-2026-334`
     - `/blog/anatomy-high-margin-b2b-case-study-page-335`
     - `/blog/why-contact-sales-for-pricing-destroys-conversions-336`
3. `03-not-found-404/` (`358` URLs, Validation: Failed `12/1/26`):
   - Only `6` URLs crawled since Nov 1:
     - `2` intentional `410 Gone` blogs crawled Nov 30 (`/blog/b2b-website-architecture-international-markets`, `/blog/nextjs-edge-prerendering-vs-legacy-monolith-cms-481` — GSC groups 410 inside "Not found (404)")
     - `4` legacy city URLs from Nov 13–16 (`/london-uk`, `/dakar`, `/fukuoka`, `/lima`) — all verified `301` live on production today
4. `04-page-with-redirect/` (`454` URLs, Validation: Failed `11/28/26`):
   - `0` current sitemap URLs; `407` legacy city/region redirects + `47` `http://`/`www.`/`/home`/root-city `301`s
