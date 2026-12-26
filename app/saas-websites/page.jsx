import NichePage from '../../src/views/NichePage';
import { nicheData } from '../../src/data/nicheData';
import { constructMetadata } from '../../src/components/Seo';
import JsonLd, { buildBreadcrumbSchema } from '../../src/components/JsonLd';

export const metadata = constructMetadata({
  title: 'SaaS Web Design Agency for B2B Growth & Demos | Rankur',
  description:
    'SaaS web design agency building custom Next.js marketing sites for clear positioning, faster loads, higher demo conversion, and 100% code ownership.',
  canonical: '/saas-websites',
});

const saasServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'SaaS Web Design Agency — B2B Next.js Websites & SEO',
  provider: { '@id': 'https://rankursite.com/#organization' },
  url: 'https://rankursite.com/saas-websites',
  serviceType: 'SaaS Web Design Agency, Custom Next.js Development, and Technical SEO',
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'SaaS Websites', path: '/saas-websites' },
]);

export default function Page() {
  return (
    <>
      <JsonLd data={saasServiceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <NichePage {...nicheData.saas.props} />
    </>
  );
}
