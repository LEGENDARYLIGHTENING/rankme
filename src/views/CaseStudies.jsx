"use client";

import Link from 'next/link';
import HeroSection from '../components/HeroSection';
import ClientTrustBar from '../components/ClientTrustBar';
import CTABlock from '../components/CTABlock';
import Guarantee from '../components/Guarantee';
import { APPROVED_TESTIMONIALS } from '../data/testimonials';
import './CaseStudies.css';

const architecturalHighlights = [
  { value: 'Next.js 16', label: 'React 19 App Router' },
  { value: '0 Third-Party JS', label: 'Clean Homepage Payload' },
  { value: 'CI/CD Gates', label: 'Automated SEO & Sitemap Checks' },
  { value: '100% Git IP', label: 'Full Repository Ownership' },
];

const rankurArchitectureSpecs = [
  {
    title: 'Automated Prebuild & Postbuild SEO Gates',
    detail:
      'Every deployment runs custom Node.js checks verifying single-H1 structure, <= 60-character SEO titles, canonical parity, 1200x630 local WebP assets, and zero broken internal links before production.',
  },
  {
    title: 'Single-Hop Edge Routing & 410 Hygiene',
    detail:
      'The Next.js 16 Proxy layer enforces non-WWW canonicalization, trailing-slash normalization, single-hop 301 redirects, and direct HTTP 410 Gone responses for retired URLs without redirect chains.',
  },
  {
    title: 'Hardened Security Headers & IP-Anonymized GA4',
    detail:
      'Strict Content-Security-Policy, HSTS preload, X-Content-Type-Options, and IP-anonymized GA4 conversion tracking with zero third-party ad or remarketing pixels.',
  },
  {
    title: 'Structured Entity Graph & AI Crawler Access',
    detail:
      'Nested Organization, Person, Service, BreadcrumbList, and BlogPosting JSON-LD graphs paired with explicit robots.txt rules allowing Googlebot, GPTBot, PerplexityBot, and ClaudeBot.',
  },
];

function getApprovedQuote(id) {
  return APPROVED_TESTIMONIALS.find((t) => t.id === id) || null;
}

export default function CaseStudies() {
  const wafaQuote = getApprovedQuote('wafa-trust');

  return (
    <>
      <HeroSection
        label="Production Proof & Engineering Ledger"
        title={
          <>
            Inspectable <span className="text-gold">Web &amp; SEO Architecture</span>
          </>
        }
        subtitle="Factual breakdowns of live production platforms and automated technical SEO systems you can verify directly in your browser—with zero fabricated metrics."
        primaryCTA={{ to: '/free-audit', label: 'Request Free Audit' }}
        secondaryCTA={{ to: '#wafa-case-study', label: 'Inspect Live Builds' }}
      />

      <ClientTrustBar
        title="Featured Client Platforms"
        subtitle="Production Next.js platforms built for live organizations and search-driven directories, hosted on Vercel."
      />

      {/* 01 · Client Build: Wafa Educational & Charitable Trust */}
      <section
        className="case-full"
        id="wafa-case-study"
        style={{ borderBottom: '1px solid var(--color-border)', padding: 'var(--space-5xl) 0' }}
      >
        <div className="container">
          <div className="case-full__verified-banner">
            <span className="case-full__verified-pulse"></span>
            Client Platform · Live Production
          </div>
          <p className="section-label">01 · Client Production Build</p>
          <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 var(--space-md) 0' }}>
            Wafa Educational &amp; Charitable Trust: WordPress to Next.js 16 Rebuild
          </h2>

          <div className="case-full__layout">
            <div
              className="case-full__image"
              style={{
                position: 'relative',
                overflow: 'hidden',
                minHeight: '380px',
                borderRadius: '16px',
                border: '1px solid var(--color-border)',
                background: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 55%, #f1f5f9 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2.5rem',
                textAlign: 'center',
              }}
            >
              <img
                src="/wafa-trust-logo.jpeg"
                alt="Wafa Educational And Charitable Trust logo"
                style={{
                  width: '88px',
                  height: '88px',
                  objectFit: 'contain',
                  borderRadius: '14px',
                  marginBottom: '1rem',
                  boxShadow: '0 10px 28px rgba(15, 23, 42, 0.08)',
                  border: '1px solid var(--color-border)',
                  background: '#ffffff',
                }}
              />
              <span style={{ color: '#0f172a', fontWeight: 700, fontSize: '1.25rem', letterSpacing: '-0.01em' }}>
                Wafa Educational &amp; Charitable Trust
              </span>
              <span style={{ color: '#475569', fontSize: '0.9rem', marginTop: '0.35rem', marginBottom: '1.25rem' }}>
                Live Web Platform · https://www.wafatrustindia.org/
              </span>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '1.35rem' }}>
                <span style={{ fontSize: '0.78rem', padding: '0.3rem 0.7rem', borderRadius: '999px', background: '#ffffff', border: '1px solid #cbd5e1', color: '#0f172a', fontWeight: 600 }}>Lighthouse 97</span>
                <span style={{ fontSize: '0.78rem', padding: '0.3rem 0.7rem', borderRadius: '999px', background: '#ffffff', border: '1px solid #cbd5e1', color: '#0f172a', fontWeight: 600 }}>1.17s LCP</span>
                <span style={{ fontSize: '0.78rem', padding: '0.3rem 0.7rem', borderRadius: '999px', background: '#ffffff', border: '1px solid #cbd5e1', color: '#0f172a', fontWeight: 600 }}>0 CLS</span>
              </div>
              <a
                href="https://www.wafatrustindia.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
                style={{ fontSize: '0.85rem', padding: '0.6rem 1.25rem' }}
              >
                Visit Live Site &rarr;
              </a>
            </div>

            <div className="case-full__content">
              <div className="case-full__tech-pills">
                <span className="case-full__tech-pill">Client Project</span>
                <span className="case-full__tech-pill">Next.js 16 + React 19</span>
                <span className="case-full__tech-pill">Vercel Edge Cache</span>
                <span className="case-full__tech-pill">Zero Third-Party JS on Homepage</span>
              </div>

              <h3>What Was Built</h3>
              <ul>
                <li>
                  <strong>WordPress to Next.js Migration:</strong> Rebuilt the Wafa Trust website from WordPress to Next.js 16 with React 19 (App Router).
                </li>
                <li>
                  <strong>Page Modules:</strong> Implemented a hero slider, impact counters, a project showcase, a campaign grid, and a donation section with a QR code.
                </li>
                <li>
                  <strong>On-Page Technical Baseline:</strong> Configured the homepage with one H1, a language attribute, a canonical tag, a clean robots.txt, and alt text on all 17 images.
                </li>
              </ul>

              <h3>Verification &amp; Performance</h3>
              <p>
                Hosted on Vercel, pages are prerendered and served from Vercel&apos;s edge cache (verifiable via <code>x-nextjs-prerender</code> and <code>x-vercel-cache: HIT</code> response headers), with zero third-party JavaScript loading on the homepage.
              </p>
              <p style={{ marginTop: '0.5rem', color: 'var(--color-text-muted)', fontSize: '0.92rem' }}>
                <strong>Desktop measurement (Lighthouse lab test, desktop, median of 5 runs, Nov 2026):</strong> Performance 97, LCP 1.17s, CLS 0, TBT 13ms.
              </p>

              <div className="case-full__live-box">
                <span className="case-full__live-box-title">Live Platform</span>
                <p>Built to the client&apos;s brief, approved by the client, and inspectable live at:</p>
                <a
                  href="https://www.wafatrustindia.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-full__live-link"
                >
                  https://www.wafatrustindia.org/ &rarr;
                </a>
              </div>

              {wafaQuote && (
                <div className="case-full__quote-block">
                  <p className="case-full__quote-text">&ldquo;{wafaQuote.quote}&rdquo;</p>
                  <p className="case-full__quote-author">- {wafaQuote.name}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 02 · Client Build: TechoMails */}
      <section
        className="case-full"
        id="techomails-case-study"
        style={{ borderBottom: '1px solid var(--color-border)', padding: 'var(--space-5xl) 0' }}
      >
        <div className="container">
          <div className="case-full__verified-banner">
            <span className="case-full__verified-pulse"></span>
            Live Directory Platform · Inspectable
          </div>
          <p className="section-label">02 · Live Directory Build</p>
          <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 var(--space-md) 0' }}>
            TechoMails: Consumer Home Tech Troubleshooting Directory
          </h2>

          <div className="case-full__layout">
            <div
              className="case-full__image"
              style={{
                position: 'relative',
                overflow: 'hidden',
                minHeight: '340px',
                borderRadius: '16px',
                border: '1px solid var(--color-border)',
                background: 'linear-gradient(135deg, #f8fafc 0%, #eff6ff 55%, #f1f5f9 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2.5rem',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '14px',
                  background: '#2563eb',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  fontWeight: 900,
                  marginBottom: '1rem',
                  boxShadow: '0 10px 28px rgba(37, 99, 235, 0.22)',
                }}
              >
                T
              </div>
              <span style={{ color: '#0f172a', fontWeight: 800, fontSize: '1.35rem', letterSpacing: '-0.02em' }}>
                Techo<span style={{ color: '#2563eb' }}>Mails</span>
              </span>
              <span style={{ color: '#475569', fontSize: '0.9rem', marginTop: '0.35rem', marginBottom: '1.25rem' }}>
                Live Directory · https://techomails.com/
              </span>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '1.35rem' }}>
                <span style={{ fontSize: '0.78rem', padding: '0.3rem 0.7rem', borderRadius: '999px', background: '#ffffff', border: '1px solid #cbd5e1', color: '#0f172a', fontWeight: 600 }}>Next.js 14</span>
                <span style={{ fontSize: '0.78rem', padding: '0.3rem 0.7rem', borderRadius: '999px', background: '#ffffff', border: '1px solid #cbd5e1', color: '#0f172a', fontWeight: 600 }}>100 Guides</span>
                <span style={{ fontSize: '0.78rem', padding: '0.3rem 0.7rem', borderRadius: '999px', background: '#ffffff', border: '1px solid #cbd5e1', color: '#0f172a', fontWeight: 600 }}>106 Sitemap URLs</span>
              </div>
              <a
                href="https://techomails.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
                style={{ fontSize: '0.85rem', padding: '0.6rem 1.25rem' }}
              >
                Visit Live Site &rarr;
              </a>
            </div>

            <div className="case-full__content">
              <div className="case-full__tech-pills">
                <span className="case-full__tech-pill">Consumer Tech Directory</span>
                <span className="case-full__tech-pill">Next.js 14 + React 18</span>
                <span className="case-full__tech-pill">Tailwind CSS</span>
                <span className="case-full__tech-pill">JSON-LD + llms.txt</span>
              </div>

              <h3>What Was Built</h3>
              <ul>
                <li>
                  <strong>Structured Troubleshooting Directory:</strong> Built an independent home-technology reference publication covering printers, TV inputs, Wi-Fi routers, broadband gateways, and email recovery for everyday users and seniors across the US, UK, Canada, and Australia.
                </li>
                <li>
                  <strong>Programmatic Content Architecture:</strong> Organized 100 step-by-step troubleshooting guides with dynamic App Router routes, callback advisory intake, and regulatory disclosure pages.
                </li>
                <li>
                  <strong>Search &amp; AI Crawler Readiness:</strong> Configured canonical metadata, <code>robots.js</code>, dynamic <code>sitemap.xml</code> (106 URLs), <code>llms.txt</code>, and <code>Organization</code> + <code>WebSite</code> JSON-LD structured data.
                </li>
              </ul>

              <div className="case-full__live-box">
                <span className="case-full__live-box-title">Live Platform</span>
                <p>Deployed on Vercel and inspectable live at:</p>
                <a
                  href="https://techomails.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-full__live-link"
                >
                  https://techomails.com/ &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · Live Reference Architecture: rankursite.com */}
      <section
        className="case-full"
        id="rankur-reference-architecture"
        style={{
          borderBottom: '1px solid var(--color-border)',
          padding: 'var(--space-5xl) 0',
          backgroundColor: 'var(--color-dark-surface)',
        }}
      >
        <div className="container">
          <div className="case-full__verified-banner">
            <span className="case-full__verified-pulse"></span>
            In-House Reference Build · Inspectable Live
          </div>
          <p className="section-label">03 · Live B2B Reference Architecture</p>
          <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 var(--space-md) 0' }}>
            Rankur (rankursite.com): Automated Technical SEO &amp; Edge Governance
          </h2>
          <p
            style={{
              color: 'var(--color-text-muted)',
              fontSize: '1.02rem',
              lineHeight: '1.75',
              maxWidth: '820px',
              marginBottom: 'var(--space-3xl)',
            }}
          >
            Rather than asking B2B SaaS buyers to trust slide decks, this site itself runs the exact Next.js 16 App Router architecture, Proxy-layer redirect handling, security headers, and automated CI/CD SEO build gates I deploy for client engagements. Open Chrome DevTools or run <code>curl -I https://rankursite.com</code> to verify every claim below.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: 'var(--space-xl)',
              marginBottom: 'var(--space-2xl)',
            }}
          >
            {rankurArchitectureSpecs.map((spec, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--color-card-bg)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                  padding: 'var(--space-xl)',
                }}
              >
                <h3 style={{ fontSize: '1.08rem', color: 'var(--color-gold)', marginBottom: 'var(--space-sm)' }}>
                  {spec.title}
                </h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', lineHeight: '1.65', margin: 0 }}>
                  {spec.detail}
                </p>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <Link href="/free-audit" className="btn btn--primary">
              Request a Manual Site &amp; SEO Audit &rarr;
            </Link>
            <Link href="/services" className="btn btn--secondary">
              View Engagement Scopes &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* B2B Engineering Standards */}
      <section className="impact-section" id="delivery-standards">
        <div className="container">
          <p className="section-label">Engineering Standards</p>
          <h2 className="section-title">How Every Platform Is Built</h2>
          <div className="impact-grid">
            {architecturalHighlights.map((item, i) => (
              <div key={i} className="impact-item">
                <span className="impact-value">{item.value}</span>
                <span className="impact-label">{item.label}</span>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: 'var(--space-2xl)' }}>
            <Guarantee />
          </p>
        </div>
      </section>

      {/* December 2026 consolidation — measured engineering facts only */}
      <section id="consolidation-ledger" style={{ padding: 'var(--space-5xl) 0', borderTop: '1px solid var(--color-border)' }}>
        <div className="container" style={{ maxWidth: '960px' }}>
          <p className="section-label">Engineering Ledger &middot; December 2026</p>
          <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 var(--space-md) 0' }}>
            A Content Consolidation, Run on This Domain
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.02rem', lineHeight: '1.75', marginBottom: 'var(--space-xl)' }}>
            The figures below are engineering outcomes measured directly from this
            repository and its build output. They are not traffic or ranking claims &mdash;
            a consolidation of this size takes weeks to settle in Search Console, and
            publishing a performance number before that window closes would be guesswork.
            What follows is what was actually done and what can be checked today.
          </p>

          <div style={{ display: 'grid', gap: 'var(--space-md)', marginBottom: 'var(--space-2xl)' }}>
            {[
              {
                t: 'Near-duplicate articles consolidated',
                d: 'Twenty-nine articles competing for queries already covered by a stronger page were merged into their canonical destination and 301-redirected, reducing the indexed set from 177 to 148. Every redirect was mirrored into both the framework config and the platform config, which an automated check now enforces.',
              },
              {
                t: 'Duplicate-content audit across every pair',
                d: 'All 10,878 article pairs were compared using 8-word shingles with code blocks and table rows excluded. 10,875 pairs returned under 5% overlap. The remaining outliers were identified by name rather than averaged away.',
              },
              {
                t: 'Internal link graph closed',
                d: 'Fifty-four indexed articles had no inbound body link from any other article. Each received a contextual in-prose link from a topically adjacent page, with no "related reading" blocks and a cap on how many links any single page could emit. Orphan count is zero.',
              },
              {
                t: 'Thin content eliminated at the source',
                d: 'Every indexed article now exceeds 800 words, with a median of roughly 1,280. The expansions added topic-specific code, decision tables, and verification steps rather than shared boilerplate &mdash; a cross-article scan confirms no paragraph appears in more than two posts.',
              },
              {
                t: 'Redirect chains collapsed to single hops',
                d: 'Two composed redirect paths were emitting two hops where one rule fired after another. Both now resolve to their final destination in a single 301, with a loop guard that holds if further rules are added later.',
              },
              {
                t: 'Reconciliation enforced in CI',
                d: 'The build asserts that the number of URLs in the sitemap exactly equals the number of built indexable pages, and fails if they diverge. An exemption that had been masking a gap for category archives was removed rather than widened.',
              },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: 'var(--color-card-bg)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '10px',
                  padding: 'var(--space-xl)',
                }}
              >
                <strong style={{ color: 'var(--color-white)', display: 'block', marginBottom: '0.3rem' }}>{item.t}</strong>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '0.93rem', lineHeight: '1.7' }}>{item.d}</span>
              </div>
            ))}
          </div>

          <h3 style={{ fontSize: '1.1rem', color: 'var(--color-white)', marginBottom: 'var(--space-sm)' }}>
            Verify any of it yourself
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: '1.75', marginBottom: 'var(--space-md)' }}>
            These checks run against this domain from any terminal. A retired article should
            answer <code>410</code> rather than a soft <code>404</code>; a consolidated one
            should reach its destination in exactly one hop; and the canonical host should
            normalise without a chain.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 var(--space-xl) 0', display: 'grid', gap: '0.6rem' }}>
            {[
              'Fetch any sitemap URL and confirm it returns 200 with a self-referencing canonical.',
              'Request a consolidated slug and count the redirect hops to its destination.',
              'Request the www hostname and confirm it normalises to the apex in one step.',
              'Disable JavaScript and confirm titles, canonicals, and JSON-LD are present in the first byte of HTML.',
            ].map((line, i) => (
              <li key={i} style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', display: 'flex', gap: '0.5rem', lineHeight: '1.7' }}>
                <span style={{ color: 'var(--color-gold)', fontWeight: 700 }}>&rarr;</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: '1.75' }}>
            The same sequence is what a{' '}
            <Link href="/services/webflow-wordpress-to-nextjs-migration" style={{ color: 'var(--color-gold)' }}>
              platform migration
            </Link>{' '}
            runs through, and the same checks form the technical half of a{' '}
            <Link href="/free-audit" style={{ color: 'var(--color-gold)' }}>
              free audit
            </Link>
            .
          </p>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
