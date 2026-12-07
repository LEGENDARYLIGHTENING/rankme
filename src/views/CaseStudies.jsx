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
      'Next.js middleware enforces non-WWW canonicalization, trailing-slash normalization, single-hop 301 redirects, and direct HTTP 410 Gone responses for retired URLs without redirect chains.',
  },
  {
    title: 'Hardened Security Headers & Consent-Gated GA4',
    detail:
      'Strict Content-Security-Policy, HSTS preload, X-Content-Type-Options, and zero unconditional analytics scripts—GA4 loads only after explicit user consent.',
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
        title="Featured Client Platform"
        subtitle="Rebuilt from WordPress to Next.js 16 with React 19 (App Router) and hosted on Vercel."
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
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <img
                src="/showcase/hero-section-with-mousemove.webp"
                alt="Wafa Educational And Charitable Trust platform live architecture"
                style={{
                  width: '100%',
                  height: '100%',
                  minHeight: '380px',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  filter: 'brightness(0.65) contrast(1.15)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(14, 18, 24, 0.3) 0%, rgba(14, 18, 24, 0.95) 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  padding: '2.5rem',
                  textAlign: 'center',
                }}
              >
                <img
                  src="/wafa-trust-logo.jpeg"
                  alt="Wafa Educational And Charitable Trust logo"
                  style={{
                    width: '80px',
                    height: '80px',
                    objectFit: 'contain',
                    borderRadius: '12px',
                    marginBottom: '0.85rem',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                />
                <span style={{ color: 'var(--color-gold)', fontWeight: 700, fontSize: '1.25rem', letterSpacing: '-0.01em' }}>
                  Wafa Educational &amp; Charitable Trust
                </span>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.35rem', marginBottom: '1rem' }}>
                  Live Web Platform · https://www.wafatrustindia.org/
                </span>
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

      {/* 02 · Live Reference Architecture: rankursite.com */}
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
          <p className="section-label">02 · Live B2B Reference Architecture</p>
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
            Rather than asking B2B SaaS buyers to trust slide decks, this site itself runs the exact Next.js 16 App Router architecture, edge redirect middleware, security headers, and automated CI/CD SEO build gates I deploy for client engagements. Open Chrome DevTools or run <code>curl -I https://rankursite.com</code> to verify every claim below.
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

      <CTABlock />
    </>
  );
}
