import Link from 'next/link';
import HeroSection from './HeroSection';
import CTABlock from './CTABlock';
import { Check } from 'lucide-react';

export default function ServiceLandingPage({
  label,
  title,
  highlight,
  subtitle,
  problemHeading,
  problemIntro,
  painPoints,
  deliverablesHeading,
  deliverables,
  timeline,
  proofHeading,
  proofText,
  proofPoints,
  // Optional, page-specific depth. Each service supplies its own content so the
  // three service pages never share boilerplate.
  processHeading,
  processIntro,
  processSteps,
  boundaryHeading,
  boundaryIntro,
  boundaryPoints,
  faqs,
}) {
  return (
    <>
      <HeroSection
        label={label}
        title={
          <>
            {title} <span className="text-gold">{highlight}</span>
          </>
        }
        subtitle={subtitle}
        primaryCTA={{ to: '/free-audit', label: 'Request Free 48h Audit' }}
        secondaryCTA={{ to: '/case-studies', label: 'Inspect Live Builds' }}
      />

      <section style={{ padding: 'var(--space-5xl) 0', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container" style={{ maxWidth: '960px' }}>
          <p className="section-label">Why Teams Switch</p>
          <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 var(--space-md) 0' }}>
            {problemHeading}
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.02rem', lineHeight: '1.75', marginBottom: 'var(--space-2xl)' }}>
            {problemIntro}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 'var(--space-xl)' }}>
            {painPoints.map((item, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--color-card-bg)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                  padding: 'var(--space-xl)',
                }}
              >
                <h3 style={{ fontSize: '1.05rem', color: 'var(--color-white)', marginBottom: 'var(--space-sm)' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', lineHeight: '1.65', margin: 0 }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: 'var(--space-5xl) 0', backgroundColor: 'var(--color-dark-surface)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container" style={{ maxWidth: '960px' }}>
          <p className="section-label">What You Get</p>
          <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 var(--space-md) 0' }}>
            {deliverablesHeading}
          </h2>
          <p style={{ color: 'var(--color-gold)', fontWeight: 600, fontSize: '0.95rem', marginBottom: 'var(--space-2xl)' }}>
            Typical Delivery: {timeline}
          </p>

          <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
            {deliverables.map((d, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.85rem',
                  backgroundColor: 'var(--color-card-bg)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '10px',
                  padding: 'var(--space-lg)',
                }}
              >
                <Check size={18} strokeWidth={2.2} style={{ color: 'var(--color-gold)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <div>
                  <strong style={{ color: 'var(--color-white)', display: 'block', marginBottom: '0.2rem' }}>{d.title}</strong>
                  <span style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>{d.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: 'var(--space-5xl) 0', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container" style={{ maxWidth: '960px' }}>
          <p className="section-label">Inspectable Proof</p>
          <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 var(--space-md) 0' }}>
            {proofHeading}
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', lineHeight: '1.75', marginBottom: 'var(--space-xl)' }}>
            {proofText}
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 var(--space-2xl) 0', display: 'grid', gap: '0.65rem' }}>
            {proofPoints.map((pt, idx) => (
              <li key={idx} style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', display: 'flex', gap: '0.5rem' }}>
                <span style={{ color: 'var(--color-gold)', fontWeight: 700 }}>&rarr;</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/case-studies" className="btn btn--secondary">
              View Case Studies &rarr;
            </Link>
            <Link href="/services" className="btn btn--outline">
              Compare All Scopes &rarr;
            </Link>
          </div>
        </div>
      </section>

      {processSteps && processSteps.length > 0 && (
        <section style={{ padding: 'var(--space-5xl) 0', borderBottom: '1px solid var(--color-border)' }}>
          <div className="container" style={{ maxWidth: '960px' }}>
            <p className="section-label">How The Work Runs</p>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 var(--space-md) 0' }}>
              {processHeading}
            </h2>
            {processIntro && (
              <p style={{ color: 'var(--color-text-muted)', fontSize: '1.02rem', lineHeight: '1.75', marginBottom: 'var(--space-2xl)' }}>
                {processIntro}
              </p>
            )}
            <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 'var(--space-lg)', counterReset: 'step' }}>
              {processSteps.map((stepItem, idx) => (
                <li
                  key={idx}
                  style={{
                    backgroundColor: 'var(--color-card-bg)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '10px',
                    padding: 'var(--space-xl)',
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'baseline', marginBottom: '0.4rem' }}>
                    <span style={{ color: 'var(--color-gold)', fontWeight: 700, fontSize: '0.9rem', flexShrink: 0 }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 style={{ fontSize: '1.05rem', color: 'var(--color-white)', margin: 0 }}>{stepItem.title}</h3>
                  </div>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.93rem', lineHeight: '1.7', margin: '0 0 0 2.1rem' }}>
                    {stepItem.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {boundaryPoints && boundaryPoints.length > 0 && (
        <section style={{ padding: 'var(--space-5xl) 0', backgroundColor: 'var(--color-dark-surface)', borderBottom: '1px solid var(--color-border)' }}>
          <div className="container" style={{ maxWidth: '960px' }}>
            <p className="section-label">Scope Boundary</p>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 var(--space-md) 0' }}>
              {boundaryHeading}
            </h2>
            {boundaryIntro && (
              <p style={{ color: 'var(--color-text-muted)', fontSize: '1.02rem', lineHeight: '1.75', marginBottom: 'var(--space-xl)' }}>
                {boundaryIntro}
              </p>
            )}
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.7rem' }}>
              {boundaryPoints.map((pt, idx) => (
                <li key={idx} style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: '1.7', display: 'flex', gap: '0.6rem' }}>
                  <span style={{ color: 'var(--color-gold)', fontWeight: 700, flexShrink: 0 }}>&mdash;</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {faqs && faqs.length > 0 && (
        <section style={{ padding: 'var(--space-5xl) 0', backgroundColor: 'var(--color-dark-surface)', borderBottom: '1px solid var(--color-border)' }}>
          <div className="container" style={{ maxWidth: '960px' }}>
            <p className="section-label">Common Questions</p>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 var(--space-2xl) 0' }}>
              Frequently Asked Questions
            </h2>
            <div style={{ display: 'grid', gap: 'var(--space-lg)' }}>
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: 'var(--color-card-bg)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '10px',
                    padding: 'var(--space-xl)',
                  }}
                >
                  <h3 style={{ fontSize: '1.02rem', color: 'var(--color-white)', marginBottom: '0.45rem' }}>{faq.question}</h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.93rem', lineHeight: '1.65', margin: 0 }}>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABlock />
    </>
  );
}
