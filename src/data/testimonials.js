// Single source of truth for Rankur partner and client testimonials.
// Verified live client feedback.

export const TESTIMONIALS = [
  {
    id: 'wafa-trust',
    quote:
      'Moksh engineered our digital platform and web presence with high dedication, delivering clean, accessible web infrastructure for our organization.',
    name: 'Wafa Educational & Charitable Trust',
    role: 'Client Feedback',
    company: 'Wafa Educational & Charitable Trust',
    domain: 'https://www.wafatrustindia.org/',
    linkedin: '',
    relationship: 'client',
    consent: true,
  },
  {
    id: 'techomails',
    quote:
      'Built as an independent household technology troubleshooting directory in Next.js featuring 100 structured guides across printers, TVs, Wi-Fi routers, and email recovery.',
    name: 'TechoMails',
    role: 'Consumer Tech Directory',
    company: 'TechoMails',
    domain: 'https://techomails.com/',
    linkedin: '',
    relationship: 'client',
    consent: true,
  },
];

export const APPROVED_TESTIMONIALS = TESTIMONIALS.filter(
  (t) => t.consent === true && Boolean(t.name && t.quote)
);
