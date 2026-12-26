import Home from '../src/views/Home';
import { constructMetadata } from '../src/components/Seo';

export const metadata = constructMetadata({
  title: 'B2B Web Design Agency & Next.js Development | Rankur',
  description:
    'Founder-led B2B web design agency building fast Next.js websites, technical SEO, and AI search visibility with 100% code ownership and zero retainers.',
  canonical: 'https://rankursite.com',
});

export default function Page() {
  return <Home />;
}
