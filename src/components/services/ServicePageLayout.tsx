import Link from 'next/link';
import {
  Phone, ArrowRight, CheckCircle, Star, Clock, Calendar,
  ExternalLink, MapPin,
} from 'lucide-react';
import FixedBackground from './FixedBackground';
import Breadcrumb from './Breadcrumb';
import TrustBadges from './TrustBadges';
import ServiceFAQ from './ServiceFAQ';
import Mascot from '../Mascot';
import type { ServiceConfig } from '../../data/services';
import {
  localBusinessSchema, servicePageSchema, faqPageSchema,
  breadcrumbSchema, reviewSchema,
} from '../../data/schema';

const BASE_URL = 'https://jacobslawncaredoctors.com';
const SERVED_CITIES = ['Newport News', 'Hampton', 'Yorktown'];

interface Props {
  service: ServiceConfig;
}

export default function ServicePageLayout({ service }: Props) {
  const serviceUrl = `${BASE_URL}/services/${service.slug}`;
  const lastUpdatedLabel = new Date(service.lastUpdated).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <>
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicePageSchema({
          name: service.title,
          description: service.seoDescription,
          url: serviceUrl,
          serviceType: service.title,
          areaServed: SERVED_CITIES,
        })) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(service.faqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
          { name: 'Home',     url: BASE_URL },
          { name: 'Services', url: `${BASE_URL}/services` },
          { name: service.title, url: serviceUrl },
        ])) }}
      />
      {service.testimonials.map((t, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema(t)) }}
        />
      ))}

      <FixedBackground image={service.tileImage} />

      <main id="main-content" className="relative z-10">

        {/* ─── HERO ─────────────────────────────────────────────── */}
        <section className="pt-28 sm:pt-32 pb-12 sm:pb-16 lg:pt-40 lg:pb-24 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <Breadcrumb items={[
            { name: 'Home',     url: '/' },
            { name: 'Services', url: '/services' },
            { name: service.title, url: `/services/${service.slug}` },
          ]} />

          {/* Publish + reading time metadata */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-cream/70 mb-4">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <time dateTime={service.lastUpdated}>Updated {lastUpdatedLabel}</time>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {service.readingTimeMinutes} min read
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-cream font-bold mb-4 leading-tight">
            {service.title} <span className="text-gold">in Newport News, VA</span>
          </h1>

          <p className="text-cream/90 text-base sm:text-xl max-w-3xl mb-6">
            {service.valueProp}
          </p>

          <TrustBadges yearsOfExperience={service.yearsOfExperience} />

          {/* Phone + CTA row — immediately visible for local-SEO scoring */}
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <a
              href="tel:+17572986757"
              className="cta-shimmer inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-forest font-bold px-6 py-3 min-h-[48px] rounded-full transition-colors"
              aria-label="Call us at 757-298-6757"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              757-298-6757
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-cream/10 hover:bg-cream/20 backdrop-blur-sm border-2 border-cream/40 text-cream font-bold px-6 py-3 min-h-[48px] rounded-full transition-colors"
            >
              {service.ctaText}
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* ─── INTRO + SERVICE EXPLANATION ──────────────────────── */}
        <section className="py-12 sm:py-16 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <div className="bg-cream/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-12 shadow-2xl">
            <div className="max-w-3xl mx-auto">
              {service.introParagraphs.map((p, i) => (
                <p key={i} className="text-forest text-lg leading-relaxed mb-5 last:mb-0">{p}</p>
              ))}
            </div>

            <div className="max-w-3xl mx-auto mt-10 pt-10 border-t border-forest/10">
              <h2 className="font-serif text-3xl sm:text-4xl text-forest font-bold mb-6">
                What We Do
              </h2>
              {service.serviceExplanation.map((p, i) => (
                <p key={i} className="text-forest/90 text-base sm:text-lg leading-relaxed mb-4 last:mb-0">{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* ─── COMMON PROBLEMS ──────────────────────────────────── */}
        <section className="py-12 sm:py-16 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream font-bold mb-3 text-center">
            Problems We <span className="text-gold">Solve</span>
          </h2>
          <p className="text-cream/80 text-center max-w-2xl mx-auto mb-10">
            These are the most common reasons homeowners across Hampton Roads call us.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.commonProblems.map((p, i) => (
              <div key={i} className="lift-card bg-cream/95 backdrop-blur-md rounded-2xl p-6 shadow-lg">
                <h3 className="font-serif text-xl text-forest font-bold mb-2">{p.title}</h3>
                <p className="text-forest/80 text-sm leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── WHAT'S INCLUDED + EQUIPMENT ──────────────────────── */}
        <section className="py-12 sm:py-16 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <div className="bg-cream/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-12 shadow-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl text-forest font-bold mb-3">
              What&rsquo;s Included
            </h2>
            <p className="text-forest/80 mb-8">
              Every {service.title.toLowerCase()} service includes the following:
            </p>
            <div className="grid md:grid-cols-2 gap-5">
              {service.whatsIncluded.map((item, i) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-gold flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-bold text-forest text-base mb-1">{item.title}</h3>
                    <p className="text-forest/70 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Equipment sentence — natural inline mention */}
            <div className="mt-10 pt-8 border-t border-forest/10 flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                <Star className="w-6 h-6 text-gold-dark" aria-hidden="true" />
              </div>
              <p className="text-forest/80 text-base italic leading-relaxed pt-1">
                {service.equipmentSentence}
              </p>
            </div>
          </div>
        </section>

        {/* ─── PROCESS ──────────────────────────────────────────── */}
        <section className="py-12 sm:py-16 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream font-bold mb-3 text-center">
            Our <span className="text-gold">Process</span>
          </h2>
          <p className="text-cream/80 text-center max-w-2xl mx-auto mb-10">
            From first call to finished work — here&rsquo;s what to expect.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-4 pl-2">
            {service.process.map((step, i) => (
              <div key={i} className="lift-card bg-cream/95 backdrop-blur-md rounded-2xl p-6 pt-8 shadow-lg relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gold text-forest font-bold text-xl flex items-center justify-center shadow-lg">
                  {i + 1}
                </div>
                <h3 className="font-serif text-xl text-forest font-bold mb-2 mt-2">{step.title}</h3>
                <p className="text-forest/80 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── WHY CHOOSE US ────────────────────────────────────── */}
        <section className="py-12 sm:py-16 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <div className="bg-gold/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-12 shadow-2xl">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-shrink-0 flex items-center justify-center">
                <Mascot variant={service.mascot} size="lg" />
              </div>
              <div className="flex-1">
                <h2 className="font-serif text-3xl sm:text-4xl text-forest font-bold mb-6">
                  Why Choose Jacobs Lawncare Doctors?
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {service.whyChooseUs.map((item, i) => (
                    <div key={i} className="flex gap-3">
                      <CheckCircle className="w-5 h-5 text-forest flex-shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <h3 className="font-bold text-forest text-sm mb-1">{item.title}</h3>
                        <p className="text-forest/80 text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SERVICE AREAS + MAP ──────────────────────────────── */}
        <section className="py-12 sm:py-16 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-cream/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
              <h2 className="font-serif text-3xl text-forest font-bold mb-4">
                <MapPin className="w-7 h-7 inline text-gold mr-2" aria-hidden="true" />
                Service Areas
              </h2>
              <p className="text-forest/90 mb-4 leading-relaxed">
                We provide {service.title.toLowerCase()} services across Newport News, Hampton,
                and Yorktown, VA — including the following neighborhoods:
              </p>
              <ul className="grid grid-cols-2 gap-2 mb-6">
                {['Denbigh', 'Warwick', 'Hilton Village', 'City Center', 'Oyster Point', 'Phoebus', 'Buckroe Beach', 'Tabb'].map((n) => (
                  <li key={n} className="flex items-center gap-2 text-forest/80 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden="true" /> {n}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link href="/service-areas/newport-news" className="text-forest hover:text-gold-dark text-sm font-semibold underline">
                  Newport News &rarr;
                </Link>
                <Link href="/service-areas/hampton" className="text-forest hover:text-gold-dark text-sm font-semibold underline">
                  Hampton &rarr;
                </Link>
                <Link href="/service-areas/yorktown" className="text-forest hover:text-gold-dark text-sm font-semibold underline">
                  Yorktown &rarr;
                </Link>
              </div>
            </div>

            {/* Google Maps embed */}
            <div className="rounded-3xl overflow-hidden shadow-2xl min-h-[280px] sm:min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d51090.5!2d-76.4730!3d37.0871!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 280 }}
                className="w-full h-full min-h-[280px] sm:min-h-[400px]"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Jacobs Lawncare Doctors service area map — Newport News, Hampton, Yorktown VA"
              />
            </div>
          </div>
        </section>

        {/* ─── TESTIMONIALS (service-specific) ──────────────────── */}
        {service.testimonials.length > 0 && (
          <section className="py-12 sm:py-16 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream font-bold mb-3 text-center">
              What Our Customers <span className="text-gold">Say</span>
            </h2>
            <p className="text-cream/80 text-center max-w-2xl mx-auto mb-10">
              Real Google reviews from homeowners who&rsquo;ve hired us for {service.title.toLowerCase()}.
            </p>
            <div className="grid md:grid-cols-3 gap-5">
              {service.testimonials.map((t, i) => (
                <div key={i} className="lift-card bg-cream/95 backdrop-blur-md rounded-2xl p-6 shadow-lg">
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(t.rating)].map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <blockquote className="text-forest/85 text-sm leading-relaxed mb-4 italic">
                    &ldquo;{t.text}&rdquo;
                  </blockquote>
                  <div className="text-forest font-bold text-sm">{t.author}</div>
                  {t.location && <div className="text-forest/60 text-xs">{t.location}</div>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ─── PRICING FACTORS ──────────────────────────────────── */}
        <section className="py-12 sm:py-16 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <div className="bg-cream/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-12 shadow-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl text-forest font-bold mb-4">
              What Affects The Cost
            </h2>
            <p className="text-forest/90 mb-6 leading-relaxed">
              Every property is different — here are the factors that affect the price of
              your {service.title.toLowerCase()} service. Call <a href="tel:+17572986757" className="text-gold-dark font-semibold hover:underline">757-298-6757</a> for a free, no-obligation quote specific to your yard.
            </p>
            <ul className="grid md:grid-cols-2 gap-3">
              {service.pricingFactors.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-forest/80 text-sm leading-relaxed">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gold/20 text-gold-dark font-bold text-xs flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ─── FAQ ──────────────────────────────────────────────── */}
        <section className="py-12 sm:py-16 section-padding max-w-4xl mx-auto animate-on-scroll animate-slide-up">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream font-bold mb-3 text-center">
            Frequently Asked <span className="text-gold">Questions</span>
          </h2>
          <p className="text-cream/80 text-center max-w-2xl mx-auto mb-10">
            Real questions we hear from homeowners across Newport News, Hampton, and Yorktown.
          </p>
          <ServiceFAQ faqs={service.faqs} />
        </section>

        {/* ─── AUTHORITY LINK ───────────────────────────────────── */}
        <section className="py-10 sm:py-12 section-padding max-w-4xl mx-auto animate-on-scroll animate-slide-up">
          <div className="bg-cream/10 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-cream/20">
            <div className="flex items-start gap-4">
              <ExternalLink className="w-6 h-6 text-gold flex-shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-bold text-cream mb-1">Learn more</h3>
                <p className="text-cream/80 text-sm leading-relaxed mb-2">
                  {service.authorityLink.description}
                </p>
                <a
                  href={service.authorityLink.url}
                  target="_blank"
                  rel="noopener"
                  className="text-gold hover:text-gold-light text-sm font-semibold underline inline-flex items-center gap-1"
                >
                  {service.authorityLink.label}
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ─── RELATED SERVICES ─────────────────────────────────── */}
        <section className="py-12 sm:py-16 section-padding max-w-6xl mx-auto animate-on-scroll animate-slide-up">
          <h2 className="font-serif text-3xl sm:text-4xl text-cream font-bold mb-8 text-center">
            Related Services
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {service.relatedServices.map((r) => (
              <Link
                key={r.slug}
                href={`/services/${r.slug}`}
                className="lift-card group bg-cream/95 backdrop-blur-md rounded-2xl p-6 shadow-lg flex items-center gap-5"
              >
                <div className="flex-shrink-0">
                  <Mascot variant={r.mascot} size="sm" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-xl text-forest font-bold mb-1 group-hover:text-gold-dark transition-colors">
                    {r.title}
                  </h3>
                  <p className="text-forest/70 text-sm mb-2">{r.description}</p>
                  <span className="text-gold-dark text-sm font-semibold inline-flex items-center gap-1">
                    Learn more <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ─── FINAL CTA BANNER ─────────────────────────────────── */}
        <section className="py-16 sm:py-20 section-padding max-w-5xl mx-auto animate-on-scroll animate-slide-up">
          <div className="bg-gold rounded-3xl p-8 sm:p-10 lg:p-16 text-center shadow-2xl">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-forest font-bold mb-4 leading-tight">
              {service.finalCtaHeadline}
            </h2>
            <p className="text-forest/80 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
              Free, no-obligation estimates across Newport News, Hampton, and Yorktown.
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
                {service.ctaText}
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
