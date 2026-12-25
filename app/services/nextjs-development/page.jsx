import ServiceLandingPage from '../../../src/components/ServiceLandingPage';
import { constructMetadata } from '../../../src/components/Seo';
import JsonLd, { buildBreadcrumbSchema, buildFaqSchema } from '../../../src/components/JsonLd';

export const metadata = constructMetadata({
  title: 'Next.js Development Agency for B2B SaaS | Rankur',
  description:
    'Custom Next.js websites for B2B SaaS teams. Replace slow WordPress or Webflow templates, keep full GitHub code ownership, and ship search-ready pages in 2–4 weeks.',
  canonical: '/services/nextjs-development',
});

const faqs = [
  {
    question: 'Do we get 100% ownership of the Next.js codebase?',
    answer:
      'Yes. All code is pushed directly to your GitHub repository with clean TypeScript/React components, zero proprietary agency lock-in, and zero ongoing maintenance retainers.',
  },
  {
    question: 'How fast do Next.js B2B builds launch?',
    answer:
      'Most custom Next.js rebuilds ship in 2 to 4 weeks with milestone sign-offs, starting from positioning and URL mapping through pre-launch SEO verification.',
  },
  {
    question: 'Why choose Next.js over Webflow or WordPress for B2B SaaS?',
    answer:
      'Next.js serves pre-rendered HTML from the edge with minimal client JavaScript, avoiding plugin bloat, hosting markups, and slow mobile load times that hurt rankings and demo conversions.',
  },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'B2B Next.js Website Development',
  provider: { '@id': 'https://rankursite.com/#organization' },
  url: 'https://rankursite.com/services/nextjs-development',
  serviceType: 'Next.js Web Development & Technical SEO for B2B SaaS',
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
          { name: 'Next.js Development', path: '/services/nextjs-development' },
        ])}
      />
      <ServiceLandingPage
        label="B2B Next.js Engineering"
        title="Custom Next.js Websites Built for"
        highlight="Speed, Search & Code Ownership"
        subtitle="Replace slow WordPress or Webflow templates with pre-rendered Next.js pages that rank on Google, convert B2B buyers, and live in your own GitHub repo."
        problemHeading="Why B2B Teams Outgrow WordPress and Webflow"
        problemIntro="Template builders get a site online quickly, then quietly tax your team with slow mobile speed, rising plan costs, and agency bottlenecks for simple page edits."
        painPoints={[
          {
            title: 'Slow Mobile Load & Script Bloat',
            detail: 'Plugins, tag managers, and visual builder scripts delay first paint and push mobile visitors away before they read your headline.',
          },
          {
            title: 'Agency & Platform Lock-In',
            detail: 'Paying monthly retainers just to adjust copy or add a landing page slows down product launches and traps your team.',
          },
          {
            title: 'Weak Technical SEO Structure',
            detail: 'Duplicate tags, messy URL parameters, and missing schema stop Google and AI search engines from understanding what you sell.',
          },
        ]}
        deliverablesHeading="What Is Included in a Custom Next.js Build"
        timeline="2–4 Weeks · Milestone Sign-Off"
        deliverables={[
          {
            title: 'Clear Above-the-Fold Positioning & Commercial Pages',
            detail: 'Plain-English homepage, product, comparison, and capability pages written so buyers understand your offer in five seconds.',
          },
          {
            title: 'Next.js App Router Deployed on Vercel Edge',
            detail: 'Static and server-rendered HTML with clean Core Web Vitals, zero homepage third-party script bloat, and automated SEO build checks.',
          },
          {
            title: '2-Step Demo & Audit Capture Flows',
            detail: 'Low-friction conversion forms wired to your email or CRM with GA4 conversion tracking (plus optional consent gating for EU/UK deployments).',
          },
          {
            title: '100% GitHub Repository Transfer',
            detail: 'Full source code, assets, and documentation handed over in your own GitHub account with zero recurring retainers.',
          },
        ]}
        proofHeading="Inspectable Production Architecture"
        proofText="You can verify the exact Next.js 16 and automated SEO stack on live production builds before booking a call:"
        proofPoints={[
          'Wafa Educational & Charitable Trust (wafatrustindia.org): Rebuilt from WordPress to Next.js 16 + React 19 on Vercel Edge, reaching Lighthouse 97 desktop (1.17s LCP, 0 CLS, 13ms TBT).',
          'Rankur (rankursite.com): Runs automated prebuild and postbuild SEO gates verifying 100% 200 OK sitemap parity, single-H1 structure, and structured JSON-LD.',
        ]}
        processHeading="How a Build Runs, Week by Week"
        processIntro="A custom build fails in predictable ways: scope drifts, the handover is incomplete, or the team inherits something only the agency understands. The sequence below is arranged to close each of those before it becomes expensive."
        processSteps={[
          {
            title: 'Fix the scope in writing before any design work',
            detail:
              'Template count, page count, revision rounds with response windows, named integrations, browser support, and an explicit out-of-scope list. The exclusions do most of the work — content writing, photography, ongoing SEO, and third-party licence fees are the usual assumption gaps that turn into arguments later.',
          },
          {
            title: 'Set up ownership on day one, not at handover',
            detail:
              'The repository, hosting project, analytics property, and Search Console are created in your accounts, and I am added as a collaborator. This is the inverse of the usual arrangement, and it is the difference between owning the site and being a guest on it.',
          },
          {
            title: 'Build the content model before the pages',
            detail:
              'Deciding how a service page, case study, or post is structured — and who can edit which part — before any template exists. Retrofitting an editing workflow onto finished pages is the most common reason marketing stays blocked after a rebuild.',
          },
          {
            title: 'Server-render everything a crawler needs',
            detail:
              'Titles, descriptions, canonicals, and structured data are emitted in the initial HTML. Interactive pieces are scoped to the component that needs them rather than making the whole page a client component, which keeps the JavaScript a visitor downloads proportional to what they actually use.',
          },
          {
            title: 'Gate performance and SEO in the build',
            detail:
              'Core Web Vitals budgets and SEO invariants run as automated checks, so a future library update or marketing tag cannot silently reintroduce a regression. A check that fails the build is worth more than a report nobody reads.',
          },
          {
            title: 'Hand over so a stranger can run it',
            detail:
              'Repository access with full commit history, an environment-variable example file with every key documented, and a README a developer who has never seen the project can follow to deploy. The test is simple: clone on a clean machine, install, build, deploy — without contacting me.',
          },
        ]}
        boundaryHeading="When Custom Is the Wrong Choice"
        boundaryIntro="Custom development is the right answer less often than agencies admit. These are the cases where a builder platform is genuinely the better spend."
        boundaryPoints={[
          'The site is a small brochure that will not change much. A builder gets it live sooner and cheaper, and the engineering cost will not return.',
          'Nobody on the team writes code and there is no budget for ongoing maintenance. Custom shifts cost from a subscription to engineering time — if that time does not exist, the platform is doing you a favour.',
          'You need it live in under two weeks. A considered build does not compress to that without the corners showing.',
          'Organic search is not an acquisition channel for you. Much of the technical advantage here is wasted if nobody needs to find you that way.',
          'Design iteration speed matters more than performance ceilings — a design-led tool will serve you better until you hit its limits.',
        ]}
        faqs={faqs}
      />
    </>
  );
}
