"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Compass, Code2, Search, FileText, BarChart3 } from 'lucide-react';

import HeroSection from '../components/HeroSection';
import ClientTrustBar from '../components/ClientTrustBar';
import TechStackBar from '../components/TechStackBar';
import SpotlightCard from '../components/SpotlightCard';
import Testimonials from '../components/Testimonials';
import CTABlock from '../components/CTABlock';
import { SeoJsonLd } from '../components/Seo';
import './Services.css';

const productizedScopes = [
  {
    tier: 'Scope 01 · Diagnostic & Cleanup',
    name: 'Technical SEO, Redirect & Speed Rescue',
    timeline: '7–10 Business Days · Fixed Scope',
    summary:
      'For B2B teams dealing with index bloat, post-redesign ranking drops, canonical conflicts, or sluggish Core Web Vitals on an existing site.',
    includes: [
      'Crawl, canonical, 1-hop 301/410 redirect matrix & sitemap parity cleanup',
      'Core Web Vitals & third-party script main-thread optimization',
      'Nested Organization, Service, Person & FAQ JSON-LD schema injection',
      'Consent-gated GA4 conversion event instrumentation',
    ],
  },
  {
    tier: 'Scope 02 · Flagship Build',
    name: 'Custom Next.js B2B Web Platform',
    timeline: '2–4 Weeks · Milestone Sign-Off',
    summary:
      'Complete custom Next.js App Router rebuild replacing bloated WordPress or Webflow themes with prerendered edge delivery.',
    includes: [
      'Above-the-fold positioning rewrite & commercial capability pages',
      'Static/SSR Next.js 16 architecture deployed on Vercel Edge',
      '2-step progressive demo/RFQ forms wired to CRM or email',
      '100% GitHub repository & IP transfer with automated SEO build checks',
    ],
  },
  {
    tier: 'Scope 03 · Demand & AI Citations',
    name: 'Commercial Search & GEO Authority Sprint',
    timeline: 'Monthly or 90-Day Sprint · Zero Lock-In',
    summary:
      'Bottom-of-funnel comparison hubs, migration guides, and structured entity architecture for Google and AI search citations.',
    includes: [
      'High-intent comparison, pricing, and alternative landing pages',
      'Factual answer restructuring & /llms.txt machine-readable index',
      'Search Console decay tracking & priority page refreshes',
      'Bi-weekly pipeline & conversion attribution review',
    ],
  },
];

const servicesData = [
  {
    icon: Compass,
    title: 'Strategic Positioning & Buyer Clarity',
    badge: 'Discovery & Copy',
    description:
      'I translate complex technical capabilities into plain-English commercial messaging that clarifies who you serve and accelerates executive evaluation.',
    deliverables: [
      'Above-the-Fold Value Proposition Rewrite',
      'Competitive Differentiation & Buyer Risk Matrix',
      'Commercial Capability & Specification Architecture',
      'Objection-Handling FAQ & Proof Placement',
    ],
    timeline: 'Included in every flagship build',
  },
  {
    icon: Code2,
    title: 'Custom Next.js Web Infrastructure',
    badge: 'Engineering & Speed',
    description:
      'Custom-engineered Next.js App Router platforms built for B2B pipeline: clean React components, progressive inquiry flows, and 100% code ownership.',
    deliverables: [
      'Custom Next.js 16 Architecture Built on Vercel',
      '2-Step Progressive Demo & RFQ Capture Flows',
      'Zero CMS Plugin Sprawl or Theme Bloat',
      '100% GitHub Codebase Transfer With Zero Lock-In',
    ],
    timeline: 'Milestone-based sign-off, terms in proposal',
  },
  {
    icon: Search,
    title: 'Technical SEO & Generative AI Discovery (GEO)',
    badge: 'Search & AI Citations',
    description:
      'Technical SEO and GEO architecture engineered for Google, ChatGPT, and Perplexity so crawlers and AI retrieval systems parse your capabilities accurately.',
    deliverables: [
      'Clean Technical Crawlability for Google & AI Bots',
      'JSON-LD Entity, Service, Person & FAQ Schema Graphs',
      '1-Hop 301 Redirect Protection & Sitemap Governance',
      'Machine-Readable /llms.txt & Factual Chunking',
    ],
    timeline: 'Integrated into every website build or rescue',
  },
  {
    icon: FileText,
    title: 'Bottom-of-Funnel Demand & Comparison Hubs',
    badge: 'Commercial Content',
    description:
      'I replace thin top-of-funnel blog churn with high-intent comparison pages, migration guides, and technical teardown assets built for active buyers.',
    deliverables: [
      'Category & Competitor Comparison Pages',
      'Technical Migration & Cost Breakdown Guides',
      'Editorial Internal Link Architecture',
      'Automated Prebuild Content Quality Gates',
    ],
    timeline: 'Scoped per content roadmap',
  },
  {
    icon: BarChart3,
    title: 'Conversion Flow & GA4 Pipeline Telemetry',
    badge: 'Analytics & CRO',
    description:
      'I eliminate friction at critical decision points and wire consent-clean GA4 conversion tracking so every qualified inquiry is measurable.',
    deliverables: [
      'Form Field Reduction & Progressive Qualification UX',
      'Consent-Gated GA4 Conversion Event Instrumentation',
      'Search Console Indexation & Decay Auditing',
      'Post-Launch Ranking & Conversion Verification',
    ],
    timeline: 'Integrated into every engagement',
  },
];

const methodologyStages = [
  {
    step: '01',
    title: 'Forensic Diagnostic Audit',
    subtitle: '48-Hour Technical & Commercial Teardown',
    desc: 'I inspect every layer of your existing digital presence: Core Web Vitals, technical crawl efficiency, cannibalized search queries, index bloat, and buyer form friction. You receive a prioritized written roadmap.',
  },
  {
    step: '02',
    title: 'Precision Architecture & Build',
    subtitle: 'Direct Founder Engineering Sprint',
    desc: 'I discard generic CMS templates and author clean, modular React and Next.js components tailored to B2B decision-makers—with milestone sign-offs agreed before coding starts.',
  },
  {
    step: '03',
    title: 'Semantic Schema & AI Search Readiness',
    subtitle: 'Structured Entity Graph Construction',
    desc: 'I structure your service catalog, case proof, and leadership credentials into verified Schema.org entity graphs and clean static HTML so Google and AI search tools index your brand accurately.',
  },
  {
    step: '04',
    title: 'GA4 Telemetry & Repository Transfer',
    subtitle: 'Verified Handoff & Milestone Completion',
    desc: 'I wire consent-clean GA4 conversion events to track qualified inquiries. Upon final milestone sign-off, 100% of the production GitHub repository and IP transfer directly to your organization.',
  },
];

const technicalStack = [
  { category: 'Web Architecture', tools: 'Next.js 16 App Router, React 19, Static & SSR Edge Routes' },
  { category: 'Lead Routing & Forms', tools: 'Progressive 2-Step Forms, Web3Forms / CRM API Integration' },
  { category: 'Hosting & Ownership', tools: 'Vercel Edge Hosting, Full GitHub Repository Transfer' },
  { category: 'Analytics & Search', tools: 'Consent-Gated GA4 Events, Search Console, JSON-LD Schema' },
];

const faqs = [
  {
    question: 'How do you price B2B web engineering and SEO engagements?',
    answer:
      'Projects are scoped per deliverable after a technical audit, using written proposals and milestone-based sign-off terms rather than generic bundled templates or open-ended retainers.',
  },
  {
    question: 'Why build on custom Next.js architecture instead of WordPress or Webflow?',
    answer:
      'Custom Next.js architecture gives you full control over frontend code, avoids third-party plugin sprawl and runtime bloat, and gives you 100% intellectual property ownership via GitHub.',
  },
  {
    question: 'What does Generative Engine Optimization (GEO) mean in practice?',
    answer:
      'GEO structures your technical HTML, JSON-LD entity graphs, /llms.txt index, and factual comparison tables so AI search tools like ChatGPT, Perplexity, and Google AI Overviews retrieve and cite your brand accurately.',
  },
  {
    question: 'Do you sign mutual NDAs before reviewing internal specs?',
    answer:
      'Yes. I operate under Moksh Productions (India) and sign mutual non-disclosure agreements before inspecting proprietary documentation or Search Console metrics.',
  },
  {
    question: 'Which international markets do you support?',
    answer:
      'I work remotely with B2B teams across the United States, United Kingdom, Canada, Australia, UAE, and Saudi Arabia.',
  },
  {
    question: 'How long does it take to see search movement after technical cleanup?',
    answer:
      'Technical crawl and index cleanup reflects in Search Console over the weeks following deployment, while competitive commercial keyword gains compound over subsequent months depending on domain authority and market competition.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function Services() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      <SeoJsonLd data={faqSchema} />

      <HeroSection
        label="Founder-Led B2B Web & Search Engineering"
        title={
          <>
            Custom Next.js Systems Built to <span className="text-gold">Turn Visitors Into Pipeline</span>
          </>
        }
        subtitle="I replace bloated agency retainers with custom Next.js web platforms, technical SEO, and frictionless inquiry funnels—executed directly by founder Moksh Parjapati with 100% source code ownership."
        primaryCTA={{ to: '/free-audit', label: 'Claim Free Pipeline Audit' }}
        secondaryCTA={{ to: '/case-studies', label: 'Inspect Production Proof' }}
      />

      <ClientTrustBar />

      {/* Productized Engagement Scopes */}
      <section style={{ padding: 'var(--space-5xl) 0', backgroundColor: 'var(--color-dark-surface)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto var(--space-4xl)' }}>
            <p className="section-label">Clear Engagement Models</p>
            <h2 className="section-title">Three Ways We Can Work Together</h2>
            <p className="section-subtitle">
              Fixed-scope milestones with written acceptance criteria—no open-ended agency billing or forced retainers.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 'var(--space-xl)' }}>
            {productizedScopes.map((scope, idx) => (
              <SpotlightCard key={idx} style={{ padding: 'var(--space-2xl)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                  <div>
                    <span className="cert-skill-tag" style={{ color: 'var(--color-gold)', borderColor: 'rgba(201, 168, 76, 0.35)', marginBottom: 'var(--space-md)', display: 'inline-block' }}>
                      {scope.tier}
                    </span>
                    <h3 style={{ fontSize: '1.3rem', color: 'var(--color-white)', fontWeight: 700, marginBottom: '0.4rem' }}>
                      {scope.name}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-gold)', fontWeight: 600, marginBottom: 'var(--space-md)' }}>
                      {scope.timeline}
                    </p>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', lineHeight: '1.65', marginBottom: 'var(--space-lg)' }}>
                      {scope.summary}
                    </p>
                    <ul style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--color-text-muted)', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                      {scope.includes.map((item, iIdx) => (
                        <li key={iIdx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ marginTop: 'var(--space-xl)', paddingTop: 'var(--space-md)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                    <Link href="/free-audit" style={{ color: 'var(--color-gold)', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem' }}>
                      Start With Free Audit &rarr;
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities Section */}
      <section className="section" id="services-full" style={{ padding: 'var(--space-5xl) 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto var(--space-4xl)' }}>
            <div className="aceternity-badge" style={{ margin: '0 auto var(--space-md)' }}>
              <span className="aceternity-badge__dot"></span>
              Core Capabilities
            </div>
            <h2 className="section-title" style={{ marginBottom: 'var(--space-md)' }}>
              Web Engineering, Technical SEO &amp; Conversion Systems
            </h2>
            <p className="section-subtitle">
              Every deliverable is engineered to remove buyer friction, strengthen <Link href="/blog/geo-optimization-saas-ai-search-2026" style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}>AI search citation readiness</Link>, and outperform <Link href="/blog/saas-website-development-agency-us" style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}>bloated agency templates</Link>.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: 'var(--space-xl)' }}>
            {servicesData.map((service, i) => (
              <SpotlightCard key={i} style={{ padding: 'var(--space-2xl)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-lg)' }}>
                      <div style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        backgroundColor: 'rgba(201, 168, 76, 0.08)',
                        border: '1px solid rgba(201, 168, 76, 0.25)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-gold)',
                      }}>
                        {React.createElement(service.icon, { size: 24, strokeWidth: 1.8 })}
                      </div>
                      <span className="cert-skill-tag" style={{ color: 'var(--color-gold)', borderColor: 'rgba(201, 168, 76, 0.3)' }}>
                        {service.badge}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.25rem', color: 'var(--color-white)', fontWeight: 700, marginBottom: 'var(--space-sm)', lineHeight: '1.35' }}>
                      {service.title}
                    </h3>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', lineHeight: '1.7', marginBottom: 'var(--space-xl)' }}>
                      {service.description}
                    </p>

                    <div style={{ marginBottom: 'var(--space-xl)' }}>
                      <p style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-muted)', marginBottom: '0.5rem', fontWeight: 600 }}>
                        Deliverables:
                      </p>
                      <ul style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--color-text-muted)', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        {service.deliverables.map((del, dIdx) => (
                          <li key={dIdx}>{del}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div style={{ paddingTop: 'var(--space-md)', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
                      {service.timeline}
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <TechStackBar />

      {/* Methodology Section */}
      <section style={{ padding: 'var(--space-5xl) 0', backgroundColor: 'var(--color-dark-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto var(--space-4xl)' }}>
            <p className="section-label">Execution Protocol</p>
            <h2 className="section-title">The 4-Stage Engagement Methodology</h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem', lineHeight: '1.8' }}>
              How I take B2B companies from fragmented digital brochures to custom Next.js web platforms with GA4 pipeline attribution.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
            {methodologyStages.map((stage, idx) => (
              <SpotlightCard key={idx} style={{ padding: 'var(--space-2xl)' }}>
                <span style={{ fontSize: '2rem', fontWeight: 900, color: 'rgba(201, 168, 76, 0.25)', fontFamily: 'monospace', display: 'block', marginBottom: 'var(--space-sm)' }}>
                  {stage.step}
                </span>
                <h4 style={{ fontSize: '1.18rem', color: 'var(--color-white)', fontWeight: 700, marginBottom: 'var(--space-xs)' }}>
                  {stage.title}
                </h4>
                <p style={{ color: 'var(--color-gold)', fontSize: '0.85rem', fontWeight: 600, marginBottom: 'var(--space-md)' }}>
                  {stage.subtitle}
                </p>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: '1.7' }}>
                  {stage.desc}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Execution Stack */}
      <section className="tech-stack-section" style={{ padding: 'var(--space-5xl) 0', backgroundColor: 'var(--color-black)' }}>
        <div className="container">
          <p className="section-label">Execution Stack</p>
          <h2 className="section-title">Core Technologies Used</h2>
          <p className="section-subtitle" style={{ marginBottom: 'var(--space-3xl)' }}>
            Unifying commercial positioning with custom Next.js web engineering, redirect preservation, and GA4 pipeline telemetry.
          </p>
          <div className="tools-grid">
            {technicalStack.map((tech, i) => (
              <div key={i} className="tool-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-xs)', padding: 'var(--space-xl)' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--color-gold)', fontWeight: 'var(--font-weight-bold)' }}>{tech.category}</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: '1.5' }}>{tech.tools}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="faq-section" id="services-faq">
        <div className="container">
          <p className="section-label">FAQ</p>
          <h2 className="section-title">Common Consulting Questions</h2>
          <div className="faq-list" style={{ marginTop: 'var(--space-2xl)' }}>
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item">
                <button
                  type="button"
                  className="faq-item__question"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                  aria-controls={`faq-answer-${i}`}
                  id={`faq-question-${i}`}
                >
                  <span>{faq.question}</span>
                  <span className={`faq-item__toggle ${openFaq === i ? 'faq-item__toggle--open' : ''}`}>
                    +
                  </span>
                </button>
                <p
                  id={`faq-answer-${i}`}
                  className={`faq-item__answer ${openFaq === i ? 'faq-item__answer--visible' : ''}`}
                >
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
