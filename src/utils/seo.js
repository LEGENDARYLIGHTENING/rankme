export function fitSeoTitle(rawTitle, seoTitle = null, maxLen = 60) {
  if (typeof seoTitle === 'number') {
    maxLen = seoTitle;
    seoTitle = null;
  }
  const source = seoTitle && String(seoTitle).trim() ? seoTitle : rawTitle;
  let t = String(source || '').replace(/\s+/g, ' ').trim();
  // Strip any and all trailing "| Rankur" occurrences to avoid double branding
  while (/\s*\|\s*Rankur\s*$/i.test(t)) {
    t = t.replace(/\s*\|\s*Rankur\s*$/i, '').trim();
  }
  const brand = ' | Rankur';
  if (`${t}${brand}`.length <= maxLen) {
    return `${t}${brand}`;
  }
  // Drop the suffix before touching the title itself; never auto-trim mid-phrase
  return t;
}

export function fitSeoDescription(rawDesc, maxLen = 155) {
  const d = String(rawDesc || '').replace(/\.{3}$/, '').replace(/\u2026$/, '').replace(/\s+/g, ' ').trim();
  if (d.length <= maxLen) return d;
  // Prefer clean sentence boundary if >= 85 chars survive
  const slice = d.slice(0, maxLen);
  const lastPeriod = slice.lastIndexOf('. ');
  if (lastPeriod >= 85) {
    return slice.slice(0, lastPeriod + 1).trim();
  }
  const lastSpace = slice.lastIndexOf(' ');
  const trimmed = lastSpace > 80 ? slice.slice(0, lastSpace) : slice;
  return trimmed.replace(/[\s,;:\-]+$/, '').trim();
}

export function constructMetadata({
  title = 'B2B Web Development, Technical SEO & GEO | Rankur',
  seoTitle = null,
  description = 'Custom Next.js web platforms, technical SEO, and generative engine optimization for B2B and mission-driven organisations. 100% source code ownership.',
  canonical = 'https://rankursite.com',
  image = 'https://rankursite.com/og-image.jpg',
  imageWidth = 1200,
  imageHeight = 630,
  imageAlt,
  type = 'website',
  noIndex = false,
  robotsFollow = true,
  alternatesLanguages,
} = {}) {
  const cleanPath = canonical === '/' ? '' : canonical;
  const fullCanonical = canonical.startsWith('http')
    ? canonical
    : `https://rankursite.com${cleanPath.startsWith('/') || cleanPath === '' ? cleanPath : `/${cleanPath}`}`;

  const fullImage = image.startsWith('http')
    ? image
    : `https://rankursite.com${image.startsWith('/') ? image : `/${image}`}`;

  const finalTitle = fitSeoTitle(title, seoTitle, 60);
  const finalDesc = fitSeoDescription(description, 155);
  const finalAlt = (imageAlt || finalTitle).trim();

  const alternates = {
    canonical: fullCanonical,
  };
  if (alternatesLanguages) {
    alternates.languages = alternatesLanguages;
  }

  return {
    title: finalTitle,
    description: finalDesc,
    alternates,
    robots: noIndex
      ? { index: false, follow: robotsFollow }
      : { index: true, follow: true },
    openGraph: {
      title: finalTitle,
      description: finalDesc,
      url: fullCanonical,
      siteName: 'Rankur',
      locale: 'en_US',
      type,
      images: [
        {
          url: fullImage,
          width: imageWidth,
          height: imageHeight,
          alt: finalAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: finalTitle,
      description: finalDesc,
      creator: '@Rankursiteoffic',
      images: [fullImage],
    },
  };
}
