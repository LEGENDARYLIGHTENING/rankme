import CaseStudies from '../../src/views/CaseStudies';
import { constructMetadata } from '../../src/components/Seo';
import JsonLd, { buildBreadcrumbSchema } from '../../src/components/JsonLd';

export const metadata = constructMetadata({
  title: 'B2B Web Architecture & Client Case Studies | Rankur',
  description:
    'Case studies of Wafa Educational & Charitable Trust (WordPress to Next.js 16 rebuild) and TechoMails (Next.js home tech directory with 100 structured guides).',
  canonical: '/case-studies',
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'Case Studies', path: '/case-studies' },
]);

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <CaseStudies />
    </>
  );
}
