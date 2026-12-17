// ────────────────────────────────────────────────────────────────────────
// cities.ts — source of truth for all 3 city pages under /service-areas/
// ────────────────────────────────────────────────────────────────────────

export interface CityFaq {
  q: string;
  a: string;
}

export interface CityConfig {
  slug: string;
  name: string;                     // "Newport News"
  fullName: string;                 // "Newport News, VA"
  tileImage: string;                // background image path

  seoTitle: string;
  seoDescription: string;
  h1: string;
  valueProp: string;
  targetKeywords: string[];

  lastUpdated: string;
  readingTimeMinutes: number;

  // E-E-A-T intro
  introParagraphs: string[];        // 3 paragraphs with local specifics
  yearsOfExperience: number;

  // Local geography / what makes this city unique
  geographyParagraphs: string[];    // city-specific soil, climate, property type, etc.

  // Neighborhoods
  neighborhoods: string[];          // real neighborhoods in this city

  // Services offered (always all 7 — but per-city phrased)
  servicesOfferedIntro: string;

  // Why homeowners in this specific city choose us
  whyThisCity: { title: string; description: string }[]; // 4 items

  // Local FAQs (different from service-page FAQs — geographic focus)
  faqs: CityFaq[];

  // Google Maps embed center coordinates
  mapCenter: { lat: number; lng: number };

  // Approximate city center for schema
  postalCode: string;
  cityCoordinates: { lat: string; lng: string };

  // Final banner
  finalCtaHeadline: string;
}

// ────────────────────────────────────────────────────────────────────────
// NEWPORT NEWS (primary city)
// ────────────────────────────────────────────────────────────────────────
const newportNews: CityConfig = {
  slug: 'newport-news',
  name: 'Newport News',
  fullName: 'Newport News, VA',
  tileImage: '/images/hero_lawn_house.jpg',
  seoTitle: "Lawn Care in Newport News, VA | Mowing, Landscaping & More | Jacobs Lawncare Doctors",
  seoDescription: "Locally owned lawn care, landscaping, and hardscaping company serving Newport News, VA for 15+ years. Free estimates. Licensed & insured. Call 757-298-6757.",
  h1: 'Lawn Care & Landscaping in Newport News, VA',
  valueProp: "Newport News's trusted local lawn care and landscaping team — serving Denbigh, Warwick, Hilton Village, City Center, and every neighborhood in between.",
  targetKeywords: [
    'lawn care newport news va',
    'landscaping newport news',
    'newport news lawn service',
    'lawn mowing denbigh',
    'lawn care hilton village',
    'landscaping city center newport news',
    'lawn service warwick newport news',
  ],
  lastUpdated: '2026-01-15',
  readingTimeMinutes: 4,
  yearsOfExperience: 15,
  introParagraphs: [
    "Jacobs Lawncare Doctors has been serving Newport News, VA for over 15 years. We're not a franchise or a national chain — we're a locally owned, fully licensed, fully insured lawn care company, based right here in Newport News.",
    "If you live in Denbigh, Warwick, Hilton Village, City Center, Menchville, Deep Creek, or Lee Hall — we're probably already maintaining yards on your street. Our team knows the quirks of Newport News properties: the mature trees in Hilton Village that challenge full-sun grasses, the sandy soil near the waterfront, the clay pockets in the older Denbigh neighborhoods, and the tight access lots in City Center.",
    "Whether you need weekly mowing, a full landscape refresh, a paver patio built, or your property cleaned up after a tenant turnover — we handle it, and we handle it for people who live here.",
  ],
  geographyParagraphs: [
    "Newport News stretches nearly 19 miles from the shipyards at the south end up to the wooded neighborhoods in Denbigh. That means a huge range of yards to care for — from the tight downtown lots with mature shade trees, to the mid-century ranch homes on larger corner lots in Warwick, to the modern subdivisions in the Kiln Creek and Oyster Point area with full-sun yards and newer irrigation systems.",
    "The soil varies quite a bit across the city. Properties near Warwick Boulevard and the shipyards tend to have sandier soil from the Chesapeake Bay influence. Mid-city neighborhoods sit on a clay-heavy base that needs amendment for most landscaping work. Properties further north in Denbigh and Lee Hall lean toward loam. We factor this into every quote — the right grass, the right mulch, the right plants, all depend on where in Newport News your home sits.",
  ],
  neighborhoods: [
    'Denbigh',
    'Warwick',
    'Hilton Village',
    'City Center',
    'Oyster Point',
    'Menchville',
    'Deep Creek',
    'Lee Hall',
    'Kiln Creek',
    'Port Warwick',
  ],
  servicesOfferedIntro:
    'We offer the full range of lawn care, landscaping, and hardscaping services for Newport News homeowners — from weekly mowing to full backyard transformations to seasonal property cleanups.',
  whyThisCity: [
    {
      title: 'We live and work here',
      description:
        "Our owner Tahjay is Newport News born and raised. We don't service Newport News as an outpost of some regional operation — this is home.",
    },
    {
      title: 'We know the soil and climate',
      description:
        "Sandy along the waterfront, clay in the mid-city, loam up north. We adjust our landscaping and lawn-care approach to what actually works in each part of Newport News.",
    },
    {
      title: 'Fast local response',
      description:
        "Because we're based here, we can be on-site for estimates within 24-48 hours across most of Newport News. Emergency cleanups and storm response we can often do same-week.",
    },
    {
      title: 'Service every Newport News neighborhood',
      description:
        "From Denbigh's mature-tree streets to the tight Hilton Village lots to the modern Oyster Point developments — we service every neighborhood in the city.",
    },
  ],
  faqs: [
    {
      q: 'Do you serve all of Newport News?',
      a: "Yes. We service the entire city of Newport News, including Denbigh, Warwick, Hilton Village, City Center, Oyster Point, Menchville, Deep Creek, Lee Hall, Kiln Creek, and Port Warwick.",
    },
    {
      q: 'How quickly can you give me a quote in Newport News?',
      a: 'Most Newport News quotes happen within 24-48 hours of your call. For simple services (mowing, cleanups), we can often quote by satellite image the same day you call.',
    },
    {
      q: 'Who is the best lawn care company in Newport News?',
      a: "Jacobs Lawncare Doctors is rated 5.0 stars on Google with 60+ verified local reviews, over 15 years of Newport News experience, and is fully licensed and insured. Call 757-298-6757 for a free quote.",
    },
    {
      q: 'Do you offer emergency cleanups in Newport News?',
      a: 'Yes. Post-storm cleanups, real-estate rush cleanups, and emergency yard restoration work can often be scheduled within 3-5 business days across Newport News.',
    },
    {
      q: 'Do you work in Hilton Village?',
      a: 'Yes — Hilton Village is a regular service area for us. The neighborhood has beautiful older homes with mature trees, which means specialty care for shade-challenged lawns. We have experience with exactly these conditions.',
    },
    {
      q: 'What about new homes in Kiln Creek or Oyster Point?',
      a: 'New construction homes are a big part of our work — initial sod installation, landscape design for the front yard, and ongoing weekly mowing service once the landscape is established.',
    },
  ],
  mapCenter: { lat: 37.0871, lng: -76.4730 },
  postalCode: '23601',
  cityCoordinates: { lat: '37.0871', lng: '-76.4730' },
  finalCtaHeadline: 'Ready for reliable lawn care from a team that actually lives in Newport News?',
};

// ────────────────────────────────────────────────────────────────────────
// HAMPTON
// ────────────────────────────────────────────────────────────────────────
const hampton: CityConfig = {
  slug: 'hampton',
  name: 'Hampton',
  fullName: 'Hampton, VA',
  tileImage: '/images/hero_lawn_house.jpg',
  seoTitle: "Lawn Care in Hampton, VA | Mowing, Landscaping & Cleanup | Jacobs Lawncare Doctors",
  seoDescription: "Professional lawn care, landscaping, hardscaping, and property cleanup services in Hampton, VA. Licensed, insured, 15+ years local experience. Call 757-298-6757.",
  h1: 'Lawn Care & Landscaping in Hampton, VA',
  valueProp: 'Coastal-ready lawn care and landscaping for Hampton homeowners — we know what survives here.',
  targetKeywords: [
    'lawn care hampton va',
    'landscaping hampton',
    'hampton lawn service',
    'lawn mowing hampton virginia',
    'hampton yard cleanup',
    'hardscaping hampton va',
  ],
  lastUpdated: '2026-01-15',
  readingTimeMinutes: 4,
  yearsOfExperience: 15,
  introParagraphs: [
    "Hampton is a coastal city — which means lawns, landscaping, and hardscaping all face conditions most of Hampton Roads doesn't. Salt spray, high humidity, sandy soil near the bay, wind exposure on peninsula properties, and intense sun on open lots. Not every lawn care company knows how to work around this.",
    "Jacobs Lawncare Doctors has been servicing Hampton for over 15 years. We know which grass varieties actually hold up to the coastal conditions (St. Augustine for properties near the water, bermuda for full-sun lots, fescue only for shaded inland properties), and which landscape plants can take the salt air without dying every year.",
    "We're licensed, insured, and locally based. We service every Hampton neighborhood — from Phoebus and Buckroe Beach on the water, to the residential streets around Hampton University, to the inland communities near Langley.",
  ],
  geographyParagraphs: [
    "Hampton's coastal geography creates lawn challenges you don't see 10 miles inland. Properties along Buckroe Beach, Phoebus, and the Hampton River face saltwater spray on windy days, which discolors and kills any plant that isn't salt-tolerant. The soil near the bay is very sandy — great drainage, but almost no nutrient retention without regular amendment.",
    "Inland Hampton, closer to Langley and the Newport News border, has more typical Hampton Roads soil — clay-heavy, often compacted from older construction. That means different services depending on where in Hampton your property sits. A waterfront yard in Phoebus needs different care than an inland yard in Fox Hill.",
  ],
  neighborhoods: [
    'Phoebus',
    'Buckroe Beach',
    'Fox Hill',
    'Willow Oaks',
    'Wythe',
    'Pasture Point',
    'Northampton',
    'Riverdale',
  ],
  servicesOfferedIntro:
    'We service Hampton for weekly mowing, full landscaping, paver hardscaping, lawn treatments, sod installations, property cleanups, and snow removal.',
  whyThisCity: [
    {
      title: 'Coastal experience',
      description:
        'We know which plants and grasses survive salt air, which soil amendments are needed for sandy waterfront lots, and how to protect hardscapes from coastal weather.',
    },
    {
      title: 'Fast Hampton response',
      description:
        'Hampton is minutes from our Newport News base, so we can schedule Hampton estimates and service visits quickly.',
    },
    {
      title: 'Full service range',
      description:
        'From a one-time cleanup for a rental property in Phoebus to full landscape design for a waterfront home in Buckroe — we scale to the job.',
    },
    {
      title: 'Licensed for Hampton work',
      description:
        "Fully licensed and insured for any lawn, landscape, or hardscape work in Hampton. Waterfront properties in particular benefit from proper insurance coverage.",
    },
  ],
  faqs: [
    {
      q: 'Do you serve Hampton, VA?',
      a: 'Yes. We regularly service every neighborhood in Hampton — Phoebus, Buckroe Beach, Fox Hill, Willow Oaks, Wythe, and more. Hampton is a core part of our service area.',
    },
    {
      q: 'What grass grows best near the water in Hampton?',
      a: "For salt-exposed waterfront properties in Phoebus and Buckroe Beach, we typically recommend St. Augustine (most salt-tolerant common grass). For lots set back from the water, bermuda holds up well. Fescue generally struggles unless the yard is shaded inland.",
    },
    {
      q: 'Do you do landscaping on Hampton waterfront properties?',
      a: 'Yes. We specifically choose salt-tolerant plants for waterfront properties — crape myrtles, yuccas, oleander, rugosa roses, beach grasses, and similar. No generic big-box landscape plans.',
    },
    {
      q: 'Can you do paver patios in Hampton?',
      a: "Yes. Paver patios actually perform better than concrete in Hampton's salt-heavy air (salt eats concrete over time). Our paver installs use polymer-stabilized joints and ICPI-certified pavers for coastal durability.",
    },
    {
      q: 'How much is lawn care in Hampton?',
      a: 'Typical weekly residential mowing in Hampton runs $40-$75 depending on lot size. Full landscaping projects start around $1,500 for a single-bed refresh. Call 757-298-6757 for a free Hampton quote.',
    },
    {
      q: 'Do you handle rental property cleanups in Hampton?',
      a: "Yes. We regularly work with Hampton landlords and property managers on rental turnover cleanups. Fast turnaround (3-7 business days typically), flat pricing, we invoice directly.",
    },
  ],
  mapCenter: { lat: 37.0299, lng: -76.3452 },
  postalCode: '23666',
  cityCoordinates: { lat: '37.0299', lng: '-76.3452' },
  finalCtaHeadline: "Ready for lawn care that actually holds up to coastal Hampton conditions?",
};

// ────────────────────────────────────────────────────────────────────────
// YORKTOWN
// ────────────────────────────────────────────────────────────────────────
const yorktown: CityConfig = {
  slug: 'yorktown',
  name: 'Yorktown',
  fullName: 'Yorktown, VA',
  tileImage: '/images/hero_lawn_house.jpg',
  seoTitle: "Lawn Care in Yorktown, VA | Mowing, Landscaping & Cleanup | Jacobs Lawncare Doctors",
  seoDescription: "Premium lawn care, landscaping, and hardscaping in Yorktown, VA — including historic neighborhoods and larger-lot homes. Licensed & insured. Call 757-298-6757.",
  h1: 'Lawn Care & Landscaping in Yorktown, VA',
  valueProp: 'Lawn care and landscaping built for Yorktown properties — historic homes, larger lots, and the discerning homeowners who own them.',
  targetKeywords: [
    'lawn care yorktown va',
    'landscaping yorktown',
    'yorktown lawn service',
    'lawn mowing yorktown virginia',
    'hardscaping yorktown',
    'yorktown yard cleanup',
  ],
  lastUpdated: '2026-01-15',
  readingTimeMinutes: 4,
  yearsOfExperience: 15,
  introParagraphs: [
    "Yorktown is a different kind of service area. Larger lots, historic homes with long-established landscapes, and homeowners who expect their lawn to reflect the character of the property. Jacobs Lawncare Doctors has been servicing Yorktown for over 15 years, with the equipment and experience required to handle the acreage and craftsmanship most Yorktown properties deserve.",
    "We handle everything from weekly mowing on larger lots (where residential push mowers just don't cut it — literally), to landscape refreshes that respect the historic character of homes in the Colonial National Historical Park area, to full paver patios and hardscape projects on properties with the room to do them right.",
    "We're licensed, fully insured, and equipped for the scale of work Yorktown properties need. When a yard is 3/4 of an acre, it takes commercial equipment and a proper crew to do it justice.",
  ],
  geographyParagraphs: [
    "Yorktown properties tend to be larger, more wooded, and set on loam-to-clay soil that generally grows grass well — once treatment programs are dialed in. The surrounding York River influence means slightly cooler mornings than Newport News proper and more humidity, which affects disease pressure on lawns.",
    "We see a lot of Yorktown properties with long-established landscapes — decades-old trees, mature shrubs, and hardscape that's outlived its original installation. Our work here often involves restoring or refreshing rather than starting from scratch. We approach Yorktown properties with that context in mind.",
  ],
  neighborhoods: [
    'Historic Yorktown',
    'Tabb',
    'Grafton',
    'Seaford',
    'Dare',
    'Edgehill',
    'Yorkshire',
    'Kiln Creek',
  ],
  servicesOfferedIntro:
    "We service Yorktown for weekly and bi-weekly mowing, landscape design, hardscape construction, seasonal lawn treatments, sod installation, full property cleanups, and priority snow removal.",
  whyThisCity: [
    {
      title: 'Equipped for larger lots',
      description:
        "Most of our Yorktown work involves lots in the 1/2-acre to full-acre range. We run commercial equipment specifically because of this kind of work.",
    },
    {
      title: 'Respect for established landscapes',
      description:
        "Yorktown properties often have decades of landscape maturity we want to preserve. We approach these projects with a restoration mindset, not a demolition one.",
    },
    {
      title: 'Hardscape specialists',
      description:
        "Yorktown lots often have the room and budget to do hardscaping properly — patios, walkways, retaining walls, full outdoor living spaces. We handle these projects end-to-end.",
    },
    {
      title: 'Discreet, professional crews',
      description:
        "Our crews are uniformed, on time, and respectful of the high-end character most Yorktown properties have. No loud crews, no property damage, no surprises.",
    },
  ],
  faqs: [
    {
      q: 'Do you service Yorktown?',
      a: 'Yes. Yorktown is a regular service area for us, including Historic Yorktown, Tabb, Grafton, Seaford, Dare, Edgehill, and Yorkshire.',
    },
    {
      q: 'Can you handle larger Yorktown lots?',
      a: "Yes. We run commercial zero-turn mowers specifically for lots in the 1/2-acre to full-acre range. Residential push mowers take hours on a lot that size; our equipment finishes in 30-45 minutes.",
    },
    {
      q: 'Do you do work on historic Yorktown properties?',
      a: "Yes. We approach historic properties with restoration and preservation in mind — we're not trying to tear out your 50-year-old camellia bed. We refresh and maintain what's working and thoughtfully replace what isn't.",
    },
    {
      q: 'How much does landscaping cost in Yorktown?',
      a: "Yorktown landscaping projects vary significantly by scope. Single-bed refreshes start around $1,500; full-property refreshes with new plants, mulching, and edging typically run $5,000-$15,000. Paver hardscape projects range from $5,000 (small walkway) to $40,000+ (full outdoor living space).",
    },
    {
      q: 'Can you do lawn treatments on an acre lot?',
      a: "Yes. We service properties up to and beyond an acre for fertilization, aeration, overseeding, and weed control. Our equipment is sized accordingly — broadcast spreaders, sprayers, and commercial aerators designed for the scale.",
    },
    {
      q: 'Do you offer priority snow removal for Yorktown?',
      a: 'Yes. Yorktown is one of our core snow-removal service areas. Get on our priority list before the first forecast by calling 757-298-6757 in October or November.',
    },
  ],
  mapCenter: { lat: 37.2387, lng: -76.5100 },
  postalCode: '23692',
  cityCoordinates: { lat: '37.2387', lng: '-76.5100' },
  finalCtaHeadline: 'Ready for lawn care that matches the quality of your Yorktown property?',
};

// ────────────────────────────────────────────────────────────────────────
// EXPORT
// ────────────────────────────────────────────────────────────────────────

export const CITIES: CityConfig[] = [newportNews, hampton, yorktown];

export function getCityBySlug(slug: string): CityConfig | undefined {
  return CITIES.find((c) => c.slug === slug);
}
