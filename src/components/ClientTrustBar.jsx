import React from 'react';
import './ClientTrustBar.css';

const platformsBuilt = [
  {
    id: 'wafa-trust',
    name: 'Wafa Educational & Charitable Trust',
    url: 'https://www.wafatrustindia.org/',
    niche: 'Philanthropic Healthcare, Education & Community Trust',
    badge: 'Client Platform · Custom Next.js Architecture',
    external: true,
    renderLogo: () => (
      <img
        src="/wafa-trust-logo.jpeg"
        alt="Wafa Educational And Charitable Trust"
        className="client-trust-card__logo-img"
        style={{ borderRadius: '6px', height: '42px', width: 'auto' }}
      />
    ),
  },
  {
    id: 'techomails',
    name: 'TechoMails',
    url: 'https://techomails.com/',
    niche: 'Consumer Home Tech Troubleshooting Directory & Advisory',
    badge: 'Live Platform · Next.js Directory & 100 Guides',
    external: true,
    renderLogo: () => (
      <div
        aria-label="TechoMails logo"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontWeight: 900,
          fontSize: '1.25rem',
          letterSpacing: '-0.02em',
          color: '#0f172a',
        }}
      >
        <span
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '7px',
            backgroundColor: '#2563eb',
            color: '#ffffff',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 900,
            fontSize: '1rem',
          }}
        >
          T
        </span>
        <span>
          Techo<span style={{ color: '#2563eb' }}>Mails</span>
        </span>
      </div>
    ),
  },
];

export default function ClientTrustBar({
  title = "Featured Client Platforms",
  subtitle = "Custom digital infrastructure engineered with Next.js and structured search architecture.",
}) {
  return (
    <section className="client-trust-bar" id="client-trust-bar">
      <div className="container">
        <div className="client-trust-bar__header">
          <span className="client-trust-bar__meta-tag">
            <span className="client-trust-bar__live-dot"></span>
            Client Builds · Live Platforms
          </span>
          <h2 className="client-trust-bar__title">{title}</h2>
          <p className="client-trust-bar__subtitle">{subtitle}</p>
        </div>

        <div
          className="client-trust-bar__grid"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            maxWidth: '920px',
            margin: '0 auto',
          }}
        >
          {platformsBuilt.map((item) => (
            <a
              key={item.id}
              href={item.url}
              {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="client-trust-card"
              title={`Visit ${item.name}`}
              style={{ maxWidth: '720px', margin: '0 auto', width: '100%' }}
            >
              <div className="client-trust-card__logo-wrapper" style={{ padding: '0.75rem' }}>
                {item.renderLogo()}
              </div>
              <div className="client-trust-card__info">
                <span className="client-trust-card__name" style={{ fontSize: '1.15rem' }}>{item.name}</span>
                <span className="client-trust-card__niche">{item.niche}</span>
                <span className="client-trust-card__badge">{item.badge}</span>
                <span className="client-trust-card__verify-link">
                  Visit live site &rarr;
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
