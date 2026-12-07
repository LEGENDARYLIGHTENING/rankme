'use client';

import { useState } from 'react';
import Link from 'next/link';
import './LeadMagnet.css';

export default function LeadMagnet() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [botcheck, setBotcheck] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (botcheck || submitting) return;

    if (!email.trim() || !email.includes('@')) {
      setError('Enter a valid work email address.');
      return;
    }
    if (!consent) {
      setError('Please accept the Privacy Policy and Terms to receive the checklist.');
      return;
    }

    setError('');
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
          subject: 'B2B Website Conversion Checklist Request: Rankur',
          email,
          botcheck: '',
        }),
      });
      const result = await response.json();
      if (result.success) {
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'checklist_download_request');
        }
        setSubmitted(true);
      } else {
        setError('Submission failed. Please email contactus@rankursite.com directly.');
      }
    } catch {
      setError('Network error. Please email contactus@rankursite.com directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="lead-magnet" id="lead-magnet">
      <div className="container container--narrow">
        <div className="lead-magnet__content">
          <h2 className="section-title">Free Download: The B2B Website Conversion Checklist</h2>
          <p className="lead-magnet__subtitle">
            The practical engineering and positioning checklist I use to audit B2B Next.js web platforms for speed, schema clarity, and inquiry conversion.
          </p>

          {submitted ? (
            <div className="lead-magnet__success">
              <span className="lead-magnet__check">✓</span>
              <p>Request received—your checklist will arrive in your inbox shortly.</p>
            </div>
          ) : (
            <form className="lead-magnet__form" onSubmit={handleSubmit} noValidate>
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                className="sr-only"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <input
                type="email"
                placeholder="Enter your work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="lead-magnet__input"
              />
              <button type="submit" className="btn lead-magnet__btn" disabled={submitting}>
                {submitting ? 'Sending...' : 'Send Me the Checklist'}
              </button>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.8rem',
                  color: 'var(--color-text-muted)',
                  marginTop: '0.75rem',
                  width: '100%',
                  justifyContent: 'center',
                }}
              >
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span>
                  I agree to the <Link href="/privacy">Privacy Policy</Link> and{' '}
                  <Link href="/terms">Terms of Service</Link>.
                </span>
              </label>
              {error && (
                <p style={{ color: 'var(--color-red)', fontSize: '0.82rem', marginTop: '0.5rem', width: '100%', textAlign: 'center' }}>
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
