# Rankur Off-Page, Directory & Asset Session Handoff (2026-12-11)

Context summary for Claude / next session. All items below are verified from today's execution.

---

## 1. Uncommitted Website Code Edits (Ready to Verify & Deploy)

Replaced the broken `https://linkedin.com/in/moksh-parjapati` URL with `https://www.linkedin.com/company/rankursite/` across:
- `prototype/src/components/Footer.jsx` (`aria-label="Rankur on LinkedIn"`)
- `prototype/src/views/Contact.jsx` (`Company LinkedIn`)
- `prototype/app/layout.jsx` (`Organization` `sameAs` + `Person` `sameAs`)

**Next for deployment:** Run `npm run prebuild && npm run build && npm run postbuild` in `prototype/` and commit/push alongside the Dec 10 changes (do **not** modify `98` `KEEP` blog slugs, `301`s, `410`s, or `scripts/generate-blog-triage.mjs` before the Dec 18–20 GSC re-check).

---

## 2. Live Off-Page / Directory / Backlink Status

### GSC Baseline (`rankursite.com-Latest links-2026-12-10.csv`)
- **Total linking pages (Dec 10 export):** `432` across `7` unique root domains (`medventa.in`: 200, `probiotainnovations.com`: 200, `bestblackhatforum.com`: 27, `crunchbase.com`: 2, `medium.com`: 1, `wafatrustindia.org`: 1, `findmemail.io`: 1).
- *(GSC UI Top Linking Sites also shows `wiziot.com` at 2,479 and `medventa.in` at 9,628.)*

### Platform-by-Platform Status (Verified 2026-12-11)
1. **Sortlist — LIVE (`https://www.sortlist.com/agency/rankur?disableCache=true`)**
   - Claimed & indexed under Top SEO Agencies in Delhi/India, Top Website Creation Companies in India, and 11+ lists.
   - New modern light logo (`rankur-logo-modern-light.jpg`) and center-safe cover banner (`rankur-cover-banner-safe.jpg`) uploaded with clean framing.
   - Both **SEO** (`€3,000/project`) and **Website Creation** (`€3,000/project`, buyer-friendly SEO/GEO copy) are saved and live.
   - **Portfolio:** `WordPress to Next.js 16 Migration & Technical SEO` (`Wafa Educational & Charitable Trust`, `https://www.wafatrustindia.org/`).
   - **Team & Target Markets:** 9 members + Story; Delhi, US, UK, Germany, UAE saved.
   - *(Note: Direct outbound links on public Sortlist pages are gated behind Sortlist+; phone OTP verification on `/rankur/profile/contact` was left for user.)*

2. **GitHub — LIVE (`https://github.com/LEGENDARYLIGHTENING`)**
   - Updated profile Bio + Website (`https://rankursite.com`).
   - Created **Public** profile-README repo `LEGENDARYLIGHTENING/LEGENDARYLIGHTENING` (`README.md` only, zero website source code) linking `rankursite.com`, `/services`, `/case-studies`, LinkedIn, and Sortlist.
   - Private repos (`DECAYCHECK`, `rankme`) remain 100% untouched and private.

3. **Wellfound — LIVE (`https://wellfound.com/company/rankursite`)**
   - `200 OK` publicly. Added **About us** description and **LinkedIn URL** (`https://www.linkedin.com/company/rankursite/`), bringing completion from 40% → 45%.
   - *(Note: Website link renders as a `<button>` rather than `<a href>`, so it acts as an entity/brand signal rather than a classic `<a>` backlink.)*

4. **Clutch — LIVE & Indexable (`https://clutch.co/profile/rankur`, Provider ID `2718868`)**
   - `200 OK`, `index, follow`. Outbound website link routes via `r.clutch.co/redirect?...`.
   - **Action needed when user logs into `https://vendor.clutch.co/`:** Fix truncated tagline (`High-Converting B2B Websites & Lead Generation Sys`) and collect 1st **real, client-verified** review via `https://review.clutch.co/review/?provider_id=2718868` (never self-submit from same device/IP).

5. **DesignRush — Blocked at Step 3 (`https://www.designrush.com/submit/agency/step/3`)**
   - Blocked by DesignRush frontend script failure (`[PhoneCodeSelectNew] modules/select2.js is not loaded` / `net::ERR_NAME_NOT_RESOLVED`), leaving Phone Country Code `<select>` empty while Phone is required.
   - Updated `prototype/backlinks/08_DESIGNRUSH_LISTING_GUIDE.md` with unique `<= 100` char slogan (`78/100`) and `<= 600` char description (`527/600`).
   - User has Gmail bug-report draft ready to send to `agencysupport@designrush.com`.

---

## 3. Brand Assets, CV & Housekeeping Completed

- **Brand Assets Folder:** `Rankur-Brand-Assets/` (`logos/`, `banners-and-og/`, `founder/`), including newly generated:
  - `Rankur-Brand-Assets/logos/rankur-logo-modern-light.jpg` (1:1 white background, safe margins — ready for LinkedIn Company Logo & directories)
  - `Rankur-Brand-Assets/banners-and-og/rankur-cover-banner-safe.jpg` (16:9 center-safe banner — verified zero cropping on Sortlist)
- **CV Upgraded:** `Moksh_Parjapati_SEO_GEO_CV.docx` updated using verified facts from `Downloads/MOKSH CV (1).docx`, `Downloads/Moksh- Experience Letter.pdf`, `Downloads/Moksh- Relieving Letter.pdf`, and `Downloads/Daily_Work_Report_03_September_2026.docx` (`Moksh_Parjapati_Google_CV.docx` untouched).
- **Desktop Cleanup:** Moved all 34 `Screenshot *.png` files from `~/Desktop` into `~/Desktop/Screenshots/`.
