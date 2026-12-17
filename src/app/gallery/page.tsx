import type { Metadata } from 'next';
import { localBusinessSchema, breadcrumbSchema } from '../../data/schema';

const galleryBreadcrumb = breadcrumbSchema([
  { name: 'Home',    url: 'https://jacobslawncaredoctors.com/' },
  { name: 'Gallery', url: 'https://jacobslawncaredoctors.com/gallery' },
]);
import GalleryPage from '../../views/GalleryPage';

export const metadata: Metadata = {
  title: 'Gallery - Our Lawn Care Work',
  description:
    'View our portfolio of lawn care, landscaping, and hardscaping projects in Newport News, VA. See the quality work from Jacobs Lawncare Doctors.',
  keywords: ['lawn care gallery', 'landscaping portfolio', 'Newport News lawn services', 'yard work photos'],
  openGraph: {
    title: "Gallery - Our Work | Jacobs Lawncare Doctors",
    description: 'View our portfolio of lawn care, landscaping, and hardscaping projects in Newport News, VA.',
    url: 'https://jacobslawncaredoctors.com/gallery',
    images: [{ url: 'https://jacobslawncaredoctors.com/images/lawn_trees_wide.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Gallery - Our Work | Jacobs Lawncare Doctors",
    description: 'View our portfolio of lawn care, landscaping, and hardscaping projects in Newport News, VA.',
  },
  alternates: { canonical: 'https://jacobslawncaredoctors.com/gallery' },
};

export default function Gallery() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryBreadcrumb) }}
      />
      <GalleryPage />
    </>
  );
}
