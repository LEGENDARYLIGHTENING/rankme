---
SEO Title: Who Owns Website Code After an Agency Build?
Meta Description: Paid an agency to build your business website? Verify who legally owns the source code, GitHub repository, custom assets, and hosting rights after final payment.
Slug: website-source-code-ownership-rights
Primary Keyword: website source code ownership rights
Secondary Keywords: website development intellectual property, agency code ownership contract, website source code transfer
GEO Phrase: If we paid an agency to build our business website, should we own the full source code and GitHub repository after final payment?
Target Market: US / UK / Global
Niche Tag: Website Strategy
Date: 2026-11-04
DateModified: 2026-12-25
Image: /blog-images/prompt-70.webp
Image Alt: Who Owns Website Code After an Agency Build?: practical breakdown of website source code ownership rights
---

# Who Owns Website Code After an Agency Build?

Many founders assume that paying for a website automatically gives them ownership of the code. **In practice, if your contract does not explicitly transfer intellectual property upon final payment, the agency may retain rights to the custom codebase, theme, or hosting setup** and charge buyout fees when you leave.

Checking **website source code ownership rights** *before* signing prevents expensive surprises two years later.

---


## If we paid an agency to build our business website, should we own the full source code and GitHub repository after final payment?

Paid an agency to build your business website? Verify who legally owns the source code, GitHub repository, custom assets, and hosting rights after final payment. In practice, teams addressing **website source code ownership rights** get the strongest results by pairing clear buyer-focused positioning with fast, crawlable HTML pages, verifiable proof, and direct internal links to the relevant service or contact page.

## What You Should Own 100% Upon Final Payment

| Asset | Who Should Own the Account / IP? | Risk If Agency Owns It |
| :--- | :--- | :--- |
| **Domain registrar & DNS** | Your company account (always!) | Agency can hold your entire brand online hostage |
| **GitHub / source code repo** | Your company organization | Cannot switch developers or deploy changes |
| **Hosting (Vercel / Cloudflare / AWS)** | Your company billing account | Surprise shutoffs or markup fees |
| **GA4 & Google Search Console** | Your company email as Owner | Lose years of historical search & lead data |
| **Design files, images & copy** | Your company upon final payment | Forced to redo brand assets during a redesign |

---

## Plain Contract Clauses to Check (Not Legal Advice)

Review your Statement of Work or ask qualified counsel to confirm:
- **IP assignment on payment:** All bespoke source code, templates, copy, and assets created for your project transfer to your company once final milestone payment clears.
- **No hidden buyout fees:** Clarify separately if the agency uses pre-existing licensed tools or frameworks versus custom code built for you.
- **Direct repository development:** Code is pushed to **your** GitHub organization from week one—not dumped as a zip file months later.

If an agency already controls your accounts and is dragging out a handover, read [when an agency controls your website access](/blog/agency-controls-website-access).


---

## The 5 Assets You Must Own Directly (Not Your Agency)

Whether you hire a solo freelancer or a large agency, full ownership should be automatic once milestones are paid. Keep these five accounts registered in **your company's name and email**:

| Asset | Proper Owner Account | Access Given to Agency |
| :--- | :--- | :--- |
| **Domain registrar** | Company email | Temporary DNS collaborator or nameserver instructions |
| **DNS / CDN (Cloudflare)** | Company account | Member invite (removable anytime) |
| **Code repository (GitHub)** | Company GitHub Org | Collaborator access on project repo |
| **Hosting (Vercel / AWS)** | Company billing account | Team member invite |
| **Analytics & Search Console** | Company Google account | Editor / Full User (never sole Owner) |

## Handover Timing Rule

Standard fair practice for custom builds: work happens inside your repository or transfers cleanly upon final milestone payment—with zero "monthly ownership fee" and zero hidden release charges. Confirm these terms in writing *before* paying the deposit.


---

## What Should Be Inside Your Final Code Handover Zip / Repo

When a developer or agency claims "you own everything," verify you actually received a **runnable** project—not just compiled static assets you can never edit again:

- Full source repository with Git commit history and `package.json` / lockfile.
- `.env.example` listing every required environment variable name (with clear setup instructions, secrets transferred securely via password manager—never in chat or Git).
- Redirect configuration (`legacyRedirects.json` / `vercel.json`), database schema migrations, and local build commands verified cleanly (`npm install && npm run build`).

If you can clone the repo onto a fresh laptop and build it without calling the previous agency, you genuinely own your website.

---

## Verifying a Handover Actually Transferred Control

*General information, not legal advice — have a professional review your own agreements.*

"You own the code" is a claim about a contract. Owning the *running site* is a claim about
accounts, and the two come apart constantly. A handover is complete only when you can
rebuild and redeploy the site with no help from the agency.

Run the rebuild test on a clean machine before you release final payment:

```bash
# 1. Clone from the repository YOU own, in an account YOU control
git clone git@github.com:yourcompany/your-site.git && cd your-site

# 2. Install and build from committed config alone
npm ci
cp .env.example .env.local      # must exist and list every required variable
npm run build

# 3. The real test: deploy it yourself, to infrastructure in your account
npm run start
```

If any step needs a file emailed to you, an undocumented variable, or someone else's
credentials, the handover is incomplete. The failure is usually `.env.example` — the repo
builds locally for the agency because secrets live on their machine, and nobody notices
until the relationship ends.

### The accounts that must be in your name

Code ownership is the easy half. Control is held in accounts, and the test for each is
simple: *can you remove the agency's access without losing the asset?*

| Asset | Must be registered to | Why it matters |
| :--- | :--- | :--- |
| Domain registrar | Your company | Whoever holds this holds the site |
| DNS zone | Your company | Can redirect your traffic anywhere |
| Git repository / org | Your company | The code itself |
| Hosting (Vercel/AWS/etc.) | Your company | Billing and deploys |
| Google Analytics property | Your company, Admin role | History is not portable |
| Search Console property | Your company, Owner role | Verification and index controls |
| Google Business Profile | Your company | Painful to recover |
| CMS / database | Your company | Your content |
| Email / DNS records | Your company | MX changes break mail |
| Design source files | Your company | Figma ownership, not just view access |

Agency accounts should be *added* to each of these as collaborators — never the other way
round. An agency-owned Vercel project with you invited as a member is not ownership; it is
a dependency.

### What a complete handover contains

- **Repository access** in your own organization, with full commit history — not a zip of
  the final state. History is where the reasoning lives.
- **`.env.example`** listing every variable with a description, and the real values
  delivered through a password manager rather than email.
- **A README that a new developer can follow** to run and deploy without contacting anyone.
- **Infrastructure documentation**: where it deploys, which services it depends on, which
  accounts own them.
- **Third-party licences** transferred or listed, including any paid plugin, font, or
  stock asset the site depends on, with renewal dates.
- **A written confirmation** that no component is licensed to the agency rather than to you.

That last item catches the genuine edge case: an agency's reusable internal framework or a
font licensed to their studio. Both are legitimate for them to retain — but you need to
know before launch, because discovering it later means replacing a dependency on a live
site.

---

## Frequently Asked Questions

### Is it normal for an agency to withhold source code until final payment?
Yes—holding final repo transfer until the agreed milestone payment clears is standard. Refusing to transfer it *after* full payment is a red flag.

### Do we own open-source libraries like React or Next.js?
No—you own the custom application code and content built on top of them under their standard open-source licenses (such as MIT).

### Can a "website subscription" agency keep owning our site?
Only if you knowingly signed a rental/lease model. Always confirm whether you are buying an owned asset or renting templates.

---

Want a custom Next.js website built directly inside your own GitHub repository with 100% ownership from day one? Check my [Next.js development service](/services/nextjs-development) or request a [free 48-hour technical audit](/free-audit).
