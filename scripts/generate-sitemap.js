import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const BASE_URL = 'https://rankursite.com';
const STATIC_FALLBACK_DATE = '2026-11-28';

const INDEXABLE_COUNTRY_SLUGS = new Set([
  'usa',
  'uk',
  'canada',
  'australia',
  'uae',
  'saudi-arabia',
]);

// Committed static lastmod map (safe on Vercel shallow clones where prebuild runs)
// Update a route's date here only when its page content/UI materially changes.
const CORE_ROUTE_LASTMOD = {
  '/': '2026-12-07',
  '/services': '2026-12-07',
  '/services/nextjs-development': '2026-12-18',
  '/services/webflow-wordpress-to-nextjs-migration': '2026-12-18',
  '/services/generative-engine-optimization': '2026-12-18',
  '/case-studies': '2026-12-07',
  '/about': '2026-12-07',
  '/locations': '2026-11-10',
  '/philosophy': '2026-11-28',
  '/certifications': '2026-11-28',
  '/process': '2026-11-28',
  '/blog': '2026-11-28',
  '/free-audit': '2026-12-07',
  '/contact': '2026-11-28',
  '/saas-websites': '2026-11-28',
  '/privacy': '2026-11-19',
  '/terms': '2026-11-19',
};

const COUNTRY_LASTMOD = '2026-11-28';

const coreRoutes = Object.keys(CORE_ROUTE_LASTMOD);

const getValidDate = (dateString) => {
  if (!dateString) return STATIC_FALLBACK_DATE;
  if (/^\d{4}-\d{2}-\d{2}/.test(dateString)) return dateString.slice(0, 10);
  const parsed = Date.parse(dateString);
  if (isNaN(parsed)) return STATIC_FALLBACK_DATE;
  return new Date(parsed).toISOString().split('T')[0];
};

function generateXml(urls) {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  for (const item of urls) {
    xml += `  <url>\n    <loc>${item.url}</loc>\n`;
    if (item.lastModified) xml += `    <lastmod>${item.lastModified}</lastmod>\n`;
    if (item.changeFrequency) xml += `    <changefreq>${item.changeFrequency}</changefreq>\n`;
    if (item.priority) xml += `    <priority>${item.priority}</priority>\n`;
    xml += `  </url>\n`;
  }
  xml += `</urlset>`;
  return xml;
}

function generateIndexXml(sitemaps) {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  for (const sitemapUrl of sitemaps) {
    xml += `  <sitemap>\n    <loc>${sitemapUrl}</loc>\n  </sitemap>\n`;
  }
  xml += `</sitemapindex>`;
  return xml;
}

async function generateSitemap() {
  console.log('--- Generating Clean, High-Authority Google Sitemaps with Full Legacy Compatibility ---');

  const publicDir = path.resolve(__dirname, '../public');
  const sitemapDir = path.join(publicDir, 'sitemap');

  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  if (!fs.existsSync(sitemapDir)) {
    fs.mkdirSync(sitemapDir, { recursive: true });
  }

  let allValidUrls = [];

  // 1. Generate Core Pages Sitemap (committed static lastmod per route)
  const coreUrls = coreRoutes.map(route => {
    const fullUrl = `${BASE_URL}${route === '/' ? '' : route}`;
    allValidUrls.push(fullUrl);
    return {
      url: fullUrl,
      lastModified: CORE_ROUTE_LASTMOD[route] || STATIC_FALLBACK_DATE,
      changeFrequency: route === '/' ? 'weekly' : 'monthly',
      priority: route === '/' ? '1.0' : '0.9'
    };
  });
  fs.writeFileSync(path.join(sitemapDir, 'core.xml'), generateXml(coreUrls));
  console.log(`✓ Generated sitemap/core.xml (${coreUrls.length} URLs)`);

  // 2. Generate Authoritative Country Silos Sitemap (only indexed active hubs)
  let countryUrls = [];
  const countriesPath = path.resolve(__dirname, '../countries.json');
  const countryLastMod = COUNTRY_LASTMOD;
  let countriesList = [];
  try {
    if (fs.existsSync(countriesPath)) {
      const allCountries = JSON.parse(fs.readFileSync(countriesPath, 'utf-8'));
      countriesList = allCountries.filter(c => INDEXABLE_COUNTRY_SLUGS.has(c.slug));
      countryUrls = countriesList.map(c => {
        const fullUrl = `${BASE_URL}/${c.slug}`;
        allValidUrls.push(fullUrl);
        return {
          url: fullUrl,
          lastModified: countryLastMod,
          changeFrequency: 'weekly',
          priority: '0.85'
        };
      });
    }
  } catch (err) {
    console.warn('Could not read countries.json:', err.message);
  }
  fs.writeFileSync(path.join(sitemapDir, 'countries.xml'), generateXml(countryUrls));
  console.log(`✓ Generated sitemap/countries.xml (${countryUrls.length} Country Silos)`);

  // 3. Generate Individual Country Sitemaps (Resolves GSC 404/Error for uk.xml, usa.xml, etc.)
  for (const c of countriesList) {
    const cUrl = `${BASE_URL}/${c.slug}`;
    const singleCountryXml = generateXml([
      {
        url: cUrl,
        lastModified: countryLastMod,
        changeFrequency: 'weekly',
        priority: '0.85'
      }
    ]);
    fs.writeFileSync(path.join(sitemapDir, `${c.slug}.xml`), singleCountryXml);
  }
  console.log(`✓ Generated ${countriesList.length} individual country sitemaps (uk.xml, usa.xml, etc.)`);

  // 4. Generate Canonical Blogs Sitemap (Authoritative KEEP articles only; categories remain live & linked)
  let blogUrls = [];
  let categoryUrls = [];
  try {
    const dataPath = path.resolve(__dirname, '../src/data/blogs-index.json');
    if (fs.existsSync(dataPath)) {
      const blogIndex = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

      // Read triage data to only include authoritative keep posts in sitemap
      let keepSlugsSet = null;
      try {
        const triagePath = path.resolve(__dirname, '../src/data/blog-triage.json');
        if (fs.existsSync(triagePath)) {
          const triageData = JSON.parse(fs.readFileSync(triagePath, 'utf-8'));
          if (Array.isArray(triageData.keepSlugs)) {
            keepSlugsSet = new Set(triageData.keepSlugs);
          }
        }
      } catch (err) {
        console.warn('Could not read blog-triage.json:', err.message);
      }

      const curatedPosts = blogIndex.filter(post => post.slug && (!keepSlugsSet || keepSlugsSet.has(post.slug)));

      curatedPosts.forEach(post => {
        const fullUrl = `${BASE_URL}/blog/${post.slug}`;
        allValidUrls.push(fullUrl);
        blogUrls.push({
          url: fullUrl,
          lastModified: getValidDate(post.dateModified || post.datePublished || post.date),
          changeFrequency: 'monthly',
          priority: '0.80'
        });
      });

      // Category archives are index:true in app/blog/category/[category]/page.jsx
      // whenever they hold >= 3 curated posts, so the indexable ones belong in a
      // sitemap. Mirror that component's threshold exactly.
      const CATEGORY_INDEX_THRESHOLD = 3;
      const categoryMap = new Map();
      for (const post of curatedPosts) {
        if (!post.categorySlug || !post.tag) continue;
        if (!categoryMap.has(post.categorySlug)) {
          categoryMap.set(post.categorySlug, { slug: post.categorySlug, count: 0, lastModified: null });
        }
        const entry = categoryMap.get(post.categorySlug);
        entry.count += 1;
        const postDate = getValidDate(post.dateModified || post.datePublished || post.date);
        if (!entry.lastModified || postDate > entry.lastModified) {
          entry.lastModified = postDate;
        }
      }
      for (const entry of categoryMap.values()) {
        if (entry.count < CATEGORY_INDEX_THRESHOLD) continue;
        const fullUrl = `${BASE_URL}/blog/category/${entry.slug}`;
        allValidUrls.push(fullUrl);
        categoryUrls.push({
          url: fullUrl,
          lastModified: entry.lastModified || STATIC_FALLBACK_DATE,
          changeFrequency: 'weekly',
          priority: '0.70'
        });
      }
    }
  } catch (error) {
    console.warn('Could not read blog index for sitemap generation:', error.message);
  }
  fs.writeFileSync(path.join(sitemapDir, 'blogs.xml'), generateXml(blogUrls));
  console.log(`✓ Generated sitemap/blogs.xml (${blogUrls.length} Canonical Blog URLs)`);

  categoryUrls.sort((x, y) => x.url.localeCompare(y.url));
  fs.writeFileSync(path.join(sitemapDir, 'categories.xml'), generateXml(categoryUrls));
  console.log(`✓ Generated sitemap/categories.xml (${categoryUrls.length} Indexable Category Archives)`);

  // 5. Generate Master Root Sitemap Index
  const masterSitemaps = [
    `${BASE_URL}/sitemap/core.xml`,
    `${BASE_URL}/sitemap/countries.xml`,
    `${BASE_URL}/sitemap/blogs.xml`,
    `${BASE_URL}/sitemap/categories.xml`
  ];
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), generateIndexXml(masterSitemaps));
  console.log(`✓ Generated master public/sitemap.xml index pointing to 4 clean authoritative sitemaps`);

  // 6. Emit canonical URL count so page copy cites a generated figure instead of a
  // hardcoded one. This claim has gone stale three times; deriving it removes the trap.
  const statsPath = path.resolve(__dirname, '../src/data/sitemap-stats.json');
  fs.writeFileSync(
    statsPath,
    JSON.stringify({ canonicalUrlCount: allValidUrls.length }, null, 2) + '\n'
  );
  console.log(`✓ Generated src/data/sitemap-stats.json (canonicalUrlCount: ${allValidUrls.length})`);

  // 6. Update public/urls.txt with verified indexable URLs
  fs.writeFileSync(path.join(publicDir, 'urls.txt'), allValidUrls.join('\n') + '\n');
  console.log(`✓ Updated public/urls.txt with ${allValidUrls.length} valid canonical URLs`);

  console.log('--- Sitemap Generation Complete: High-authority sitemaps generated without crawl traps ---');
}

generateSitemap().catch(console.error);
