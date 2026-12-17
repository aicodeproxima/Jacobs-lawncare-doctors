'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { SERVICES } from '../data/services';
import { CITIES } from '../data/cities';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileAreasOpen, setMobileAreasOpen] = useState(false);
  const pathname = usePathname();
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const areasDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
      if (areasDropdownRef.current && !areasDropdownRef.current.contains(e.target as Node)) {
        setAreasOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const isActive = (path: string) => pathname === path;
  const isServicesActive = pathname.startsWith('/services');
  const isAreasActive = pathname.startsWith('/service-areas');

  const closeAll = () => {
    setIsMobileMenuOpen(false);
    setMobileServicesOpen(false);
    setMobileAreasOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled
            ? 'bg-forest/98 backdrop-blur-md py-3 shadow-xl'
            : 'bg-gradient-to-b from-black/50 to-transparent py-5'
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="section-padding flex items-center justify-between max-w-7xl mx-auto">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center group"
            aria-label="Jacobs Lawncare Doctors - Home"
          >
            <img
              src="/images/logo.png"
              alt="Jacobs Lawncare Doctors"
              className="h-12 sm:h-14 w-auto transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7">
            <Link
              href="/"
              className={`text-sm font-medium tracking-wide transition-all duration-300 relative ${
                isActive('/') ? 'text-gold' : 'text-cream/90 hover:text-gold'
              }`}
            >
              Home
              {isActive('/') && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gold rounded-full" />}
            </Link>

            {/* Services dropdown */}
            <div
              ref={servicesDropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className={`flex items-center gap-1 text-sm font-medium tracking-wide transition-all duration-300 relative ${
                  isServicesActive ? 'text-gold' : 'text-cream/90 hover:text-gold'
                }`}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
              >
                Services
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                {isServicesActive && <span className="absolute -bottom-1 left-0 w-[calc(100%-1.25rem)] h-0.5 bg-gold rounded-full" />}
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-72">
                  <div className="bg-forest-dark border border-gold/20 rounded-2xl shadow-2xl overflow-hidden">
                    <Link
                      href="/services"
                      className="block px-5 py-3 text-sm font-bold text-gold border-b border-gold/20 hover:bg-gold/10 transition-colors"
                      onClick={() => setServicesOpen(false)}
                    >
                      View All Services &rarr;
                    </Link>
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="block px-5 py-3 text-sm text-cream/90 hover:text-gold hover:bg-gold/10 transition-colors"
                      >
                        {s.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Service Areas dropdown */}
            <div
              ref={areasDropdownRef}
              className="relative"
              onMouseEnter={() => setAreasOpen(true)}
              onMouseLeave={() => setAreasOpen(false)}
            >
              <button
                onClick={() => setAreasOpen(!areasOpen)}
                className={`flex items-center gap-1 text-sm font-medium tracking-wide transition-all duration-300 relative ${
                  isAreasActive ? 'text-gold' : 'text-cream/90 hover:text-gold'
                }`}
                aria-expanded={areasOpen}
                aria-haspopup="true"
              >
                Areas
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${areasOpen ? 'rotate-180' : ''}`} />
                {isAreasActive && <span className="absolute -bottom-1 left-0 w-[calc(100%-1.25rem)] h-0.5 bg-gold rounded-full" />}
              </button>
              {areasOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-56">
                  <div className="bg-forest-dark border border-gold/20 rounded-2xl shadow-2xl overflow-hidden">
                    <Link
                      href="/service-areas"
                      className="block px-5 py-3 text-sm font-bold text-gold border-b border-gold/20 hover:bg-gold/10 transition-colors"
                      onClick={() => setAreasOpen(false)}
                    >
                      All Service Areas &rarr;
                    </Link>
                    {CITIES.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/service-areas/${c.slug}`}
                        onClick={() => setAreasOpen(false)}
                        className="block px-5 py-3 text-sm text-cream/90 hover:text-gold hover:bg-gold/10 transition-colors"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/gallery"
              className={`text-sm font-medium tracking-wide transition-all duration-300 relative ${
                isActive('/gallery') ? 'text-gold' : 'text-cream/90 hover:text-gold'
              }`}
            >
              Gallery
              {isActive('/gallery') && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gold rounded-full" />}
            </Link>

            <Link
              href="/contact"
              className={`text-sm font-medium tracking-wide transition-all duration-300 relative ${
                isActive('/contact') ? 'text-gold' : 'text-cream/90 hover:text-gold'
              }`}
            >
              Contact Us
              {isActive('/contact') && <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gold rounded-full" />}
            </Link>

            <Link
              href="/contact"
              className="btn-primary text-sm py-2.5 px-6"
              aria-label="Get a free quote"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="hidden lg:inline">Get Free Quote</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-cream p-2 rounded-lg hover:bg-cream/10 transition-colors"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[99] bg-forest transition-all duration-500 md:hidden overflow-y-auto ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        <div className="flex flex-col items-stretch pt-24 pb-16 px-8 gap-1">
          <Link
            href="/"
            onClick={closeAll}
            className={`py-4 border-b border-cream/10 text-2xl font-serif font-bold ${
              isActive('/') ? 'text-gold' : 'text-white'
            }`}
          >
            Home
          </Link>

          {/* Mobile Services expandable */}
          <div className="border-b border-cream/10">
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="w-full flex items-center justify-between py-4 text-2xl font-serif font-bold text-white"
              aria-expanded={mobileServicesOpen}
            >
              <span className={isServicesActive ? 'text-gold' : ''}>Services</span>
              <ChevronDown className={`w-6 h-6 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileServicesOpen && (
              <div className="pb-4 pl-4 flex flex-col gap-2">
                <Link href="/services" onClick={closeAll} className="py-2 text-gold text-base font-semibold">
                  View All Services &rarr;
                </Link>
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    onClick={closeAll}
                    className="py-2 text-cream/90 hover:text-gold text-base"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Areas expandable */}
          <div className="border-b border-cream/10">
            <button
              onClick={() => setMobileAreasOpen(!mobileAreasOpen)}
              className="w-full flex items-center justify-between py-4 text-2xl font-serif font-bold text-white"
              aria-expanded={mobileAreasOpen}
            >
              <span className={isAreasActive ? 'text-gold' : ''}>Service Areas</span>
              <ChevronDown className={`w-6 h-6 transition-transform ${mobileAreasOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileAreasOpen && (
              <div className="pb-4 pl-4 flex flex-col gap-2">
                <Link href="/service-areas" onClick={closeAll} className="py-2 text-gold text-base font-semibold">
                  All Service Areas &rarr;
                </Link>
                {CITIES.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/service-areas/${c.slug}`}
                    onClick={closeAll}
                    className="py-2 text-cream/90 hover:text-gold text-base"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/gallery"
            onClick={closeAll}
            className={`py-4 border-b border-cream/10 text-2xl font-serif font-bold ${
              isActive('/gallery') ? 'text-gold' : 'text-white'
            }`}
          >
            Gallery
          </Link>

          <Link
            href="/contact"
            onClick={closeAll}
            className={`py-4 border-b border-cream/10 text-2xl font-serif font-bold ${
              isActive('/contact') ? 'text-gold' : 'text-white'
            }`}
          >
            Contact Us
          </Link>

          <a
            href="tel:+17572986757"
            onClick={closeAll}
            className="btn-primary text-lg mt-8 justify-center"
          >
            <Phone className="w-5 h-5" />
            Call 757-298-6757
          </a>
        </div>
      </div>

      {/* Sticky Mobile Call Button */}
      <a
        href="tel:+17572986757"
        className={`fixed bottom-6 right-6 z-[100] md:hidden bg-gold text-forest p-4
                   rounded-full shadow-2xl transition-all duration-300 hover:scale-110
                   ${isScrolled ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
        aria-label="Call us"
      >
        <Phone size={24} />
      </a>
    </>
  );
};

export default Navigation;
