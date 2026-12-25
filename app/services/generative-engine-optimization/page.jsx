import ServiceLandingPage from '../../../src/components/ServiceLandingPage';
import { constructMetadata } from '../../../src/components/Seo';
import JsonLd, { buildBreadcrumbSchema, buildFaqSchema } from '../../../src/components/JsonLd';

export const metadata = constructMetadata({
  title: 'Generative Engine Optimization (GEO) Agency for B2B | Rankur',
  description:
    'Get your B2B company read and cited accurately by ChatGPT, Perplexity, and Google AI Overviews using fast SSR HTML, connected JSON-LD schema, and /llms.txt.',
  canonical: '/services/generative-engine-optimization',
});

const faqs = [
  {
    question: 'How does Generative Engine Optimization (GEO) differ from traditional SEO?',
    answer:
      'Traditional SEO focuses on ranking links in search results. GEO structures your pages, entity schema, comparison tables, and crawler access so AI search engines (ChatGPT, Perplexity, Google AI Overviews) retrieve and cite your company directly.',
  },
  {
    question: 'Why do ChatGPT and Perplexity skip fast-growing B2B sites?',
    answer:
      'Common causes include slow server response times, client-rendered JavaScript that crawlers skip, CDN bot settings accidentally blocking AI user agents, and missing third-party directory/entity consensus.',
  },
  {
    question: 'Do you modify robots.txt and /llms.txt as part of GEO?',
    answer:
      'Yes. I configure explicit crawler permissions for Googlebot, OAI-SearchBot, GPTBot, PerplexityBot, and ClaudeBot, verify live HTTP responses, and publish a structured /llms.txt index.',
  },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'B2B Generative Engine Optimization (GEO) & AI Search Visibility',
  provider: { '@id': 'https://rankursite.com/#organization' },
  url: 'https://rankursite.com/services/generative-engine-optimization',
  serviceType: 'Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO)',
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
          { name: 'Generative Engine Optimization', path: '/services/generative-engine-optimization' },
        ])}
      />
      <ServiceLandingPage
        label="AI Search & GEO"
        title="Get Your B2B Brand Cited in"
        highlight="ChatGPT, Perplexity & Google AI"
        subtitle="Make sure buyers asking AI assistants for vendor recommendations can crawl, verify, and cite your website and services accurately."
        problemHeading="Why AI Search Engines Recommend Competitors Instead of You"
        problemIntro="AI search assistants do not just read your homepage—they run fan-out searches, inspect raw HTML, and cross-check your claims against third-party directories and structured entities."
        painPoints={[
          {
            title: 'AI Crawlers Blocked or Timing Out',
            detail: 'Slow WordPress servers, client-side JavaScript, or strict CDN bot rules stop OAI-SearchBot, PerplexityBot, and Claude-SearchBot from reading your pages.',
          },
          {
            title: 'Vague Copy Without Factual Answers',
            detail: 'Fluffy slogans get skipped by retrieval systems that look for direct definitions, scope timelines, pricing brackets, and comparison tables.',
          },
          {
            title: 'Weak Entity & Directory Consensus',
            detail: 'Without connected Organization/Service JSON-LD schema and consistent third-party profiles (Clutch, Crunchbase, LinkedIn), AI engines hesitate to cite you.',
          },
        ]}
        deliverablesHeading="What Is Included in a B2B GEO Sprint"
        timeline="2–4 Weeks Setup · Ongoing Citation Tracking"
        deliverables={[
          {
            title: 'AI Bot Access, Edge Speed & /llms.txt Setup',
            detail: 'Verify 200 OK raw HTML delivery, configure robots.txt for GPTBot/OAI-SearchBot/PerplexityBot/ClaudeBot, and deploy a clean /llms.txt guide.',
          },
          {
            title: 'Connected Schema.org JSON-LD (@graph)',
            detail: 'Link Organization, Person, Service, FAQPage, and sameAs entity URLs across your site so models understand exactly who you are and what you sell.',
          },
          {
            title: 'Direct-Answer Service & Comparison Pages',
            detail: 'Build structured capability, pricing, and alternative pages written in clear, factual blocks that AI retrieval systems extract cleanly.',
          },
          {
            title: 'ChatGPT Fan-Out & Third-Party Entity Audit',
            detail: 'Inspect the exact queries AI engines run in your category and identify which directories and roundups you need to appear on.',
          },
        ]}
        proofHeading="Built & Tested on Live Production Infrastructure"
        proofText="Every GEO layer we deploy is running live on rankursite.com and verifiable via browser DevTools or curl:"
        proofPoints={[
          'Connected Organization, Person, ProfessionalService, and BreadcrumbList JSON-LD @graph with verified sameAs entity links.',
          'Cloudflare AI Crawl Control configured with Search for Agents enabled and explicit allowlists for OpenAI, Perplexity, Anthropic, and Google crawlers.',
        ]}
        processHeading="How Visibility in AI Answers Is Actually Built"
        processIntro="Being cited by an answer engine is not a ranking you buy with volume. It depends on whether the engine can reach your page, parse a clear claim from it, and corroborate that claim somewhere it already trusts. Each of those is a separate piece of work."
        processSteps={[
          {
            title: 'Confirm the crawlers can reach you at all',
            detail:
              'GPTBot, PerplexityBot, ClaudeBot and others are checked at both robots.txt and firewall level. A WAF or bot-protection rule blocking them is invisible in every standard SEO audit, produces no error anywhere, and is one of the most common reasons a technically sound site is absent from AI answers entirely.',
          },
          {
            title: 'Move the facts into visible text',
            detail:
              'Pricing, scope, turnaround, and qualifying detail must exist as readable prose, not only inside JSON-LD. Structured data is a hint for search engines that already trust you; retrieval systems read the rendered page. A figure that lives only in a script tag is invisible to the surface you are trying to appear on.',
          },
          {
            title: 'Write claims that can be quoted without context',
            detail:
              'Retrieval extracts sentences, not pages. A price three table-columns from its label, or a claim whose subject sits two paragraphs earlier, gets mis-attributed or skipped. Each important fact is written so the entity, the number, and the unit sit in one sentence.',
          },
          {
            title: 'Make the entity consistent everywhere',
            detail:
              'The name, URL, and profile links in your schema graph, llms.txt, and third-party listings must agree exactly. Contradictory profiles across sources weaken the association, which shows up as an engine recommending competitors it is more certain about.',
          },
          {
            title: 'Find where the engines currently look',
            detail:
              'For your category prompts, the cited sources are usually a mix of directories, roundups, and community threads rather than vendor sites. Knowing which specific sources are being drawn from tells you where presence is worth earning — and that work happens off your own domain.',
          },
          {
            title: 'Measure citation, not clicks',
            detail:
              'A fixed prompt set is run on a schedule, recording whether you were named, which URLs were cited, and what the sources said. This matters because AI citations generate very few clicks by design — judging the work by traffic will tell you it failed even when visibility is improving.',
          },
        ]}
        boundaryHeading="What This Work Cannot Do"
        boundaryIntro="This area attracts more promises than it can support. Being direct about the limits is the only honest way to sell it."
        boundaryPoints={[
          'It will not send you meaningful traffic. Citations in AI answers produce impressions and brand exposure, and very few clicks — if your plan depends on organic clicks, this is the wrong line item.',
          'It cannot manufacture authority you do not have. If no independent source mentions you, there is nothing for an engine to corroborate, and on-page work alone will not close that.',
          'There is no ranking to guarantee. Retrieval varies by phrasing, engine, and session, and shifts without notice.',
          'It is not a substitute for search fundamentals. A page that cannot be crawled, rendered, or indexed is not a candidate for citation either.',
          'If your buyers are not asking AI tools about your category yet, this is a position to hold for later rather than a channel to invest in now.',
        ]}
        faqs={faqs}
      />
    </>
  );
}
