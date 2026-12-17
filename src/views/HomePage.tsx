'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Star, Phone, Check, Loader2, CheckCircle, Send } from 'lucide-react';
import Mascot from '../components/Mascot';
import { encodeNtfyHeader } from '../lib/ntfy';

interface Review {
  author:   string;
  avatar:   string | null;
  rating:   number;
  text:     string;
  timeAgo:  string;
}

interface ReviewsData {
  rating:       number;
  totalReviews: number;
  reviews:      Review[];
}

// Real reviews from Nextdoor, Square.site, and ProvenExpert
const FALLBACK_REVIEWS: Review[] = [
  { author: 'P.H. - Newport News', avatar: null, rating: 5, text: 'Absolutely wonderful people and hard workers. They did an incredible job cleaning up my backyard for me.', timeAgo: '5 months ago' },
  { author: 'J.S. - Newport News', avatar: null, rating: 5, text: 'Jacobs did a great clean up job. The work was exactly as I wanted. I highly recommend this service. Very professional and organized.', timeAgo: '7 months ago' },
  { author: 'J.S. - Hampton, VA', avatar: null, rating: 5, text: 'Our yard looks awesome thanks to Mr. Jacobs work ethic and attention to detail. He is very courteous, polite and a pleasure to deal with. You will not be disappointed!', timeAgo: '2 weeks ago' },
  { author: 'C.M. - Newport News', avatar: null, rating: 5, text: 'I highly recommend Jacobs Lawncare! I contacted him needing my lawn cut and he responded the same day. My lawn looks great!', timeAgo: '3 weeks ago' },
  { author: 'D.D. - Yorktown, VA', avatar: null, rating: 5, text: 'This guy here is great. Hard working, honest and fair', timeAgo: '1 month ago' },
];

const HomePage = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  /* ── Hero quote form state (homepage CRO inline form) ── */
  const [heroFormData, setHeroFormData] = useState({
    name: '', phone: '', email: '', address: '',
    service: 'Homepage Quote Request', message: '',
  });
  const [heroIsLoading, setHeroIsLoading]     = useState(false);
  const [heroIsSubmitted, setHeroIsSubmitted] = useState(false);
  const [heroError, setHeroError]             = useState('');

  const [reviewsData, setReviewsData] = useState<ReviewsData>({
    rating: 5.0,
    totalReviews: 61,
    reviews: FALLBACK_REVIEWS,
  });

  useEffect(() => {
    fetch('/api/reviews')
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (data?.reviews?.length >= 1) {
          setReviewsData(data);
        }
      })
      .catch(() => { /* silently keep fallback */ });
  }, []);

  /* ── Scroll-triggered entrance animations ── */
  useEffect(() => {
    // Enable animation hiding only after JS confirms it can reveal them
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

    // Check on scroll + immediately
    reveal();
    window.addEventListener('scroll', reveal, { passive: true });

    // Also try IntersectionObserver as primary (more efficient)
    let observer: IntersectionObserver | null = null;
    try {
      observer = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('animate-visible');
        }),
        { threshold: 0.05 }
      );
      els.forEach((el) => observer!.observe(el));
    } catch { /* fallback scroll listener handles it */ }

    return () => {
      window.removeEventListener('scroll', reveal);
      observer?.disconnect();
    };
  }, []);

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHeroIsLoading(true);
    setHeroError('');
    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) throw new Error('Online quotes are unavailable. Please call us directly.');

      const fd = new FormData();
      fd.append('access_key', accessKey);
      fd.append('subject', `New Quote Request from ${heroFormData.name} — ${heroFormData.service}`);
      fd.append('from_name', "Jacobs Lawncare Doctors Website");
      fd.append('botcheck', '');
      fd.append('name', heroFormData.name);
      fd.append('phone', heroFormData.phone);
      fd.append('email', heroFormData.email);
      fd.append('address', heroFormData.address);
      fd.append('service', heroFormData.service);
      fd.append('message', heroFormData.message);
      const web3Promise = fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });

      const notifyBody = [
        `Name: ${heroFormData.name}`,
        `Phone: ${heroFormData.phone}`,
        `Service: ${heroFormData.service}`,
      ].join('\n');

      const topic = process.env.NEXT_PUBLIC_NTFY_TOPIC;
      const ntfyPromise = topic ? fetch(`https://ntfy.sh/${encodeURIComponent(topic)}`, {
        method: 'POST',
        headers: {
          Title: encodeNtfyHeader(`New Quote: ${heroFormData.name} - ${heroFormData.service}`),
          Tags: 'moneybag',
          Priority: '4',
          Actions: encodeNtfyHeader(`view, Call ${heroFormData.phone}, tel:${heroFormData.phone.replace(/\D/g, '')}`),
        },
        body: notifyBody,
      }).catch(() => {}) : Promise.resolve();

      const [res] = await Promise.all([web3Promise, ntfyPromise]);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Something went wrong.');

      setHeroIsSubmitted(true);
      setHeroFormData({
        name: '', phone: '', email: '', address: '',
        service: 'Homepage Quote Request', message: '',
      });
      setTimeout(() => setHeroIsSubmitted(false), 6000);
    } catch (err) {
      setHeroError(err instanceof Error ? err.message : 'Failed to send. Please call us directly.');
    } finally {
      setHeroIsLoading(false);
    }
  };

  const handleHeroChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHeroFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const services = [
    {
      title: 'Lawn Mowing',
      slug: 'lawn-mowing',
      image: '/images/tile-mowing.png',
      mascot: 'mowing' as const,
      description: 'Regular mowing with professional equipment for a perfectly manicured lawn.',
      detailDescription: 'We deliver precision cuts with commercial-grade equipment, leaving crisp edges and clean stripes every visit. Our crews show up on schedule — no chasing, no guessing. Just a consistently sharp lawn you can be proud of week after week.',
    },
    {
      title: 'Landscaping',
      slug: 'landscaping',
      image: '/images/tile-landscaping.jpg',
      mascot: 'trimming' as const,
      description: 'Custom landscape design and installation to transform your outdoor space.',
      detailDescription: "From fresh planting beds to complete yard transformations, we design and install landscapes built to thrive in Virginia's climate. We work with your vision and budget to create outdoor spaces that stand out and add real curb appeal.",
    },
    {
      title: 'Hardscaping',
      slug: 'hardscaping',
      image: '/images/tile-hardscaping.jpg',
      mascot: 'hardscaping' as const,
      description: 'Patios, walkways, retaining walls, and outdoor living spaces.',
      detailDescription: 'Patios, retaining walls, walkways, fire pits — we build durable outdoor living spaces using quality materials and proper drainage techniques. Our craftsmanship is built to last and adds lasting value to your home.',
    },
    {
      title: 'Lawn Care',
      slug: 'lawn-care',
      image: '/images/tile-lawncare.webp',
      mascot: 'waving' as const,
      description: 'Fertilization, weed control, and seasonal treatments for healthy grass.',
      detailDescription: 'A great-looking lawn starts below the surface. We offer fertilization programs, weed control, overseeding, and seasonal treatments customized for Hampton Roads conditions — so your grass stays thick, green, and healthy all year.',
    },
    {
      title: 'Sod Installation',
      slug: 'sod-installation',
      image: '/images/tile-sod.jpg',
      mascot: 'trimming' as const,
      description: 'Fresh sod for full lawn replacements, bare-spot repairs, and new construction.',
      detailDescription: 'When your lawn is too far gone for treatments, fresh sod is the fastest reset. We source locally grown bermuda, fescue, zoysia, or St. Augustine — prep the soil properly — and leave you with green grass the same day.',
    },
    {
      title: 'Property Cleanups',
      slug: 'property-cleanup',
      image: '/images/tile-cleanup-hd.jpg',
      mascot: 'raking' as const,
      description: 'Spring and fall cleanups, leaf removal, and debris hauling.',
      detailDescription: 'Spring and fall cleanups handled from start to finish — leaves, branches, and debris all cleared and hauled away. We prep your yard for the coming season so you can skip the heavy lifting and simply enjoy the results.',
    },
    {
      title: 'Snow Removal',
      slug: 'snow-removal',
      image: '/images/tile-snow-hd.webp',
      imagePosition: 'object-[30%_center]',
      mascot: 'shoveling' as const,
      description: 'Winter snow and ice management for driveways and walkways.',
      detailDescription: "When winter hits, we're ready. We keep your driveways and walkways clear with prompt plowing, shoveling, and ice management. Reliable service you can count on to stay safe when the forecast turns.",
    },
  ];

  const whyUsPoints = [
    'Locally Owned & Operated',
    'Licensed & Insured',
    '5-Star Professional Service',
    'Satisfaction Guaranteed',
    'Free Estimates',
    'Reliable Scheduling',
  ];


  return (
    <>
      {/* Hero Section - Augusta Style */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1558904541-efa843a96f01"
            alt="Beautiful green lawn with landscaping"
            className="w-full h-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest/80 via-forest/60 to-forest/80" />
        </div>

        {/* Content */}
        <div className="relative z-10 section-padding text-center max-w-5xl mx-auto pt-16 sm:pt-24 pb-36 sm:pb-32">
          {/* Badge — hidden on small mobile to save space */}
          <div className="hidden sm:inline-flex items-center gap-2 bg-gold/20 backdrop-blur-sm
                          px-4 py-2 rounded-full mb-6 border border-gold/30
                          animate-fade-in-up [animation-delay:0.3s] [animation-fill-mode:both]">
            <Phone className="w-4 h-4 text-gold" />
            <span className="text-gold text-sm font-medium">
              We Answer The Phone. Quotes Within 24 Hours.
            </span>
          </div>

          {/* Title */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl
                         text-cream font-bold leading-tight mb-4 sm:mb-6
                         animate-fade-in-up [animation-delay:0.1s] [animation-fill-mode:both]">
            Lawn Care &<br />
            <span className="text-gold">Landscaping</span><br />
            Services
          </h1>

          {/* Subtitle */}
          <p className="text-cream/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-3 sm:mb-4
                      animate-fade-in-up [animation-delay:0.5s] [animation-fill-mode:both]">
            <span className="text-gold font-semibold">Consistent</span> •
            <span className="text-gold font-semibold"> Professional</span> •
            <span className="text-gold font-semibold"> 10 out of 10</span>
          </p>

          {/* CTA — Inline quote form (replaces the two-button row) */}
          <div className="mt-6 sm:mt-8 max-w-xl mx-auto
                          animate-fade-in-up [animation-delay:0.7s] [animation-fill-mode:both]">
            {heroIsSubmitted ? (
              <div className="bg-cream/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl
                              border border-gold/40 flex flex-col items-center text-center">
                <CheckCircle className="w-10 h-10 text-forest mb-2" />
                <h3 className="font-serif text-xl text-forest font-bold mb-1">Thanks!</h3>
                <p className="text-forest/80 text-sm">We&rsquo;ll call you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleHeroSubmit}
                    className="bg-cream/95 backdrop-blur-sm rounded-2xl p-4 sm:p-5
                               shadow-xl border border-gold/30 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  <input
                    type="text"
                    name="name"
                    value={heroFormData.name}
                    onChange={handleHeroChange}
                    required
                    placeholder="Your Name *"
                    aria-label="Your name"
                    className="field-focus w-full px-4 py-3 rounded-xl border border-forest/20
                               text-forest placeholder:text-forest/50 bg-white outline-none"
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={heroFormData.phone}
                    onChange={handleHeroChange}
                    required
                    placeholder="Phone Number *"
                    aria-label="Your phone number"
                    className="field-focus w-full px-4 py-3 rounded-xl border border-forest/20
                               text-forest placeholder:text-forest/50 bg-white outline-none"
                  />
                </div>

                {heroError && (
                  <div className="bg-red-50 border border-red-200 text-red-700
                                  px-3 py-2 rounded-lg text-xs mb-3">
                    {heroError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={heroIsLoading}
                  className="btn-primary cta-shimmer w-full text-base sm:text-lg
                             disabled:opacity-70 disabled:cursor-not-allowed">
                  {heroIsLoading ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</>
                  ) : (
                    <>Get My Free Quote <ArrowRight className="w-5 h-5" /></>
                  )}
                </button>

                <p className="text-forest/70 text-xs sm:text-sm text-center mt-3">
                  or call us directly{' '}
                  <a href="tel:+17572986757"
                     className="text-forest font-semibold underline decoration-gold
                                underline-offset-2 hover:text-gold transition-colors">
                    757-298-6757
                  </a>
                </p>
              </form>
            )}
          </div>

          {/* Star Rating + Service Pills row */}
          <div className="mt-5 sm:mt-6 space-y-3 animate-fade-in-up [animation-delay:0.9s] [animation-fill-mode:both]">
            <a
              href="https://maps.app.goo.gl/CEetmzLpnagfQdEA8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20
                         rounded-full px-5 py-2 hover:bg-white/20 transition-colors"
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <span className="text-cream font-semibold text-sm">5.0</span>
              <span className="text-cream/60 text-sm">on Google</span>
            </a>

            <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
              {['Mowing', 'Landscaping', 'Hardscaping', 'Lawn Care', 'Cleanups', 'Snow Removal'].map((s) => (
                <span key={s} className="text-cream/70 text-xs bg-white/5 border border-white/10
                                         rounded-full px-2.5 py-1 sm:px-4 sm:py-1.5 sm:text-sm">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Yellow Banner - Augusta Style */}
        <div className="absolute bottom-0 left-0 right-0 bg-gold py-4 sm:py-6">
          <div className="section-padding text-center">
            <p className="text-forest font-serif text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">
              Find A Location Near You
            </p>
            <p className="text-forest/80 text-xs sm:text-sm md:text-base">
              Serving <strong>Newport News, Hampton & Yorktown</strong> areas
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        className="relative py-20 lg:py-32 bg-cream overflow-hidden"
      >
        <div className="section-padding max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content */}
            <div className="about-content animate-on-scroll animate-slide-left">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-0.5 bg-gold" />
                <span className="text-forest/60 text-sm tracking-[0.2em] uppercase font-medium">
                  About Us
                </span>
              </div>
              
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-forest font-bold mb-6">
                Professional Landscaping &<br />
                <span className="text-gold">Lawn Care Services</span>
              </h2>
              
              <p className="text-forest/70 text-lg leading-relaxed mb-6">
                Jacobs Lawncare Doctors is locally owned and operated, delivering high-quality 
                landscaping and lawn care with a level of professionalism that stands out in 
                the Newport News community. Led by a dedicated owner who takes pride in offering 
                reliable, expert service tailored to local needs.
              </p>
              
              <p className="text-forest/70 text-lg leading-relaxed mb-8">
                From lawn mowing and hedging to seasonal cleanups and landscape maintenance, 
                our trained crews handle every detail with care. We're here to elevate your 
                landscape and provide a service experience rooted in pride, consistency, and 
                hometown values.
              </p>

              <Link href="/contact" className="btn-secondary">
                OUR SERVICES
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Image */}
            <div className="about-image relative animate-on-scroll animate-slide-right">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/images/about-feature.jpg"
                  alt="Beautiful landscaping with stone pathway and colorful plants"
                  className="w-full h-[500px] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/30 to-transparent" />
              </div>
              
              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-gold rounded-2xl p-6 shadow-xl">
                <p className="font-serif text-4xl font-bold text-forest">15+</p>
                <p className="text-forest/80 text-sm">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Augusta Style Tiles */}
      <section
        id="services"
        className="relative py-20 lg:py-32 bg-forest overflow-hidden scroll-mt-24"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative z-10 section-padding max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-0.5 bg-gold" />
              <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
                Our Services
              </span>
              <div className="w-12 h-0.5 bg-gold" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-bold mb-4">
              Landscaping & Lawn Care<br />
              <span className="text-gold">Services</span>
            </h2>
            <Link href="/contact" className="btn-primary mt-6 inline-flex">
              GET ESTIMATE
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Service Tiles - Flip Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-md md:max-w-none mx-auto">
            {services.map((service, index) => {
              const isLast = index === services.length - 1;
              const positionClass = isLast
                ? 'md:col-span-2 md:max-w-[calc(50%-0.75rem)] md:mx-auto md:w-full lg:col-span-1 lg:col-start-2 lg:max-w-none lg:mx-0'
                : '';
              return (
              <div
                key={index}
                className={`service-card-item flip-card aspect-[4/5] animate-on-scroll animate-slide-up ${positionClass}`}
                style={{ transitionDelay: `${index * 0.1}s` }}
                onClick={(e) => {
                  // Tap-to-flip for touch devices (Safari iOS, Chrome Android)
                  const card = e.currentTarget;
                  card.classList.toggle('flipped');
                }}
              >
                <div className="flip-card-inner">

                  {/* FRONT */}
                  <div className="flip-card-front">
                    <img
                      src={service.image}
                      alt={service.title}
                      className={`absolute inset-0 w-full h-full object-cover ${(service as any).imagePosition || ''}`}
                      loading="lazy"
                      style={{ WebkitBackfaceVisibility: 'hidden', backfaceVisibility: 'hidden' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/40 to-transparent z-10" />

                    {/* Title */}
                    <div className="absolute top-0 left-0 right-0 p-6 z-20">
                      <h3 className="font-serif text-2xl md:text-3xl text-cream font-bold
                                     bg-forest/80 backdrop-blur-sm inline-block px-4 py-2 rounded-lg">
                        {service.title}
                      </h3>
                    </div>

                    {/* Mascot — explicit backface-visibility for Safari compositing bug */}
                    <div
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 mascot-bounce"
                      style={{ WebkitBackfaceVisibility: 'hidden', backfaceVisibility: 'hidden', transform: 'translate(-50%, -50%) translateZ(0)' }}
                    >
                      <Mascot variant={service.mascot} size="lg" />
                    </div>

                    {/* Interaction hint — "tap" for touch, "hover" for desktop */}
                    <div className="absolute bottom-6 left-0 right-0 text-center z-20">
                      <span className="text-cream/50 text-xs uppercase tracking-widest hidden [@media(hover:hover)]:inline">
                        Hover to learn more
                      </span>
                      <span className="text-cream/50 text-xs uppercase tracking-widest inline [@media(hover:hover)]:hidden">
                        Tap to learn more
                      </span>
                    </div>
                  </div>

                  {/* BACK */}
                  <div className="flip-card-back bg-forest flex flex-col justify-center p-8">
                    <div className="w-12 h-1 bg-gold rounded-full mb-6" />
                    <h3 className="font-serif text-2xl md:text-3xl text-gold font-bold mb-4">
                      {service.title}
                    </h3>
                    <p className="text-cream/90 text-base leading-relaxed mb-6">
                      {service.detailDescription}
                    </p>
                    <div className="flex flex-wrap gap-2 self-start">
                      <Link href={`/services/${service.slug}`} className="btn-primary text-sm">
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link href="/contact" className="btn-outline text-sm">
                        Get Quote
                      </Link>
                    </div>
                  </div>

                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Us Section - Yellow Background */}
      <section
        className="relative py-20 lg:py-32 bg-gold overflow-hidden"
      >
        <div className="section-padding max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="why-us-content animate-on-scroll animate-slide-left">
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-forest font-bold mb-8">
                Why Jacobs<br />Lawncare Doctors?
              </h2>
              
              <div className="space-y-4 mb-8">
                {whyUsPoints.map((point, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-forest rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-5 h-5 text-gold" />
                    </div>
                    <span className="text-forest text-lg font-medium">{point}</span>
                  </div>
                ))}
              </div>

              <Link href="/contact" className="btn-secondary bg-forest text-cream border-forest 
                                           hover:bg-forest-dark">
                VIEW SERVICES
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Mascot */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <Mascot variant="waving" size="xl" className="drop-shadow-2xl" />
                {/* Decorative elements */}
                <div className="absolute -top-10 -left-10 w-20 h-20 bg-forest/10 rounded-full" />
                <div className="absolute -bottom-5 -right-5 w-32 h-32 bg-forest/10 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section — 5 Card Grid */}
      <section
        className="relative py-20 lg:py-32 bg-cream overflow-hidden"
      >
        <div className="section-padding max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-10 h-0.5 bg-gold" />
              <span className="text-forest/60 text-sm tracking-[0.2em] uppercase font-medium">
                Google Reviews
              </span>
              <div className="w-10 h-0.5 bg-gold" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-forest font-bold mb-4">
              Happy Clients
            </h2>
            <div className="inline-flex items-center gap-2 bg-forest/5 border border-forest/10 rounded-full px-5 py-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <span className="text-forest font-bold text-lg">{reviewsData.rating.toFixed(1)}</span>
              <span className="text-forest/60 text-sm">
                · Google Reviews
              </span>
            </div>
          </div>

          {/* Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {reviewsData.reviews.slice(0, 5).map((review, i) => (
              <div
                key={i}
                className="testimonial-card bg-white rounded-2xl p-6 shadow-lg border border-forest/10
                           hover:shadow-xl transition-all duration-700 flex flex-col
                           animate-on-scroll animate-slide-up"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                {/* Stars + Google G */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </div>

                {/* Review text */}
                <p className="text-forest/80 text-sm leading-relaxed flex-1 line-clamp-4">
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mt-5 pt-5 border-t border-forest/10">
                  {review.avatar ? (
                    <img
                      src={review.avatar}
                      alt={review.author}
                      className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-forest rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-gold font-serif text-base font-bold">
                        {review.author.charAt(0)}
                      </span>
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-semibold text-forest text-sm truncate">{review.author}</p>
                    {review.timeAgo && (
                      <p className="text-forest/50 text-xs">{review.timeAgo}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-10">
            <a
              href="https://maps.app.goo.gl/CEetmzLpnagfQdEA8"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              SEE ALL REVIEWS ON GOOGLE
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
