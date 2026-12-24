export interface FeaturedProject {
  id: string;
  title: string;
  location: string;
  price: string;
  priceSuffix: string;
  bhk: string;
  possession: string;
  score: string;
  tag: string;
  category: "Newest" | "Highest ROI" | "Luxury" | "Ready To Move" | "Under construction";
  city: "Gurgaon" | "Noida" | "Mumbai" | "Pune" | "Bangalore";
  image: string;
  developerLogo?: string;
  developerLogoMask?: string;
  isPrimaryCta?: boolean;
  highlightScore?: boolean;
}

export interface MarketCity {
  name: string;
  avgPrice: string;
  image: string;
  objectPosition?: string;
}

export interface MarketInsight {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  source: string;
  image: string;
  caption?: string;
}

export interface AwardItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  source: string;
  image: string;
  imageOverlay?: string;
  publicationLogo?: string;
}

export interface WhyTrustItem {
  id: string;
  title: string;
  description: string;
  iconBg: string;
  icon: string;
}

export interface OfficeLocation {
  id: string;
  tag: "Head Office" | "Experience Centre";
  city: string;
  address: string;
  hours: string;
  phone: string;
  email: string;
  image: string;
}

export interface VideoTestimonial {
  id: string;
  name: string;
  roleOrCity: string;
  cityHighlight?: string;
  quote: string;
  image: string;
}

export interface PastEvent {
  id: string;
  title: string;
  city: string;
  attendees: string;
  image: string;
  featured?: boolean;
}

export interface JourneyStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  image: string;
  side: "right" | "left";
}

export interface CoreValue {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HERO_ASSETS = {
  logo: "/figma/f6e5dcf4fb20cc68.svg",
  footerLogo: "/figma/2745f8de70fb6399.svg",
  heroImages: [
    "/figma/dcb08877ebcdd1b0.png",
    "/figma/be74e71984cc132c.png",
    "/figma/93a192b7860a7e65.png",
    "/figma/970ac8bd26492838.png",
    "/figma/e2d2e646f044a589.png",
    "/figma/12ae42408018fad7.png",
  ],
  aiSparkle: "/figma/eb80c2f0a4dfb0d3.svg",
  aiSparkleSmall: "/figma/9613f5b93ad4cc69.svg",
  chevronDown: "/figma/85981240445f8277.svg",
  searchIcon: "/figma/c6349623957cc1a8.svg",
};

export const PROJECT_FILTERS = [
  "Newest",
  "Highest ROI",
  "Luxury",
  "Ready To Move",
  "Under construction",
] as const;

export const FEATURED_PROJECTS2: FeaturedProject[] = [
   {
    id: "samsara-vilasa-2",
    title: "Samsara Vilasa 2.0",
    location: "Sector 63, Gurgaon",
    price: "₹ 4.97 Cr*",
    priceSuffix: "Onwards",
    bhk: "3,4 BHK",
    possession: "Possession: Dec 2027",
    score: "9.2/10",
    tag: "Luxury",
    category: "Luxury",
    city: "Gurgaon",
    image: "/figma/aaecf569ecf7a59a.png",
    developerLogo: "/figma/d1d7494cc320fb46.png",
    isPrimaryCta: true,
  },
  {
    id: "m3m-capital-gurgaon",
    title: "M3M Capital Gurgaon",
    location: "Sector 113, Gurugram",
    price: "₹ 2.93 Cr*",
    priceSuffix: "Onwards",
    bhk: "2,4 BHK residences",
    possession: "Possession: Dec 2026",
    score: "9.8/10",
    tag: "Premium",
    category: "Ready To Move",
    city: "Gurgaon",
    image: "/figma/e9b2dfb9fea44ed0.png",
    developerLogo: "/figma/afc2939529372582.svg",
  }, 
];
// export const FEATURED_PROJECTS: FeaturedProject[] = [
//   {
//     id: "samsara-vilasa-2",
//     title: "Samsara Vilasa 2.0",
//     location: "Sector 63, Gurgaon",
//     price: "₹ 4.97 Cr*",
//     priceSuffix: "Onwards",
//     bhk: "3,4 BHK",
//     possession: "Possession: Dec 2027",
//     score: "9.2/10",
//     tag: "Luxury",
//     category: "Luxury",
//     city: "Gurgaon",
//     image: "/figma/aaecf569ecf7a59a.png",
//     developerLogo: "/figma/d1d7494cc320fb46.png",
//     isPrimaryCta: true,
//   },
//   {
//     id: "ace-the-nest-noida",
//     title: "Ace The Nest Noida",
//     location: "Sector 22A, Greater Noida",
//     price: "₹ 55 Lakhs*",
//     priceSuffix: "Onwards",
//     bhk: "1 BHK residences",
//     possession: "Possession: Dec 2026",
//     score: "9.5/10",
//     tag: "New Launch",
//     category: "Newest",
//     city: "Noida",
//     image: "/figma/e49997e6bc44224c.png",
//     developerLogo: "/figma/ecbf942ad8b984e1.png",
//     highlightScore: true,
//   },
//   {
//     id: "m3m-capital-gurgaon",
//     title: "M3M Capital Gurgaon",
//     location: "Sector 113, Gurugram",
//     price: "₹ 2.93 Cr*",
//     priceSuffix: "Onwards",
//     bhk: "2,4 BHK residences",
//     possession: "Possession: Dec 2026",
//     score: "9.8/10",
//     tag: "Premium",
//     category: "Ready To Move",
//     city: "Gurgaon",
//     image: "/figma/e9b2dfb9fea44ed0.png",
//     developerLogo: "/figma/afc2939529372582.svg",
//   },
//   {
//     id: "emaar-urban-oasis",
//     title: "Emaar Urban Oasis",
//     location: "Sector 71, Gurgaon",
//     price: "₹ 4 Cr*",
//     priceSuffix: "Onwards",
//     bhk: "3,4 BHK residences",
//     possession: "Possession: Dec 2027",
//     score: "9.5/10",
//     tag: "High ROI",
//     category: "Highest ROI",
//     city: "Gurgaon",
//     image: "/figma/acbf983a9a051065.png",
//     developerLogo: "/figma/afc2939529372582.svg",
//   },
// ];

export const MARKET_CITIES: MarketCity[] = [
  {
    name: "Gurgaon",
    avgPrice: "16,500",
    image: "/figma/fddad0e8a62a7c4e.png",
  },
  {
    name: "Noida",
    avgPrice: "6,250",
    image: "/figma/af26d755e87288e8.png",
  },
  {
    name: "Pune",
    avgPrice: "9,200",
    image: "/figma/332d25946c09764e.png",
  },
  {
    name: "Mumbai",
    avgPrice: "27,000",
    image: "/figma/a2b0ea0cb571d7fc.png",
  },
  {
    name: "Bangalore",
    avgPrice: "11,000",
    image: "/figma/492691d9d97a6a98.png",
  },
];

export const MARKET_INSIGHTS: MarketInsight[] = [
  {
    id: "et-prop-tech",
    badge: "Media Coverage",
    title: "PropTech Expansion Across Tier-1 & Tier-2 Markets in 2025",
    subtitle: "How data-driven advisory and verified developer partnerships are reshaping homebuying.",
    source: "Economic Times",
    image: "/figma/6053ed0f958dc468.png",
  },
  {
    id: "housing-demand-ncr",
    badge: "Market Report",
    title: "NCR Luxury Housing Sees Sustained Institutional Demand",
    subtitle: "Infrastructure corridors along Dwarka Expressway and Noida Airport drive appreciation.",
    source: "Mint",
    image: "/figma/2ff0cbc6a097ed59.png",
  },
  {
    id: "nri-investment-trends",
    badge: "Investor Guide",
    title: "Why NRI Investors Are Increasing Allocations to Indian Real Estate",
    subtitle: "Transparent RERA compliance and stronger rental yields attract global buyers.",
    source: "Zee Business",
    image: "/figma/e6fc6f8a3592e0b6.png",
  },
  {
    id: "smart-portfolio-2025",
    badge: "Expert View",
    title: "Building a Balanced Residential & Commercial Property Portfolio",
    subtitle: "Key metrics our advisors evaluate before recommending high-ROI developments.",
    source: "Businessworld",
    image: "/figma/82f36175d8ccd638.png",
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: "et-iconic",
    badge: "Award",
    title: "Excellent Iconic Real Estate Consultancy",
    description: "Awarded at ET Now Business Conclave & Awards",
    source: "Economic Times",
    image: "/figma/6053ed0f958dc468.png",
  },
  {
    id: "et-leadership-2025",
    badge: "Award",
    title: "Excellence in Real Estate Consultancy (2025)",
    description: "Awarded in ET Leadership Excellence Awards (North)",
    source: "Media Coverage",
    image: "/figma/2ff0cbc6a097ed59.png",
  },
  {
    id: "et-proptech-2025",
    badge: "Award",
    title: "Emerging Proptech Brand of the Year",
    description: "Awarded at ET Young Industry Leaders Awards 2025",
    source: "Economic Times",
    image: "/figma/e6fc6f8a3592e0b6.png",
  },
  {
    id: "times-realty-2024",
    badge: "Media Coverage",
    title: "Excellence in Real Estate Advisory Services (2024)",
    description: "Awarded in Times Realty & Infrastructure Conclave",
    source: "Times Realty",
    image: "/figma/ac43302dd14a377d.png",
    publicationLogo: "/figma/b90406b54ab854fd.png",
  },
];

export const WHY_TRUST_ITEMS: WhyTrustItem[] = [
  {
    id: "verified-network",
    title: "Verified Network",
    description:
      "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects.",
    iconBg: "#fae8f3",
    icon: "/figma/6d867ad0f1cd42ce.svg",
  },
  {
    id: "strategic-advisory",
    title: "Strategic Advisory",
    description:
      "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans.",
    iconBg: "#d8ffe4",
    icon: "/figma/a8e19ee85bf024cd.svg",
  },
  {
    id: "research-led-insights",
    title: "Research-Led Insights",
    description:
      "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance.",
    iconBg: "#e8f8ff",
    icon: "/figma/1fbeb975746e3624.svg",
  },
  {
    id: "end-to-end-assistance",
    title: "End-to-End Assistance",
    description:
      "From property selection to post-sales support, we stay with you throughout your investment journey.",
    iconBg: "#fff2dd",
    icon: "/figma/e7eaf351c1a32ee0.svg",
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "noida-hq",
    tag: "Head Office",
    city: "Noida HQ",
    address: "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/figma/8aca1a7882f97f19.png",
  },
  {
    id: "gurgaon",
    tag: "Experience Centre",
    city: "Gurgaon",
    address: "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/figma/16d2acde91c71f7a.png",
  },
  {
    id: "dubai",
    tag: "Experience Centre",
    city: "Dubai",
    address: "2107, Conrad Business Towers, Next to World Trade Center Metro Station, Sheikh Zayed Road, Dubai, UAE",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/figma/6c81c25ef1793a2b.png",
  },
  {
    id: "mumbai",
    tag: "Experience Centre",
    city: "Mumbai (Thane West)",
    address: "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane (West), Mumbai, Maharashtra 400607",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/figma/82c6b96b5ac88a87.png",
  },
  {
    id: "pune",
    tag: "Head Office",
    city: "Pune",
    address: "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/figma/457be19e26124c1f.png",
  },
  {
    id: "bangalore",
    tag: "Head Office",
    city: "Bangalore",
    address: "307, Joy Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/figma/8a38c2fc0c15beba.png",
  },
  {
    id: "hyderabad",
    tag: "Head Office",
    city: "Hyderabad",
    address: "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/figma/e9aa233cad70433a.png",
  },
  {
    id: "kolkata",
    tag: "Head Office",
    city: "Kolkata",
    address: "Mani Casadona, Unit No. 5WS2E, 5th Floor, Plot No. IIF/04, Action Area II-F, Newtown, Kolkata, West Bengal 700156",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/figma/65c6da95f412643c.png",
  },
];

export const PRESENCE_STATS = [
  {
    value: "8",
    label: "Experience Centres",
    sublabel: "Across India's key markets",
    icon: "/figma/160877a4328f2ea7.svg",
  },
  {
    value: "200+",
    label: "Investment Advisors",
    sublabel: "Certified real estate experts",
    icon: "/figma/caa4894141d74f24.svg",
  },
  {
    value: "5,000+",
    label: "Client Meetings",
    sublabel: "Successful consultations",
    icon: "/figma/9bdf7e5e3f64a903.svg",
  },
  {
    value: "",
    label: "Pan India Presence",
    sublabel: "Strong footprint. Local expertise. National reach.",
    icon: "/figma/a3bd80e7a9077d5f.svg",
  },
 ];

export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  {
    id: "rahul-nisha",
    name: "Rahul & Nisha Malhotra",
    roleOrCity: "Homebuyers, Noida",
    quote:
      "“Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure..”",
    image: "/figma/8ff28c85e3a65170.png",
  },
  {
    id: "vikram-mehta",
    name: "Vikram Mehta",
    roleOrCity: "InvestoXpert in",
    cityHighlight: "Mumbai",
    quote:
      "“Their local market data and transparent developer comparisons saved us months of research and helped us lock in a high-appreciation residence in Thane.”",
    image: "/figma/c7282fc7d8f1bd5b.png",
  },
  {
    id: "rahul-sharma",
    name: "Rahul Sharma",
    roleOrCity: "InvestoXpert in",
    cityHighlight: "Gurugram",
    quote:
      "“From site visits on Sohna Road to home loan coordination, the advisor stayed proactive and responsive throughout the entire booking process.”",
    image: "/figma/e5bfdaf0cbf68e1e.png",
  },
  {
    id: "rajeev-mehta",
    name: "Rajeev Mehta",
    roleOrCity: "InvestoXpert in",
    cityHighlight: "Pune",
    quote:
      "“InvestoXpert gave us complete clarity on RERA timelines and ROI potential in Baner. Truly an end-to-end advisory experience.”",
    image: "/figma/3ef3f607248784cb.png",
  },
];

export const PAST_EVENTS: PastEvent[] = [
  {
    id: "mappic-2025",
    title: "Mappic 2025",
    city: "Delhi",
    attendees: "150+ Attendees",
    image: "/figma/36affc7e54c2ea26.png",
    featured: true,
  },
  {
    id: "property-expo",
    title: "InvestoXpert Property Expo",
    city: "Noida",
    attendees: "350+ Attendees",
    image: "/figma/f69c3163e0237565.png",
  },
  {
    id: "maha-property-2024",
    title: "Maha Property Day 2024",
    city: "Noida",
    attendees: "500+ Attendees",
    image: "/figma/aaa3898a7f359765.png",
  },
  {
    id: "maha-property-day",
    title: "Maha Property Day",
    city: "Noida",
    attendees: "500+ Attendees",
    image: "/figma/f3860742c82fce34.png",
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: "01",
    title: "Select Property",
    subtitle: "Find Your Perfect Match",
    description: "Browse verified properties and choose the one that fits your needs and budget.",
    icon: "/figma/9f68944008b88e23.svg",
    image: "/figma/57ed600160d5c3af.png",
    side: "right",
  },
  {
    number: "02",
    title: "Meet Our Expert",
    subtitle: "Guidance Every Step of the Way",
    description: "Get expert advice to help you make the right decision with confidence.",
    icon: "/figma/9160d8a70c8293a0.svg",
    image: "/figma/df6b1748e71f7d64.png",
    side: "left",
  },
  {
    number: "03",
    title: "Visit Property",
    subtitle: "See It for Yourself",
    description: "Schedule a visit and experience the property firsthand before making your choice.",
    icon: "/figma/85c2b67c4c01cbc6.svg",
    image: "/figma/7956072a08e0861e.png",
    side: "right",
  },
  {
    number: "04",
    title: "Loan Assistance",
    subtitle: "Easy Financing Options",
    description: "We help you find the right home loan with guidance throughout the process.",
    icon: "/figma/e9e8a7164dd180fb.svg",
    image: "/figma/605e95aef17ec615.png",
    side: "left",
  },
  {
    number: "05",
    title: "Book Your Home",
    subtitle: "Make It Yours",
    description: "Complete the paperwork with our support and book your new home.",
    icon: "/figma/1b9ed7fc4387529e.svg",
    image: "/figma/1facdc5723ebdfe4.png",
    side: "right",
  },
  {
    number: "06",
    title: "Customer Support",
    subtitle: "We’re Here for You",
    description: "Even after your purchase, we're here to help with any questions or assistance you need.",
    icon: "/figma/ce15da1f5c86acf3.svg",
    image: "/figma/112b216f3ee2d929.png",
    side: "left",
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    id: "integrity",
    title: "Integrity",
    description:
      "We believe every relationship begins with trust. That's why transparency guides every recommendation we make.",
    icon: "/figma/f49267606578534e.svg",
  },
  {
    id: "accountability",
    title: "ACCOUNTABILITY",
    description:
      "We take responsibility for outcomes, approaching every challenge with initiative, and a solutions-first mindset.",
    icon: "/figma/2154d31bf0003da2.svg",
  },
  {
    id: "client-commitment",
    title: "Client Commitment",
    description:
      "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind.",
    icon: "/figma/5b2703945dea2f4c.svg",
  },
  {
    id: "excellence",
    title: "Excellence",
    description:
      "We continuously raise our standards and strive for exceptional execution in everything we do.",
    icon: "/figma/060ececc9f884ac5.svg",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "How does InvestoXpert help me choose the right property?",
    answer:
      "Our certified advisors match your budget, lifestyle, and ROI goals against verified Grade A developer projects, backed by localized price trends and RERA due diligence.",
  },
  {
    question: "Do you charge any fees for consultation?",
    answer:
      "No. Our property consultation, site visit coordination, and home loan advisory services are completely free for homebuyers and investors.",
  },
  {
    question: "Can I get expert guidance for NRI investments?",
    answer:
      "Yes, we have dedicated NRI advisory desks across India and Dubai offering virtual walkthroughs, FEMA/taxation guidance, and end-to-end documentation support.",
  },
  {
    question: "How do I schedule a site visit or consultation?",
    answer:
      "Click 'Schedule a Free Consultation' or 'Book Appointment' on any of our Experience Centres, and an advisor will confirm your slot within 30 minutes.",
  },
  {
    question: "What documents are required to book a property?",
    answer:
      "Typically you will need PAN card, Aadhaar/passport, address proof, recent photographs, and a booking cheque/RTGS reference. Our team assists with every step.",
  },
];
