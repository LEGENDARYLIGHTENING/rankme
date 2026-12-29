'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import './StackingPanels.css';

const panels = [
  {
    index: '01',
    eyebrow: 'Positioning & Messaging',
    title: 'Websites That Sell in Five Seconds',
    description:
      'I rewrite bloated agency copy into sharp, buyer-first messaging so decision-makers immediately understand what you sell, why it matters, and how to book.',
    tags: ['Above-the-Fold Copy', 'Buyer Intent Mapping', 'Offer Clarity'],
    href: '/services',
    cta: 'Explore Positioning',
    bg: '#0F172A',
    accent: '#34D399',
  },
  {
    index: '02',
    eyebrow: 'Custom Next.js Engineering',
    title: 'Blazing Speed. Zero Template Lock-In.',
    description:
      'Custom server-rendered Next.js platforms built from scratch with clean URLs, instant page loads, and 100% GitHub repository ownership — no retainers required.',
    tags: ['Next.js App Router', 'WordPress Migrations', '100% Git IP'],
    href: '/saas-websites',
    cta: 'See SaaS Builds',
    bg: '#064E3B',
    accent: '#A7F3D0',
  },
  {
    index: '03',
    eyebrow: 'Technical SEO & GEO',
    title: 'Rank on Google. Get Cited by AI.',
    description:
      'Structured JSON-LD entity graphs, clean crawl architecture, and automated CI/CD checks so Google, ChatGPT, and Perplexity read and cite your pages accurately.',
    tags: ['JSON-LD Schema', 'Crawl Architecture', 'AI Search Readiness'],
    href: '/services/webflow-wordpress-to-nextjs-migration',
    cta: 'View Migration Specs',
    bg: '#78350F',
    accent: '#FDE68A',
  },
  {
    index: '04',
    eyebrow: 'Conversion & Attribution',
    title: 'Turn Visits Into Qualified Pipeline.',
    description:
      'Low-friction 2-step inquiry flows paired with privacy-safe GA4 conversion tracking so your sales team knows exactly which pages drive real revenue.',
    tags: ['2-Step Lead Flows', 'GA4 Event Setup', 'Pipeline Attribution'],
    href: '/free-audit',
    cta: 'Request Free Audit',
    bg: '#1E293B',
    accent: '#F59E0B',
  },
];

export default function StackingPanels() {
  const cardRefs = useRef([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = null;
    const update = () => {
      rafId = null;
      const vh = window.innerHeight || 800;
      const isMobile = window.innerWidth <= 768;
      const maxX = isMobile ? 28 : 68;
      const maxRot = isMobile ? 1.6 : 2.8;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const stickyTop = (isMobile ? 76 : 96) + idx * (isMobile ? 14 : 22);
        // 0 = well below viewport, 1 = docked at sticky position
        const raw = (vh * 0.92 - rect.top) / Math.max(1, vh * 0.92 - stickyTop);
        const progress = Math.min(1, Math.max(0, raw));
        const eased = 1 - Math.pow(1 - progress, 3);
        const dir = idx % 2 === 0 ? -1 : 1;

        const translateX = (1 - eased) * maxX * dir;
        const rotate = (1 - eased) * maxRot * dir;
        const scale = 0.96 + eased * 0.04;

        el.style.transform = `translate3d(${translateX.toFixed(1)}px, 0, 0) rotate(${rotate.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      });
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
    <section className="stacking-section" id="service-panels">
      <div className="container">
        <div className="stacking-section__header">
          <p className="stacking-section__eyebrow">Service Architecture</p>
          <h2 className="stacking-section__title">
            Four Pillars. One Stacked System.
          </h2>
          <p className="stacking-section__subtitle">
            Scroll through the core engagements behind every high-converting B2B platform.
          </p>
        </div>

        <div className="stacking-list">
          {panels.map((panel, idx) => (
            <div
              key={panel.index}
              className="stacking-slot"
              style={{ '--stack-index': idx }}
            >
              <article
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="stacking-panel"
                style={{
                  '--panel-bg': panel.bg,
                  '--panel-accent': panel.accent,
                }}
              >
                <div className="stacking-panel__top">
                  <span className="stacking-panel__num">{panel.index}</span>
                  <span className="stacking-panel__eyebrow">{panel.eyebrow}</span>
                </div>

                <div className="stacking-panel__body">
                  <h3 className="stacking-panel__title">{panel.title}</h3>
                  <p className="stacking-panel__desc">{panel.description}</p>
                </div>

                <div className="stacking-panel__footer">
                  <div className="stacking-panel__tags">
                    {panel.tags.map((tag) => (
                      <span key={tag} className="stacking-panel__tag">{tag}</span>
                    ))}
                  </div>
                  <Link href={panel.href} className="stacking-panel__cta">
                    <span>{panel.cta}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
