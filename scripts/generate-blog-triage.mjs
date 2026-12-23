import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

const indexPath = path.join(rootDir, 'src/data/blogs-index.json');
const blogs = JSON.parse(fs.readFileSync(indexPath, 'utf8'));

const auditDir = path.join(rootDir, 'audit');
if (!fs.existsSync(auditDir)) fs.mkdirSync(auditDir, { recursive: true });

const dataDir = path.join(rootDir, 'src/data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

// Explicit high-priority masterclass pillars that must always be kept indexed
const CURATED_PILLARS = new Set([
  'b2b-demo-requests-fail-attended-meetings-599',
  'geo-optimization-saas-ai-search-2026',
  'why-saas-website-not-converting',
  'react-vs-wordpress-b2b',
  'how-much-custom-b2b-website-costs-2026',
  'why-business-websites-get-zero-leads',
  'rfq-generation-content-strategies-b2b-manufacturers',
  'seo-industrial-product-pages-drive-rfqs',
  'b2b-website-roi-calculator-framework',
  'custom-vs-template-b2b-websites-cost-outcome',
  'headless-cms-vs-traditional-for-b2b-websites',
  'linkedin-lead-generation-saas-2026',
  'b2b-saas-website-redesign-cost-2026',
  'hire-saas-seo-expert',
  'saas-website-development-agency-us',
  'increase-saas-demo-requests-seo',
  'geo-case-study-b2b-brand-dominated-perplexity-results',
  'b2b-pricing-page-bounces-high-intent-buyers-332',
  'cost-per-sales-qualified-lead-website-calculator-327',
  'cheap-web-agencies-cost-100k-lost-pipeline-328',
  'high-converting-b2b-hero-section-2026-334',
  'anatomy-high-margin-b2b-case-study-page-335',
  'why-contact-sales-for-pricing-destroys-conversions-336',
  'custom-react-website-saas-startup',
  'saas-organic-growth-strategies-2026',
  'saas-churn-reduction-content-marketing',
  'b2b-saas-website-redesign-cost-2026',
  // Batch 4 Masterclass Additions
  'signs-website-losing-deals',
  'website-redesign-checklist-founders',
  'getting-found-google-chatgpt-perplexity-b2b',
  'ai-search-optimization-manufacturers-exporters',
  'prompt-engineering-testing-b2b-geo-performance',
  'building-entity-authority-ai-search-engines',
  'future-proofing-b2b-websites-generative-engine-optimization',
  'key-metrics-measuring-geo-success',
  'ai-overviews-b2b-click-through-rate-strategies',
  'comparison-seo-vs-geo-vs-paid-international-b2b',
  // Batch 5 Masterclass Additions
  'optimizing-linkedin-content-ai-scraping-citation',
  'technical-requirements-strong-geo-performance',
  'creating-source-authoritative-content-ai-systems',
  'geo-roadmap-saas-companies',
  'how-buyers-use-ai-search-before-contacting-b2b-vendors',
  'monitoring-ai-search-mentions-b2b-brand',
  'integrating-geo-overall-b2b-growth-strategy',
  'organic-lead-generation-strategies-b2b-international-markets',
  'b2b-lead-magnet-strategy-high-quality-international-inquiries',
  'international-b2b-lead-nurturing-organic-channels',
  // Batch 6 Masterclass Additions
  'lead-scoring-organic-b2b-channels',
  'gated-vs-ungated-content-b2b-lead-generation',
  'full-funnel-organic-lead-generation-system-b2b',
  'high-intent-keyword-targeting-b2b-organic-leads',
  'building-b2b-referral-engine-without-paid-ads',
  'partnership-co-marketing-organic-b2b-leads',
  'free-tools-calculators-b2b-lead-magnets',
  'organic-lead-generation-long-b2b-sales-cycles',
  'measuring-organic-lead-quality-vs-quantity-b2b',
  'linkedin-thought-leadership-strategy-generates-b2b-meetings',
  // Batch 7 Masterclass Additions
  'integrating-crm-and-website-b2b-lead-flow',
  'b2b-website-security-compliance-regulated',
  'fast-loading-b2b-websites-performance-benchmarks',
  'b2b-website-personalization-enterprise-buyers',
  'designing-b2b-websites-long-sales-cycles',
  'technical-seo-foundations-every-b2b-website-needs',
  'competitor-website-teardowns-top-b2b-sites',
  'scaling-b2b-website-global-traffic-performance',
  'measuring-b2b-seo-roi-beyond-vanity-metrics',
  'zero-click-searches-b2b-seo-survival-guide',
  // Batch 8 Masterclass Additions
  'b2b-landing-page-strategy-product-categories',
  'b2b-seo-strategy-rank-high-intent-buyer-keywords',
  'international-seo-for-b2b-hreflang-market-targeting',
  'seo-mistakes-kill-b2b-lead-quality',
  'schema-markup-b2b-product-service-pages',
  'algorithm-update-resilience-b2b-websites',
  'custom-build-vs-agency-retainer-cost-roi',
  'website-traffic-up-qualified-pipeline-down',
  'enterprise-buyers-leave-contact-form',
  'high-intent-bounce-pricing-page',
  // Batch 9 Masterclass Additions
  'content-syndication-strategies-b2b-lead-generation',
  'case-study-organic-b2b-lead-generation-action',
  'cold-email-outreach-strategy-international-b2b',
  'webinars-b2b-organic-lead-channel',
  'email-newsletter-strategy-b2b-organic-growth',
  'community-led-growth-b2b-companies',
  'using-case-studies-as-lead-generation-asset',
  'executive-personal-branding-linkedin-international-b2b',
  'linkedin-content-calendar-b2b-authority-building',
  'commenting-strategies-linkedin-b2b-lead-generation',
  // Batch 10 Masterclass Additions
  'multilingual-b2b-website-strategy-middle-east',
  'case-study-b2b-growth-infrastructure-leads',
  'using-ai-in-b2b-website-development-better-ux',
  'technical-seo-checklist-b2b-websites-enterprise',
  'keyword-research-long-b2b-sales-cycles',
  'local-seo-b2b-manufacturers-exporting-internationally',
  'eeat-for-b2b-seo-build-authority-fast',
  'backlink-strategy-b2b-companies-competitive-niches',
  'content-clusters-rank-b2b-buyer-journeys',
  'competitor-gap-analysis-b2b-seo-domination',
  // Batch 11 Masterclass Additions
  'seo-for-b2b-service-businesses-targeting-us-uk-markets',
  'seo-audits-uncover-hidden-lead-opportunities',
  'pillar-page-strategy-b2b-topical-authority',
  'geo-optimization-rank-chatgpt-perplexity-gemini-b2b',
  'creating-content-ai-answers-cite-b2b-topics',
  'voice-search-optimization-b2b-decision-makers',
  'structured-data-strategies-ai-search-visibility',
  'scaling-b2b-seo-with-ai-tools-without-losing-quality',
  'difference-between-traditional-seo-geo-b2b',
  'how-to-measure-true-roi-of-custom-b2b-web-design-build-7',
  // Batch 12 Masterclass Additions
  'website-that-wins-both-google-rankings-and-ai-citations',
  'b2b-content-cluster-strategy-that-dominates-google-and-ai-search-6',
  'extra-leads-needed-to-break-even-on-fifty-thousand-site',
  'clear-signs-it-is-time-to-walk-away-from-agency-mid-project',
  'measuring-share-of-voice-across-google-and-ai-answer-engines',
  'tracking-which-seo-and-ai-efforts-produce-actual-sales-calls',
  'how-to-qualify-leads-on-website-forms-without-losing-conversion-volume-6',
  'how-to-get-cited-by-perplexity-and-chatgpt-for-saas-tools-7',
  'custom-nextjs-build-vs-monthly-agency-retainer-3-year-cost',
  'how-long-before-seo-and-ai-search-produce-real-pipeline',
  // Batch 13 Masterclass Additions
  'should-companies-still-blog-or-is-there-better-way-to-get-found',
  'intent-based-routing-that-sends-high-value-traffic-to-right-pages',
  'all-in-cost-for-strategy-design-development-and-launch-support',
  'create-react-app-technical-debt-versus-modern-nextjs-migration',
  'technical-seo-audits-required-before-and-after-website-rebuild',
  'can-small-team-rank-for-competitive-high-intent-buyer-keywords',
  'three-year-total-cost-of-ownership-custom-nextjs-vs-webflow-6',
  'how-to-audit-your-website-for-core-web-vitals-conversion-leaks-6',
  'why-enterprise-procurement-teams-reject-low-cost-web-design-quotes-7',
  'true-monthly-cost-of-constant-developer-fixes-on-old-site',
  // Batch 14 Masterclass Additions
  'form-submissions-dropped-after-redesign',
  'book-a-demo-clicks-but-no-actual-meetings-get-scheduled',
  'mobile-users-abandon-rfq-form-halfway-through-completion',
  'procurement-managers-research-heavily-but-never-submit-inquiry',
  'sales-team-reports-website-leads-are-completely-unqualified',
  'engaged-session-time-high-yet-zero-form-completions',
  'heatmap-shows-hover-on-cta-but-users-never-click',
  'returning-visitors-still-refuse-to-complete-contact-form',
  'paid-traffic-converts-significantly-worse-than-organic-traffic',
  'linkedin-visitors-leave-site-without-taking-any-action',
  // Batch 15 Masterclass Additions
  'service-pages-rank-well-but-generate-almost-no-leads',
  'blog-traffic-never-turns-into-actual-sales-conversations',
  'thank-you-page-does-nothing-to-keep-new-leads-warm',
  'too-many-competing-calls-to-action-confuse-potential-buyers',
  'progressive-profiling-form-causes-high-abandonment-rates',
  'required-budget-field-scares-away-serious-potential-customers',
  'phone-number-field-reduces-overall-form-completion-rate',
  'multi-step-form-loses-half-the-prospects-mid-way',
  'single-long-form-overwhelms-busy-decision-makers-completely',
  'no-clear-next-step-after-viewing-detailed-case-studies',
  // Masterclass Pillars 163 to 200 (Reaching 200 Indexable Pillars Target)
  'trust-signals-placed-too-far-from-main-conversion-form',
  'social-proof-logos-feel-outdated-and-get-ignored',
  'case-study-metrics-buried-and-rarely-seen-by-buyers',
  'security-compliance-badges-missing-near-inquiry-forms',
  'pricing-transparency-lacking-so-enterprise-buyers-leave-fast',
  'no-starting-price-range-makes-serious-prospects-hesitate',
  'comparison-content-weak-against-main-direct-competitors',
  'integration-list-incomplete-for-technical-evaluators',
  'implementation-timeline-completely-unclear-on-key-pages',
  'total-cost-of-ownership-never-explained-to-visitors',
  'risk-of-switching-not-addressed-anywhere-on-the-site',
  'migration-support-details-missing-for-enterprise-buyers',
  'team-adoption-concerns-left-completely-unaddressed',
  'executive-level-proof-points-absent-from-key-pages',
  'industry-specific-success-stories-not-shown-clearly',
  'average-roi-numbers-never-published-on-the-website',
  'time-to-value-claims-missing-from-service-pages',
  'before-and-after-conversion-results-not-documented',
  'pipeline-velocity-improvement-after-redesign-remains-unknown',
  'win-rate-changes-never-shared-with-potential-prospects',
  'sales-cycle-shortening-proof-completely-absent-from-site',
  'website-not-matching-the-actual-sales-process-steps',
  'buyer-journey-feels-broken-across-multiple-key-pages',
  'mid-funnel-content-fails-to-capture-any-real-intent',
  'exit-intent-messages-feel-spammy-and-get-ignored',
  'chatbot-qualifies-poorly-and-frustrates-real-buyers',
  // Consolidated via 301 into how-much-custom-b2b-website-costs-2026 to stop pillar cannibalization
  'realistic-total-cost-of-ownership-for-new-b2b-website',
  'how-much-should-bootstrapped-founder-spend-on-website-rebuild',
  'enterprise-website-design-pricing-breakdown-for-mid-market',
  'full-service-website-package-cost-including-strategy-launch',
  'website-maintenance-and-support-costs-after-the-first-year',
  'monthly-budget-needed-for-continuous-website-improvements',
  'is-high-monthly-agency-retainer-actually-worth-the-investment',
  'performance-based-website-pricing-models-that-share-risk',
  'expected-roi-and-payback-period-from-website-rebuild',
  'cost-per-qualified-lead-after-major-website-investment',
  'website-spend-relative-to-current-customer-acquisition-cost',
  // Batch 20 Masterclass Additions (Pillars 201 to 210)
  'pipeline-volume-required-to-justify-seventy-five-thousand-rebuild',
  'long-term-hidden-costs-of-choosing-cheapest-website-option',
  'opportunity-cost-of-delaying-necessary-website-rebuild-another-year',
  'should-growing-company-finance-website-rebuild-or-pay-cash',
  'why-similar-website-project-quotes-range-from-forty-to-one-forty',
  'fixed-price-project-versus-ongoing-retainer-which-protects-budget',
  'recommended-payment-milestone-structure-for-website-rebuild-contract',
  'extra-cost-to-include-comprehensive-design-system-in-project',
  'content-and-media-migration-cost-during-website-rebuild',
  'technical-seo-migration-and-redirect-mapping-additional-cost',
  // Batch 21 — Cluster A: Migration Disasters & Pre-Launch Fear (Dec 2026)
  'nextjs-csr-seo-problems',
  'nextjs-domain-migration-checklist',
  'ga4-traffic-migration-discrepancy',
  'large-website-seo-migration',
  // Batch 22 — Cluster B: Leaving Webflow/WordPress at Scale (Dec 2026)
  'webflow-limitations-large-websites',
  'wordpress-plugin-bloat-performance',
  'webflow-code-ownership-limitations',
  // Batch 23 — Cluster C: AI Search Competitor Gaps & Failing Retainers (Dec 2026)
  'competitors-cited-in-chatgpt',
  'brand-visibility-in-chatgpt',
  'seo-agency-senior-junior-handoff',
  'seo-reporting-actionable-recommendations',
  // Batch 24 — Round 2: Platform Migrations & AI Crawler Access (Dec 2026)
  'trailing-slash-wordpress-migration-seo',
  'domain-migration-traffic-drop-recovery',
  'wordpress-to-nextjs-seo-risk',
  'cloudflare-blocking-chatgpt-crawlers',
  'host-firewall-blocking-ai-crawlers',
  'csr-sites-invisible-to-ai',
  'ai-search-citation-volatility',
  // Batch 25 — GPT Round 2: Recovery, Multi-Engine GEO & Attribution (Dec 2026)
  'nextjs-migration-seo-recovery',
  'chatgpt-perplexity-visibility-differences',
  'ai-citation-tracking-vs-traffic',
  'b2b-saas-content-for-ai-search',
  'chatgpt-buyer-prompt-visibility-audit',
  // Batch 26 — Stack Comparisons (Dec 2026)
  'nextjs-vs-astro-corporate-website',
  'webflow-vs-framer-corporate-website',
  'hubspot-cms-vs-wordpress-b2b',
  'wordpress-vs-webflow-b2b-lead-gen',
  'framer-vs-wordpress-saas-marketing',
  'wix-vs-custom-website-development',
  'headless-wordpress-nextjs-vs-custom',
  // Batch 27 — GSC Indexing Fixes (Dec 2026)
  'crawled-currently-not-indexed-fix',
  'discovered-currently-not-indexed-fix',
  'google-chose-different-canonical-fix',
  'google-search-console-soft-404-fix',
  'gsc-redirect-error-fix',
  '410-vs-404-seo-cleanup',
  'sitemap-success-pages-not-indexed',
  // Batch 28 — Core Web Vitals & Speed Debugging (Dec 2026)
  'nextjs-inp-performance-fix',
  'cls-font-loading-layout-shift',
  'nextjs-ssr-ttfb-spikes',
  'webgl-gsap-mobile-lcp-optimization',
  'gtm-scripts-page-speed',
  'chat-widget-website-performance',
  // Batch 29 — SaaS Conversion & Funnel Fixes (Dec 2026)
  'saas-homepage-messaging-clarity',
  'saas-pricing-page-confusion',
  'saas-demo-no-show-reduction',
  'free-trial-vs-demo-conversion',
  'saas-website-trust-signals',
  'saas-checkout-abandonment-fix',
  // Batch 30 — Security, Hosting & Compliance (Dec 2026)
  'vercel-hosting-cost-spike',
  'staging-website-indexed-google',
  'csp-header-blocking-forms',
  'wordpress-malware-reinfection-cleanup',
  'ga4-consent-mode-tracking-issue',
  'saas-enterprise-security-requirements',
  // Batch 31 — Agency Contracts & Code Ownership (Dec 2026)
  'website-source-code-ownership-rights',
  'agency-controls-website-access',
  'website-development-scope-creep',
  'agency-retainer-cancellation-terms',
  'seo-agency-proposal-red-flags',
  'switch-web-development-agency',
  // Batch 32 — International & Multi-Region SEO (Dec 2026)
  'hreflang-return-tag-errors',
  'cctld-vs-subfolder-seo',
  'ip-geolocation-seo-redirects',
  'nextjs-locale-routing-seo',
  'us-uk-duplicate-content-seo',
  // Batch 33 — Structured Data, Schema & Rich Results (Dec 2026)
  'faqpage-schema-after-deprecation',
  'google-review-schema-errors',
  'organization-sameas-schema',
  'duplicate-conflicting-schema-markup',
  'price-only-in-json-ld-ignored',
  // Batch 34 — Legacy-to-Next.js & CMS Choices (Dec 2026)
  'create-react-app-to-nextjs',
  'nextjs-headless-cms-comparison',
  'nextjs-marketing-site-cms-workflow',
  'squarespace-to-nextjs-rebuild',
  'divi-avada-to-nextjs',
  // Batch 35 — Final 16 to Hit 200 Canonical Pages (Dec 2026)
  'gatsby-to-nextjs-migration',
  'nextjs-image-optimization-cost',
  'nextjs-metadata-not-updating',
  'nextjs-dynamic-routes-404-seo',
  'nextjs-middleware-redirect-loops',
  'nextjs-sitemap-xml-stale-cache',
  'cloudflare-pages-vs-vercel-nextjs',
  'nextjs-robots-txt-blocking-assets',
  'ga4-not-tracking-nextjs-route-changes',
  'bing-webmaster-tools-chatgpt-seo',
  'indexnow-setup-nextjs-bing-ai',
  'b2b-comparison-pages-convert-buyers',
  'b2b-alternative-to-pages-seo-geo',
  'reddit-mentions-chatgpt-recommendations',
  'clutch-vs-g2-vs-sortlist-b2b-leads',
  'linkedin-profile-to-website-conversion'
]);

// 1. Primary keyword uniqueness and clustering
const pkMap = new Map();
for (const b of blogs) {
  const norm = (b.primaryKeyword || b.title || '').toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!pkMap.has(norm)) pkMap.set(norm, []);
  pkMap.get(norm).push(b);
}

// 2. Near-duplicate title clusters
function titleStem(title) {
  return String(title || '')
    .toLowerCase()
    .replace(/\b20\d{2}\b/g, '')
    .replace(/\b\d+\b/g, '')
    .replace(/[^a-z\s]/g, ' ')
    .replace(/\b(the|a|an|for|in|of|to|and|or|your|how|what|why|when|with|that|actually|b2b|complete|guide|ultimate)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const stemGroups = new Map();
for (const b of blogs) {
  const stem = titleStem(b.title);
  if (!stemGroups.has(stem)) stemGroups.set(stem, []);
  stemGroups.get(stem).push(b.slug);
}

let clusterSeq = 1;
const slugToCluster = new Map();
for (const [stem, slugs] of stemGroups.entries()) {
  if (slugs.length > 1) {
    const cid = `cluster_${String(clusterSeq++).padStart(3, '0')}_n${slugs.length}`;
    for (const s of slugs) slugToCluster.set(s, `${cid}:${stem.slice(0, 40)}`);
  } else {
    slugToCluster.set(slugs[0], 'unique');
  }
}

// 3. Count actual internal inbound links per blog post
const inboundMap = new Map();
for (const b of blogs) inboundMap.set(b.slug, 2);

for (const b of blogs) {
  const sameCategory = blogs.filter(x => x.categorySlug === b.categorySlug);
  const picked = [];
  const seen = new Set([b.slug]);
  if (sameCategory.length > 1) {
    const idx = sameCategory.findIndex(x => x.slug === b.slug);
    for (let offset = 1; offset <= 4 && picked.length < 4; offset++) {
      const cand = sameCategory[(idx + offset) % sameCategory.length];
      if (cand && !seen.has(cand.slug)) {
        seen.add(cand.slug);
        picked.push(cand.slug);
      }
    }
  }
  if (picked.length < 4) {
    const gIdx = blogs.findIndex(x => x.slug === b.slug);
    for (let offset = 1; offset <= blogs.length && picked.length < 4; offset++) {
      const cand = blogs[(gIdx + offset) % blogs.length];
      if (cand && !seen.has(cand.slug)) {
        seen.add(cand.slug);
        picked.push(cand.slug);
      }
    }
  }
  for (const target of picked) {
    inboundMap.set(target, (inboundMap.get(target) || 0) + 1);
  }
}

const blogsDir = path.join(rootDir, 'blogs');
for (const b of blogs) {
  const md = fs.readFileSync(path.join(blogsDir, b.filename), 'utf8');
  const matches = md.match(/\]\(\/blog\/([a-z0-9-]+)(?:#[^)]*)?\)/gi) || [];
  for (const m of matches) {
    const target = m.replace(/^\]\(\/blog\//i, '').replace(/(?:#[^)]*)?\)$/, '');
    if (inboundMap.has(target) && target !== b.slug) {
      inboundMap.set(target, inboundMap.get(target) + 1);
    }
  }
}

// 4. Compute Keep vs Noindex set
// Rules:
// - Always keep curated masterclasses
// - Exclude legacy nutra/wellness/formulations
// - Pick the best (highest word count >= 1000) in each keyword cluster to eliminate duplicate cannibalization
const keepSet = new Set();
for (const [key, list] of pkMap.entries()) {
  list.sort((a, b) => (b.wordCount || 0) - (a.wordCount || 0));
  const best = list[0];
  const isNutra = (best.tag && best.tag.toLowerCase().includes('nutra')) ||
                  (best.title && (best.title.toLowerCase().includes('supplement') || best.title.toLowerCase().includes('formulat')));
  if (CURATED_PILLARS.has(best.slug) || (best.wordCount >= 1000 && !isNutra)) {
    keepSet.add(best.slug);
  }
}

// Ensure all curated pillars are included, EXCEPT slugs that 301-redirect in legacyRedirects.json
for (const slug of CURATED_PILLARS) {
  if (blogs.some(b => b.slug === slug)) {
    keepSet.add(slug);
  }
}

const FORCE_NOINDEX_OFFLANE = new Set([
  'b2b-product-sourcing-agency-best-practices',
  'contract-manufacturing-partners-2026',
  'export-compliance-consultants-international-shipments',
  'export-lead-generation-tactics-manufacturers',
  'global-b2b-exporters-directory-guide',
  'international-trade-compliance-checklist-exporters',
  'oem-manufacturing-services-procurement',
  'top-b2b-manufacturers-usa-industrial-commercial',
]);

for (const offlaneSlug of FORCE_NOINDEX_OFFLANE) {
  keepSet.delete(offlaneSlug);
}

const legacyRedirectsPath = path.join(dataDir, 'legacyRedirects.json');
if (fs.existsSync(legacyRedirectsPath)) {
  const legacyRedirects = JSON.parse(fs.readFileSync(legacyRedirectsPath, 'utf8'));
  for (const r of legacyRedirects) {
    if (r.source && r.source.startsWith('/blog/')) {
      const redirectedSlug = r.source.replace(/^\/blog\//, '').replace(/\/$/, '');
      keepSet.delete(redirectedSlug);
    }
  }
}

function csvCell(val) {
  const s = String(val ?? '');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

const rows = [
  [
    'slug',
    'filename',
    'title',
    'tag',
    'lane',
    'word_count',
    'primary_keyword',
    'unique_primary_keyword',
    'near_duplicate_cluster',
    'inbound_internal_links',
    'proposed_action',
    'git_created_date',
  ].join(','),
];

const keepSlugs = [];
const noindexSlugs = [];

for (const b of blogs) {
  const isKeep = keepSet.has(b.slug);
  if (isKeep) {
    keepSlugs.push(b.slug);
  } else {
    noindexSlugs.push(b.slug);
  }

  rows.push(
    [
      csvCell(b.slug),
      csvCell(b.filename),
      csvCell(b.title),
      csvCell(b.tag),
      csvCell(b.lane),
      csvCell(b.wordCount),
      csvCell(b.primaryKeyword),
      csvCell(pkMap.get((b.primaryKeyword || b.title || '').toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim())?.length === 1),
      csvCell(slugToCluster.get(b.slug)),
      csvCell(inboundMap.get(b.slug) || 0),
      csvCell(isKeep ? 'keep' : 'noindex_follow_remove_sitemap'),
      csvCell(b.datePublished || ''),
    ].join(',')
  );
}

const csvPath = path.join(auditDir, 'blog-triage.csv');
fs.writeFileSync(csvPath, rows.join('\n') + '\n', 'utf8');

const jsonPath = path.join(dataDir, 'blog-triage.json');
fs.writeFileSync(jsonPath, JSON.stringify({ keepSlugs, noindexSlugs }, null, 2), 'utf8');

console.log(`Generated ${csvPath} and ${jsonPath}`);
console.log(`Summary -> Total: ${blogs.length}, Authoritative Keep: ${keepSlugs.length}, Pruned Noindex: ${noindexSlugs.length}`);
