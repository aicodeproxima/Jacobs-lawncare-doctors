'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { Star, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

interface Review {
  author:  string;
  avatar:  string | null;
  rating:  number;
  text:    string;
  timeAgo: string;
}

interface ReviewsData {
  rating:       number;
  totalReviews: number;
  reviews:      Review[];
}

const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/CEetmzLpnagfQdEA8';

const GoogleG = () => (
  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

export default function ReviewsPage() {
  const heroRef        = useRef<HTMLDivElement>(null);
  const trackRef       = useRef<HTMLDivElement>(null);
  const sectionRef     = useRef<HTMLDivElement>(null);

  const [data, setData] = useState<ReviewsData & { source?: string }>({
    rating: 5.0,
    totalReviews: 61,
    reviews: [],
    source: 'fallback',
  });
  const [loading,  setLoading]  = useState(true);
  const [active,   setActive]   = useState(0);
  const [cardCount, setCardCount] = useState(0);

  /* ── Fetch reviews ── */
  useEffect(() => {
    fetch('/api/reviews')
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (d) setData(d); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  /* total slides = reviews + 1 "see all on Google" card */
  useEffect(() => {
    setCardCount(data.reviews.length + 1);
  }, [data.reviews.length]);

  /* ── Scroll-triggered entrance animations ── */
  useEffect(() => {
    document.documentElement.classList.add('js-animations');
    const els = document.querySelectorAll('.animate-on-scroll');
    const reveal = () => {
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
          el.classList.add('animate-visible');
        }
      });
    };
    reveal();
    window.addEventListener('scroll', reveal, { passive: true });
    let observer: IntersectionObserver | null = null;
    try {
      observer = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('animate-visible');
        }),
        { threshold: 0.05 }
      );
      els.forEach((el) => observer!.observe(el));
    } catch { /* scroll fallback handles it */ }
    return () => {
      window.removeEventListener('scroll', reveal);
      observer?.disconnect();
    };
  }, []);

  /* ── Scroll to card ── */
  const scrollTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement;
    if (!card) return;
    const trackLeft   = track.getBoundingClientRect().left;
    const cardLeft    = card.getBoundingClientRect().left;
    const scrollLeft  = track.scrollLeft + (cardLeft - trackLeft);
    track.scrollTo({ left: scrollLeft, behavior: 'smooth' });
    setActive(index);
  }, []);

  const prev = useCallback(() => scrollTo(Math.max(0, active - 1)),              [active, scrollTo]);
  const next = useCallback(() => scrollTo(Math.min(cardCount - 1, active + 1)),  [active, cardCount, scrollTo]);

  /* ── Sync active dot on native scroll ── */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const { scrollLeft, clientWidth } = track;
      const idx = Math.round(scrollLeft / (clientWidth * 0.85));
      setActive(Math.min(Math.max(idx, 0), cardCount - 1));
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, [cardCount]);

  /* ── Keyboard nav ── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft')  prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev, next]);

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-forest/20 border-t-forest rounded-full animate-spin" />
          <p className="text-forest/60 font-medium">Loading reviews…</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* ── Hero ── */}
      <section
        ref={heroRef}
        className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-forest overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src="/images/hero_lawn_house.jpg"
            alt="Lawn care work by Jacobs Lawncare Doctors"
            className="w-full h-full object-cover opacity-20"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest/50 to-forest" />
        </div>

        <div className="review-hero-content animate-on-scroll animate-slide-up relative z-10 section-padding max-w-4xl mx-auto text-center">
          {/* Stars */}
          <div className="flex justify-center gap-1.5 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-gold text-gold" />
            ))}
          </div>

          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-cream font-bold mb-4">
            {data.rating.toFixed(1)} <span className="text-gold">Stars</span>
          </h1>

          <p className="text-cream/70 text-xl mb-2">
            Based on <span className="text-gold font-semibold">{data.totalReviews} verified reviews</span>
          </p>
          <p className="text-cream/50 text-sm">
            Jacobs Lawncare Doctors · Newport News, VA · Nextdoor, Google & more
          </p>

          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-8 bg-white/10 hover:bg-white/20
                       border border-white/20 text-cream px-6 py-3 rounded-full
                       text-sm font-medium transition-colors"
          >
            <GoogleG />
            View all {data.totalReviews} reviews on Google
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* ── Horizontal Scroll Section ── */}
      <section
        ref={sectionRef}
        className="py-20 lg:py-32 bg-cream overflow-hidden"
      >
        <div className="section-padding max-w-7xl mx-auto">

          {/* Header + arrows */}
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-0.5 bg-gold" />
                <span className="text-forest/60 text-sm tracking-[0.2em] uppercase font-medium">
                  What People Are Saying
                </span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl text-forest font-bold">
                Recent Reviews
              </h2>
            </div>

            {/* Arrow buttons */}
            <div className="hidden sm:flex gap-3">
              <button
                onClick={prev}
                disabled={active === 0}
                aria-label="Previous review"
                className="w-12 h-12 rounded-full border-2 border-forest/20 flex items-center justify-center
                           hover:border-forest hover:bg-forest hover:text-cream
                           disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                disabled={active >= cardCount - 1}
                aria-label="Next review"
                className="w-12 h-12 rounded-full border-2 border-forest/20 flex items-center justify-center
                           hover:border-forest hover:bg-forest hover:text-cream
                           disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Scrollable track */}
          <div
            ref={trackRef}
            className="reviews-track animate-on-scroll animate-slide-up flex gap-6 overflow-x-auto pb-6
                       scroll-smooth snap-x snap-mandatory
                       [-webkit-overflow-scrolling:touch]
                       [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {/* Review cards */}
            {data.reviews.map((review, i) => (
              <div
                key={i}
                className="snap-start flex-shrink-0 w-[85vw] sm:w-[420px] lg:w-[460px]
                           bg-white rounded-3xl p-8 shadow-lg border border-forest/10
                           flex flex-col"
              >
                {/* Top row: stars + Google G */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, s) => (
                      <Star key={s} className="w-5 h-5 fill-gold text-gold" />
                    ))}
                  </div>
                  <GoogleG />
                </div>

                {/* Review text — full, no clamp */}
                <p className="text-forest/80 text-base leading-relaxed flex-1">
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-forest/10">
                  {review.avatar ? (
                    <img
                      src={review.avatar}
                      alt={review.author}
                      className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-11 h-11 bg-forest rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-gold font-serif text-lg font-bold">
                        {review.author.charAt(0)}
                      </span>
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-semibold text-forest truncate">{review.author}</p>
                    {review.timeAgo && (
                      <p className="text-forest/50 text-xs">{review.timeAgo}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* "See all" card — always last */}
            <div
              className="snap-start flex-shrink-0 w-[85vw] sm:w-[420px] lg:w-[460px]
                         bg-forest rounded-3xl p-8 shadow-lg
                         flex flex-col items-center justify-center text-center gap-6"
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-gold text-gold" />
                ))}
              </div>

              <div>
                <p className="font-serif text-4xl text-gold font-bold mb-1">
                  {data.rating.toFixed(1)}
                </p>
                <p className="text-cream/70 text-sm">
                  {data.totalReviews} reviews across platforms
                </p>
              </div>

              <p className="text-cream/80 text-base leading-relaxed">
                Want to read every review? Check us out on Nextdoor, Google, and more — unedited and verified.
              </p>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gold text-forest
                           px-6 py-3 rounded-xl font-semibold text-sm
                           hover:bg-gold/90 transition-colors"
              >
                <GoogleG />
                Read All {data.totalReviews} Reviews
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Progress dots */}
          {cardCount > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: cardCount }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollTo(i)}
                  aria-label={`Go to review ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === active
                      ? 'w-6 h-2.5 bg-forest'
                      : 'w-2.5 h-2.5 bg-forest/25 hover:bg-forest/50'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Mobile arrows */}
          <div className="flex sm:hidden justify-center gap-4 mt-8">
            <button
              onClick={prev}
              disabled={active === 0}
              aria-label="Previous review"
              className="w-12 h-12 rounded-full border-2 border-forest/20 flex items-center justify-center
                         hover:border-forest hover:bg-forest hover:text-cream
                         disabled:opacity-30 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              disabled={active >= cardCount - 1}
              aria-label="Next review"
              className="w-12 h-12 rounded-full border-2 border-forest/20 flex items-center justify-center
                         hover:border-forest hover:bg-forest hover:text-cream
                         disabled:opacity-30 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </section>
    </>
  );
}
