import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="relative min-h-screen bg-forest flex items-center justify-center overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10 text-center section-padding max-w-2xl mx-auto">
        <div className="mx-auto mb-8">
          <img src="/images/logo.png" alt="Jacobs Lawncare Doctors" className="h-20 w-auto mx-auto" />
        </div>
        <h1 className="font-serif text-8xl text-gold font-bold mb-4">404</h1>
        <h2 className="font-serif text-3xl text-cream font-bold mb-4">Page Not Found</h2>
        <p className="text-cream/70 text-lg mb-10">
          Looks like this page got lost in the tall grass. Let's get you back on the right path.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary">
            Back to Home
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/contact" className="btn-outline">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
