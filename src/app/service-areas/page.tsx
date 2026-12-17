import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, ArrowRight, MapPin } from 'lucide-react';
import FixedBackground from '../../components/services/FixedBackground';
import Breadcrumb from '../../components/services/Breadcrumb';
import TrustBadges from '../../components/services/TrustBadges';
import { CITIES } from '../../data/cities';
import { localBusinessSchema, breadcrumbSchema } from '../../data/schema';

const BASE_URL = 'https://jacobslawncaredoctors.com';

export const metadata: Metadata = {
  title: "Service Areas | Newport News, Hampton, Yorktown, VA | Jacobs Lawncare Doctors",
  description: 'Lawn care, landscaping, and hardscaping services across Newport News, Hampton, and Yorktown, VA. Locally owned for 15+ years. Call 757-298-6757.',
  alternates: { canonical: `${BASE_URL}/service-areas` },
  openGraph: {
    title: 'Service Areas | Jacob\'s Lawncare Doctors',
    description: 'We service Newport News, Hampton, and Yorktown. Find the page for your area.',
    url: `${BASE_URL}/service-areas`,
    type: 'website',
  },
};

export default function ServiceAreasHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
          { name: 'Home',          url: BASE_URL },
          { name: 'Service Areas', url: `${BASE_URL}/service-areas` },
        ])) }}
      />

      <FixedBackground image="/images/hero_lawn_house.jpg" />

      <main id="main-content" className="relative z-10">
        <section className="pt-28 sm:pt-32 pb-12 sm:pb-16 lg:pt-40 lg:pb-20 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <Breadcrumb items={[
            { name: 'Home',          url: '/' },
            { name: 'Service Areas', url: '/service-areas' },
          ]} />

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-cream font-bold mb-4 leading-tight">
            Service <span className="text-gold">Areas</span>
          </h1>
          <p className="text-cream/90 text-base sm:text-xl max-w-3xl mb-6">
            We serve homeowners across the Hampton Roads Peninsula — Newport News, Hampton, and Yorktown. Click the city closest to you for local specifics, neighborhoods we cover, and answers to common area-specific questions.
          </p>
          <TrustBadges yearsOfExperience={15} />

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <a
              href="tel:+17572986757"
              className="cta-shimmer inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-forest font-bold px-6 py-3 min-h-[48px] rounded-full transition-colors"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              757-298-6757
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-cream/10 hover:bg-cream/20 backdrop-blur-sm border-2 border-cream/40 text-cream font-bold px-6 py-3 min-h-[48px] rounded-full transition-colors"
            >
              Get a Free Quote
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="pb-20 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <div className="grid md:grid-cols-3 gap-6">
            {CITIES.map((c) => (
              <Link
                key={c.slug}
                href={`/service-areas/${c.slug}`}
                className="tile-glow group bg-cream/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-2xl"
              >
                <MapPin className="w-10 h-10 text-gold mb-4" aria-hidden="true" />
                <h2 className="font-serif text-3xl text-forest font-bold mb-2 group-hover:text-gold-dark transition-colors">
                  {c.name}
                </h2>
                <p className="text-forest/70 text-sm leading-relaxed mb-4">{c.valueProp}</p>
                <div className="text-xs text-forest/60 mb-4">
                  <strong>Neighborhoods:</strong> {c.neighborhoods.slice(0, 4).join(', ')}&hellip;
                </div>
                <span className="text-gold-dark text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  View {c.name} page <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
