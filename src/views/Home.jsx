"use client";

import React from 'react';
import Link from 'next/link';
import { Compass, Code2, Search, FileText, BarChart3, Cpu, Factory, Briefcase, HeartHandshake } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import ClientTrustBar from '../components/ClientTrustBar';
import TechStackBar from '../components/TechStackBar';
import SpotlightCard from '../components/SpotlightCard';
import ProcessSteps from '../components/ProcessSteps';
import Testimonials from '../components/Testimonials';
import Guarantee from '../components/Guarantee';
import WorldGlobe3D from '../components/WorldGlobe3D';
import { VERIFIED_CREDENTIALS } from '../data/credentials';
import './Home.css';
import './Blog.css';

const proofItems = [
  { value: 'Next.js SSR', label: 'Server-Rendered Delivery' },
  { value: 'Client Build', label: 'Wafa Educational & Charitable Trust' },
  { value: 'GA4 & HubSpot', label: 'Certified Pipeline & Lead Attribution' },
  { value: '100% IP', label: 'Full GitHub Transfer With Zero Agency Retainers' },
  { value: 'Direct Access', label: 'Founder-Led Strategic Execution' },
];

const portfolioShowcases = [
  {
    id: 'wafa-trust',
    ownership: 'Client Project',
    tag: 'WordPress to Next.js 16 Rebuild',
    title: 'Wafa Educational & Charitable Trust',
    domain: 'https://www.wafatrustindia.org/',
    badge: 'Client Project · Next.js 16 & React 19',
    image: null,
    alt: 'Wafa Educational And Charitable Trust platform',
    description:
      'Rebuilt from WordPress to Next.js 16 with React 19 (App Router) and hosted on Vercel. Includes a hero slider, impact counters, a project showcase, a campaign grid, and a donation section with a QR code.',
    architecturalNotes: [
      { value: 'Next.js 16', label: 'React 19 App Router' },
      { value: 'Vercel Edge', label: 'Prerendered Pages' },
      { value: 'Live Platform', label: 'wafatrustindia.org' },
    ],
  },
];

const capabilities = [
  {
    icon: Compass,
    title: 'Clear Positioning & Messaging',
    badge: 'Discovery & Copy',
    description:
      'Most B2B sites bury what they actually sell under vague buzzwords. I rewrite your homepage and service pages so buyers understand your offer in five seconds.',
    deliverables: ['Above-the-Fold Positioning', 'Buyer Intent Alignment', 'Plain-English Service Copy'],
  },
  {
    icon: Code2,
    title: 'Custom Next.js Websites You Own',
    badge: 'Engineering & Speed',
    description:
      'Built from scratch for B2B and mission-driven teams. You get fast server-rendered pages, simple demo booking flows, and 100% GitHub code ownership without plugin bloat.',
    deliverables: ['Custom Next.js Architecture', 'Clean Lead Capture Flows', '100% Client Code Ownership'],
  },
  {
    icon: Search,
    title: 'Google SEO & AI Search Visibility',
    badge: 'SEO & GEO',
    description:
      'Built so Google, ChatGPT, and Perplexity can read and cite your pages accurately. I fix crawl errors, add structured schema, and protect rankings during redesigns.',
    deliverables: [
      'Clean Crawlability for Google & AI Bots',
      'Structured JSON-LD Service Schema',
      'Intent-Mapped Commercial Pages',
    ],
  },
  {
    icon: FileText,
    title: 'Bottom-of-Funnel Content That Converts',
    badge: 'Content Equity',
    description:
      'I skip high-volume filler blogs and focus on comparison pages, migration guides, and proof-backed articles for buyers actively comparing options.',
    deliverables: ['Solution & Comparison Pages', 'Buyer Decision Guides', 'Clean Internal Linking'],
  },
  {
    icon: BarChart3,
    title: 'Conversion & Analytics Setup',
    badge: 'Analytics & CRO',
    description:
      'I turn existing traffic into qualified inquiries with cleaner page layouts and privacy-compliant conversion tracking.',
    deliverables: ['2-Step Lead Capture Forms', 'Qualified Lead Routing', 'GA4 Conversion Event Setup'],
  },
];

const comparisonData = [
  {
    metric: 'Rendering & Asset Architecture',
    legacy: 'Theme builders with heavy runtime scripts and third-party plugin layers',
    rankur: 'Server-rendered and static Next.js routes with minimal client JavaScript',
  },
  {
    metric: 'AI & Search Structured Data',
    legacy: 'Unstructured page copy with minimal or generic plugin metadata',
    rankur: 'JSON-LD entity, service, and FAQ schema authored directly in code',
  },
  {
    metric: 'Codebase & Intellectual Property',
    legacy: 'Coupled to proprietary agency hosting or ongoing theme retainers',
    rankur: '100% GitHub repository transfer with zero agency retainer lock-in',
  },
  {
    metric: 'Lead Capture & Friction',
    legacy: 'Long multi-field forms with unclear routing and missing analytics',
    rankur: 'Short qualification pathways paired with GA4 conversion tracking',
  },
  {
    metric: 'Delivery & Communication',
    legacy: 'Passed around junior account managers and layered subcontractors',
    rankur: 'Direct execution by Moksh Parjapati with milestone sign-offs',
  },
];

const niches = [
  { icon: Cpu, label: 'B2B SaaS & Tech', to: '/saas-websites' },
  { icon: Factory, label: 'Industrial & manufacturing', to: '/blog/rfq-generation-content-strategies-b2b-manufacturers' },
  { icon: Briefcase, label: 'Professional services', to: '/services' },
  { icon: HeartHandshake, label: 'Wafa Educational & Charitable Trust (Client Case Study)', to: '/case-studies#wafa-case-study' },
];

const processSteps = [
  {
    title: '1. Diagnostic & Roadmap',
    description:
      'I audit your search visibility, technical crawl bottlenecks, and page conversion leaks, then hand you a clear priority list.',
  },
  {
    title: '2. Build & Migrate',
    description:
      'I rebuild your pages in Next.js with clean URLs, redirects, and schema, with milestone sign-offs and full GitHub code ownership.',
  },
  {
    title: '3. Track & Refine',
    description:
      'After launch, I monitor Search Console indexing and conversion events so your team sees exactly which pages drive inquiries.',
  },
];

const featuredInsights = [
  {
    slug: 'getting-found-google-chatgpt-perplexity-b2b',
    tag: 'Website Strategy',
    readTime: '7 min read',
    title: 'GEO: Getting Found in Google, ChatGPT, and Perplexity',
    excerpt: 'How generative search engines discover, parse, and cite B2B sources: and how to structure your platform architecture for AI answer citations and organic visibility.',
    image: '/blog-images/prompt-115.webp',
    imageAlt: 'GEO Generative Engine Optimization for B2B search discovery',
    date: 'August 28, 2026',
  },
  {
    slug: 'how-much-custom-b2b-website-costs-2026',
    tag: 'Cost & ROI',
    readTime: '8 min read',
    title: 'How Much Does a Custom B2B Website Cost in 2026?',
    excerpt: 'An honest breakdown of agency pricing, custom Next.js architecture, and the total cost of ownership of template builds.',
    image: '/blog-images/prompt-116.webp',
    imageAlt: 'B2B website development cost breakdown and pricing guide',
    date: 'August 28, 2026',
  },
  {
    slug: 'signs-website-losing-deals',
    tag: 'Conversions & Leads',
    readTime: '6 min read',
    title: '5 Signs Your B2B Website is Quietly Losing You Deals',
    excerpt: 'Slow load speeds, generic positioning copy, and high-friction forms quietly drain executive pipeline before sales discovery calls ever happen.',
    image: '/blog-images/prompt-118.webp',
    imageAlt: 'Signs a B2B website is losing deals and pipeline revenue',
    date: 'August 28, 2026',
  },
];

export default function Home() {
  return (
    <>
      <HeroSection
        label="Founder-Led B2B Web & Technical SEO"
        title={
          <>
            Stop Losing Qualified Inquiries to a Website That{' '}
            <span className="text-gold">Looks Busy But Converts Nothing</span>
          </>
        }
        subtitle="I build custom Next.js websites for B2B and mission-driven teams to turn organic and direct traffic into qualified inquiries, with 100% GitHub code ownership and zero retainer lock-in."
        primaryCTA={{ to: '/free-audit', label: 'Claim Free Pipeline Audit' }}
        secondaryCTA={{ to: '/case-studies', label: 'Inspect Live Builds' }}
      />

      <ClientTrustBar />

      {/* Proof Strip */}
      <section className="proof-strip" id="proof-strip">
        <div className="container">
          <div className="proof-strip__grid">
            {proofItems.map((item, i) => (
              <div key={i} className="proof-strip__item">
                <span className="proof-strip__value">{item.value}</span>
                <span className="proof-strip__label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Aceternity Verified Credentials Trust Bar */}
      <section className="home-credentials-bar" style={{ padding: 'var(--space-2xl) 0', backgroundColor: '#F8FAFC', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-lg)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span className="cert-status-dot" style={{ width: '8px', height: '8px' }}></span>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Verified Platform Credentials:
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
              {VERIFIED_CREDENTIALS.filter((c) => c.verifyUrl).map((c) => (
                <a
                  key={c.id}
                  href={c.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-cred-pill"
                >
                  <span style={{ color: 'var(--color-gold)', fontWeight: 700 }}>✓ {c.issuer}:</span>
                  <span style={{ color: 'var(--color-white)' }}>{c.name}</span>
                  <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Production Tech Stack */}
      <TechStackBar
        title="Conversion-Focused Architecture: How I Stop Inquiry Leakage"
        subtitle="I deploy Next.js edge pages, consent-gated GA4 tracking, and clean Google indexing so every visitor has a clear path to contact you."
      />

      {/* Founder Section */}
      <section className="home-founder" style={{ padding: 'var(--space-5xl) 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 'var(--space-3xl)', alignItems: 'center' }}>
            <div className="img-placeholder" style={{ borderRadius: 'var(--border-radius-lg)', overflow: 'hidden' }}>
              <img
                src="/founder-b2b-growth-infrastructure.webp"
                alt="Moksh Parjapati, Founder of Rankur"
                width={720}
                height={720}
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 'inherit' }}
              />
            </div>
            <div className="founder-intro-content">
              <p className="section-label">Founder-Led Consultancy</p>
              <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 var(--space-lg) 0' }}>
                Direct Execution by Moksh Parjapati
              </h2>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8', marginBottom: 'var(--space-md)', fontSize: '1.02rem' }}>
                Most B2B agencies operate on an assembly-line model: senior partners sell the contract, then pass your project down to junior account managers who paste your content into bloated page-builder themes (see our breakdown of <Link href="/blog/saas-website-development-agency-us" style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}>what separates effective SaaS web development agencies</Link>). The result is predictable: slow load times, fragile plugin stacks, and zero pipeline impact.
              </p>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8', marginBottom: 'var(--space-md)', fontSize: '1.02rem' }}>
                At Rankur, every single engagement: commercial positioning, technical search equity, custom frontend architecture, and conversion telemetry: is executed directly by me. No junior intermediaries. No outsourced codebases.
              </p>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8', marginBottom: 'var(--space-xl)', fontSize: '1.02rem' }}>
                You get direct engineering velocity, honest diagnostic feedback, clean source code in your own repository, and milestone-based sign-offs agreed up front.
              </p>
              <Link href="/about" className="btn btn--secondary">
                About Moksh &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Aceternity Bento Capabilities Section */}
      <section className="services-overview" id="services-overview" style={{ padding: 'var(--space-5xl) 0', backgroundColor: 'var(--color-dark-surface)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto var(--space-4xl)' }}>
            <div className="aceternity-badge" style={{ margin: '0 auto var(--space-md)' }}>
              <span className="aceternity-badge__dot"></span>
              Proprietary Engineering Architecture
            </div>
            <h2 className="section-title" style={{ marginBottom: 'var(--space-md)' }}>
              Engineered for Pipeline Velocity &amp; Market Dominance
            </h2>
            <p className="section-subtitle">
              We eliminate low-converting agency templates and architect bespoke digital platforms engineered for clean technical SEO, <Link href="/blog/geo-optimization-saas-ai-search-2026" style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}>generative AI citation readiness</Link>, and B2B buyer conversion.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: 'var(--space-xl)' }}>
            {capabilities.map((service, i) => (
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
                        Key Deliverables:
                      </p>
                      <ul style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--color-text-muted)', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        {service.deliverables.map((del, dIdx) => (
                          <li key={dIdx}>{del}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <WorldGlobe3D />

      {/* The Architectural Breakdown / Comparison Table */}
      <section style={{ padding: 'var(--space-5xl) 0', backgroundColor: 'var(--color-black)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto var(--space-4xl)' }}>
            <p className="section-label">Architectural Reality</p>
            <h2 className="section-title">Why Legacy Agency Websites Fail B2B Buyers</h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem', lineHeight: '1.8' }}>
              When B2B buyers evaluate your company, clarity and technical execution matter. Here is how Rankur compares to standard agency template builds.
            </p>
          </div>

          <div style={{ overflowX: 'auto', borderRadius: '16px', border: '1px solid var(--color-border)', background: '#FFFFFF', boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '640px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)', backgroundColor: '#F8FAFC' }}>
                  <th style={{ padding: '1.25rem 1.5rem', color: 'var(--color-text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Performance Factor</th>
                  <th style={{ padding: '1.25rem 1.5rem', color: '#DC2626', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Legacy Agency / WordPress Theme</th>
                  <th style={{ padding: '1.25rem 1.5rem', color: 'var(--color-gold)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Rankur Custom Edge System</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, idx) => (
                  <tr key={idx} style={{ borderBottom: idx < comparisonData.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
                    <td style={{ padding: '1.25rem 1.5rem', fontWeight: 600, color: 'var(--color-white)', fontSize: '0.95rem' }}>
                      {row.metric}
                    </td>
                    <td style={{ padding: '1.25rem 1.5rem', color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                      <span style={{ color: '#ef4444', marginRight: '0.5rem' }}>✕</span> {row.legacy}
                    </td>
                    <td style={{ padding: '1.25rem 1.5rem', color: 'var(--color-white)', fontSize: '0.9rem', lineHeight: '1.6', backgroundColor: 'rgba(201, 168, 76, 0.03)' }}>
                      <span style={{ color: 'var(--color-gold)', marginRight: '0.5rem' }}>✓</span> {row.rankur}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Featured Production Work */}
      <section className="case-teaser" id="case-teaser">
        <div className="container">
          <div className="case-teaser__header">
            <p className="section-label">Featured Client Build</p>
            <h2 className="section-title">Production Web Architecture</h2>
            <p className="section-subtitle">
              Accessible digital infrastructure engineered with edge responsiveness and modern frontend architecture.
            </p>
          </div>

          <div className="case-teaser__showcase-grid" style={{ gridTemplateColumns: 'minmax(320px, 780px)', justifyContent: 'center' }}>
            {portfolioShowcases.map((cs) => {
              return (
                <div key={cs.id} className="case-showcase-card" style={{ maxWidth: '780px', margin: '0 auto', width: '100%' }}>
                  <div
                    className="case-showcase-card__image-wrap"
                    style={{
                      minHeight: '260px',
                      position: 'relative',
                      overflow: 'hidden',
                      background: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 55%, #f1f5f9 100%)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '2rem',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <img
                        src="/wafa-trust-logo.jpeg"
                        alt="Wafa Educational And Charitable Trust logo"
                        style={{ width: '68px', height: '68px', objectFit: 'contain', borderRadius: '10px', marginBottom: '0.65rem', boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)', border: '1px solid var(--color-border)' }}
                      />
                      <span style={{ color: 'var(--color-gold)', fontWeight: 700, fontSize: '1.2rem', letterSpacing: '-0.01em' }}>
                        Wafa Educational &amp; Charitable Trust
                      </span>
                      <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                        Live Web Platform · https://www.wafatrustindia.org/
                      </span>
                    </div>
                    <span className="case-showcase-card__badge-pill">{cs.badge}</span>
                  </div>
                  <div className="case-showcase-card__body">
                    <span className="case-showcase-card__tag">{cs.tag}</span>
                    <h3 className="case-showcase-card__title">{cs.title}</h3>
                    <p className="case-showcase-card__desc">{cs.description}</p>

                    <div className="case-showcase-card__stats">
                      {cs.architecturalNotes.map((s, idx) => (
                        <div key={idx} className="case-showcase-card__stat-item">
                          <span className="case-showcase-card__stat-val">{s.value}</span>
                          <span className="case-showcase-card__stat-lbl">{s.label}</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      <a
                        href={cs.domain}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--secondary"
                        style={{ fontSize: '0.88rem' }}
                      >
                        Visit Live Platform &rarr;
                      </a>
                      <Link
                        href="/case-studies#wafa-case-study"
                        className="btn btn--outline"
                        style={{ fontSize: '0.88rem' }}
                      >
                        Read Case Study &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-3xl)' }}>
            <Link href="/case-studies" className="btn btn--primary" style={{ padding: 'var(--space-md) var(--space-2xl)' }}>
              Explore Case Studies &rarr;
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="niche-strip" id="niche-strip">
        <div className="container">
          <p className="section-label">Who This Architecture Serves</p>
          <h2 className="section-title">Built for B2B &amp; Mission-Driven Teams Scaling Inbound Pipeline</h2>
          <p style={{ maxWidth: '680px', margin: '0 auto var(--space-2xl)', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '1rem', lineHeight: '1.7' }}>
            I work directly with founders, revenue leaders, and technical teams who want a fast custom Next.js site without agency templates or monthly retainers.
          </p>
          <div className="niche-strip__grid">
            {niches.map((niche, i) => {
              const Icon = niche.icon;
              const content = (
                <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '0.65rem' }}>
                  <Icon size={22} strokeWidth={1.8} style={{ color: 'var(--color-gold)' }} aria-hidden="true" />
                  <span>{niche.label}</span>
                </span>
              );
              return niche.to ? (
                <Link key={i} href={niche.to} className="niche-strip__item">
                  {content}
                </Link>
              ) : (
                <div key={i} className="niche-strip__item" style={{ cursor: 'default' }}>
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="home-process" id="home-process">
        <div className="container">
          <p className="section-label">How I Work</p>
          <h2 className="section-title">Three Straightforward Steps</h2>
          <div className="home-process__steps">
            <ProcessSteps steps={processSteps} />
          </div>
        </div>
      </section>

      {/* Featured Insights & Tactical Guides (Probiota Innovations Design Pattern) */}
      <section className="home-blog-section" style={{ padding: 'var(--space-5xl) 0', backgroundColor: 'var(--color-dark-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <span className="tagline">Tactical Insights</span>
              <h2 className="section-title" style={{ textAlign: 'left', margin: '0.5rem 0 0' }}>
                Latest from the Knowledge Base
              </h2>
            </div>
            <Link href="/blog" className="btn btn--outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              Explore Engineering Insights &rarr;
            </Link>
          </div>

          <div className="blog-grid">
            {featuredInsights.map((post) => {
              const cleanTitle = post.title.replace(/\s*\|\s*Rankur\s*$/i, '');
              return (
                <Link
                  href={`/blog/${post.slug}`}
                  key={post.slug}
                  className="blog-card"
                >
                  <div className="blog-card-image">
                    <span className="blog-card-floating-tag">
                      {post.tag}
                    </span>
                    {post.readTime && (
                      <span className="blog-card-floating-read">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        {post.readTime}
                      </span>
                    )}
                    <img
                      src={post.image}
                      alt={post.imageAlt || cleanTitle}
                      width={1200}
                      height={630}
                      loading="lazy"
                    />
                  </div>
                  <div className="blog-card-content">
                    <h3 className="blog-card-title">{cleanTitle}</h3>
                    <p className="blog-card-excerpt">{post.excerpt}</p>
                    <div className="blog-card-footer">
                      <span className="blog-card-date">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '5px', verticalAlign: '-1px' }}>
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        {post.date}
                      </span>
                      <span className="read-more">
                        Read Article
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="home-cta-block" style={{ padding: 'var(--space-5xl) 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <p className="section-label">Free Audit</p>
          <h2 className="section-title">Want to see what is holding your website back?</h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: 'var(--space-2xl)' }}>
            Submit your URL for a manual review of your Core Web Vitals, technical SEO hygiene, messaging clarity, and form friction: delivered as a prioritized written brief within 2 business days.
          </p>
          <Link href="/free-audit" className="btn btn--primary" style={{ padding: 'var(--space-md) var(--space-3xl)' }}>
            Request Free Audit
          </Link>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: 'var(--space-md)' }}>
            <Guarantee />
          </p>
        </div>
      </section>
    </>
  );
}
