import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    "Privacy Policy for Jacobs Lawncare Doctors — your trusted lawn care, landscaping, and hardscaping company serving Newport News, Hampton, Yorktown, and the Hampton Roads area of Virginia. Learn how we protect customer information.",
  keywords: [
    'lawn care Newport News',
    'landscaping Newport News VA',
    'hardscaping Hampton Roads',
    'lawn mowing Hampton VA',
    'property cleanup Yorktown',
    'snow removal Newport News',
    'Jacobs Lawncare Doctors privacy',
    'Virginia lawn care privacy policy',
  ],
  alternates: { canonical: 'https://jacobslawncaredoctors.com/privacy' },
  openGraph: {
    title: "Privacy Policy | Jacobs Lawncare Doctors",
    description:
      "How Jacobs Lawncare Doctors — Newport News, Hampton, and Yorktown's trusted lawn care and landscaping company — collects, uses, and protects your information.",
    url: 'https://jacobslawncaredoctors.com/privacy',
    images: [{ url: 'https://jacobslawncaredoctors.com/images/hero_lawn_house.jpg', width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = 'April 10, 2026';

export default function PrivacyPolicy() {
  return (
    <main className="bg-cream min-h-screen pt-24 sm:pt-32 pb-16 sm:pb-20">
      <article className="px-5 sm:px-8 lg:px-12 max-w-3xl mx-auto">
        <header className="mb-8 sm:mb-12">
          <p className="text-gold uppercase tracking-widest text-xs sm:text-sm font-semibold mb-2 sm:mb-3">
            Legal
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-forest font-bold mb-3 sm:mb-4 leading-tight">
            Privacy Policy
          </h1>
          <p className="text-forest/60 text-xs sm:text-sm">
            Last Updated: {LAST_UPDATED}
          </p>
        </header>

        <div className="space-y-6 sm:space-y-8 text-forest/90 leading-relaxed text-sm sm:text-base">
          <section>
            <p>
              Jacobs Lawncare Doctors (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is a
              locally owned and operated <strong>lawn care, landscaping, and hardscaping
              company serving Newport News, Hampton, Yorktown, and the greater Hampton
              Roads area of Virginia</strong>. We take the privacy of our customers and
              website visitors seriously. This Privacy Policy explains what information
              we collect through our website at{' '}
              <Link href="/" className="text-gold hover:underline">
                jacobslawncaredoctors.com
              </Link>
              , how we use it when you request lawn mowing, landscape design, paver
              installation, property cleanups, snow removal, or any of our other
              professional outdoor services, and the choices you have about your
              information. By using our website or requesting a free estimate, you agree
              to the practices described below.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-forest font-bold mt-8 sm:mt-10 mb-3 sm:mb-4">
              1. Information We Collect
            </h2>
            <p className="mb-3">
              When you visit our Newport News lawn care website or request a free
              estimate for landscaping, hardscaping, or lawn maintenance services, we
              only collect information you choose to give us or that is automatically
              gathered for site security. Specifically:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Quote request information:</strong> When you fill out our contact
                form to request a free lawn care estimate, landscaping consultation,
                paver patio quote, property cleanup, or snow removal service, we collect
                your name, phone number, email address, service address in Newport News,
                Hampton, Yorktown, or the surrounding Hampton Roads area, the specific
                service you need, and any message you include about your yard or
                property.
              </li>
              <li>
                <strong>Communications:</strong> If you call, text, or email our
                Newport News lawn care team, we retain a record of the conversation so
                we can schedule your appointment, follow up with estimates, and deliver
                reliable, professional service throughout the Hampton Roads area.
              </li>
              <li>
                <strong>Basic technical information:</strong> Our hosting provider
                automatically records standard web traffic data such as IP address,
                browser type, pages viewed, and timestamps. We use this only to keep the
                site secure and monitor performance.
              </li>
              <li>
                <strong>Cookies:</strong> We do not use advertising or tracking cookies.
                Our site may use minimal functional cookies required for the page to work
                correctly.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-forest font-bold mt-8 sm:mt-10 mb-3 sm:mb-4">
              2. How We Use Your Information
            </h2>
            <p className="mb-3">
              We use the information you provide to deliver the high-quality lawn care
              and landscaping services our Hampton Roads customers expect. Specifically,
              we use your information to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Respond to free estimate requests for lawn mowing, landscaping,
                hardscaping, lawn care treatments, property cleanups, and snow removal.
              </li>
              <li>
                Schedule service appointments for your Newport News, Hampton, or
                Yorktown property.
              </li>
              <li>
                Contact you about your estimate, crew arrival times, job progress, or
                completed work on your lawn or landscape project.
              </li>
              <li>Send invoices, receipts, and seasonal service reminders.</li>
              <li>
                Improve our website, our service offerings, and the overall customer
                experience for homeowners and property managers across the Peninsula.
              </li>
              <li>Comply with Virginia state and federal legal obligations.</li>
            </ul>
            <p className="mt-3">
              <strong>
                We do not sell, rent, or trade your personal information to anyone,
                ever.
              </strong>{' '}
              Your trust is the foundation of our reputation as one of the most
              highly-rated lawn care companies in Newport News.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-forest font-bold mt-8 sm:mt-10 mb-3 sm:mb-4">
              3. How We Share Information
            </h2>
            <p className="mb-3">
              We only share your information in the following limited situations:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Service providers:</strong> We use trusted third-party services to
                run our website and business, including Vercel (website hosting), Google
                (email delivery via Gmail), and GoHighLevel (customer relationship
                management). These providers only process your data to help us operate
                and are bound by their own privacy practices.
              </li>
              <li>
                <strong>Legal requirements:</strong> We may disclose information if
                required by law, court order, or to protect our rights, property, or the
                safety of others.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-forest font-bold mt-8 sm:mt-10 mb-3 sm:mb-4">
              4. Text Messaging
            </h2>
            <p>
              If you provide us with a phone number when requesting lawn care,
              landscaping, or hardscaping services, you may receive text messages from
              Jacobs Lawncare Doctors related to your free estimate, appointment
              scheduling, or ongoing lawn maintenance service in Newport News, Hampton,
              Yorktown, or anywhere else we serve in Hampton Roads. Standard message and
              data rates may apply. You can opt out of text communications at any time
              by replying STOP or by contacting us directly at 757-298-6757.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-forest font-bold mt-8 sm:mt-10 mb-3 sm:mb-4">
              5. Data Retention
            </h2>
            <p>
              We keep quote and customer records for as long as needed to provide
              service, maintain accurate business records, and comply with tax and legal
              requirements. If you would like your information removed from our records,
              contact us and we will delete it unless we are required to retain it.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-forest font-bold mt-8 sm:mt-10 mb-3 sm:mb-4">
              6. Security
            </h2>
            <p>
              Our website is served over HTTPS and form submissions are transmitted
              securely. We take reasonable steps to protect the information you share
              with us, but no method of transmission over the internet is 100% secure. We
              cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-forest font-bold mt-8 sm:mt-10 mb-3 sm:mb-4">
              7. Children&apos;s Privacy
            </h2>
            <p>
              Our services are intended for adult property owners and residents. We do
              not knowingly collect personal information from children under 13. If you
              believe a child has submitted information to us, please contact us and we
              will delete it.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-forest font-bold mt-8 sm:mt-10 mb-3 sm:mb-4">
              8. Your Rights
            </h2>
            <p className="mb-3">You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Ask what personal information we have about you.</li>
              <li>Request that we correct or update your information.</li>
              <li>Request that we delete your information from our records.</li>
              <li>Opt out of communications at any time.</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, contact us using the details below.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-forest font-bold mt-8 sm:mt-10 mb-3 sm:mb-4">
              9. Third-Party Links
            </h2>
            <p>
              Our website may include links to third-party sites such as our Google
              Business Profile or social media pages. We are not responsible for the
              privacy practices of those sites, and we encourage you to review their
              privacy policies.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-forest font-bold mt-8 sm:mt-10 mb-3 sm:mb-4">
              10. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Any updates will be
              posted on this page with a new effective date. Your continued use of our
              website after changes are posted means you accept the revised policy.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl text-forest font-bold mt-8 sm:mt-10 mb-3 sm:mb-4">
              11. Contact Us
            </h2>
            <p className="mb-3">
              If you have any questions about this Privacy Policy or how your information
              is handled, please reach out:
            </p>
            <div className="bg-forest text-cream p-6 rounded-2xl not-prose">
              <p className="font-bold text-gold text-lg mb-2">
                Jacobs Lawncare Doctors
              </p>
              <p>
                Phone:{' '}
                <a href="tel:+17572986757" className="text-gold hover:underline">
                  757-298-6757
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href="mailto:Jacobslawncaredoctors@gmail.com"
                  className="text-gold hover:underline break-all"
                >
                  Jacobslawncaredoctors@gmail.com
                </a>
              </p>
              <p>Serving Newport News, Hampton, and Yorktown, VA</p>
            </div>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-forest/20">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-forest hover:text-gold transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </article>
    </main>
  );
}
