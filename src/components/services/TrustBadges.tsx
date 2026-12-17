import { Star, ShieldCheck, Award, MapPin } from 'lucide-react';

interface TrustBadgesProps {
  yearsOfExperience: number;
  city?: string;
}

/**
 * Row of E-E-A-T signals: 5-star rating, licensed + insured, years of
 * experience, local presence. Shown in the intro block of every service
 * and city page.
 */
export default function TrustBadges({ yearsOfExperience, city = 'Newport News' }: TrustBadgesProps) {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <div className="flex items-center gap-2 bg-gold/20 backdrop-blur-sm border border-gold/40 rounded-full px-4 py-2">
        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
          ))}
        </div>
        <span className="text-cream text-xs font-semibold">5.0 on Google</span>
      </div>

      <div className="flex items-center gap-2 bg-cream/10 backdrop-blur-sm border border-cream/30 rounded-full px-4 py-2">
        <ShieldCheck className="w-4 h-4 text-gold" aria-hidden="true" />
        <span className="text-cream text-xs font-semibold">Licensed &amp; Insured</span>
      </div>

      <div className="flex items-center gap-2 bg-cream/10 backdrop-blur-sm border border-cream/30 rounded-full px-4 py-2">
        <Award className="w-4 h-4 text-gold" aria-hidden="true" />
        <span className="text-cream text-xs font-semibold">{yearsOfExperience}+ Years Experience</span>
      </div>

      <div className="flex items-center gap-2 bg-cream/10 backdrop-blur-sm border border-cream/30 rounded-full px-4 py-2">
        <MapPin className="w-4 h-4 text-gold" aria-hidden="true" />
        <span className="text-cream text-xs font-semibold">Locally Owned in {city}</span>
      </div>
    </div>
  );
}
