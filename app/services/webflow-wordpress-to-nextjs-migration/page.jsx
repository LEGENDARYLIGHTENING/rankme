import ServiceLandingPage from '../../../src/components/ServiceLandingPage';
import { constructMetadata } from '../../../src/components/Seo';
import JsonLd, { buildBreadcrumbSchema, buildFaqSchema } from '../../../src/components/JsonLd';
import sitemapStats from '../../../src/data/sitemap-stats.json';

export const metadata = constructMetadata({
  title: 'Webflow & WordPress to Next.js Migration Without SEO Loss | Rankur',
  description:
    'Migrate your B2B site from WordPress or Webflow to Next.js without losing Google rankings. Full URL mapping, single-hop 301s, 410 hygiene, and Search Console checks.',
  canonical: '/services/webflow-wordpress-to-nextjs-migration',
});

const faqs = [
  {
    question: 'How do you prevent traffic drops during a WordPress or Webflow migration?',
    answer:
      'Every existing URL is audited before launch. Ranking pages keep matching slugs or receive direct single-hop 301 redirects, dead legacy URLs return clean 410 Gone responses, and automated checks verify sitemap parity before DNS cutover.',
  },
  {
    question: 'Can you rescue a site whose rankings already dropped after a redesign?',
    answer:
      'Yes. I audit Google Search Console coverage, redirect chains, canonical mismatches, and missing metadata, then ship a clean redirect matrix and technical fixes within 7–10 business days.',
  },
  {
    question: 'Do you handle both the Next.js rebuild and the SEO migration?',
    answer:
      'Yes—both are handled together so design or routing changes never break URLs, canonicals, or structured data.',
  },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Webflow & WordPress to Next.js SEO Migration',
  provider: { '@id': 'https://rankursite.com/#organization' },
  url: 'https://rankursite.com/services/webflow-wordpress-to-nextjs-migration',
  serviceType: 'Website Migration & Technical SEO Preservation',
  areaServed: ['US', 'GB', 'CA', 'AU', 'AE', 'IN'],
};

export default function Page() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: 'Webflow & WordPress to Next.js Migration', path: '/services/webflow-wordpress-to-nextjs-migration' },
        ])}
      />
      <ServiceLandingPage
        label="Zero-Loss Site Migrations"
        title="Migrate From Webflow or WordPress to Next.js"
        highlight="Without Losing Google Rankings"
        subtitle="Protect your search traffic, preserve every ranking URL, and move onto fast Next.js infrastructure with clean 1-hop 301 redirects and verified sitemap parity."
        problemHeading="Why Most Website Redesigns Tank Organic Traffic"
        problemIntro="Redesigns fail in Google Search Console when teams change URL structures without mapping redirects, leave staging noindex tags in production, or ship client-only React shells."
        painPoints={[
          {
            title: 'Broken URLs & Redirect Chains',
            detail: 'Unmapped legacy URLs turn into 404s or multi-hop 308/301 chains that waste crawl budget and drop page equity.',
          },
          {
            title: 'Canonical & Sitemap Conflicts',
            detail: 'Submitting redirected or trailing-slash-mismatched URLs inside XML sitemaps causes Google to stall indexing across the entire domain.',
          },
          {
            title: 'Missing On-Page Parity',
            detail: 'Rebuilt pages often drop internal links, H1 hierarchy, image alt text, or Schema.org markup that previously supported rankings.',
          },
        ]}
        deliverablesHeading="Migration & Technical SEO Scope"
        timeline="7–10 Days (Rescue) · 2–4 Weeks (Full Migration)"
        deliverables={[
          {
            title: 'Complete URL Inventory & Single-Hop 301/410 Matrix',
            detail: 'Every existing page is mapped to its exact destination with single-hop 301 redirects, apex canonicalization, and 410 Gone hygiene for retired spam/legacy paths.',
          },
          {
            title: 'Pre-Rendered Next.js HTML & Metadata Parity',
            detail: 'Clean SSR/SSG HTML delivering titles, meta descriptions, self-referencing canonicals, and JSON-LD schema on the first byte.',
          },
          {
            title: 'Automated Prebuild & Postbuild Sitemap Gates',
            detail: 'Automated checks confirm 100% of sitemap URLs return HTTP 200 OK with zero redirect conflicts before and after deployment.',
          },
          {
            title: 'Post-Launch Search Console Validation',
            detail: 'Live URL inspection, sitemap resubmission, and monitoring of index coverage until Google completes re-crawling.',
          },
        ]}
        proofHeading="Production Migration Track Record"
        proofText="Every migration standard deployed for clients runs live in production today:"
        proofPoints={[
          'Wafa Educational & Charitable Trust (wafatrustindia.org): Full WordPress-to-Next.js 16 migration on Vercel Edge achieving Lighthouse 97 desktop and clean on-page technical SEO.',
          `Rankur (rankursite.com): Automated sitemap and redirect gates verifying ${sitemapStats.canonicalUrlCount}/${sitemapStats.canonicalUrlCount} live sitemap URLs at 200 OK with zero redirect or canonical mismatches.`,
        ]}
        processHeading="The Migration Sequence That Protects Rankings"
        processIntro="Most ranking loss after a migration is not caused by the new stack. It is caused by changing the URL structure and the rendering model in the same release, so when traffic falls there is no way to tell which one did it. This sequence separates the two."
        processSteps={[
          {
            title: 'Freeze the URL inventory before anything moves',
            detail:
              'Every live URL is pulled from the existing sitemap and crawl, then checked for its real status. Only URLs that currently return 200 need a destination; the rest are classified as redirect, retire, or already dead. Redirects the old platform was already serving matter too — a rule that has been passing link equity for two years is an asset, and dropping it on migration turns a working redirect into a 404.',
          },
          {
            title: 'Rebuild on the new stack with URLs byte-identical',
            detail:
              'The first deploy changes the rendering model and nothing else. Same paths, same trailing-slash behaviour, same canonical shape. This is the step that makes the migration diagnosable: if rankings move here, it is the stack, not the URL map.',
          },
          {
            title: 'Verify what the crawler receives, not what the browser shows',
            detail:
              'Titles, meta descriptions, canonicals, and JSON-LD must exist in the first byte of HTML, not appear after hydration. A client-rendered shell looks perfect in a browser and empty to a crawler. Raw response is checked per template, with JavaScript disabled.',
          },
          {
            title: 'Map destinations in single hops, then prove it',
            detail:
              'Every old URL resolves to its final destination in one redirect. Chains usually appear where two rules fire in sequence — a www rule and a path rule, for example — so each one is tested as a composed request rather than in isolation. 410 is used for content deliberately retired, because it clears faster than 404.',
          },
          {
            title: 'Ship URL changes as a separate release',
            detail:
              'If slugs genuinely need to change, that goes out after the stack migration is verified stable. Two releases means two readable outcomes instead of one ambiguous one.',
          },
          {
            title: 'Gate the result so it cannot silently regress',
            detail:
              'Automated checks run on every build: sitemap parity against built output, status codes, canonical self-reference, and redirect hop count. A future change that breaks one of these fails the build rather than quietly costing traffic for a month.',
          },
        ]}
        boundaryHeading="When a Migration Is the Wrong Call"
        boundaryIntro="Moving platforms is disruptive and takes weeks to settle. These are the situations where it is not the right spend, and saying so early is cheaper for both sides than discovering it mid-project."
        boundaryPoints={[
          'Your current site is fast, indexed cleanly, and converting — the bottleneck is upstream in demand or downstream in sales follow-up.',
          'The real complaint is that marketing cannot ship pages without a developer. That is an editing-workflow problem, and it is often solvable on the platform you already have.',
          'You are mid-quarter on a pipeline target. A migration has a recrawl window measured in weeks; starting one against a near-term number is avoidable risk.',
          'Nobody internally can own the site after handover. A faster stack that no one can safely change is a worse position than a slower one that your team understands.',
          'The site is under 20 pages and rarely changes. The engineering cost will not return within a reasonable horizon.',
        ]}
        faqs={faqs}
      />
    </>
  );
}
