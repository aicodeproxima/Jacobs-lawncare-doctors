import type { Metadata } from 'next';
import BookingClient from './BookingClient';

export const metadata: Metadata = {
  title: 'Book a Service · Jacob\'s Lawncare Doctors',
  description: 'Book lawn mowing, landscaping, hardscaping, lawn care, property cleanup, or snow removal in Newport News, Hampton, and Yorktown, VA. Pick a date and we\'ll confirm.',
  alternates: { canonical: 'https://jacobslawncaredoctors.com/book' },
  openGraph: {
    title: 'Book a Service · Jacob\'s Lawncare Doctors',
    description: 'Pick a date for your lawn care service. Fast confirmation, free estimates.',
    url: 'https://jacobslawncaredoctors.com/book',
    type: 'website',
  },
};

export default function BookPage() {
  return <BookingClient />;
}
