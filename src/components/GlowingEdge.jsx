'use client';
import { useEffect, useRef } from 'react';
import './GlowingEdge.css';

export default function GlowingEdge({
  topColor = '#FFFFFF',
  bottomColor = '#0F172A',
  glowColor = 'rgba(16, 185, 129, 0.55)',
}) {
  const wrapperRef = useRef(null);
  const arcRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = null;
    const update = () => {
      rafId = null;
      if (!wrapperRef.current || !arcRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.min(1, Math.max(0, 1 - rect.top / (vh + rect.height)));
      const curveScale = 0.72 + Math.sin(progress * Math.PI) * 0.42;
      const glowShift = (progress - 0.5) * 18;
      arcRef.current.style.transform = `translate3d(0, ${glowShift.toFixed(1)}px, 0) scaleY(${curveScale.toFixed(3)})`;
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
    <div
      ref={wrapperRef}
      className="glowing-edge"
      style={{
        '--ge-top': topColor,
        '--ge-bottom': bottomColor,
        '--ge-glow': glowColor,
      }}
      aria-hidden="true"
    >
      <div className="glowing-edge__top" />
      <div ref={arcRef} className="glowing-edge__curve-wrap">
        <div className="glowing-edge__glow" />
        <div className="glowing-edge__arc" />
      </div>
    </div>
  );
}
