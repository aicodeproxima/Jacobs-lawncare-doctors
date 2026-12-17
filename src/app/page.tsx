import type { Metadata } from 'next';
import { localBusinessSchema, faqSchema, webSiteSchema } from '../data/schema';
import HomePage from '../views/HomePage';

export const metadata: Metadata = {
  title: 'Professional Lawn Care & Landscaping Services',
  description:
    "Jacobs Lawncare Doctors provides premium lawn care, landscaping, and hardscaping services in Newport News, VA. Free estimates. Licensed & insured.",
  keywords: ['lawn care Newport News', 'landscaping Virginia', 'lawn mowing', 'hardscaping', 'yard maintenance', 'lawn services'],
  openGraph: {
    title: "Jacobs Lawncare Doctors | Professional Lawn Care & Landscaping",
    description: 'Premium lawn care, landscaping, and hardscaping services in Newport News, VA. Free estimates. Licensed & insured.',
    url: 'https://jacobslawncaredoctors.com/',
    images: [{ url: 'https://jacobslawncaredoctors.com/images/hero_lawn_house.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Jacobs Lawncare Doctors | Professional Lawn Care & Landscaping",
    description: 'Premium lawn care, landscaping, and hardscaping services in Newport News, VA.',
  },
  alternates: { canonical: 'https://jacobslawncaredoctors.com/' },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
      <HomePage />
    </>
  );
}
