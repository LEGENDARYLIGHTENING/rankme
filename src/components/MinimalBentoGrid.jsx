'use client';
import Link from 'next/link';
import './MinimalBentoGrid.css';

const bentoItems = [
  {
    id: 'positioning',
    span: 'bento-card--wide',
    title: 'Clear Positioning & Copy',
    description:
      'Homepage and service pages rewritten so B2B buyers grasp what you sell in five seconds—without agency fluff.',
    visual: 'wireframe',
  },
  {
    id: 'nextjs',
    span: 'bento-card--medium',
    title: 'Custom Next.js Ownership',
    description:
      'Server-rendered pages built in clean code with 100% GitHub repository ownership and zero plugin bloat.',
    visual: 'code',
  },
  {
    id: 'geo',
    span: 'bento-card--third',
    title: 'SEO & AI Search Visibility',
    description:
      'Structured JSON-LD, clean crawl paths, and schema so Google, ChatGPT, and Perplexity cite you accurately.',
    visual: 'radar',
  },
  {
    id: 'content',
    span: 'bento-card--third',
    title: 'Bottom-of-Funnel Content',
    description:
      'Comparison pages, migration guides, and buyer-intent articles engineered to convert active researchers.',
    visual: 'bars',
  },
  {
    id: 'cro',
    span: 'bento-card--third',
    title: 'Conversion & GA4 Tracking',
    description:
      'Low-friction inquiry flows paired with clean conversion events so every lead is properly attributed.',
    visual: 'spark',
  },
];

function BentoVisual({ type }) {
  if (type === 'wireframe') {
    return (
      <div className="bento-vis bento-vis--wireframe" aria-hidden="true">
        <div className="bv-bar bv-bar--eyebrow" />
        <div className="bv-bar bv-bar--headline" />
        <div className="bv-bar bv-bar--sub" />
        <div className="bv-row">
          <span className="bv-pill bv-pill--primary" />
          <span className="bv-pill" />
        </div>
      </div>
    );
  }
  if (type === 'code') {
    return (
      <div className="bento-vis bento-vis--code" aria-hidden="true">
        <span className="bv-code-line"><em className="bv-tok-k">export</em> page() {'{'}</span>
        <span className="bv-code-line bv-indent"><em className="bv-tok-s">render</em>: <em className="bv-tok-v">&quot;SSR&quot;</em>,</span>
        <span className="bv-code-line bv-indent"><em className="bv-tok-s">owner</em>: <em className="bv-tok-v">&quot;100% client&quot;</em></span>
        <span className="bv-code-line">{'}'} <span className="bv-caret" /></span>
      </div>
    );
  }
  if (type === 'radar') {
    return (
      <div className="bento-vis bento-vis--radar" aria-hidden="true">
        <span className="bv-ring bv-ring--3" />
        <span className="bv-ring bv-ring--2" />
        <span className="bv-ring bv-ring--1" />
        <span className="bv-dot bv-dot--center" />
        <span className="bv-dot bv-dot--sat1" />
        <span className="bv-dot bv-dot--sat2" />
      </div>
    );
  }
  if (type === 'bars') {
    return (
      <div className="bento-vis bento-vis--bars" aria-hidden="true">
        <span style={{ '--h': '36%' }} />
        <span style={{ '--h': '54%' }} />
        <span style={{ '--h': '48%' }} />
        <span style={{ '--h': '74%' }} />
        <span style={{ '--h': '92%' }} />
      </div>
    );
  }
  return (
    <div className="bento-vis bento-vis--spark" aria-hidden="true">
      <svg viewBox="0 0 180 64" fill="none" className="bv-spark-svg">
        <path
          d="M8 50 C 36 46, 48 34, 72 36 C 98 38, 114 18, 140 20 C 154 21, 162 12, 172 10"
          className="bv-spark-line"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="172" cy="10" r="4" className="bv-spark-dot" />
      </svg>
    </div>
  );
}

export default function MinimalBentoGrid() {
  return (
    <section className="minimal-bento" id="services-overview">
      <div className="container">
        <div className="minimal-bento__header">
          <p className="minimal-bento__eyebrow">Engineering Capabilities</p>
          <h2 className="minimal-bento__title">
            Quiet craft. Built to convert.
          </h2>
          <p className="minimal-bento__subtitle">
            Five focused systems behind every custom build — engineered for clarity, search authority, and{' '}
            <Link href="/blog/geo-optimization-saas-ai-search-2026" className="minimal-bento__inline-link">
              AI search citations
            </Link>.
          </p>
        </div>

        <div className="minimal-bento__grid">
          {bentoItems.map((item) => (
            <article key={item.id} className={`bento-card ${item.span}`}>
              <div className="bento-card__text">
                <h3 className="bento-card__title">{item.title}</h3>
                <p className="bento-card__desc">{item.description}</p>
              </div>
              <BentoVisual type={item.visual} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
