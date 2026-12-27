'use client';

import { Component, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import './WorldGlobe3D.css';

const WorldGlobe3DCanvas = dynamic(() => import('./WorldGlobe3DCanvas'), {
  ssr: false,
  loading: () => (
    <div className="wg-fallback" role="img" aria-label="Global B2B Edge Regions">
      <div className="wg-fallback-ring" />
      <span className="wg-fallback-label">Loading interactive map…</span>
    </div>
  ),
});

class GlobeErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function canUseWebGL() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia && window.matchMedia('(max-width: 768px)').matches) return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

const MARKET_HUBS = [
  { id: 'us', label: 'US · New York', lat: 40.71, lng: -74.0 },
  { id: 'uk', label: 'UK · London', lat: 51.51, lng: -0.13 },
  { id: 'ca', label: 'CA · Toronto', lat: 43.65, lng: -79.38 },
  { id: 'gcc', label: 'GCC · Dubai', lat: 25.2, lng: 55.27 },
  { id: 'au', label: 'AU · Sydney', lat: -33.87, lng: 151.21 },
];

export default function WorldGlobe3D() {
  const [selectedHub, setSelectedHub] = useState(MARKET_HUBS[0]);
  const [shouldLoadGlobe, setShouldLoadGlobe] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    setWebglReady(canUseWebGL());
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadGlobe(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const staticFallback = (
    <div className="wg-fallback" aria-label={`Active market hub: ${selectedHub.label}`}>
      <div className="wg-fallback-ring" />
      <div className="wg-fallback-hubs">
        {MARKET_HUBS.map((hub) => (
          <button
            key={hub.id}
            type="button"
            onClick={() => setSelectedHub(hub)}
            className={`wg-fallback-chip ${selectedHub.id === hub.id ? 'wg-fallback-chip--active' : ''}`}
          >
            {hub.label}
          </button>
        ))}
      </div>
      <span className="wg-fallback-label">Edge-served in 5 global B2B regions</span>
    </div>
  );

  return (
    <section className="wg-section" id="global-3d-globe" ref={sectionRef}>
      <div className="container">
        <div className="wg-shell">
          <div className="wg-copy">
            <div className="wg-eyebrow">
              <span className="wg-dot" />
              Global B2B Edge Infrastructure
            </div>
            <h2 className="wg-title">
              Built to Convert B2B Buyers Across Every Major Market
            </h2>
            <p className="wg-desc">
              Your Next.js platform ships pre-rendered HTML from global edge nodes with clean JSON-LD schema, sub-1.2s load times, and full GitHub repository ownership—serving founders across the US, UK, Canada, GCC, and Australia.
            </p>

            <div className="wg-hubs" role="group" aria-label="Target B2B markets">
              {MARKET_HUBS.map((hub) => (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setSelectedHub(hub)}
                  className={`wg-hub-pill ${selectedHub.id === hub.id ? 'wg-hub-pill--active' : ''}`}
                >
                  {hub.label}
                </button>
              ))}
            </div>

            <div className="wg-stats">
              <div>
                <span className="wg-stat-val">&lt; 1.2s</span>
                <span className="wg-stat-lbl">Global Edge TTFB</span>
              </div>
              <div>
                <span className="wg-stat-val">100%</span>
                <span className="wg-stat-lbl">GitHub Code IP</span>
              </div>
              <div>
                <span className="wg-stat-val">5 Regions</span>
                <span className="wg-stat-lbl">US · UK · CA · GCC · AU</span>
              </div>
            </div>

            <div>
              <Link href="/free-audit" className="btn btn--primary">
                Claim Free 4-Point Audit →
              </Link>
            </div>
          </div>

          <div className="wg-canvas-wrap">
            {shouldLoadGlobe && webglReady ? (
              <GlobeErrorBoundary fallback={staticFallback}>
                <WorldGlobe3DCanvas activeHub={selectedHub} />
                <span className="wg-hint">Drag 3D globe to rotate · Hover &amp; inspect</span>
              </GlobeErrorBoundary>
            ) : (
              staticFallback
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
