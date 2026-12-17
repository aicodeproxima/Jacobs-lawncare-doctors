'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Mascot from '../components/Mascot';

const images = [
  ...Array.from({ length: 44 }, (_, i) => `/gallery/select-${i + 1}.jpg`),
  ...Array.from({ length: 50 }, (_, i) => `/gallery/real-${i + 1}.webp`),
];

const GalleryPage = () => {
  useEffect(() => {
    document.documentElement.classList.add('js-animations');
    document.querySelectorAll<HTMLImageElement>('.gallery-img').forEach((image) => {
      if (image.complete && image.naturalWidth > 0) image.classList.add('loaded');
    });
    const reveal = () => {
      document.querySelectorAll('.animate-on-scroll').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
          el.classList.add('animate-visible');
        }
      });
    };
    reveal();
    window.addEventListener('scroll', reveal, { passive: true });
    return () => window.removeEventListener('scroll', reveal);
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-forest overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1558904541-efa843a96f01"
            alt="Lawn care background"
            className="w-full h-full object-cover opacity-20"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest/50 to-forest" />
        </div>
        <div className="relative z-10 section-padding max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-cream font-bold mb-6 animate-fade-in-up [animation-fill-mode:both]">
            See What We Could <span className="text-gold">Do For You!</span>
          </h1>
          <p className="text-cream/80 text-lg sm:text-xl max-w-2xl mx-auto animate-fade-in-up [animation-delay:0.2s] [animation-fill-mode:both]">
            Be the next satisfied customer throughout Newport News and Hampton Roads.
          </p>
        </div>
      </section>

      {/* Pinterest Masonry Gallery */}
      <section className="relative py-12 sm:py-16 lg:py-20 bg-cream">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="columns-2 sm:columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-4">
            {images.map((src, i) => (
              <div
                key={i}
                className="mb-3 sm:mb-4 break-inside-avoid animate-on-scroll animate-slide-up"
                style={{ transitionDelay: `${Math.min(i * 0.03, 0.5)}s` }}
              >
                <img
                  src={src}
                  alt={`Lawn care project ${i + 1}`}
                  className="gallery-img w-full h-auto rounded-xl shadow-md hover:shadow-xl
                             transition-all duration-300"
                  loading="lazy"
                  onLoad={(e) => (e.target as HTMLImageElement).classList.add('loaded')}
                />
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 bg-gold/10 rounded-3xl p-8 lg:p-12 border border-gold/20 animate-on-scroll animate-slide-up">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <Mascot variant="waving" size="lg" />
              </div>
              <div className="text-center lg:text-left">
                <h3 className="font-serif text-3xl text-forest font-bold mb-4">Ready to Transform Your Yard?</h3>
                <p className="text-forest/70 text-lg mb-6">Contact us today for a free estimate. We bring the same quality and attention to detail to every project, big or small.</p>
                <Link href="/contact" className="btn-primary inline-flex">Get Free Quote</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default GalleryPage;
