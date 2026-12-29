'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home' },
  {
    to: '/about',
    label: 'About',
    panel: {
      eyebrow: 'Founder-Led Studio',
      width: 420,
      items: [
        { to: '/about', title: 'About Rankur', desc: 'Direct execution by Moksh Parjapati — zero junior handoffs.' },
        { to: '/philosophy', title: 'Engineering Philosophy', desc: 'Why ownership, speed, and clarity outperform bloated templates.' },
        { to: '/process', title: 'Our Process', desc: 'Diagnostic roadmap, milestone builds, and clean Git handover.' },
        { to: '/certifications', title: 'Certifications', desc: 'Verified Google Analytics 4 and HubSpot Inbound credentials.' },
      ],
    },
  },
  {
    to: '/services',
    label: 'Services',
    panel: {
      eyebrow: 'Core Capabilities',
      width: 500,
      items: [
        { to: '/services', title: 'All Services', desc: 'End-to-end Next.js builds, SEO, GEO, and conversion tracking.' },
        { to: '/saas-websites', title: 'B2B SaaS Websites', desc: 'High-converting product positioning and demo-booking flows.' },
        { to: '/services/webflow-wordpress-to-nextjs-migration', title: 'Platform Migrations', desc: 'Zero-downtime moves from WordPress or Webflow to Next.js.' },
        { to: '/free-audit', title: 'Free Pipeline Audit', desc: 'Manual review of speed, technical SEO, and lead leaks.' },
      ],
    },
  },
  {
    to: '/case-studies',
    label: 'Case Studies',
    panel: {
      eyebrow: 'Live Production Proof',
      width: 460,
      items: [
        { to: '/case-studies#wafa-case-study', title: 'Wafa Educational Trust', desc: 'WordPress to Next.js 16 rebuild · Lighthouse 97 desktop.' },
        { to: '/case-studies#techomails-case-study', title: 'TechoMails Directory', desc: 'Next.js home tech directory with 100 structured guides.' },
        { to: '/case-studies#rankur-reference-architecture', title: 'Rankur Reference Build', desc: 'Inspectable CI/CD SEO gates, JSON-LD, and edge redirects.' },
      ],
    },
  },
  {
    to: '/locations',
    label: 'Markets',
    panel: {
      eyebrow: 'Global Delivery',
      width: 440,
      compact: true,
      items: [
        { to: '/usa', title: 'United States', desc: 'US B2B SaaS & services' },
        { to: '/uk', title: 'United Kingdom', desc: 'UK growth-stage teams' },
        { to: '/canada', title: 'Canada', desc: 'Canadian tech & B2B' },
        { to: '/australia', title: 'Australia', desc: 'ANZ web & SEO builds' },
        { to: '/uae', title: 'United Arab Emirates', desc: 'Dubai & Gulf enterprises' },
        { to: '/saudi-arabia', title: 'Saudi Arabia', desc: 'KSA digital platforms' },
      ],
    },
  },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeKey, setActiveKey] = useState(null);
  const [direction, setDirection] = useState(0);
  const [panelMetrics, setPanelMetrics] = useState({ left: 0, width: 440, height: 220 });

  const pathname = usePathname();
  const navRef = useRef(null);
  const linkRefs = useRef({});
  const panelContentRef = useRef(null);
  const closeTimerRef = useRef(null);
  const prevIndexRef = useRef(-1);

  const activeLink = navLinks.find((l) => l.to === activeKey && l.panel) || null;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setActiveKey(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveKey(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const updatePanelPosition = useCallback((link) => {
    if (!link?.panel || !navRef.current) return;
    const triggerEl = linkRefs.current[link.to];
    if (!triggerEl) return;

    const navRect = navRef.current.getBoundingClientRect();
    const trigRect = triggerEl.getBoundingClientRect();
    const targetWidth = link.panel.width;
    const trigCenter = trigRect.left - navRect.left + trigRect.width / 2;
    const maxLeft = Math.max(16, navRect.width - targetWidth - 16);
    const clampedLeft = Math.min(Math.max(16, trigCenter - targetWidth / 2), maxLeft);

    setPanelMetrics((prev) => ({
      ...prev,
      left: clampedLeft,
      width: targetWidth,
    }));
  }, []);

  useEffect(() => {
    if (!activeLink || !panelContentRef.current) return;
    const nextHeight = panelContentRef.current.scrollHeight;
    setPanelMetrics((prev) => (prev.height === nextHeight ? prev : { ...prev, height: nextHeight }));
  }, [activeLink]);

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimerRef.current = setTimeout(() => {
      setActiveKey(null);
      prevIndexRef.current = -1;
    }, 160);
  };

  const openPanelFor = (link, index) => {
    cancelClose();
    if (!link.panel) {
      setActiveKey(null);
      prevIndexRef.current = -1;
      return;
    }
    if (prevIndexRef.current !== -1 && prevIndexRef.current !== index) {
      setDirection(index > prevIndexRef.current ? 1 : -1);
    } else {
      setDirection(0);
    }
    prevIndexRef.current = index;
    setActiveKey(link.to);
    updatePanelPosition(link);
  };

  return (
    <header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      id="main-nav"
      ref={navRef}
      onMouseLeave={scheduleClose}
    >
      <div className="navbar__inner">
        <Link href="/" className="navbar__logo" aria-label="Rankur home" onClick={() => setMenuOpen(false)}>
          <img
            src="/rankur-logo.png"
            alt="Rankur"
            width={160}
            height={44}
            className="navbar__logo-img"
          />
        </Link>

        <nav
          id="main-nav-menu"
          aria-label="Primary navigation"
          className={`navbar__menu ${menuOpen ? 'navbar__menu--open' : ''}`}
        >
          <div className="navbar__links">
            {navLinks.map((link, index) => {
              const isActive = link.to === '/' ? pathname === '/' : pathname?.startsWith(link.to);
              const isOpen = activeKey === link.to;
              return (
                <div
                  key={link.to}
                  className="navbar__item"
                  onMouseEnter={() => {
                    if (typeof window !== 'undefined' && window.innerWidth > 900) {
                      openPanelFor(link, index);
                    }
                  }}
                >
                  <Link
                    ref={(el) => {
                      linkRefs.current[link.to] = el;
                    }}
                    href={link.to}
                    className={`navbar__link ${isActive ? 'navbar__link--active' : ''} ${isOpen ? 'navbar__link--open' : ''}`}
                    aria-expanded={link.panel ? isOpen : undefined}
                    aria-haspopup={link.panel ? 'true' : undefined}
                    onFocus={() => {
                      if (typeof window !== 'undefined' && window.innerWidth > 900 && link.panel) {
                        openPanelFor(link, index);
                      }
                    }}
                    onClick={() => {
                      setMenuOpen(false);
                      setActiveKey(null);
                    }}
                  >
                    <span>{link.label}</span>
                    {link.panel && (
                      <ChevronDown
                        size={13}
                        strokeWidth={2.2}
                        className={`navbar__chevron ${isOpen ? 'navbar__chevron--open' : ''}`}
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </div>
              );
            })}
          </div>

          <Link
            href="/free-audit"
            className="btn btn--primary navbar__cta"
            onClick={() => {
              setMenuOpen(false);
              setActiveKey(null);
            }}
          >
            Free Audit
          </Link>
        </nav>

        <button
          type="button"
          className={`navbar__toggle ${menuOpen ? 'navbar__toggle--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="main-nav-menu"
          id="nav-toggle"
        >
          <span className="navbar__toggle-bar"></span>
          <span className="navbar__toggle-bar"></span>
          <span className="navbar__toggle-bar"></span>
        </button>
      </div>

      {/* Single persistent morphing dropdown panel (desktop) */}
      <div
        className={`morph-menu ${activeLink ? 'morph-menu--open' : ''}`}
        style={{
          transform: `translate3d(${panelMetrics.left}px, ${activeLink ? 0 : -10}px, 0) scale(${activeLink ? 1 : 0.97})`,
          width: `${panelMetrics.width}px`,
          height: `${panelMetrics.height}px`,
        }}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
        aria-hidden={!activeLink}
      >
        <div ref={panelContentRef} className="morph-menu__inner">
          {activeLink?.panel && (
            <div
              key={activeLink.to}
              className={`morph-menu__content ${
                direction > 0
                  ? 'morph-menu__content--from-right'
                  : direction < 0
                    ? 'morph-menu__content--from-left'
                    : 'morph-menu__content--fade'
              }`}
            >
              <p className="morph-menu__eyebrow">{activeLink.panel.eyebrow}</p>
              <div className={`morph-menu__grid ${activeLink.panel.compact ? 'morph-menu__grid--compact' : ''}`}>
                {activeLink.panel.items.map((item) => (
                  <Link
                    key={item.to}
                    href={item.to}
                    className="morph-menu__link"
                    onClick={() => setActiveKey(null)}
                  >
                    <span className="morph-menu__link-head">
                      <span className="morph-menu__link-title">{item.title}</span>
                      <ArrowUpRight size={13} className="morph-menu__link-arrow" aria-hidden="true" />
                    </span>
                    <span className="morph-menu__link-desc">{item.desc}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
