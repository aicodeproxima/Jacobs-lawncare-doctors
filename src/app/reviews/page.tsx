import type { Metadata } from 'next';
import { localBusinessSchema, breadcrumbSchema } from '../../data/schema';
import ReviewsPage from '../../views/ReviewsPage';

export const metadata: Metadata = {
  title: 'Customer Reviews - 5 Stars on Google',
  description:
    "Read real Google reviews for Jacobs Lawncare Doctors. Rated 5.0 stars by customers in Newport News, Hampton, and Yorktown, VA.",
  keywords: ['jacobs lawn care reviews', 'lawn care Newport News reviews', 'landscaping reviews Virginia'],
  openGraph: {
    title: "Customer Reviews | Jacobs Lawncare Doctors",
    description: "Rated 5.0 stars on Google. Read real reviews from customers in Newport News, Hampton, and Yorktown, VA.",
    url: 'https://jacobslawncaredoctors.com/reviews',
    images: [{ url: 'https://jacobslawncaredoctors.com/images/hero_lawn_house.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Customer Reviews | Jacobs Lawncare Doctors",
    description: "Rated 5.0 stars on Google. Read real reviews from customers in Newport News, VA.",
  },
  alternates: { canonical: 'https://jacobslawncaredoctors.com/reviews' },
};

const reviewsBreadcrumb = breadcrumbSchema([
  { name: 'Home',    url: 'https://jacobslawncaredoctors.com/' },
  { name: 'Reviews', url: 'https://jacobslawncaredoctors.com/reviews' },
]);

export default function Reviews() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewsBreadcrumb) }}
      />
      <ReviewsPage />
    </>
  );
}
