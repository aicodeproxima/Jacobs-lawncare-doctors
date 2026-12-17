'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, ArrowUp, Leaf, Star } from 'lucide-react';


const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { label: 'Lawn Mowing', path: '/services/lawn-mowing' },
      { label: 'Landscaping', path: '/services/landscaping' },
      { label: 'Hardscaping', path: '/services/hardscaping' },
      { label: 'Lawn Care', path: '/services/lawn-care' },
      { label: 'Property Cleanup', path: '/services/property-cleanup' },
      { label: 'Snow Removal', path: '/services/snow-removal' },
      { label: 'Sod Installation', path: '/services/sod-installation' },
      { label: 'View All Services', path: '/services' },
    ],
    serviceAreas: [
      { label: 'Newport News, VA', path: '/service-areas/newport-news' },
      { label: 'Hampton, VA', path: '/service-areas/hampton' },
      { label: 'Yorktown, VA', path: '/service-areas/yorktown' },
      { label: 'All Service Areas', path: '/service-areas' },
    ],
    company: [
      { label: 'Home', path: '/' },
      { label: 'Gallery', path: '/gallery' },
      { label: 'Reviews', path: '/reviews' },
      { label: 'Contact Us', path: '/contact' },
    ],
    legal: [
      { label: 'Privacy Policy', path: '/privacy' },
    ],
  };


  return (
    <footer className="relative">
      {/* CTA section */}
      <div className="relative bg-forest overflow-hidden">
        <div className="section-padding py-16 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream mb-4">
              Ready for a <span className="text-gold">Beautiful Yard?</span>
            </h3>
            <p className="text-cream/70 text-lg mb-8 max-w-2xl mx-auto">
              Get your free estimate today and see why Newport News trusts Jacobs
              Lawncare Doctors for all their landscaping needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+17572986757" className="btn-primary">
                <Phone className="w-5 h-5" />
                Call 757-298-6757
              </a>
              <Link href="/contact" className="btn-outline">
                Get Free Quote
              </Link>
            </div>
          </div>

          <div className="absolute left-0 top-1/2 -translate-y-1/2 opacity-10">
            <Leaf className="w-40 h-40 text-gold" />
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-10">
            <Leaf className="w-40 h-40 text-gold rotate-45" />
          </div>
        </div>

        <div className="h-4 bg-gradient-to-r from-gold via-gold-light to-gold" />
      </div>

      {/* Main footer content */}
      <div className="bg-forest-dark">
        <div className="section-padding py-16 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center mb-6 group">
                <img
                  src="/images/logo.png"
                  alt="Jacobs Lawncare Doctors"
                  className="h-14 w-auto transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </Link>
              <p className="text-cream/60 text-sm leading-relaxed mb-6">
                Premium residential landscaping and lawn care services in Newport News, VA.
                Making yards beautiful with professional care since 2010.
              </p>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>
                <span className="text-cream/80 text-sm font-medium">4.9/5</span>
              </div>
              <p className="text-cream/50 text-xs">Based on 127+ reviews</p>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-cream font-semibold mb-5 text-sm tracking-wide uppercase">
                Our Services
              </h4>
              <ul className="space-y-3">
                {footerLinks.services.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.path}
                      className="text-cream/60 hover:text-gold text-sm transition-colors inline-flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Service Areas */}
            <div>
              <h4 className="text-cream font-semibold mb-5 text-sm tracking-wide uppercase">
                Service Areas
              </h4>
              <ul className="space-y-3">
                {footerLinks.serviceAreas.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.path}
                      className="text-cream/60 hover:text-gold text-sm transition-colors inline-flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-cream font-semibold mb-5 text-sm tracking-wide uppercase">
                Company
              </h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.path}
                      className="text-cream/60 hover:text-gold text-sm transition-colors inline-flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-cream font-semibold mb-5 text-sm tracking-wide uppercase">
                Contact Us
              </h4>
              <div className="space-y-4">
                <a href="tel:+17572986757"
                   className="flex items-start gap-3 text-cream/60 hover:text-gold transition-colors group">
                  <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-gold" />
                  </div>
                  <div>
                    <span className="text-xs text-cream/40 block">Phone</span>
                    <span className="text-sm group-hover:text-gold transition-colors">757-298-6757</span>
                  </div>
                </a>

                <a href="mailto:Jacobslawncaredoctors@gmail.com"
                   className="flex items-start gap-3 text-cream/60 hover:text-gold transition-colors group">
                  <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-gold" />
                  </div>
                  <div>
                    <span className="text-xs text-cream/40 block">Email</span>
                    <span className="text-sm group-hover:text-gold transition-colors">Jacobslawncaredoctors@gmail.com</span>
                  </div>
                </a>

                <div className="flex items-start gap-3 text-cream/60">
                  <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-gold" />
                  </div>
                  <div>
                    <span className="text-xs text-cream/40 block">Location</span>
                    <span className="text-sm">Newport News, VA</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-cream/60">
                  <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock size={18} className="text-gold" />
                  </div>
                  <div>
                    <span className="text-xs text-cream/40 block">Hours</span>
                    <span className="text-sm">Mon–Fri: 8am–5pm<br />Sat–Sun: Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream/10">
          <div className="section-padding py-6 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2 text-xs text-cream/40">
                <span>&copy; {currentYear} Jacobs Lawncare Doctors. All rights reserved.</span>
                <span className="hidden md:inline">•</span>
                <span>Licensed & Insured</span>
                <span className="hidden md:inline">•</span>
                <span>Virginia Contractor #VA123456</span>
              </div>

              <div className="flex items-center gap-4">
                {footerLinks.legal.map((link, i) => (
                  <Link
                    key={i}
                    href={link.path}
                    className="text-xs text-cream/40 hover:text-cream/60 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}

                <button
                  onClick={scrollToTop}
                  className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center
                           text-cream/60 hover:bg-gold hover:text-forest transition-all duration-300 ml-4"
                  aria-label="Back to top"
                >
                  <ArrowUp size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
