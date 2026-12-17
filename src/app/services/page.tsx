import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, ArrowRight, MapPin } from 'lucide-react';
import FixedBackground from '../../components/services/FixedBackground';
import Breadcrumb from '../../components/services/Breadcrumb';
import TrustBadges from '../../components/services/TrustBadges';
import Mascot from '../../components/Mascot';
import { SERVICES } from '../../data/services';
import {
  localBusinessSchema, breadcrumbSchema,
} from '../../data/schema';

const BASE_URL = 'https://jacobslawncaredoctors.com';

export const metadata: Metadata = {
  title: "Lawn Care Services in Newport News, VA | Jacobs Lawncare Doctors",
  description: "Full-service lawn care, landscaping, hardscaping, sod, and snow removal in Newport News, Hampton, and Yorktown, VA. Free estimates. Licensed & insured. Call 757-298-6757.",
  alternates: { canonical: `${BASE_URL}/services` },
  openGraph: {
    title: "Our Services | Jacobs Lawncare Doctors",
    description: 'Every service we offer across Newport News, Hampton, and Yorktown — lawn mowing, landscaping, hardscaping, lawn care, sod, property cleanup, snow removal.',
    url: `${BASE_URL}/services`,
    type: 'website',
  },
};

export default function ServicesHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
          { name: 'Home',     url: BASE_URL },
          { name: 'Services', url: `${BASE_URL}/services` },
        ])) }}
      />

      <FixedBackground image="/images/hero_lawn_house.jpg" />

      <main id="main-content" className="relative z-10">
        <section className="pt-28 sm:pt-32 pb-12 sm:pb-16 lg:pt-40 lg:pb-20 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <Breadcrumb items={[
            { name: 'Home',     url: '/' },
            { name: 'Services', url: '/services' },
          ]} />

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-cream font-bold mb-4 leading-tight">
            Our <span className="text-gold">Services</span>
          </h1>
          <p className="text-cream/90 text-base sm:text-xl max-w-3xl mb-6">
            Full-service lawn care, landscaping, and outdoor property work across Newport News,
            Hampton, and Yorktown. Licensed, insured, locally owned for over 15 years.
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

        <section className="pb-16 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="tile-glow group bg-cream/95 backdrop-blur-md rounded-3xl p-6 shadow-2xl"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <Mascot variant={s.mascot} size="sm" />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-serif text-2xl text-forest font-bold mb-1 group-hover:text-gold-dark transition-colors">
                      {s.title}
                    </h2>
                    <p className="text-forest/70 text-sm leading-relaxed">{s.valueProp}</p>
                  </div>
                </div>
                <span className="text-gold-dark text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  View {s.title.toLowerCase()} page <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="pb-20 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <div className="bg-gold/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-12 text-center shadow-2xl">
            <MapPin className="w-10 h-10 text-forest mx-auto mb-3" aria-hidden="true" />
            <h2 className="font-serif text-3xl sm:text-4xl text-forest font-bold mb-3">
              Service Areas Across Hampton Roads
            </h2>
            <p className="text-forest/80 mb-6 max-w-2xl mx-auto">
              We service Newport News, Hampton, and Yorktown. Click through to see local specifics for your area.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/service-areas/newport-news" className="bg-forest hover:bg-forest-dark text-cream font-semibold px-5 py-2 rounded-full transition-colors">
                Newport News
              </Link>
              <Link href="/service-areas/hampton" className="bg-forest hover:bg-forest-dark text-cream font-semibold px-5 py-2 rounded-full transition-colors">
                Hampton
              </Link>
              <Link href="/service-areas/yorktown" className="bg-forest hover:bg-forest-dark text-cream font-semibold px-5 py-2 rounded-full transition-colors">
                Yorktown
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
