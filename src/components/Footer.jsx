'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import './Footer.css';

const footerNav = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/locations', label: 'Markets' },
  { to: '/about', label: 'About' },
  { to: '/philosophy', label: 'Philosophy' },
  { to: '/process', label: 'Process' },
  { to: '/certifications', label: 'Certifications' },
];

const footerMarkets = [
  { to: '/usa', label: 'United States' },
  { to: '/uk', label: 'United Kingdom' },
  { to: '/canada', label: 'Canada' },
  { to: '/australia', label: 'Australia' },
  { to: '/uae', label: 'United Arab Emirates' },
  { to: '/saudi-arabia', label: 'Saudi Arabia' },
  { to: '/locations', label: 'All Markets' },
];

export default function Footer() {
  const revealRef = useRef(null);
  const strip1Ref = useRef(null);
  const strip2Ref = useRef(null);
  const strip3Ref = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = null;
    const update = () => {
      rafId = null;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const distanceFromBottom = Math.max(0, maxScroll - window.scrollY);
      const footerHeight = revealRef.current ? revealRef.current.offsetHeight || 420 : 420;
      const revealProgress = Math.min(1, Math.max(0, 1 - distanceFromBottom / footerHeight));
      const lag = 1 - revealProgress;

      if (strip1Ref.current) {
        strip1Ref.current.style.transform = `translate3d(0, ${(lag * -18).toFixed(1)}px, 0) scaleY(${(0.35 + revealProgress * 0.65).toFixed(3)})`;
      }
      if (strip2Ref.current) {
        strip2Ref.current.style.transform = `translate3d(0, ${(lag * -32).toFixed(1)}px, 0) scaleY(${(0.2 + revealProgress * 0.8).toFixed(3)})`;
      }
      if (strip3Ref.current) {
        strip3Ref.current.style.transform = `translate3d(0, ${(lag * -46).toFixed(1)}px, 0) scaleY(${(0.15 + revealProgress * 0.85).toFixed(3)})`;
      }
    };

    const onScroll = () => {
      if (rafId == null) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId != null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={revealRef} className="footer-reveal">
      <div className="footer-reveal__strips" aria-hidden="true">
        <span ref={strip1Ref} className="footer-reveal__strip footer-reveal__strip--emerald" />
        <span ref={strip2Ref} className="footer-reveal__strip footer-reveal__strip--amber" />
        <span ref={strip3Ref} className="footer-reveal__strip footer-reveal__strip--slate" />
      </div>

      <footer className="footer" id="site-footer">
        <div className="container">
          <div className="footer__grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            <div className="footer__brand">
              <div className="footer__brand-name">
                <Link href="/" aria-label="Rankur home">
                  <img src="/rankur-logo.png" alt="Rankur" width={105} height={70} style={{ height: '70px', width: 'auto', objectFit: 'contain' }} />
                </Link>
              </div>
              <p className="footer__brand-desc">
                Founder-Led B2B Web Engineering &amp; Search Architecture. Custom Next.js platforms, analytics pipelines, and Generative Engine Optimization (GEO) for B2B and mission-driven organisations across the US, UK, Australia, Canada, and the GCC.
              </p>
              <div className="footer__socials">
                <a
                  href="https://www.linkedin.com/company/rankursite/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-link"
                  aria-label="Rankur on LinkedIn"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
                <a
                  href="https://x.com/Rankursiteoffic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-link"
                  aria-label="Rankur on X (Twitter)"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/rankursiteofficial/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-link"
                  aria-label="Rankur on Instagram"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@RankursiteOfficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-link"
                  aria-label="Rankur on YouTube"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61597552055363"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-link"
                  aria-label="Rankur on Facebook"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
                  </svg>
                </a>
                <a
                  href="mailto:contactus@rankursite.com"
                  className="footer__social-link"
                  aria-label="Email Rankur"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <p className="footer__col-title">Navigate</p>
              {footerNav.map((link) => (
                <Link key={link.label} href={link.to} className="footer__link">
                  {link.label}
                </Link>
              ))}
            </div>

            <div>
              <p className="footer__col-title">Target Markets</p>
              {footerMarkets.map((link) => (
                <Link key={link.label} href={link.to} className="footer__link" style={link.to === '/locations' ? { color: 'var(--color-gold)', fontWeight: 'bold' } : {}}>
                  {link.label}
                </Link>
              ))}
            </div>

            <div>
              <p className="footer__col-title">Contact</p>
              <p className="footer__contact-item">
                <a href="mailto:contactus@rankursite.com">contactus@rankursite.com</a>
              </p>
              <p className="footer__contact-item">
                <a href="tel:+919560076090">+91 95600 76090</a>
              </p>
              <p className="footer__contact-item">
                <Link href="/case-studies" style={{ color: 'var(--color-text)', textDecoration: 'none' }}>
                  Case Studies
                </Link>
              </p>
              <p className="footer__contact-item">
                US · UK · AU · Canada · Gulf
              </p>
            </div>
          </div>

          <div className="footer__bottom">
            <p className="footer__copyright">
              © {new Date().getFullYear()} Rankur (Moksh Productions). All rights reserved.
            </p>
            <div className="footer__bottom-links">
              <Link href="/free-audit" className="footer__bottom-link">
                Free Audit
              </Link>
              <Link href="/contact" className="footer__bottom-link">
                Contact
              </Link>
              <Link href="/blog" className="footer__bottom-link">
                Blog
              </Link>
              <Link href="/privacy" className="footer__bottom-link">
                Privacy Policy
              </Link>
              <Link href="/terms" className="footer__bottom-link">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
