'use client';

import { useEffect } from 'react';
import Script from 'next/script';

const GA_MEASUREMENT_ID = 'G-L49CTLKWYS';

export default function ConsentBanner() {
  useEffect(() => {
    const handleAuditClick = (e) => {
      const link = e.target?.closest?.('a[href="/free-audit"]');
      if (link && typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'audit_cta_click', {
          link_text: (link.textContent || '').trim(),
          source_path: window.location.pathname,
        });
      }
    };
    document.addEventListener('click', handleAuditClick);
    return () => document.removeEventListener('click', handleAuditClick);
  }, []);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="rankur-ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}

