import Link from 'next/link';
import {
  Phone, ArrowRight, CheckCircle, Clock, Calendar, MapPin,
} from 'lucide-react';
import FixedBackground from './FixedBackground';
import Breadcrumb from './Breadcrumb';
import TrustBadges from './TrustBadges';
import ServiceFAQ from './ServiceFAQ';
import Mascot from '../Mascot';
import type { CityConfig } from '../../data/cities';
import { SERVICES } from '../../data/services';
import {
  localBusinessSchema, faqPageSchema, breadcrumbSchema,
} from '../../data/schema';

const BASE_URL = 'https://jacobslawncaredoctors.com';

interface Props {
  city: CityConfig;
}

export default function CityPageLayout({ city }: Props) {
  const cityUrl = `${BASE_URL}/service-areas/${city.slug}`;
  const lastUpdatedLabel = new Date(city.lastUpdated).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  const mapEmbed = `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d51090.5!2d${city.mapCenter.lng}!3d${city.mapCenter.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1700000000000`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(city.faqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
          { name: 'Home',          url: BASE_URL },
          { name: 'Service Areas', url: `${BASE_URL}/service-areas` },
          { name: city.fullName,   url: cityUrl },
        ])) }}
      />

      <FixedBackground image={city.tileImage} />

      <main id="main-content" className="relative z-10">

        {/* ─── HERO ─────────────────────────────────────────────── */}
        <section className="pt-28 sm:pt-32 pb-12 sm:pb-16 lg:pt-40 lg:pb-24 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <Breadcrumb items={[
            { name: 'Home',          url: '/' },
            { name: 'Service Areas', url: '/service-areas' },
            { name: city.fullName,   url: `/service-areas/${city.slug}` },
          ]} />

          <div className="flex flex-wrap items-center gap-4 text-xs text-cream/70 mb-4">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <time dateTime={city.lastUpdated}>Updated {lastUpdatedLabel}</time>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {city.readingTimeMinutes} min read
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-cream font-bold mb-4 leading-tight">
            {city.h1.split(city.name)[0]}
            <span className="text-gold">{city.name}</span>
            {city.h1.split(city.name)[1]}
          </h1>

          <p className="text-cream/90 text-base sm:text-xl max-w-3xl mb-6">
            {city.valueProp}
          </p>

          <TrustBadges yearsOfExperience={city.yearsOfExperience} city={city.name} />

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

        {/* ─── INTRO ────────────────────────────────────────────── */}
        <section className="py-12 sm:py-16 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <div className="bg-cream/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-12 shadow-2xl">
            <div className="max-w-3xl mx-auto">
              {city.introParagraphs.map((p, i) => (
                <p key={i} className="text-forest text-lg leading-relaxed mb-5 last:mb-0">{p}</p>
              ))}
            </div>

            <div className="max-w-3xl mx-auto mt-10 pt-10 border-t border-forest/10">
              <h2 className="font-serif text-3xl sm:text-4xl text-forest font-bold mb-6">
                About {city.name}
              </h2>
              {city.geographyParagraphs.map((p, i) => (
                <p key={i} className="text-forest/90 text-base sm:text-lg leading-relaxed mb-4 last:mb-0">{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SERVICES WE OFFER IN THIS CITY ───────────────────── */}
        <section className="py-12 sm:py-16 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream font-bold mb-3 text-center">
            Services We Offer in <span className="text-gold">{city.name}</span>
          </h2>
          <p className="text-cream/80 text-center max-w-2xl mx-auto mb-10">
            {city.servicesOfferedIntro}
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="lift-card group bg-cream/95 backdrop-blur-md rounded-2xl p-6 shadow-lg flex gap-4 items-center"
              >
                <div className="flex-shrink-0">
                  <Mascot variant={s.mascot} size="sm" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-xl text-forest font-bold mb-1 group-hover:text-gold-dark transition-colors">
                    {s.title} in {city.name}
                  </h3>
                  <span className="text-gold-dark text-sm font-semibold inline-flex items-center gap-1">
                    Learn more <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ─── NEIGHBORHOODS + MAP ──────────────────────────────── */}
        <section className="py-12 sm:py-16 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-cream/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
              <h2 className="font-serif text-3xl text-forest font-bold mb-4">
                <MapPin className="w-7 h-7 inline text-gold mr-2" aria-hidden="true" />
                {city.name} Neighborhoods We Serve
              </h2>
              <p className="text-forest/90 mb-6 leading-relaxed">
                We regularly service these {city.name} neighborhoods:
              </p>
              <ul className="grid grid-cols-2 gap-2">
                {city.neighborhoods.map((n) => (
                  <li key={n} className="flex items-center gap-2 text-forest/80 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden="true" /> {n}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl min-h-[280px] sm:min-h-[400px]">
              <iframe
                src={mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 280 }}
                className="w-full h-full min-h-[280px] sm:min-h-[400px]"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Jacobs Lawncare Doctors service area map — ${city.fullName}`}
              />
            </div>
          </div>
        </section>

        {/* ─── WHY THIS CITY ────────────────────────────────────── */}
        <section className="py-12 sm:py-16 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <div className="bg-gold/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-12 shadow-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl text-forest font-bold mb-8 text-center">
              Why {city.name} Homeowners Choose Us
            </h2>
            <div className="grid md:grid-cols-2 gap-5">
              {city.whyThisCity.map((item, i) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-forest flex-shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="font-bold text-forest text-base mb-1">{item.title}</h3>
                    <p className="text-forest/80 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FAQ ──────────────────────────────────────────────── */}
        <section className="py-12 sm:py-16 section-padding max-w-4xl mx-auto animate-on-scroll animate-slide-up">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream font-bold mb-3 text-center">
            {city.name} FAQ
          </h2>
          <p className="text-cream/80 text-center max-w-2xl mx-auto mb-10">
            Questions we hear from {city.name} homeowners.
          </p>
          <ServiceFAQ faqs={city.faqs} />
        </section>

        {/* ─── FINAL CTA ────────────────────────────────────────── */}
        <section className="py-16 sm:py-20 section-padding max-w-5xl mx-auto animate-on-scroll animate-slide-up">
          <div className="bg-gold rounded-3xl p-8 sm:p-10 lg:p-16 text-center shadow-2xl">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-forest font-bold mb-4 leading-tight">
              {city.finalCtaHeadline}
            </h2>
            <p className="text-forest/80 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
              Free, no-obligation estimates across {city.fullName} and the rest of Hampton Roads.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:+17572986757"
                className="cta-shimmer inline-flex items-center justify-center gap-2 bg-forest hover:bg-forest-dark text-cream font-bold px-6 sm:px-8 py-4 min-h-[48px] rounded-full transition-colors"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                Call 757-298-6757
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-cream hover:bg-cream/90 text-forest font-bold px-6 sm:px-8 py-4 min-h-[48px] rounded-full transition-colors"
              >
                Get a Free Quote
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
