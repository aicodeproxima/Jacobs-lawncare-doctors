'use client';

import { usePathname } from 'next/navigation';
import Navigation from './Navigation';
import Footer from './Footer';
import PageTransition from './PageTransition';

export default function ConditionalChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin') ?? false;

  // Pages that render their own fixed background + their own <main>.
  // These opt out of both the default bg-cream AND the wrapping <main>
  // so the fixed image is visible and HTML stays valid (no nested <main>).
  const hasOwnBackground =
    pathname?.startsWith('/services') ||
    pathname?.startsWith('/service-areas');

  if (isAdmin) {
    // Admin pages render bare — they have their own AdminShell
    return <>{children}</>;
  }

  if (hasOwnBackground) {
    // Service / service-area pages: no bg-cream wrapper, no <main> wrapper.
    // The page itself provides <FixedBackground /> and its own <main>.
    // Footer is explicitly positioned at z-10 so it sits above the fixed
    // background overlay (which uses z-1) — otherwise the overlay paints
    // on top of the footer and washes it out.
    return (
      <div className="relative min-h-screen">
        <Navigation />
        <PageTransition>{children}</PageTransition>
        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    );
  }

  // Default public pages: cream bg + grain overlay + wrapping <main>.
  return (
    <div className="relative min-h-screen bg-cream">
      <div className="grain-overlay" aria-hidden="true" />
      <Navigation />
      <main id="main-content" className="relative">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  );
}
