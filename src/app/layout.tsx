import type { Metadata, Viewport } from 'next';
import ConditionalChrome from '../components/ConditionalChrome';
import ScrollReveal from '../components/ScrollReveal';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#0B3A2E',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://jacobslawncaredoctors.com'),
  title: {
    default: "Jacobs Lawncare Doctors | Professional Lawn Care & Landscaping | Newport News, VA",
    template: "%s | Jacobs Lawncare Doctors",
  },
  description:
    "Jacobs Lawncare Doctors provides premium lawn care, landscaping, and hardscaping services in Newport News, VA. Free estimates. Licensed & insured. Call 757-298-6757.",
  keywords: [
    'lawn care Newport News',
    'landscaping Virginia',
    'lawn mowing',
    'yard maintenance',
    'hardscaping',
    'lawn services',
    'property cleanup',
    'snow removal',
  ],
  authors: [{ name: "Jacobs Lawncare Doctors" }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    siteName: "Jacobs Lawncare Doctors",
    locale: 'en_US',
    url: 'https://jacobslawncaredoctors.com',
    images: [
      {
        url: 'https://jacobslawncaredoctors.com/images/hero_lawn_house.jpg',
        width: 1200,
        height: 630,
        alt: "Jacobs Lawncare Doctors - Professional Lawn Care Newport News VA",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://jacobslawncaredoctors.com/images/hero_lawn_house.jpg'],
  },
  verification: {
    google: 'CKKtOC6nWbhllKyXvxqPfWMc-DXaISI11R3E_1FqH1k',
  },
  other: {
    'geo.region': 'US-VA',
    'geo.placename': 'Newport News',
    'geo.position': '37.0871;-76.4730',
    ICBM: '37.0871, -76.4730',
  },
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* Skip to main content */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4
                     bg-gold text-forest px-4 py-2 rounded-lg z-[200] font-semibold"
        >
          Skip to main content
        </a>

        <ScrollReveal />
        <ConditionalChrome>{children}</ConditionalChrome>
      </body>
    </html>
  );
}
