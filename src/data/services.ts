// ────────────────────────────────────────────────────────────────────────
// services.ts — single source of truth for all 7 service pages.
// Every piece of content on every /services/{slug} page comes from here.
// Changing wording means editing this file only.
// ────────────────────────────────────────────────────────────────────────

export type MascotVariant =
  | 'mowing' | 'landscaping' | 'hardscaping'
  | 'lawncare' | 'raking' | 'shoveling' | 'waving';

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceIncludedItem {
  title: string;
  description: string;
}

export interface ServiceProblem {
  title: string;
  description: string;
}

export interface ServiceTestimonial {
  author: string;
  text: string;
  location?: string;
  rating: number;
}

export interface AuthorityLink {
  label: string;
  url: string;
  description: string;
}

export interface RelatedService {
  slug: string;
  title: string;
  description: string;
  mascot: MascotVariant;
}

export interface ServiceConfig {
  // Identity
  slug: string;
  title: string;                   // e.g. "Lawn Mowing"
  mascot: MascotVariant;
  tileImage: string;               // path to background image
  ctaText: string;                 // e.g. "Get My Mowing Quote"

  // SEO
  seoTitle: string;
  seoDescription: string;
  h1: string;
  targetKeywords: string[];
  valueProp: string;               // 1-line under H1

  // Freshness
  lastUpdated: string;             // ISO date
  readingTimeMinutes: number;

  // Intro (E-E-A-T)
  introParagraphs: string[];
  yearsOfExperience: number;

  // Body content
  serviceExplanation: string[];    // 2-3 paragraphs
  commonProblems: ServiceProblem[];// 6 items
  whatsIncluded: ServiceIncludedItem[]; // 6-8 items
  equipmentSentence: string;       // ONE sentence with brand tie-in
  process: { title: string; description: string }[]; // 4 steps

  // Trust
  whyChooseUs: { title: string; description: string }[]; // 6 items

  // Pricing
  pricingFactors: string[];        // 4-6 bullets

  // FAQ (6-8 items, mix voice-search + declarative)
  faqs: ServiceFaq[];

  // Testimonials
  testimonials: ServiceTestimonial[]; // 2-3

  // Authority outbound link
  authorityLink: AuthorityLink;

  // Internal linking
  relatedServices: RelatedService[];

  // Final banner
  finalCtaHeadline: string;
}

// ────────────────────────────────────────────────────────────────────────
// LAWN MOWING
// ────────────────────────────────────────────────────────────────────────
const lawnMowing: ServiceConfig = {
  slug: 'lawn-mowing',
  title: 'Lawn Mowing',
  mascot: 'mowing',
  tileImage: '/images/tile-mowing.png',
  ctaText: 'Get My Mowing Quote',
  seoTitle: "Lawn Mowing Service in Newport News, VA | Weekly & Bi-Weekly | Jacobs Lawncare Doctors",
  seoDescription: "Professional lawn mowing in Newport News, Hampton & Yorktown. Weekly, bi-weekly, or one-time cuts. Crisp edges, clean stripes, every visit. Free estimate — call 757-298-6757.",
  h1: 'Lawn Mowing Service in Newport News, VA',
  targetKeywords: [
    'lawn mowing newport news',
    'grass cutting service near me',
    'weekly lawn mowing hampton va',
    'affordable lawn care newport news',
    'lawn mowing prices near me',
    'yard cutting service yorktown va',
  ],
  valueProp: 'Weekly and bi-weekly mowing that keeps your yard consistently sharp — without chasing us down.',
  lastUpdated: '2026-01-15',
  readingTimeMinutes: 5,
  yearsOfExperience: 15,
  introParagraphs: [
    "The team at Jacobs Lawncare Doctors has been mowing Newport News yards for over 15 years. We're a locally owned, licensed, and fully insured lawn care company — the same crew shows up every visit, so your yard gets consistent results week after week.",
    "Whether you need reliable weekly mowing during the growing season, bi-weekly service for a lower-maintenance yard, or a one-time cut to catch up on an overgrown lawn, we handle it all across Newport News, Hampton, and Yorktown. Our commercial-grade equipment cuts faster and cleaner than residential mowers, which means less time spent in your yard and a crisper finish on every pass.",
    "We built this business on a simple promise: we answer the phone, we show up on schedule, and we treat every lawn like it's our own.",
  ],
  serviceExplanation: [
    "Lawn mowing isn't just about cutting grass — it's about maintaining the health of your turf while keeping your curb appeal dialed in. The height you cut, the sharpness of your blades, the pattern you mow in, and even what day of the week you cut all affect how your lawn grows back.",
    "We mow at the optimal height for your specific grass type (bermuda, fescue, zoysia, or St. Augustine), rotate our mowing patterns weekly to prevent ruts, and keep our blades sharp so we're slicing — not tearing — the grass. That difference is visible within two visits: a lawn mowed by pros stays greener, recovers faster, and chokes out weeds naturally.",
    "Every visit includes trimming around beds, fences, and obstacles, edging along driveways and walkways, and blowing down hard surfaces so we leave your property cleaner than we found it.",
  ],
  commonProblems: [
    { title: 'No time to mow yourself', description: 'Between work and family, keeping up with weekly mowing is a constant battle. We take it off your plate entirely.' },
    { title: 'Unreliable mowing service', description: 'Tired of your previous mower ghosting you after a couple of months? We show up every scheduled visit, rain delays only.' },
    { title: 'Uneven or scalped lawn', description: 'Mowing too short or with dull blades damages the grass. We dial in the right height for your specific grass type.' },
    { title: 'Ruts in the lawn', description: 'Mowing the same pattern every time creates tire paths. We rotate directions weekly to keep your lawn even.' },
    { title: 'Long wait for first cut of the season', description: 'We start our season early and can have you on the calendar with 2-3 business days notice.' },
    { title: 'Overgrown yard after skipped service', description: "Yard gotten away from you? We handle catch-up cuts as a one-time service, then you can decide if you want us on rotation." },
  ],
  whatsIncluded: [
    { title: 'Full mow to proper height', description: "Cut at the optimal height for your grass type — not the shortest setting like most budget services." },
    { title: 'String-trimming', description: 'Around fences, beds, trees, AC units, and any obstacle the mower misses.' },
    { title: 'Edging', description: 'Along driveways, walkways, and hardscapes for that crisp, professional finish.' },
    { title: 'Hard-surface blow-off', description: 'Driveway, walkways, patio, and porch cleared of clippings before we leave.' },
    { title: 'Rotating mow patterns', description: 'We change direction weekly to prevent ruts and encourage upright growth.' },
    { title: 'Consistent schedule', description: 'Same day, same crew, same quality every visit.' },
    { title: 'Blade sharpness guarantee', description: 'Our blades are sharpened on a strict schedule so every cut is clean, not torn.' },
  ],
  equipmentSentence: "We run commercial-grade Exmark and Scag zero-turn mowers that cut three times faster than residential equipment — which means we're in and out of your yard quickly, and your grass heals faster after each pass.",
  process: [
    { title: 'Request a free quote', description: 'Call us at 757-298-6757 or fill out the form on our contact page. We respond within one business day.' },
    { title: 'Free property walk-through', description: "We'll visit your property (or pull up a satellite image for smaller lots) to measure your yard, note any obstacles, and give you a firm price." },
    { title: 'Scheduled service starts', description: "You're added to our route on the day that works best for your area. Same day every week — no guessing." },
    { title: 'Follow-up and adjustments', description: "After the first couple of cuts, we check in to make sure everything's dialed in — height, edges, schedule. Tweaks are free." },
  ],
  whyChooseUs: [
    { title: 'Locally owned and operated', description: "We're based right here in Newport News — not a franchise, not an app. You'll know the owner's name." },
    { title: 'Licensed and fully insured', description: 'General liability + workers comp coverage. You are never on the hook if something goes wrong.' },
    { title: '5.0 stars on Google', description: 'Over 60 verified Google reviews from neighbors across Hampton Roads.' },
    { title: 'We answer the phone', description: 'Real humans, real voicemails, real response times. No hold music, no offshore call center.' },
    { title: 'Transparent pricing', description: 'No surprise fees, no price hikes mid-season. The quote we give you is the price you pay.' },
    { title: 'Same crew every visit', description: 'Not a rotating cast of subcontractors. You see the same people every week and they get to know your yard.' },
  ],
  pricingFactors: [
    'Size of your lawn — measured in square feet of actual turf, not total lot size',
    'Mowing frequency — weekly service costs less per visit than bi-weekly or one-time',
    'Terrain and obstacles — steep slopes, trees, beds, and gates all affect time on site',
    'Edging and trimming needs — longer beds and fence lines add a few minutes per visit',
    'Grass type and growth rate — faster-growing grasses may need tighter schedules during peak season',
    'Access — gated backyards, difficult parking, or tight access routes may factor in',
  ],
  faqs: [
    { q: 'How much does lawn mowing cost in Newport News?', a: 'Most residential lawn mowing in Newport News runs between $35 and $75 per visit, depending on lot size, frequency, and how much trimming or edging is needed. We offer free, no-obligation estimates — call 757-298-6757 for a quote specific to your yard.' },
    { q: 'How often should I mow my lawn in Virginia?', a: "In Hampton Roads, most lawns need weekly mowing from April through October during peak growing season. Bi-weekly mowing is usually fine in early spring and late fall. Mowing too infrequently (longer than 10 days in summer) stresses the grass and invites weeds." },
    { q: 'Do you provide your own mowing equipment?', a: 'Yes. We bring everything — commercial zero-turn mowers, line trimmers, edgers, and blowers. You do not need to provide anything, not even gas or water.' },
    { q: 'Who does lawn mowing in Newport News?', a: "Jacobs Lawncare Doctors is a locally owned, licensed, and insured lawn mowing service covering Newport News, Hampton, and Yorktown. We've been serving homeowners across Hampton Roads for over 15 years. Call 757-298-6757 for a free quote." },
    { q: 'Can I skip a week if my grass is not growing much?', a: 'Absolutely — we offer flexible scheduling. In early spring, late fall, or during drought periods when growth slows, many customers switch to bi-weekly service. We work with your schedule, not against it.' },
    { q: "What happens if it rains on my scheduled day?", a: "We shift the visit to the next available day that week. Mowing wet grass is bad for your lawn (clumping, ruts, disease spread) so we intentionally wait for it to dry." },
    { q: 'Do you haul away grass clippings?', a: 'For standard mowing, we mulch clippings back into the lawn (they return nitrogen to the soil and disappear within a day). If you prefer bagging — or for one-time overgrown cuts where clippings are too heavy to mulch — we bag and haul at no extra charge.' },
    { q: 'How do I know the crew is the same every visit?', a: 'We assign you a dedicated crew based on your route, and they stay consistent through the season. If we ever have to swap someone in due to scheduling, we notify you in advance.' },
  ],
  testimonials: [
    {
      author: 'T Davenport',
      text: "Jacobs did an excellent job on my lawn. I'm a first time customer and my grass looks perfect and clean cut. I definitely would recommend Tahjay Jacobs and crew to cut your grass because they do great works.",
      rating: 5,
    },
    {
      author: 'Syncere Bullin',
      text: "Wow, talk about a man who knows how to cut grass. My grass looks perfect and clean and it's the simple fact that he works by himself! 10/10 would recommend.",
      rating: 5,
    },
    {
      author: 'Jason Saunders',
      text: 'They did a great job on one of the hottest days of the year. They stayed until the yard work was performed the way he said he would do it. They also kept me updated with text the day before. I will definitely use them from now on.',
      rating: 5,
    },
  ],
  authorityLink: {
    label: 'Virginia Cooperative Extension — Lawn Care Guide',
    url: 'https://www.pubs.ext.vt.edu/430/430-520/430-520.html',
    description: "Research-based guidance on mowing heights, watering, and fertilization for Virginia lawns from Virginia Tech's Cooperative Extension.",
  },
  relatedServices: [
    { slug: 'lawn-care', title: 'Lawn Care Treatments', description: 'Fertilization, aeration, and weed control to go with your mowing.', mascot: 'lawncare' },
    { slug: 'property-cleanup', title: 'Property Cleanup', description: 'Seasonal leaf removal and yard restoration.', mascot: 'raking' },
  ],
  finalCtaHeadline: 'Ready for a yard that looks sharp every single week?',
};

// ────────────────────────────────────────────────────────────────────────
// LANDSCAPING
// ────────────────────────────────────────────────────────────────────────
const landscaping: ServiceConfig = {
  slug: 'landscaping',
  title: 'Landscaping',
  mascot: 'landscaping',
  tileImage: '/images/tile-landscaping-hd.webp',
  ctaText: 'Get My Landscape Quote',
  seoTitle: "Landscaping in Newport News, VA | Design & Installation | Jacobs Lawncare Doctors",
  seoDescription: "Custom landscaping, flower bed design, mulching, and plant installation in Newport News, Hampton, and Yorktown. Transform your yard — free estimates. Call 757-298-6757.",
  h1: 'Landscaping & Yard Design in Newport News, VA',
  targetKeywords: [
    'landscaping newport news va',
    'landscaper near me',
    'landscape design hampton va',
    'flower bed installation newport news',
    'mulching service near me',
    'yard transformation newport news',
  ],
  valueProp: 'Custom flower beds, plant installations, and full yard transformations built for the Hampton Roads climate.',
  lastUpdated: '2026-01-15',
  readingTimeMinutes: 5,
  yearsOfExperience: 15,
  introParagraphs: [
    "Jacobs Lawncare Doctors has been designing and installing landscapes for Newport News homeowners for over 15 years. We're licensed, fully insured, and deeply familiar with what actually grows — and what doesn't — in the Hampton Roads climate.",
    "From fresh flower beds that add instant curb appeal to complete backyard transformations that turn neglected lots into usable outdoor living space, we handle the full design-to-dirt process. No subcontractors, no sales pressure — just a direct conversation about what you want your yard to look like and a clear plan to get there.",
    "We serve homeowners across Newport News, Hampton, and Yorktown, with particular experience in the coastal conditions these neighborhoods face: salt exposure, sandy-to-clay soil transitions, and the humidity that defines our Tidewater summers.",
  ],
  serviceExplanation: [
    "Landscaping is more than dropping some plants in the ground. A well-designed landscape considers drainage, sun exposure, mature plant size, seasonal color rotation, and how the space actually gets used — so you're not replanting every couple of years because something didn't survive.",
    "We start every project with an on-site walkthrough where we look at how water flows through your yard, where the sun hits during different seasons, and what you want the space to feel like. Then we recommend plants that match your conditions and your vision, install everything properly (including soil amendment and proper root depth), and mulch it all to conserve moisture and suppress weeds.",
    "Whether it's a single flower bed, a complete front-yard refresh, or a multi-phase backyard transformation, we scope the work to match your budget and your timeline.",
  ],
  commonProblems: [
    { title: 'Plants keep dying every year', description: "Usually a mismatch between the plant and your soil or sun exposure. We pick plants built for Hampton Roads — not big-box generic." },
    { title: 'Beds look messy and overgrown', description: 'We clean out existing beds, reshape the edges, remove weeds to the root, and add a fresh layer of mulch.' },
    { title: 'No curb appeal for a home sale', description: "Selling your house? A well-designed front-yard refresh typically returns 2-5x its cost in perceived home value." },
    { title: 'Soggy spots after rain', description: 'We address drainage issues before planting — French drains, grading, or plant selection that thrives in wet conditions.' },
    { title: 'Boring or dated landscape', description: "If your yard still has 1990s shrubs in a straight line along the foundation, we can redesign it with modern plant choices and cleaner bed shapes." },
    { title: 'Want color year-round', description: 'We design layered plantings so something is always blooming — from spring azaleas to fall camellias to winter evergreens.' },
  ],
  whatsIncluded: [
    { title: 'On-site design consultation', description: "We walk your property with you, discuss your vision, and recommend what will actually thrive." },
    { title: 'Custom bed shaping and edging', description: 'Clean, curved bed lines that look professional and make mowing easier.' },
    { title: 'Soil preparation and amendment', description: "Most local soils need amendment — we add compost and correct pH before planting." },
    { title: 'Plant selection and sourcing', description: "We source healthy, regionally appropriate plants — no dying discount-shelf rejects." },
    { title: 'Professional installation', description: 'Proper planting depth, root separation, and watering to give each plant the best shot at surviving.' },
    { title: 'Mulch application', description: 'Hardwood mulch at 2-3 inches — enough to retain moisture and suppress weeds without suffocating plants.' },
    { title: 'Clean-up and haul-away', description: 'We take all debris, old plants, and packaging with us. You come home to a finished yard, not a construction zone.' },
    { title: 'Post-install care guide', description: 'We leave you with a one-page watering and maintenance guide so your new landscape actually lasts.' },
  ],
  equipmentSentence: "We use professional bed edgers, pole saws, and mulch spreaders so installation is clean and precise — and we bring our own compost, topsoil, and mulch so you don't have to coordinate deliveries from different suppliers.",
  process: [
    { title: 'Free consultation', description: "Walk your property with us. Tell us what you want, what you don't want, and what your budget looks like." },
    { title: 'Design proposal', description: "We send a written proposal with plant list, bed layout, and firm pricing. You approve what you like, tweak what you don't." },
    { title: 'Install day(s)', description: 'Most single-bed projects are done in one day. Larger transformations may take 2-5 days. You get a firm start and finish timeline up front.' },
    { title: 'Walkthrough and care guide', description: "When we're done, we walk the finished landscape with you, answer questions, and leave a printed care guide for the first 90 days." },
  ],
  whyChooseUs: [
    { title: 'Regionally experienced', description: 'Over 15 years of installing landscapes specifically in the Hampton Roads climate — we know what survives.' },
    { title: 'Licensed and insured', description: 'Fully covered general liability insurance so your property is protected on every install.' },
    { title: 'Real design, not plop-and-pray', description: 'We actually consider drainage, sun, and mature size — not just arrange whatever plants are on sale.' },
    { title: 'Transparent pricing', description: "Itemized written proposals so you know exactly what each plant, yard of mulch, and hour of labor costs." },
    { title: 'No subcontractors', description: 'The same crew that quotes the job does the install. No surprise strangers on your property.' },
    { title: '5.0 stars on Google', description: 'Over 60 verified local reviews speak to the quality of our landscape work.' },
  ],
  pricingFactors: [
    'Bed size — measured in square feet of planted area',
    'Plant choices — flowering shrubs and perennials vary widely in price',
    'Soil condition — heavy clay or rocky soil requires more amendment and labor',
    'Mulch quantity — measured in cubic yards delivered',
    'Hardscape edging — stone or steel edging adds material + install cost',
    'Removal of existing landscaping — old shrubs, stumps, or weeds add prep time',
  ],
  faqs: [
    { q: 'How much does landscaping cost in Newport News?', a: 'Small front-yard refreshes typically start around $1,500-$3,000. Full backyard transformations with new beds, plants, and mulch range from $5,000 to $20,000+. We provide free on-site estimates with detailed written proposals — call 757-298-6757.' },
    { q: 'When is the best time to landscape in Virginia?', a: 'Spring (March-May) and fall (September-November) are ideal — mild temperatures and regular rain help new plants establish. Summer installs work too but require more frequent watering. We landscape year-round except during hard freezes.' },
    { q: 'What plants grow best in Hampton Roads?', a: 'Our sandy coastal soil and humid summers favor plants like crape myrtle, knockout roses, liriope, loropetalum, camellias, azaleas, and native grasses. We avoid finicky northern plants that struggle in our heat and humidity.' },
    { q: "Do you provide landscape design services?", a: "Yes. Most of our projects include on-site design consultation at no extra charge. For large or complex projects we can provide detailed CAD drawings, though most homeowners find our written proposals and photo references sufficient." },
    { q: 'Can you work with my existing landscape?', a: "Absolutely. A lot of our work is refreshing or redesigning around what's already there — saving mature plants that are healthy, removing ones that aren't, and filling in the gaps." },
    { q: 'Do you offer landscape maintenance after install?', a: 'Yes. Many landscape clients add on seasonal maintenance — spring clean-ups, summer pruning, fall leaf removal, and fresh mulch each year. We can quote this as a separate service.' },
    { q: "How long do new plants take to fill in?", a: "Most shrubs look established within one full growing season. Perennials and flowering plants typically hit their stride in year 2. We prefer installing slightly smaller, healthier plants that catch up fast over larger transplant-shocked plants." },
    { q: 'Do you guarantee plants?', a: "We stand behind our installation — if a plant we installed dies within 30 days due to installation error, we replace it at no charge. After that, plant lifespan depends on weather, watering, and maintenance." },
  ],
  testimonials: [
    {
      author: 'Wanda Ambrose',
      text: 'They did a great job on our bushes! Highly recommend.',
      rating: 5,
    },
    {
      author: 'David Scott',
      text: 'OMG! Tahjay and his team did an amazing job on our lawn (front, back and side)! Our lawnmower broke and they came and made our curb appeal better than before! Prices were really good as well! If you want your landscaping done right, you cannot go wrong!',
      rating: 5,
    },
    {
      author: 'Kairie Jacobs',
      text: 'Jacobs LawnCare Doctors did a phenomenal job on our property. Our front and backyard had gotten totally out of control over the last two years and Tahjay transformed it in just a couple of days. He was extremely efficient, conscientious and went above and beyond our expectations. He also stayed true to their estimate — a rarity these days.',
      rating: 5,
    },
  ],
  authorityLink: {
    label: 'Virginia Cooperative Extension — Landscape Plants',
    url: 'https://www.pubs.ext.vt.edu/426/426-609/426-609.html',
    description: 'Research-backed plant recommendations for Virginia landscapes from Virginia Tech and Virginia State University.',
  },
  relatedServices: [
    { slug: 'hardscaping', title: 'Hardscaping', description: 'Pair your landscape with paver patios and walkways.', mascot: 'hardscaping' },
    { slug: 'sod-installation', title: 'Sod Installation', description: 'Complete the transformation with fresh new sod.', mascot: 'landscaping' },
  ],
  finalCtaHeadline: 'Ready to turn your yard into something you want to come home to?',
};

// ────────────────────────────────────────────────────────────────────────
// HARDSCAPING
// ────────────────────────────────────────────────────────────────────────
const hardscaping: ServiceConfig = {
  slug: 'hardscaping',
  title: 'Hardscaping',
  mascot: 'hardscaping',
  tileImage: '/images/tile-hardscaping.jpg',
  ctaText: 'Get My Hardscape Quote',
  seoTitle: "Hardscaping in Newport News, VA | Patios, Walkways & Retaining Walls | Jacobs Lawncare Doctors",
  seoDescription: "Paver patios, stone walkways, retaining walls, and outdoor living spaces in Newport News, Hampton & Yorktown. Licensed, insured, 5-star rated. Free estimate — 757-298-6757.",
  h1: 'Hardscaping Services in Newport News, VA',
  targetKeywords: [
    'hardscaping newport news va',
    'paver patio installation near me',
    'retaining wall contractor newport news',
    'walkway installers hampton va',
    'paver walkway cost newport news',
    'outdoor living spaces yorktown va',
  ],
  valueProp: 'Paver patios, stone walkways, and retaining walls built to last decades in the Hampton Roads climate.',
  lastUpdated: '2026-01-15',
  readingTimeMinutes: 5,
  yearsOfExperience: 15,
  introParagraphs: [
    "Hardscaping is where function meets permanence. A paver patio done right lasts 30+ years. A retaining wall done wrong fails in 2. At Jacobs Lawncare Doctors, we approach every hardscape install as an investment in your property — with proper base prep, quality materials, and the kind of craftsmanship that survives decades of Hampton Roads weather.",
    "We install paver patios, stone walkways, retaining walls, fire pits, and full outdoor living spaces across Newport News, Hampton, and Yorktown. Fully licensed, fully insured, with over 15 years of experience working in the sandy-to-clay soil transitions that define our region.",
    "Most hardscape failures trace back to shortcuts taken during base preparation — skipping the geotextile fabric, under-compacting the gravel base, or using the wrong size aggregate. We don't skip steps. What you see on the surface is only as good as what's underneath.",
  ],
  serviceExplanation: [
    "A paver patio is a system, not just a layer of stones. Done correctly, it involves excavating 8-12 inches of native soil, laying woven geotextile fabric, installing a compacted base of crushed stone, a bedding layer of concrete sand, the pavers themselves, polymeric sand in the joints, and proper edge restraints. Miss any of these and you'll see sinking, shifting, or weed growth within a few years.",
    "Retaining walls follow similar principles — compacted base, drainage gravel behind the wall, geotextile fabric to prevent soil migration, and a batter (backward lean) appropriate to wall height. For walls over 4 feet, engineering may be required. We know when to recommend a consult and when a standard install will do.",
    "Every hardscape install we do is backed by a workmanship guarantee: if something settles unevenly or shifts due to our install, we fix it at no cost for one full year.",
  ],
  commonProblems: [
    { title: 'Existing patio is sinking or uneven', description: 'Usually a base prep problem from the original install. We can rebuild the affected area with proper base and reset the pavers.' },
    { title: 'Weeds growing between pavers', description: 'Polymeric sand joint failure. We re-level, re-sand with polymeric, and get you another decade of weed-free joints.' },
    { title: 'Want an outdoor living space', description: "We build full backyard living spaces — patio + fire pit + seating wall + grill pad — as single coordinated projects." },
    { title: 'Drainage issues from a patio', description: 'Patios need proper slope (2% minimum) away from structures. We grade correctly and can add drainage channels where needed.' },
    { title: 'Slope or grade problem', description: 'Sloped yards often need retaining walls to create usable flat space. We build engineered walls up to typical residential heights.' },
    { title: 'Cracked concrete slab', description: "Concrete cracks can't really be repaired long-term. We can remove the slab and replace with pavers, which are more durable and easier to fix if damage ever does occur." },
  ],
  whatsIncluded: [
    { title: 'Full site layout and marking', description: "We mark the project outline with paint and confirm it matches your vision before we dig." },
    { title: 'Excavation to proper depth', description: '8-12 inches depending on patio type — nothing is ever installed on dirt alone.' },
    { title: 'Geotextile fabric', description: 'Prevents soil from mixing into the base — the single most important step for long-term stability.' },
    { title: 'Compacted crushed stone base', description: '4-6 inches of crushed stone compacted in layers to 95% density.' },
    { title: 'Concrete sand bedding layer', description: 'A precise 1-inch bed of concrete sand screeded level — this is what the pavers sit on.' },
    { title: 'Quality paver installation', description: 'Pattern-laid, cut around curves and obstacles with a wet saw for clean edges.' },
    { title: 'Polymeric sand joints', description: 'Modern polymeric sand locks pavers together and prevents weed growth.' },
    { title: 'Edge restraints and final compaction', description: 'Spiked edge restraints prevent lateral shifting; final plate-compaction locks everything in.' },
  ],
  equipmentSentence: "We use plate compactors to achieve proper base density, wet saws for clean paver cuts, and laser levels to ensure the exact 2% slope needed for drainage — the same equipment used by commercial paver contractors, not undersized rentals.",
  process: [
    { title: 'Free consultation and concept', description: 'Walk the space with us, talk through how you want to use it, and review material options (concrete pavers vs. natural stone vs. travertine).' },
    { title: 'Detailed written proposal', description: 'We send a scope-of-work with material specs, dimensions, timeline, and firm pricing. Revisions until you approve.' },
    { title: 'Install (typically 3-10 days)', description: "Weather-dependent. Small walkways can be done in 2-3 days. Larger patios with walls and fire pits run 1-2 weeks." },
    { title: 'Final walkthrough and warranty', description: "We walk the finished install with you, note any touch-ups, and leave you with our 1-year workmanship guarantee in writing." },
  ],
  whyChooseUs: [
    { title: '15+ years of regional experience', description: 'We know the soil, drainage patterns, and frost behavior specific to Hampton Roads.' },
    { title: 'Licensed and insured', description: 'Full general liability coverage — important for any project involving excavation and structural work.' },
    { title: 'Proper base prep, every time', description: "We've never taken a shortcut on base prep. Our oldest patios look as good as the day they were installed." },
    { title: '1-year workmanship guarantee', description: "If it settles unevenly, shifts, or has joint failure due to our install, we fix it at no charge for one full year." },
    { title: 'Quality materials only', description: 'We use ICPI-certified pavers and polymeric sand from established suppliers — not contractor-grade discount products.' },
    { title: 'No subcontractors', description: 'The crew installing your patio is our crew — not a day-labor team we assembled for your project.' },
  ],
  pricingFactors: [
    'Square footage — the single biggest cost driver',
    'Material choice — concrete pavers ($12-18/sqft installed) vs. natural stone ($25-40/sqft installed)',
    'Complexity — curves, patterns, and cuts take longer than straight runs',
    'Excavation depth — thicker bases required for patios in high-traffic or poor-drainage areas',
    'Retaining wall height — walls taller than 4 feet may require engineering',
    'Site access — tight access routes or steep terrain add labor time',
  ],
  faqs: [
    { q: 'How much does a paver patio cost in Newport News?', a: 'Standard concrete paver patios run $12-18 per square foot installed. Natural stone patios run $25-40 per square foot. A typical 15x20 ft patio (300 sqft) ranges from $3,600 to $12,000 depending on material choice and site conditions.' },
    { q: 'How long do paver patios last?', a: 'Properly installed paver patios last 30+ years with minimal maintenance. The pavers themselves are essentially permanent. The only ongoing maintenance is refreshing the polymeric sand joints every 8-10 years.' },
    { q: 'Do I need a permit for a patio or retaining wall in Newport News?', a: "Most residential patios don't require permits. Retaining walls over 3 feet tall in Newport News typically do require a permit, and walls over 4 feet may require engineering. We handle permit coordination on projects that need it." },
    { q: 'Who does paver patios near me in Hampton Roads?', a: "Jacobs Lawncare Doctors installs paver patios, walkways, retaining walls, and outdoor living spaces across Newport News, Hampton, and Yorktown. Fully licensed and insured. Call 757-298-6757 for a free on-site quote." },
    { q: 'Can I drive on a paver patio?', a: 'Standard patios are rated for foot traffic. For driveway or heavy-vehicle use, we install a thicker base and specific driveway-rated pavers. Let us know if vehicles will be on the surface during the design phase.' },
    { q: 'Pavers vs. concrete — which is better?', a: "Pavers cost more upfront but don't crack (they can shift, but shifts are repairable), look better, and last longer. Concrete is cheaper but once it cracks, it's cracked forever. Most homeowners who can afford pavers choose them." },
    { q: 'Do you remove old concrete or decks before installing a patio?', a: 'Yes. We handle full demolition and haul-away of existing patios, decks, or concrete slabs as part of the project. Removal adds to the timeline but is included in the quote up front.' },
    { q: 'How do you handle drainage?', a: 'Every patio we install has a 2% slope away from structures (2 inches of drop per 8 feet). For patios in low-lying areas or against foundations, we can add surface drains or French drains as needed.' },
  ],
  testimonials: [
    {
      author: 'Bob Berg',
      text: 'For the second consecutive year, we had the pleasure of having Jacobs Lawncare Doctors take care of our final leaf pickup. Ours was not an easy job due to the number of shrubs. Tahjay is highly professional, quoted a reasonable price and did excellent work.',
      rating: 5,
    },
    {
      author: 'Logan Stovall',
      text: 'Jacobs Lawncare Doctors are amazing! Great service and communication. I highly recommend for lawn and landscaping services.',
      rating: 5,
    },
  ],
  authorityLink: {
    label: 'Interlocking Concrete Pavement Institute',
    url: 'https://www.icpi.org/homeowners',
    description: 'The industry authority on paver installation standards — what to expect from a professional paver contractor.',
  },
  relatedServices: [
    { slug: 'landscaping', title: 'Landscaping', description: 'Soften hardscape edges with planted beds and greenery.', mascot: 'landscaping' },
    { slug: 'property-cleanup', title: 'Property Cleanup', description: 'Full-yard prep before your hardscape project begins.', mascot: 'raking' },
  ],
  finalCtaHeadline: "Ready to build an outdoor space that lasts for decades?",
};

// ────────────────────────────────────────────────────────────────────────
// LAWN CARE (treatments — fertilization, weed control, aeration)
// ────────────────────────────────────────────────────────────────────────
const lawnCare: ServiceConfig = {
  slug: 'lawn-care',
  title: 'Lawn Care',
  mascot: 'lawncare',
  tileImage: '/images/tile-lawncare-hd.jpg',
  ctaText: 'Get My Lawn Care Quote',
  seoTitle: "Lawn Care & Treatment in Newport News, VA | Fertilization, Aeration & Weed Control | Jacobs Lawncare Doctors",
  seoDescription: "Lawn care treatment services in Newport News, Hampton & Yorktown — fertilization, aeration, overseeding, weed control. Get a greener lawn. Free estimate, call 757-298-6757.",
  h1: 'Lawn Care & Treatment in Newport News, VA',
  targetKeywords: [
    'lawn care newport news va',
    'lawn fertilization near me',
    'aeration and overseeding hampton va',
    'weed control service newport news',
    'lawn treatment company yorktown',
    'how to fix a patchy lawn newport news',
  ],
  valueProp: 'Fertilization, aeration, and weed control programs that turn tired lawns into the greenest yard on the block.',
  lastUpdated: '2026-01-15',
  readingTimeMinutes: 5,
  yearsOfExperience: 15,
  introParagraphs: [
    "Lawn care is different from lawn mowing. Mowing keeps grass the right height. Lawn care treatments — fertilization, weed control, aeration, overseeding — are what make the grass actually healthy, thick, and green. Most tired-looking Newport News yards don't need to be replaced; they need the right treatments applied at the right times.",
    "Jacobs Lawncare Doctors runs seasonal lawn care programs specifically designed for Hampton Roads grass types (bermuda, fescue, zoysia, and St. Augustine). We apply fertilizer based on soil tests, time treatments to the local growing calendar, and treat weeds at the stages where they're most vulnerable.",
    "We're locally owned, fully licensed, and insured. We know the difference between how bermuda behaves vs. fescue, and we adjust every treatment accordingly.",
  ],
  serviceExplanation: [
    "Most lawn problems fall into one of four categories: not enough nutrients, wrong pH, compacted soil, or weed pressure. A proper lawn care program addresses all four across the growing season.",
    "Fertilization schedules vary by grass type. Cool-season fescue needs heavy feeding in fall and spring. Warm-season bermuda feeds through late spring and summer. Blanket 'four-visits-a-year' programs ignore this and over-feed at the wrong times — which is why so many treatment companies leave yards burned or patchy.",
    "Aeration and overseeding solve compaction and thinning. Compacted soil chokes out roots; overseeding fills in the thin spots. Done together in the right season (fall for fescue, late spring for bermuda), this one treatment can transform a tired lawn in 60 days.",
  ],
  commonProblems: [
    { title: 'Lawn looks yellow or patchy', description: "Almost always a nutrient issue. We do a soil test, identify what's missing, and apply the right fertilizer mix for your grass type." },
    { title: 'Weeds keep coming back', description: 'Pre-emergent timing matters more than product choice. We apply in the right window to stop weeds before they germinate.' },
    { title: 'Thin, patchy, or bare spots', description: 'Core aeration + overseeding in the right season fills in thin spots and thickens the stand long-term.' },
    { title: 'Moss or disease patches', description: 'Moss means soil pH is off or drainage is poor. Disease patches need specific fungicide treatment. We diagnose before treating.' },
    { title: 'Crabgrass takeover', description: 'Once crabgrass is established, post-emergent is the move — and pre-emergent in March prevents the next cycle.' },
    { title: 'Hard compacted soil', description: 'Soil that crunches like a sidewalk needs core aeration. We run a commercial aerator that pulls 3-inch plugs, not just spike-pokes.' },
  ],
  whatsIncluded: [
    { title: 'Soil test (first year)', description: 'pH, nitrogen, phosphorus, potassium readings to build a targeted treatment plan.' },
    { title: 'Seasonal fertilization', description: 'Timed applications matched to your specific grass type and soil test results.' },
    { title: 'Pre-emergent weed control', description: 'Stops crabgrass and annual weeds before they germinate — applied in the right window.' },
    { title: 'Post-emergent spot spraying', description: 'Broadleaf weeds, dandelions, and clover treated as they appear.' },
    { title: 'Core aeration', description: 'Annual (or twice-yearly) mechanical aeration to relieve compaction and improve root depth.' },
    { title: 'Overseeding', description: 'Fresh seed applied after aeration to thicken the turf and fill bare spots.' },
    { title: 'pH correction (lime/sulfur)', description: 'Most Hampton Roads soils need lime every 2-3 years to stay at the right pH for grass.' },
    { title: 'Season-end report', description: "Written summary at the end of the year showing what was applied, when, and recommendations for next year." },
  ],
  equipmentSentence: "We use calibrated commercial broadcast spreaders for even fertilizer application, backpack sprayers for precise weed spot-treatment, and core aerators that pull genuine 3-inch plugs — not consumer spike-aerators that barely reach an inch.",
  process: [
    { title: 'Free lawn assessment', description: 'We walk your yard, identify the grass type, note visible issues, and pull a soil sample for testing.' },
    { title: 'Custom treatment plan', description: 'Based on grass type and soil test, we build a year-long treatment schedule specific to your lawn.' },
    { title: 'Timed applications', description: 'Treatments happen on the calendar that matches Hampton Roads seasons — not a generic national schedule.' },
    { title: 'Season check-ins', description: "We follow up mid-season to check progress and adjust anything that isn't performing as expected." },
  ],
  whyChooseUs: [
    { title: 'Treatments matched to your grass type', description: 'Bermuda and fescue need totally different care. We adjust the plan to your specific lawn.' },
    { title: 'Locally licensed', description: 'Certified for pesticide application in the state of Virginia — not all companies legally applying actually are.' },
    { title: 'Soil-test-driven', description: "We don't guess. We apply what your soil actually needs based on test results." },
    { title: 'Coordinated with mowing', description: 'If we also mow your lawn, we coordinate treatments with mowing schedules for best absorption.' },
    { title: 'Pet- and kid-safe windows', description: "We tell you exactly how long to stay off the lawn after each treatment. No surprise chemicals on kids' feet." },
    { title: 'Transparent reporting', description: 'Every visit comes with a service report showing what was applied and what to watch for.' },
  ],
  pricingFactors: [
    'Lawn square footage — larger lawns cost more but per-square-foot rate drops',
    'Number of treatments per year — 5-visit program vs. full 7-visit program',
    'Soil condition — heavy remediation (pH correction, major fertility gap) costs more in year one',
    'Aeration — typically priced separately as a 1-2x annual service',
    'Overseeding — seed cost varies by grass type',
    'Pest/disease treatments — added as needed, priced per-visit',
  ],
  faqs: [
    { q: 'How much does lawn care cost in Newport News?', a: "A full-year lawn care program (fertilization + weed control + aeration) for a typical quarter-acre lawn runs $600-$1,200 annually. Mowing is separate. We'll quote your specific yard after a free assessment — call 757-298-6757." },
    { q: 'How often should I fertilize my lawn in Virginia?', a: 'Depends on grass type. Cool-season fescue needs 3-4 applications a year (mostly fall). Warm-season bermuda and zoysia need 3-5 applications concentrated in late spring through summer. Blanket monthly schedules are usually wrong.' },
    { q: 'When should I aerate and overseed in Hampton Roads?', a: 'Fescue: aerate + overseed in September or early October. Bermuda/zoysia: aerate in late spring or early summer (overseeding generally not needed). Aerating at the wrong time stresses the lawn without benefit.' },
    { q: 'How do I fix a patchy lawn in Newport News?', a: 'Usually some combination of: soil test to identify deficiencies, core aeration to break compaction, overseeding with the right grass type, and a targeted fertilization program. Results typically visible within 60-90 days of treatment.' },
    { q: 'Are lawn treatments safe for pets and kids?', a: "Yes, when applied correctly. We tell you exactly when each treatment is safe to walk on — typically once it's dried (a few hours for liquid) or watered in (for granular). We're licensed applicators who take pet/kid safety seriously." },
    { q: 'Who does lawn fertilization near me?', a: "Jacobs Lawncare Doctors provides licensed lawn fertilization, weed control, aeration, and overseeding across Newport News, Hampton, and Yorktown. We're locally owned and been in business for over 15 years. Call 757-298-6757 for a free quote." },
    { q: "Do you offer one-time treatments or only annual programs?", a: 'Both. Most customers benefit from the annual program (timing matters), but we also do one-time aeration, one-time overseeding, and one-time weed control if that matches your budget.' },
    { q: "What if the treatment doesn't work?", a: "If you're not seeing improvement within 60 days on the issue we identified, we come back for a free reassessment and adjustment. Lawn recovery takes time, but you should see meaningful progress in one growing season." },
  ],
  testimonials: [
    {
      author: 'Siah',
      text: 'The professionalism was profound and extremely helpful when sharing knowledge about lawn care. My grass has not looked better since I started using Jacobs lawncare. Please if your grass is jacked up don\'t waste no time they will get you right.',
      rating: 5,
    },
    {
      author: 'Debra Dailey',
      text: "I have been using Jacobs Lawncare for about 2 years. I am very pleased with his service. He is a very hard worker and he keeps my yard looking great year round. I highly recommend him for any yardwork.",
      rating: 5,
    },
    {
      author: 'Mary Wilson',
      text: "Very professional and great at communicating. Does amazing work and is always punctual. We've been very satisfied with his work and will continue to go to him for our lawn care needs!",
      rating: 5,
    },
  ],
  authorityLink: {
    label: 'Virginia Cooperative Extension — Turfgrass Fertilization',
    url: 'https://www.pubs.ext.vt.edu/430/430-011/430-011.html',
    description: 'Research-based turfgrass fertilization schedule for Virginia lawns from Virginia Tech.',
  },
  relatedServices: [
    { slug: 'lawn-mowing', title: 'Lawn Mowing', description: 'Pair treatments with consistent weekly mowing.', mascot: 'mowing' },
    { slug: 'sod-installation', title: 'Sod Installation', description: 'When a lawn is too far gone, fresh sod is the fastest reset.', mascot: 'landscaping' },
  ],
  finalCtaHeadline: 'Ready for the kind of lawn your neighbors ask about?',
};

// ────────────────────────────────────────────────────────────────────────
// PROPERTY CLEANUP
// ────────────────────────────────────────────────────────────────────────
const propertyCleanup: ServiceConfig = {
  slug: 'property-cleanup',
  title: 'Property Cleanup',
  mascot: 'raking',
  tileImage: '/images/tile-cleanup-hd.jpg',
  ctaText: 'Get My Cleanup Quote',
  seoTitle: "Property & Yard Cleanup in Newport News, VA | Leaf Removal, Hauling | Jacobs Lawncare Doctors",
  seoDescription: "Seasonal yard cleanups, leaf removal, debris hauling, and overgrown lot restoration in Newport News, Hampton & Yorktown. Free estimate — 757-298-6757.",
  h1: 'Property Cleanup & Yard Restoration in Newport News, VA',
  targetKeywords: [
    'yard cleanup newport news va',
    'leaf removal service near me',
    'overgrown yard cleanup hampton va',
    'debris hauling newport news',
    'fall cleanup service near me',
    'spring cleanup yorktown va',
    'junk yard cleanup newport news',
  ],
  valueProp: 'Leaf removal, overgrowth cleanup, and full property restoration — we haul the mess away.',
  lastUpdated: '2026-01-15',
  readingTimeMinutes: 5,
  yearsOfExperience: 15,
  introParagraphs: [
    "Whether your yard is buried under a season of leaves, your tenant left behind 6 months of neglect, or you're prepping a property for sale or rental, Jacobs Lawncare Doctors handles full-scale cleanups across Newport News, Hampton, and Yorktown.",
    "We're licensed, insured, and equipped for everything from a single fall leaf removal to a full property restoration where the grass is waist-high. We bring the dump trailer, the crew, and the commercial equipment — you just need to point at the mess.",
    "For real estate agents, property managers, and landlords: we're regularly called in for turnover cleanups on Hampton Roads rental properties. Fast quotes, flexible scheduling, and we can work around tenant move-out dates.",
  ],
  serviceExplanation: [
    "Property cleanups fall into three categories: seasonal (fall leaves, spring debris), one-time recovery (overgrown yard, post-storm damage), and specialty (estate cleanups, hoarder situations, rental turnovers). We handle all three, with scope and pricing that matches the job.",
    "A seasonal fall cleanup is straightforward — we mulch leaves where we can, haul away the rest, cut back perennials, and give the yard a final mow before winter. A full property restoration on an abandoned or neglected yard is a different animal: commercial brush cutters, hedge trimmers, chainsaws, dump trailers, and sometimes multiple days on site.",
    "We price every cleanup after walking the property. No per-bag pricing, no mystery add-on fees. You get a flat quote and a finish timeline.",
  ],
  commonProblems: [
    { title: "Yard buried in leaves", description: 'Full fall cleanup with bagging and hauling, or mulch-in where appropriate — included in the quote.' },
    { title: 'Waist-high overgrown grass', description: "We handle this often. Commercial brush cutter first pass, then mow progressively shorter over the next few visits." },
    { title: 'Rental property turnover', description: "Agents and landlords: we do full exterior cleanups between tenants, often within 3-5 business days of booking." },
    { title: "Storm damage debris", description: 'Post-hurricane or bad thunderstorm cleanup — branches, downed limbs, yard debris, all hauled.' },
    { title: 'Estate property cleanup', description: "We work with families dealing with inherited properties that need major exterior attention before sale or occupancy." },
    { title: "Bulk debris you can't get rid of", description: 'Old patio furniture, construction debris, fallen trees — we haul to the dump as part of the cleanup.' },
  ],
  whatsIncluded: [
    { title: 'Full property walk and quote', description: 'We walk every corner of the property so nothing is missed and the price is firm.' },
    { title: 'Leaf removal', description: 'Collection, bagging, and hauling — or mulch-in-place where appropriate.' },
    { title: 'Debris and brush removal', description: 'Branches, limbs, yard waste, overgrown brush — all collected and hauled.' },
    { title: 'Overgrown grass reduction', description: 'Commercial brush cutting to bring tall grass back to manageable height, followed by a proper mow.' },
    { title: 'Hedge and shrub cutback', description: 'Overgrown hedges and shrubs trimmed back to manageable size.' },
    { title: 'Bed clean-out', description: 'Weeds pulled, old mulch removed (or refreshed), beds edged.' },
    { title: 'Full haul-away', description: 'Everything goes in the dump trailer and gets disposed of properly — included in the quote.' },
    { title: 'Final mow and blow-off', description: 'Property finished with a clean mow and hard-surface blow-off so it looks maintained, not "just cleaned".' },
  ],
  equipmentSentence: "We run commercial-grade leaf vacuums and dump trailers, which means we can clear in hours what would take a homeowner days with a rake and a pickup truck.",
  process: [
    { title: 'On-site walkthrough', description: 'We come out to see the property and give you a flat quote with a clear scope.' },
    { title: 'Scheduled cleanup date', description: 'Depending on size, most cleanups are scheduled within 3-7 business days. Rush service available for real estate deadlines.' },
    { title: 'Execute the cleanup', description: 'Crew arrives with full equipment, works the property end-to-end, loads everything into the dump trailer.' },
    { title: 'Final walkthrough', description: "Before we leave, we walk the property with you (or send photos if you're remote) to confirm nothing was missed." },
  ],
  whyChooseUs: [
    { title: 'Equipped for big jobs', description: 'Commercial brush cutters, leaf vacuums, and a dump trailer means we handle jobs other lawn services turn down.' },
    { title: 'Licensed and insured', description: 'Critical for cleanup work that involves hauling, chainsaw use, or working on rental/estate properties.' },
    { title: 'Flat, firm pricing', description: "No hourly surprises. The quote we give is the price — even if the job takes longer than we planned." },
    { title: 'Real estate friendly', description: 'We work with agents and landlords on fast-turn cleanups for property listings and tenant turnovers.' },
    { title: 'Full haul-away included', description: "You don't pay separately for disposal. Everything is in the one flat quote." },
    { title: 'Same crew, same day', description: "Large cleanups don't get split across multiple visits unless needed. We bring the crew size that gets it done." },
  ],
  pricingFactors: [
    'Property size — square footage of the affected area',
    'Debris volume — measured by dump trailer loads',
    'Complexity — tall brush, thorny overgrowth, or dense shrubs take longer',
    'Access — properties with fences, steep slopes, or no driveway access slow down hauling',
    'Disposal fees — hauling fees are included, but unusually heavy loads (hardscape rubble, sod) may add cost',
    'Scheduling speed — standard turnaround is included; same-week rush pricing available',
  ],
  faqs: [
    { q: 'How much does yard cleanup cost in Newport News?', a: 'Typical single-visit fall or spring cleanups for a quarter-acre yard run $250-$600. Full property restorations on heavily overgrown properties start at $800 and scale with size and complexity. We quote flat rates after an on-site walkthrough.' },
    { q: 'Do you haul away yard debris?', a: 'Yes. Full haul-away is included in every cleanup quote. We dispose of everything at a licensed yard-waste facility. You never need to deal with disposal yourself.' },
    { q: 'Can you clean up an overgrown yard in Hampton Roads?', a: 'Absolutely — this is one of our most common cleanup jobs. We handle everything from knee-high weeds to waist-high grass to full overgrown-for-years properties. Call for an on-site quote at 757-298-6757.' },
    { q: 'How fast can you clean up my property?', a: 'Standard cleanup scheduling is 3-7 business days from quote acceptance. Rush service (within 48 hours) is available for real estate deadlines or emergency situations, typically at a small rush premium.' },
    { q: 'Do you do rental turnover cleanups for landlords?', a: 'Yes. We regularly work with landlords and property managers across Hampton Roads on between-tenant exterior cleanups. Fast turnaround, invoices emailed, flexible scheduling.' },
    { q: 'What about storm damage cleanup?', a: "Yes. We handle post-storm debris: branches, fallen limbs, yard debris, displaced items. For fallen trees, we coordinate with tree services if the trunk needs professional removal — then we clean up everything that's left." },
    { q: 'Do you cut back hedges and shrubs as part of cleanup?', a: 'Yes, hedge and shrub cutback is part of most cleanup quotes. For overgrown or damaged shrubs we can do hard rejuvenation pruning.' },
    { q: 'Is there a minimum job size?', a: "No formal minimum, but small cleanups (a single tree's worth of debris) are usually more cost-effective as part of a larger service. A full walk-through tells us the best way to scope it." },
  ],
  testimonials: [
    {
      author: 'Robynne Reese',
      text: 'Tahjay did a great job trimming our 7\' hedge, mowing our yard and mulching our leaves. I would highly recommend him for your yard projects.',
      rating: 5,
    },
    {
      author: 'Bob Berg',
      text: 'For the second consecutive year, we had the pleasure of having Jacobs Lawncare Doctors take care of our final leaf pickup. Ours was not an easy job due to the number of shrubs. Tahjay is highly professional, quoted a reasonable price and did excellent work.',
      rating: 5,
    },
  ],
  authorityLink: {
    label: 'City of Newport News — Yard Waste Disposal',
    url: 'https://www.nnva.gov/444/Yard-Waste',
    description: "Official Newport News city guidelines on residential yard waste disposal and pickup schedules.",
  },
  relatedServices: [
    { slug: 'lawn-mowing', title: 'Lawn Mowing', description: 'Keep the property looking clean after the one-time cleanup.', mascot: 'mowing' },
    { slug: 'landscaping', title: 'Landscaping', description: 'Refresh flower beds after the cleanup work is done.', mascot: 'landscaping' },
  ],
  finalCtaHeadline: 'Ready to take your property back from the overgrowth?',
};

// ────────────────────────────────────────────────────────────────────────
// SNOW REMOVAL
// ────────────────────────────────────────────────────────────────────────
const snowRemoval: ServiceConfig = {
  slug: 'snow-removal',
  title: 'Snow Removal',
  mascot: 'shoveling',
  tileImage: '/images/tile-snow-hd.webp',
  ctaText: 'Get On Our Snow List',
  seoTitle: "Snow Removal in Newport News, VA | Residential & Commercial | Jacobs Lawncare Doctors",
  seoDescription: "Snow plowing, shoveling, and salting services for driveways and walkways in Newport News, Hampton & Yorktown. Call 757-298-6757 to get on our priority list.",
  h1: 'Snow Removal Services in Newport News, VA',
  targetKeywords: [
    'snow removal newport news va',
    'snow plowing near me',
    'driveway shoveling hampton va',
    'commercial snow removal yorktown',
    'emergency snow removal newport news',
    'salting service near me',
  ],
  valueProp: 'Priority snow removal for Newport News driveways, walkways, and commercial lots — we show up when the storm hits.',
  lastUpdated: '2026-01-15',
  readingTimeMinutes: 4,
  yearsOfExperience: 15,
  introParagraphs: [
    "Hampton Roads doesn't get snow every winter — but when it does, the whole region is unprepared. Most lawn care companies don't offer snow services, so when 4+ inches falls, everyone is scrambling for help. We keep a priority client list for snow events so our regulars get cleared first.",
    "Jacobs Lawncare Doctors provides driveway plowing, walkway shoveling, and salting services for residential and commercial properties across Newport News, Hampton, and Yorktown. We're licensed, insured, and equipped for serious accumulation — not just dustings.",
    "Get on our priority list BEFORE the forecast turns. Once a storm is in the 48-hour forecast, we're locked in with existing clients and can't usually take new ones until after the event.",
  ],
  serviceExplanation: [
    "Snow removal in Hampton Roads is different from snow country. We get mostly one-off events — a big storm, then clear for weeks. That means services have to be on-call, not scheduled. We maintain an active client list and rotate the equipment to those clients in a priority order based on when they signed up.",
    "For residential properties, we handle driveways, walkways, and porch/stoop shoveling. For commercial properties (retail, medical offices, multi-family), we coordinate full-lot plowing with salting for ADA walkway compliance.",
    "We also salt preventively when freezing temperatures are forecast overnight — which is especially important for walkways, ramps, and entrances on commercial properties.",
  ],
  commonProblems: [
    { title: 'Big storm, no plan', description: 'Get on our priority list before the forecast turns. Once a storm is imminent we usually cap new customers.' },
    { title: 'Ice on driveway or walkway', description: 'Salting service available for freezing rain and ice events. Often more important than plowing after a storm.' },
    { title: 'Commercial property ADA compliance', description: "Ice-free walkways and entrances aren't just nice — they're a liability issue. We handle commercial salting contracts." },
    { title: 'Elderly parent can\'t shovel', description: "Residential customers often sign parents, elderly neighbors, or out-of-state properties up for winter-on-call service." },
    { title: 'Rental properties during a storm', description: "Landlords: we can be your on-call snow team so tenants aren't calling you at 6am." },
    { title: 'Post-storm cleanup of piles', description: 'When a big pile blocks your driveway or mailbox, we can relocate or clear the pile fully.' },
  ],
  whatsIncluded: [
    { title: 'Priority-list placement', description: 'Residential and commercial priority clients get serviced in signup order when snow events hit.' },
    { title: 'Driveway plowing or snow-blowing', description: 'Depending on accumulation and driveway type, we use the right equipment for the job.' },
    { title: 'Walkway and porch shoveling', description: 'Full access path from street to front door clear for emergency responders, mail, and visitors.' },
    { title: 'Salting service', description: 'Rock salt or calcium chloride for walkways, driveways, and commercial entries.' },
    { title: 'Preventive pre-treatment', description: 'When freezing rain is forecast, we can pre-treat to prevent ice bonding to concrete.' },
    { title: 'Commercial lot plowing', description: 'Full-lot commercial plowing for retail, medical, and multi-family properties on contract.' },
    { title: 'Multiple passes per event', description: 'For storms that drop 6+ inches, we come back during and after the event to keep surfaces usable.' },
    { title: 'Seasonal contracts available', description: 'Lock in priority service with a seasonal contract rather than per-event billing.' },
  ],
  equipmentSentence: "Our snow crews run commercial snow plows for driveways and lots, backpack salt spreaders for walkways, and heavy snow blowers for deep accumulation — so we can respond to anything from a 2-inch dusting to a full 8-inch storm.",
  process: [
    { title: 'Sign up before the season', description: 'Best time to get on our list is October-November before the first threat of snow.' },
    { title: 'Confirm service before storm', description: "When a storm enters the 48-hour forecast, we'll text confirm your service so you know what to expect." },
    { title: 'Crew dispatch during/after event', description: 'Priority list order determines when we arrive. Standard target is within 4 hours after snow stops falling.' },
    { title: 'Photo completion', description: "After the visit, you get a text or email with a photo of the cleared surfaces — great for remote or out-of-state clients." },
  ],
  whyChooseUs: [
    { title: 'On-call when you need us', description: "Most lawn care companies don't offer snow. We do — reliably, every year." },
    { title: 'Licensed and insured', description: "Snow work involves slip-and-fall liability. Don't use someone operating without insurance." },
    { title: 'Priority list fairness', description: 'First come, first served on snow events. Long-term clients get long-term priority.' },
    { title: 'Commercial and residential', description: "Whether it's a driveway or a 30-space parking lot, we're set up for both." },
    { title: 'Salt + plow combo', description: "We don't just plow and leave. We salt walkways and high-traffic surfaces after plowing." },
    { title: 'Text updates during storms', description: "You'll know when we've dispatched, when we're on-site, and when you're cleared." },
  ],
  pricingFactors: [
    'Driveway or lot size — bigger surfaces = more time',
    'Accumulation depth — 2 inches vs. 8 inches is a different job',
    'Frequency of service — contracts for the season cost less per event than per-event calls',
    'Salting — added for walkways, commercial entries, ramps',
    'Commercial complexity — medical/retail lots with ADA walkway compliance require more detail',
    'Signup timing — early-season signups lock in lower rates than in-storm signups',
  ],
  faqs: [
    { q: 'How much does snow removal cost in Newport News?', a: 'Residential driveway clearings typically run $75-$200 per event depending on size and accumulation. Seasonal contracts can lower the per-event cost. Commercial lots are quoted case-by-case. Call 757-298-6757 to get on our list.' },
    { q: 'When should I sign up for snow removal service?', a: "Before the season — ideally October or November. Once a storm enters the 48-hour forecast, we're typically locked in with existing clients and stop taking new signups until after the event." },
    { q: 'Who does snow removal near me in Hampton Roads?', a: "Jacobs Lawncare Doctors provides snow plowing, shoveling, and salting services across Newport News, Hampton, and Yorktown for both residential and commercial properties. Call 757-298-6757 before the first storm to get on our list." },
    { q: 'Do you offer salting service without plowing?', a: 'Yes. For ice events (freezing rain, flash-freeze after a warmer day), salting is often more important than plowing. We do standalone salting calls.' },
    { q: 'Can you handle commercial properties?', a: 'Yes. We service commercial lots, medical offices, retail, and multi-family properties on seasonal contracts. Call for commercial pricing and SLA terms.' },
    { q: 'What happens if no snow falls all winter?', a: "With a seasonal contract, you've secured priority service — which has value even if a given winter is mild. Per-event billing (no contract) costs nothing if there's no snow but puts you at the back of the line when there is." },
    { q: 'How fast will you clear my driveway after a storm?', a: 'Standard target is within 4 hours after snow stops falling, in priority-list order. Some storms (10+ inches or multi-day events) take longer. For emergency access needs, let us know and we can prioritize differently.' },
    { q: 'Do you do sidewalks and porch steps?', a: "Yes — included in our residential snow service. We clear from street to front door so mail carriers, delivery drivers, and emergency responders can access the property." },
  ],
  testimonials: [
    {
      author: 'Kairie Jacobs',
      text: 'Jacobs LawnCare Doctors did a phenomenal job on our property. He was extremely efficient, conscientious and went above and beyond our expectations.',
      rating: 5,
    },
    {
      author: 'Leroy Jenkins',
      text: "Called Jacobs Lawncare Doctors because of all the positive reviews. Best decision ever. Tahjay did an awesome job. I will be using his services again and I highly recommend this company.",
      rating: 5,
    },
  ],
  authorityLink: {
    label: 'VDOT — Winter Driving Safety',
    url: 'https://www.virginiadot.org/travel/resources/winter-driving-tips.asp',
    description: 'Virginia Department of Transportation winter weather driving and property safety guide.',
  },
  relatedServices: [
    { slug: 'property-cleanup', title: 'Property Cleanup', description: 'Post-winter debris and limb cleanup from storm damage.', mascot: 'raking' },
    { slug: 'lawn-care', title: 'Lawn Care', description: 'Spring lawn treatments to bounce back from a rough winter.', mascot: 'lawncare' },
  ],
  finalCtaHeadline: "Before the next storm hits — lock in your spot.",
};

// ────────────────────────────────────────────────────────────────────────
// SOD INSTALLATION (NEW)
// ────────────────────────────────────────────────────────────────────────
const sodInstallation: ServiceConfig = {
  slug: 'sod-installation',
  title: 'Sod Installation',
  mascot: 'landscaping',
  tileImage: '/images/tile-sod-hd.jpg',
  ctaText: 'Get My Sod Estimate',
  seoTitle: "Sod Installation in Newport News, VA | New Lawn Installation | Jacobs Lawncare Doctors",
  seoDescription: "Fresh sod installation in Newport News, Hampton & Yorktown. Full lawn replacement, bare-spot repair, new construction sod. Licensed, insured. Call 757-298-6757.",
  h1: 'Sod Installation in Newport News, VA',
  targetKeywords: [
    'sod installation newport news va',
    'new sod near me',
    'sod delivery hampton va',
    'lawn replacement newport news',
    'bermuda sod yorktown va',
    'fescue sod installation near me',
    'how much does sod cost newport news',
    'sod installers near me',
  ],
  valueProp: 'Fresh sod installation for full lawn replacements, bare-spot repairs, and new construction — green grass in hours, not months.',
  lastUpdated: '2026-01-15',
  readingTimeMinutes: 5,
  yearsOfExperience: 15,
  introParagraphs: [
    "When a lawn is too far gone for treatments to fix, or when you want instant green for a new home, sod installation is the fastest way to a beautiful lawn. In a single day we remove what's there, prep the soil properly, and install fresh sod — and you're walking on green grass by that evening.",
    "Jacobs Lawncare Doctors handles sod installations across Newport News, Hampton, and Yorktown. We source fresh, locally grown sod (bermuda, fescue, zoysia, or St. Augustine depending on your yard's conditions), handle proper soil preparation, and install with tight seams so the lawn looks seamless from day one.",
    "We're licensed, insured, and backed by over 15 years of local lawn experience. We know what sod works here, what soil amendments our region needs, and how to install in a way that actually survives the first Virginia summer.",
  ],
  serviceExplanation: [
    "A sod installation is more than rolling out grass. Done correctly, it involves stripping the existing lawn (or killing it and letting it die), grading and amending the soil, applying starter fertilizer, rolling the sod tight with staggered seams, watering deeply, and then following a very specific watering schedule for the first 30 days.",
    "Miss any of those steps and the sod fails within a year — patchy, yellowing, or re-weeding back to the original mess. We don't skip steps. Every install includes soil test, amendment, starter fertilizer, professional rolling, and a printed 30-day watering guide so the sod actually takes root.",
    "We match the sod variety to your yard's conditions: bermuda for high-sun yards with lots of traffic, fescue for shaded yards that struggle with heat, zoysia for homeowners who want a premium dense turf, and St. Augustine for coastal properties near the water.",
  ],
  commonProblems: [
    { title: "Lawn is too far gone to fix", description: 'If more than 40% of your lawn is dead, weeds, or bare dirt, sod is usually faster and cheaper than repair treatments.' },
    { title: 'New construction with no lawn', description: 'New builds leave behind compacted, bare dirt. Sod transforms it from construction site to finished home in a single day.' },
    { title: 'Bare spots from dog damage or heavy wear', description: 'Pet urine burns, high-traffic paths, and under-play-area wear can all be patched with targeted sod replacement.' },
    { title: 'Want instant curb appeal', description: "Selling your home, hosting an event, or just tired of waiting — sod delivers a finished lawn in hours instead of 3-4 months." },
    { title: 'Wrong grass type for your yard', description: "If you're fighting your current grass every year, switching to a better-matched variety via sod is a clean reset." },
    { title: 'Drainage issues creating bald spots', description: 'We address drainage during sod prep — regrading, French drains where needed — so the new lawn actually has a chance.' },
  ],
  whatsIncluded: [
    { title: 'On-site measurement and consultation', description: 'Sod is sold by the square foot. We measure precisely so you pay for what you need, not a rough estimate.' },
    { title: 'Removal of existing lawn', description: 'We either strip the old turf or chemically kill it and give it time to die, depending on what works best.' },
    { title: 'Soil test and amendment', description: 'pH correction, compost addition if needed, and topsoil if the base layer is too poor to support root growth.' },
    { title: 'Grading', description: 'We grade to ensure proper slope away from structures and even surfaces for the new lawn.' },
    { title: 'Starter fertilizer', description: 'Applied before sod rolls out to feed the roots through the first month.' },
    { title: 'Professional sod installation', description: 'Tight staggered seams, cuts around obstacles with a sharp knife, pieces joined cleanly.' },
    { title: 'Rolling', description: 'A weighted lawn roller ensures root-to-soil contact so the sod takes root fast.' },
    { title: 'Initial deep watering', description: "We water the entire install thoroughly before leaving so you're not starting from dry." },
    { title: '30-day care guide', description: "Printed guide with a day-by-day watering schedule for the first month — the make-or-break period." },
  ],
  equipmentSentence: "We use a sod cutter to cleanly remove old turf, a weighted lawn roller to guarantee root-to-soil contact, and calibrated sprayers for the starter fertilizer — so your new lawn has the best possible start in its first critical weeks.",
  process: [
    { title: 'Free on-site quote', description: "We measure the area, test the soil, recommend the right grass type, and give you a firm written quote including sod, soil prep, and installation labor." },
    { title: 'Sod order and scheduling', description: "Fresh sod is harvested within 24 hours of install. We schedule around weather and coordinate delivery for install day." },
    { title: 'Install day (typically 1 day)', description: "Most residential installs finish in a single day. Larger properties or those requiring major soil prep may need 2 days." },
    { title: '30-day follow-up', description: "We check in at the 2-week and 30-day mark to ensure the sod is taking root. Any dead pieces from install get replaced at no charge." },
  ],
  whyChooseUs: [
    { title: 'Fresh, local sod', description: 'We source from regional sod farms within 100 miles. Fresh-cut sod takes root dramatically better than sod that sat on a pallet for 3 days.' },
    { title: 'Proper soil prep', description: 'Most sod failures come from skipping soil prep. We never skip this step.' },
    { title: 'Right grass for your yard', description: 'We match the variety to your sun, soil, and use. Not every yard should get bermuda — or fescue.' },
    { title: 'Licensed and insured', description: 'Full coverage for any equipment or property damage during install.' },
    { title: '30-day replacement guarantee', description: 'Any sod pieces that die from install error (not watering neglect) get replaced at no charge within 30 days.' },
    { title: 'Single-day completion', description: "Most installs finish in a day. You go from bare dirt to green lawn between morning and evening." },
  ],
  pricingFactors: [
    'Total square footage — the main cost driver',
    'Sod variety — bermuda is least expensive; zoysia and St. Augustine are premium',
    'Soil condition — heavy grading, amendment, or topsoil addition adds material and labor',
    'Old lawn removal method — strip-and-haul costs more than chemical kill',
    'Drainage correction — if needed, priced separately',
    'Delivery distance — sod from closer farms is slightly cheaper',
  ],
  faqs: [
    { q: 'How much does sod cost in Newport News?', a: 'Installed sod typically runs $1.50-$2.50 per square foot for bermuda or fescue, $2.50-$4.00 per square foot for premium zoysia or St. Augustine. A 2,000 sqft lawn runs $3,000-$8,000 depending on variety and site prep needs.' },
    { q: 'What kind of sod grows best in Hampton Roads?', a: 'For full-sun yards: bermuda or zoysia. For shaded yards: fescue. For coastal properties: St. Augustine. We match the variety to your specific yard during the quote — no one-size-fits-all recommendations.' },
    { q: 'How long does sod take to root?', a: "Sod is physically rooted into the soil within 14 days if watered correctly. Full establishment — where you can mow normally and walk on it freely — takes 4-6 weeks." },
    { q: 'How do I water new sod?', a: 'Week 1: water 2-3 times per day so the sod stays moist. Week 2: water once per day deeply. Week 3-4: water every other day. After 4 weeks: normal watering schedule. We leave you with a printed guide.' },
    { q: 'When is the best time to install sod in Virginia?', a: "Spring (April-May) and fall (September-October) are ideal. Summer installs work but require more intensive watering. We avoid installs during hard freezes. We can install almost year-round otherwise." },
    { q: 'Do you guarantee sod?', a: "We guarantee installation — if a piece dies within 30 days due to install error, we replace it. After 30 days, sod health depends on watering, fertilization, and mowing, which are in your hands (or ours if we're also doing lawn care)." },
    { q: 'Who does sod installation near me in Hampton Roads?', a: "Jacobs Lawncare Doctors installs fresh, locally-sourced sod across Newport News, Hampton, and Yorktown. Licensed, insured, 15+ years local experience. Call 757-298-6757 for a free sod estimate." },
    { q: 'Can you replace just part of my lawn with sod?', a: 'Yes. Bare-spot repair with fresh sod is a common service. We patch dog damage, traffic paths, shade die-out, and localized issues without replacing the whole lawn.' },
  ],
  testimonials: [
    {
      author: 'Jessiah Davis',
      text: 'The service I received from Jacob\'s lawn care doctors was superb. The process was smooth, I was given an amazing quote for my lawn that was reasonable and in no way broke my pockets. He was very timely and professional.',
      rating: 5,
    },
    {
      author: 'Aaron Fuhrman',
      text: "Jacobs Lawncare Doctors performed what I consider to be 'above and beyond' when it came to the appearance of my lawn. I was thrilled with their level of detailed and professional work. I couldn't be happier.",
      rating: 5,
    },
  ],
  authorityLink: {
    label: 'Virginia Cooperative Extension — Establishing Sod',
    url: 'https://www.pubs.ext.vt.edu/430/430-530/430-530.html',
    description: 'Research-based sod installation and establishment guide from Virginia Tech Cooperative Extension.',
  },
  relatedServices: [
    { slug: 'lawn-care', title: 'Lawn Care', description: 'Ongoing treatments to keep your new sod thriving.', mascot: 'lawncare' },
    { slug: 'landscaping', title: 'Landscaping', description: 'Complete the yard with new beds and plantings.', mascot: 'landscaping' },
  ],
  finalCtaHeadline: 'Ready to skip the wait and install a finished lawn today?',
};

// ────────────────────────────────────────────────────────────────────────
// EXPORT
// ────────────────────────────────────────────────────────────────────────

export const SERVICES: ServiceConfig[] = [
  lawnMowing,
  landscaping,
  hardscaping,
  lawnCare,
  propertyCleanup,
  snowRemoval,
  sodInstallation,
];

export function getServiceBySlug(slug: string): ServiceConfig | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
