const BASE_URL = 'https://jacobslawncaredoctors.com';

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LawnCareService',
  name: "Jacobs Lawncare Doctors",
  // Replace with your own hosted logo once you have a custom domain
  image: `${BASE_URL}/images/hero_lawn_house.jpg`,
  url: BASE_URL,
  telephone: '+1-757-298-6757',
  email: 'Jacobslawncaredoctors@gmail.com',
  priceRange: '$$',
  sameAs: [
    'https://maps.app.goo.gl/CEetmzLpnagfQdEA8',
    'https://www.google.com/maps/place/Jacobs+Lawncare+Doctors/',
  ],
  // Service-area business — no fixed storefront
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Newport News',
    addressRegion: 'VA',
    postalCode: '23601',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '37.0871',
    longitude: '-76.4730',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '17:00',
    },
  ],
  areaServed: [
    { '@type': 'City', name: 'Newport News', containedIn: { '@type': 'State', name: 'Virginia' } },
    { '@type': 'City', name: 'Hampton',      containedIn: { '@type': 'State', name: 'Virginia' } },
    { '@type': 'City', name: 'Yorktown',     containedIn: { '@type': 'State', name: 'Virginia' } },
  ],
  serviceType: [
    'Lawn Mowing',
    'Landscaping',
    'Lawn Care',
    'Property Cleanups',
    'Hardscaping',
    'Snow Removal',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Lawn Care & Landscaping Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Lawn Mowing',
          description:
            'Professional residential and commercial lawn mowing in Newport News, Hampton, and Yorktown, VA. Consistent cuts that keep your lawn healthy and looking its best.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Landscaping',
          description:
            'Custom landscape design and installation including plant selection, bed creation, mulching, and seasonal plantings to enhance your curb appeal.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Lawn Care',
          description:
            'Complete lawn care treatments including fertilization, weed control, aeration, and overseeding to maintain a lush, green lawn year-round.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Hardscaping',
          description:
            'Patio installation, retaining walls, walkways, and outdoor living space construction using natural stone, pavers, and concrete.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Property Cleanup',
          description:
            'Seasonal and one-time property cleanups including leaf removal, debris hauling, edge cleanup, and restoration of neglected yards.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Snow Removal',
          description:
            'Residential and commercial snow plowing and salting services keeping driveways and walkways safe all winter long.',
        },
      },
    ],
  },
  // Note: aggregateRating removed — Google doesn't allow self-serving review
  // snippets on LocalBusiness/LawnCareService types. Star ratings in search
  // results come from the Google Business Profile instead.
};

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How much does lawn mowing cost in Newport News, VA?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Lawn mowing prices depend on lot size and service frequency. Jacobs Lawncare Doctors offers free, no-obligation estimates. Call 757-298-6757 or submit our online form to get your custom quote.",
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer free estimates?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Yes! Jacobs Lawncare Doctors provides free estimates for all services including lawn mowing, landscaping, hardscaping, and property cleanups. Contact us at 757-298-6757 or fill out our online form.",
      },
    },
    {
      '@type': 'Question',
      name: 'What areas do you serve?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "We serve Newport News, Hampton, and Yorktown, Virginia, including neighborhoods like Denbigh, Warwick, Deep Creek, Menchville, Hilton Village, Lee Hall, and City Center.",
      },
    },
    {
      '@type': 'Question',
      name: 'Are you licensed and insured?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Yes, Jacobs Lawncare Doctors is fully licensed and insured, giving you complete peace of mind on every job.",
      },
    },
    {
      '@type': 'Question',
      name: 'What lawn care services do you offer?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "We offer lawn mowing, full landscaping and design, lawn care treatments (fertilization, weed control, aeration), hardscaping (patios, walkways, retaining walls), property cleanups, and snow removal.",
      },
    },
    {
      '@type': 'Question',
      name: 'How do I schedule a lawn care appointment?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Call us at 757-298-6757, email Jacobslawncaredoctors@gmail.com, or fill out the form on our Contact page. We respond within one business day.",
      },
    },
  ],
};

export const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: "Jacobs Lawncare Doctors",
  url: BASE_URL,
  description: "Professional lawn care, landscaping, and hardscaping services in Newport News, Hampton, and Yorktown, VA.",
};

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// Service-page JSON-LD: Service schema + FAQPage schema generators
// Used on each /services/{slug} page alongside LocalBusiness + BreadcrumbList.

export function servicePageSchema(args: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
  areaServed: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: args.name,
    description: args.description,
    url: args.url,
    serviceType: args.serviceType,
    provider: {
      '@type': 'LocalBusiness',
      name: "Jacobs Lawncare Doctors",
      telephone: '+1-757-298-6757',
      url: BASE_URL,
    },
    areaServed: args.areaServed.map((city) => ({
      '@type': 'City',
      name: city,
      containedIn: { '@type': 'State', name: 'Virginia' },
    })),
  };
}

export function faqPageSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };
}

export function reviewSchema(review: { author: string; text: string; rating: number }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
    author: { '@type': 'Person', name: review.author },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.rating,
      bestRating: 5,
    },
    reviewBody: review.text,
    itemReviewed: {
      '@type': 'LocalBusiness',
      name: "Jacobs Lawncare Doctors",
    },
  };
}
