import type { Metadata } from 'next';
import ServicePageLayout from '../../../components/services/ServicePageLayout';
import { getServiceBySlug } from '../../../data/services';

const service = getServiceBySlug('property-cleanup')!;

export const metadata: Metadata = {
  title: service.seoTitle,
  description: service.seoDescription,
  keywords: service.targetKeywords,
  alternates: { canonical: `https://jacobslawncaredoctors.com/services/${service.slug}` },
  openGraph: {
    title: service.seoTitle,
    description: service.seoDescription,
    url: `https://jacobslawncaredoctors.com/services/${service.slug}`,
    type: 'website',
    images: [{ url: service.tileImage.startsWith('http') ? service.tileImage : `https://jacobslawncaredoctors.com${service.tileImage}`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: service.seoTitle, description: service.seoDescription },
};

export default function Page() {
  return <ServicePageLayout service={service} />;
}
