import type { Metadata } from 'next';
import { localBusinessSchema, breadcrumbSchema } from '../../data/schema';

const contactBreadcrumb = breadcrumbSchema([
  { name: 'Home',    url: 'https://jacobslawncaredoctors.com/' },
  { name: 'Contact', url: 'https://jacobslawncaredoctors.com/contact' },
]);
import ContactPage from '../../views/ContactPage';

export const metadata: Metadata = {
  title: 'Contact Us - Free Estimate',
  description:
    'Contact Jacobs Lawncare Doctors for a free estimate. Serving Newport News, Hampton and Yorktown, VA.',
  keywords: ['contact lawn care Newport News', 'lawn care quote', 'free lawn care estimate'],
  openGraph: {
    title: "Contact Us - Free Estimate | Jacobs Lawncare Doctors",
    description: 'Contact Jacobs Lawncare Doctors for a free estimate. Serving Newport News, Hampton and Yorktown, VA.',
    url: 'https://jacobslawncaredoctors.com/contact',
    images: [{ url: 'https://jacobslawncaredoctors.com/images/hero_lawn_house.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Contact Us - Free Estimate | Jacobs Lawncare Doctors",
    description: 'Get a free lawn care estimate. Serving Newport News, Hampton and Yorktown, VA. Call 757-298-6757.',
  },
  alternates: { canonical: 'https://jacobslawncaredoctors.com/contact' },
};

export default function Contact() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactBreadcrumb) }}
      />
      <ContactPage />
    </>
  );
}
