"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ClipboardList, Search, FileText, PhoneCall, CheckCircle2 } from 'lucide-react';

import HeroSection from '../components/HeroSection';
import { AUDIT_FAQS } from '../data/auditFaqs';
import './FreeAudit.css';
import './Contact.css';

const auditSteps = [
  {
    icon: ClipboardList,
    title: '1. Enter URL & Work Email',
    desc: 'Start with just your domain and work email—no phone number or multi-page interrogation required.',
  },
  {
    icon: Search,
    title: '2. Manual Technical Teardown',
    desc: 'I personally inspect Core Web Vitals, crawl/index hygiene, JSON-LD entities, AI search visibility, and form friction.',
  },
  {
    icon: FileText,
    title: '3. Written Priority Brief (48h)',
    desc: 'Receive a concise prioritized document showing what is leaking pipeline and which fixes matter most.',
  },
  {
    icon: PhoneCall,
    title: '4. Optional Walkthrough',
    desc: 'Keep the brief for your internal team, or schedule a short review call if you want implementation support.',
  },
];

const deliverableSample = [
  {
    area: '01 · Speed & Rendering Bottlenecks',
    detail: 'Mobile & desktop LCP/INP/CLS inspection, third-party script overhead, and WordPress/Webflow runtime bloat.',
  },
  {
    area: '02 · Technical SEO & Index Hygiene',
    detail: 'Canonical conflicts, redirect chains, sitemap parity, orphan routes, and JSON-LD entity graph gaps.',
  },
  {
    area: '03 · AI Search & GEO Readiness',
    detail: 'Crawler access for GPTBot/PerplexityBot, raw HTML visibility with JS disabled, and factual answer clarity.',
  },
  {
    area: '04 · Conversion & Form Friction Tear-Down',
    detail: 'Above-the-fold positioning clarity, proof placement near CTAs, and inquiry form drop-off fixes.',
  },
];

const bottleneckOptions = [
  'Traffic but zero booked calls',
  'Slow WordPress / Webflow site',
  'Missing in Google / AI search',
  'Post-redesign traffic drop',
];

const trustMetrics = [
  { value: 'Next.js 16', label: 'Server-Rendered Architecture' },
  { value: 'Moksh Productions', label: 'Operating Entity (India)' },
  { value: 'Mutual NDA', label: 'Available Prior to Sharing Files' },
  { value: 'GA4 Certified', label: 'Clean Event Measurement' },
];

export default function FreeAudit() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    website: '',
    email: '',
    name: '',
    bottleneck: 'Traffic but zero booked calls',
    challenges: '',
    consent: false,
    botcheck: false,
  });

  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleStepOneNext = (e) => {
    e.preventDefault();
    const stepErrors = {};
    if (!formData.website.trim() || !formData.website.includes('.')) {
      stepErrors.website = 'Enter a valid website URL (e.g. yourcompany.com)';
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      stepErrors.email = 'Enter a valid work email address';
    }
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.botcheck || submitting) return;

    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Your name is required';
    if (!formData.consent) newErrors.consent = 'Please accept the Privacy Policy and Terms to submit';
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '5517f453-049b-41fc-900d-e8254b555a53',
          subject: 'New Free Audit Request: Rankur',
          name: formData.name,
          email: formData.email,
          website: formData.website,
          bottleneck: formData.bottleneck,
          challenges: formData.challenges,
          botcheck: '',
        }),
      });
      const result = await response.json();
      if (result.success) {
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'audit_form_submit', { bottleneck: formData.bottleneck });
        }
        router.push('/thank-you');
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      console.error(err);
      setSubmitStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <HeroSection
        label="Manual B2B Website & Search Diagnostic"
        title={
          <>
            Find Out Why Your Website Gets Traffic <br />
            <span className="text-gold">But Zero Qualified Inquiries</span>
          </>
        }
        subtitle="Submit your domain for a personal 4-point technical SEO, speed, AI search, and conversion teardown by founder Moksh Parjapati—delivered in writing within 2 business days."
        center
      />

      {/* Progressive 2-Step Audit Form */}
      <section
        className="audit-form-section"
        style={{
          padding: 'var(--space-4xl) 0',
          backgroundColor: 'var(--color-dark-surface)',
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div className="container" style={{ maxWidth: '760px' }}>
          <div className="contact-form">
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: 'var(--space-lg)' }}>
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  padding: '0.35rem 0.85rem',
                  borderRadius: '999px',
                  backgroundColor: step === 1 ? 'var(--color-gold)' : 'rgba(255,255,255,0.06)',
                  color: step === 1 ? '#0a0a0a' : 'var(--color-text-muted)',
                }}
              >
                Step 1 of 2 · Domain &amp; Email
              </span>
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  padding: '0.35rem 0.85rem',
                  borderRadius: '999px',
                  backgroundColor: step === 2 ? 'var(--color-gold)' : 'rgba(255,255,255,0.06)',
                  color: step === 2 ? '#0a0a0a' : 'var(--color-text-muted)',
                }}
              >
                Step 2 of 2 · Focus Area
              </span>
            </div>

            <h2 style={{ fontSize: '1.45rem', color: 'var(--color-white)', marginBottom: 'var(--space-xs)', textAlign: 'center' }}>
              {step === 1 ? 'Where Should I Send Your Written Teardown?' : 'Confirm Your Primary Bottleneck'}
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', textAlign: 'center', marginBottom: 'var(--space-2xl)', lineHeight: '1.6' }}>
              No phone number or budget gate required. Mutual NDA available prior to sharing internal analytics or Search Console data.
            </p>

            {submitStatus === 'error' ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-3xl) 0' }}>
                <h3 style={{ color: 'var(--color-red)', marginBottom: 'var(--space-md)' }}>Submission Failed</h3>
                <p style={{ color: 'var(--color-white)' }}>
                  Something went wrong. Please email your URL directly to{' '}
                  <a href="mailto:contactus@rankursite.com" style={{ color: 'var(--color-gold)' }}>
                    contactus@rankursite.com
                  </a>
                  .
                </p>
              </div>
            ) : step === 1 ? (
              <form onSubmit={handleStepOneNext} noValidate>
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={formData.botcheck}
                  onChange={handleChange}
                  className="sr-only"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-lg)' }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="website">Company Website URL</label>
                    <input
                      type="text"
                      id="website"
                      name="website"
                      className="form-input"
                      value={formData.website}
                      onChange={handleChange}
                      placeholder="https://yourcompany.com"
                    />
                    {errors.website && <span className="form-error">{errors.website}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Work Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-input"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>

                <button type="submit" className="btn btn--primary form-submit" style={{ marginTop: 'var(--space-md)' }}>
                  Continue to Step 2 &rarr;
                </button>
              </form>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={formData.botcheck}
                  onChange={handleChange}
                  className="sr-only"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full name"
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <span className="form-label" style={{ display: 'block', marginBottom: '0.6rem' }}>
                    Primary Bottleneck
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {bottleneckOptions.map((opt) => {
                      const active = formData.bottleneck === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, bottleneck: opt }))}
                          style={{
                            padding: '0.55rem 0.95rem',
                            borderRadius: '8px',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            border: active ? '1px solid var(--color-gold)' : '1px solid var(--color-border)',
                            backgroundColor: active ? 'rgba(201, 168, 76, 0.14)' : 'var(--color-black)',
                            color: active ? 'var(--color-gold)' : 'var(--color-text-muted)',
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="challenges">Specific Pages or Context (Optional)</label>
                  <textarea
                    id="challenges"
                    name="challenges"
                    className="form-textarea"
                    value={formData.challenges}
                    onChange={handleChange}
                    placeholder="Optional: paste key service URLs, target markets, or migration notes..."
                  ></textarea>
                </div>

                <div className="form-group">
                  <label className="form-consent" htmlFor="audit-consent">
                    <input
                      type="checkbox"
                      id="audit-consent"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                    />
                    <span>
                      I agree to the <Link href="/privacy">Privacy Policy</Link> and{' '}
                      <Link href="/terms">Terms of Service</Link>.
                    </span>
                  </label>
                  {errors.consent && <span className="form-error">{errors.consent}</span>}
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: 'var(--space-md)' }}>
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => setStep(1)}
                    style={{ flex: '0 0 auto' }}
                  >
                    &larr; Back
                  </button>
                  <button type="submit" className="btn btn--primary form-submit" disabled={submitting} style={{ flex: 1 }}>
                    {submitting ? 'Sending Request...' : 'Send My Free 4-Point Audit'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* What You Receive in 48 Hours */}
      <section className="audit-what" id="audit-deliverable" style={{ padding: 'var(--space-5xl) 0' }}>
        <div className="container">
          <p className="section-label">Deliverable Preview</p>
          <h2 className="section-title">What Is Inside Your Written Teardown</h2>
          <p className="section-subtitle" style={{ marginBottom: 'var(--space-3xl)' }}>
            Every audit covers four concrete engineering and conversion layers—no automated scraper PDFs.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-xl)', marginBottom: 'var(--space-4xl)' }}>
            {deliverableSample.map((item, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--color-card-bg)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                  padding: 'var(--space-xl)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--space-sm)', color: 'var(--color-gold)' }}>
                  <CheckCircle2 size={18} />
                  <h3 style={{ fontSize: '1.05rem', margin: 0 }}>{item.area}</h3>
                </div>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: '1.65', margin: 0 }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="section-label">How It Works</p>
          <h2 className="section-title">Manual Technical Inspection</h2>
          <div className="audit-what__grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginTop: 'var(--space-2xl)' }}>
            {auditSteps.map((stepItem, i) => (
              <div key={i} className="audit-what__item">
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(201, 168, 76, 0.08)',
                    border: '1px solid rgba(201, 168, 76, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-gold)',
                    marginBottom: 'var(--space-md)',
                  }}
                >
                  {React.createElement(stepItem.icon, { size: 24, strokeWidth: 1.8 })}
                </div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 'var(--font-weight-bold)', marginBottom: 'var(--space-sm)' }}>{stepItem.title}</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>{stepItem.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-section" id="audit-faq" style={{ padding: 'var(--space-5xl) 0', backgroundColor: 'var(--color-dark-surface)' }}>
        <div className="container">
          <p className="section-label">FAQ</p>
          <h2 className="section-title">Free Audit Questions</h2>
          <div className="faq-list" style={{ marginTop: 'var(--space-2xl)', maxWidth: '800px' }}>
            {AUDIT_FAQS.map((faq, i) => (
              <div key={i} className="faq-item">
                <button
                  type="button"
                  className="faq-item__question"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                  aria-controls={`audit-faq-answer-${i}`}
                  id={`audit-faq-question-${i}`}
                >
                  <span>{faq.question}</span>
                  <span className={`faq-item__toggle ${openFaq === i ? 'faq-item__toggle--open' : ''}`}>
                    +
                  </span>
                </button>
                <p
                  id={`audit-faq-answer-${i}`}
                  className={`faq-item__answer ${openFaq === i ? 'faq-item__answer--visible' : ''}`}
                >
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="audit-trust" id="audit-trust">
        <div className="container">
          <p className="section-label">Operating Basis</p>
          <h2 className="section-title">Operated by Moksh Productions</h2>
          <div className="audit-trust__grid">
            {trustMetrics.map((item, i) => (
              <div key={i} className="audit-trust__item" style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--border-radius-lg)', backgroundColor: 'var(--color-card-bg)' }}>
                <span className="audit-trust__value">{item.value}</span>
                <span className="audit-trust__label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
