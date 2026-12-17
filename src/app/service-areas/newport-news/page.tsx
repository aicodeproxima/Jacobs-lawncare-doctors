import type { Metadata } from 'next';
import CityPageLayout from '../../../components/services/CityPageLayout';
import { getCityBySlug } from '../../../data/cities';

const city = getCityBySlug('newport-news')!;

export const metadata: Metadata = {
  title: city.seoTitle,
  description: city.seoDescription,
  keywords: city.targetKeywords,
  alternates: { canonical: `https://jacobslawncaredoctors.com/service-areas/${city.slug}` },
  openGraph: {
    title: city.seoTitle,
    description: city.seoDescription,
    url: `https://jacobslawncaredoctors.com/service-areas/${city.slug}`,
    type: 'website',
    images: [{ url: `https://jacobslawncaredoctors.com${city.tileImage}`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: city.seoTitle, description: city.seoDescription },
};

export default function Page() {
  return <CityPageLayout city={city} />;
}
