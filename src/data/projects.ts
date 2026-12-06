export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  isDemo: boolean;
  image: string;
  imageAlt: string;
  technologies: string[];
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  demoScreens: {
    heading: string;
    caption: string;
    metricLabel: string;
    metricValue: string;
  };
}

export const projectsData: ProjectItem[] = [
  {
    id: 'demo-school-website',
    title: 'Himalaya Model Academy Portal',
    category: 'School Website',
    isDemo: true,
    image: '/src/assets/images/portfolio_school_campus_1796531466724.jpg',
    imageAlt: 'Minimalist monochrome concrete academic campus architecture',
    technologies: ['React', 'Tailwind CSS', 'Motion', 'Responsive CMS Ready'],
    summary:
      'A structured institutional website concept built for clarity around admissions, academic calendars, and parent notices.',
    challenge:
      'Prospective parents often struggle to locate fee structures, admission dates, and school circulars on cluttered legacy school websites.',
    solution:
      'Designed an editorial navigation bar prioritizing Admissions, Notices, and Academics with an accessible notice board and inquiry workflow.',
    highlights: [
      'Mobile-first admissions inquiry form',
      'Categorized notice & exam schedule layout',
      'Department & faculty showcase cards',
    ],
    demoScreens: {
      heading: 'Admissions & Notice Board Architecture',
      caption: 'Structured academic navigation designed for fast access on mobile devices.',
      metricLabel: 'Target Page Speed',
      metricValue: '98 / 100',
    },
  },
  {
    id: 'demo-hotel-website',
    title: 'Sagarmatha Heritage Suites',
    category: 'Hotel Website',
    isDemo: true,
    image: '/src/assets/images/portfolio_hotel_suite_1796531467501.jpg',
    imageAlt: 'Minimalist boutique hotel lobby and suite interior in muted tones',
    technologies: ['React', 'React Router', 'Tailwind CSS', 'Motion'],
    summary:
      'A calm, architectural hospitality showcase presenting room suites, dining spaces, and direct reservation inquiries.',
    challenge:
      'Boutique properties lose direct bookings to third-party OTAs when their websites feel dated or hard to navigate on smartphones.',
    solution:
      'Built an airy editorial room gallery with clear rate transparency, amenity breakdowns, and a single-step direct stay inquiry.',
    highlights: [
      'Suite comparison with transparent capacinty & amenities',
      'Direct reservation request drawer',
      'Curated neighborhood & transit guide',
    ],
    demoScreens: {
      heading: 'Direct Suite Showcase & Stay Inquiry',
      caption: 'Full-bleed architectural room cards paired with friction-free date selection.',
      metricLabel: 'Inquiry Flow Steps',
      metricValue: '2 Steps',
    },
  },
  {
    id: 'demo-cafe-website',
    title: 'Kala Patthar Roastery & Cafe',
    category: 'Cafe Website',
    isDemo: true,
    image: '/src/assets/images/portfolio_cafe_interior_1796531467790.jpg',
    imageAlt: 'Minimalist specialty coffee bar interior with pour-over vessels',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Lucide Icons'],
    summary:
      'An understated specialty coffee brand experience highlighting single-origin menus, brewing guides, and table reservations.',
    challenge:
      'Uploading unreadable PDF menus frustrates mobile guests looking for drinks, pastries, and opening hours on the go.',
    solution:
      'Replaced static PDF menus with a crisp typographic menu grid segmented by espresso, pour-over, and kitchen items.',
    highlights: [
      'Filterable digital beverage & food menu',
      'Branch hours and neighborhood map section',
      'Private tasting & table booking form',
    ],
    demoScreens: {
      heading: 'Interactive Digital Menu & Table Booking',
      caption: 'Clean editorial menu typography engineered for instant mobile reading.',
      metricLabel: 'Menu Load Time',
      metricValue: '< 0.6s',
    },
  },
  {
    id: 'demo-ecommerce-website',
    title: 'Monolith Audio & Goods Store',
    category: 'E-commerce Website',
    isDemo: true,
    image: '/src/assets/images/portfolio_ecommerce_studio_1796531467669.jpg',
    imageAlt: 'Studio photography of matte black headphones and minimalist watch stand',
    technologies: ['React', 'Tailwind CSS', 'Motion', 'MERN Cart Ready'],
    summary:
      'A monochrome direct-to-consumer storefront demo featuring category filters, product detail views, and slide-over cart architecture.',
    challenge:
      'Crowded storefront templates distract shoppers with popups and noisy badges instead of letting product craft stand out.',
    solution:
      'Crafted a clean 60-30-10 neutral storefront grid with uncluttered product cards, specification tables, and straightforward checkout readiness.',
    highlights: [
      'Instant category filtering & sort state',
      'Clean product specification & variant layout',
      'REST API-ready cart state structure',
    ],
    demoScreens: {
      heading: 'Minimalist Catalog & Checkout Readiness',
      caption: 'High-contrast product presentation built to integrate with Express + MongoDB.',
      metricLabel: 'Checkout Friction',
      metricValue: 'Single Page',
    },
  },
  {
    id: 'demo-business-website',
    title: 'Everest Advisory & Engineering',
    category: 'Business Website',
    isDemo: true,
    image: '/src/assets/images/portfolio_business_tower_1796531468620.jpg',
    imageAlt: 'Monochrome upward perspective of modern corporate glass and steel tower',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'React Router'],
    summary:
      'An authoritative B2B corporate web platform engineered for consulting firms, logistics groups, and enterprise service providers.',
    challenge:
      'Enterprise buyers evaluate vendor credibility within seconds; generic templates fail to convey operational maturity.',
    solution:
      'Structured the layout around clear service pillars, leadership credentials, downloadable capability briefs, and qualified lead capture.',
    highlights: [
      'Structured multi-page service architecture',
      'Executive team & governance presentation',
      'Validated RFP & consultation request form',
    ],
    demoScreens: {
      heading: 'Corporate Authority & Service Architecture',
      caption: 'Disciplined grid hierarchy built for enterprise client confidence.',
      metricLabel: 'Accessibility Score',
      metricValue: 'WCAG AA',
    },
  },
  {
    id: 'demo-personal-portfolio',
    title: 'Studio Practice — Architect Portfolio',
    category: 'Personal Portfolio',
    isDemo: true,
    image: '/src/assets/images/portfolio_editorial_studio_1796531468974.jpg',
    imageAlt: 'Minimalist creative studio desk flat-lay in monochrome',
    technologies: ['React', 'Motion', 'Tailwind CSS', 'Vite'],
    summary:
      'A refined editorial portfolio concept tailored for independent architects, designers, and senior consultants.',
    challenge:
      'Creative professionals need their work and writing to take center stage without heavy animations slowing down image galleries.',
    solution:
      'Paired generous editorial whitespace with disciplined typography, project index tables, and smooth case study transitions.',
    highlights: [
      'Asymmetric project showcase layout',
      'Selected exhibitions & press chronology',
      'Direct commission inquiry flow',
    ],
    demoScreens: {
      heading: 'Editorial Archive & Case Study Reader',
      caption: 'Generous whitespace framing visual work with architectural restraint.',
      metricLabel: 'Layout Grid',
      metricValue: '12-Column',
    },
  },
];
