'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface ServiceFAQProps {
  faqs: { q: string; a: string }[];
}

/**
 * Accordion FAQ. First question is expanded by default per Google's
 * guidance that hidden-by-default content gets slightly less ranking
 * weight than visible content.
 */
export default function ServiceFAQ({ faqs }: ServiceFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="bg-cream/10 backdrop-blur-sm border border-cream/20 rounded-xl overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-cream/5 transition-colors"
              aria-expanded={isOpen}
            >
              <span className="font-semibold text-cream text-base sm:text-lg">{faq.q}</span>
              <ChevronDown
                className={`w-5 h-5 text-gold flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-cream/90 text-base leading-relaxed">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
