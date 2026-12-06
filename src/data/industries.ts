export type IndustryMockupType =
  | 'schools'
  | 'hospitals'
  | 'cafes'
  | 'hotels'
  | 'pharmacies'
  | 'ecommerce'
  | 'portfolios'
  | 'travel'
  | 'news'
  | 'corporate';

export interface IndustryItem {
  id: string;
  name: string;
  shortDescription: string;
  detailedDescription: string;
  deliveryTimeline: string;
  mockupType: IndustryMockupType;
  image: string;
  imageAlt: string;
  keyModules: string[];
  recommendedPackage: string;
}

export const industriesData: IndustryItem[] = [
  {
    id: 'schools-colleges',
    name: 'Schools & Colleges',
    shortDescription:
      'Academic portals with student dashboards, attendance tracking, online admissions, notice boards, and class timetables.',
    detailedDescription:
      'Built for schools, +2 colleges, and training institutes that need a dependable digital hub for parents, students, and faculty. Alongside a crisp public admissions website, the solution supports structured notice publishing, daily attendance overviews, downloadable fee/exam circulars, and mobile-friendly timetables.',
    deliveryTimeline: '2 – 3 Weeks',
    mockupType: 'schools',
    image: '/src/assets/images/industry_school_dashboard_1796536314544.jpg',
    imageAlt: 'School management dashboard page showing student attendance, class timetable, and academic notices',
    keyModules: [
      'Student & Admin Dashboard Overview',
      'Online Admissions & Inquiry Form',
      'Categorized Notice & Circular Board',
      'Class Timetable & Exam Schedule',
      'Attendance & Enrollment Analytics',
      'Department & Faculty Directory',
    ],
    recommendedPackage: 'STANDARD',
  },
  {
    id: 'hospitals-clinics',
    name: 'Hospitals & Clinics',
    shortDescription:
      'Patient-friendly clinic portals featuring doctor schedules, OPD appointment slot booking, and department guides.',
    detailedDescription:
      'Designed to help patients find the right specialist without long phone queues. Includes a structured medical department directory, real-time style OPD slot selection layouts, doctor profiles with consultation timings, and clear emergency contact visibility across desktop and mobile.',
    deliveryTimeline: '2 – 4 Weeks',
    mockupType: 'hospitals',
    image: '/src/assets/images/industry_hospital_dashboard_1796536315399.jpg',
    imageAlt: 'Hospital and clinic patient portal dashboard showing doctor schedule and OPD booking slots',
    keyModules: [
      'OPD Appointment Slot Booking UI',
      'Doctor Roster & Consultation Timings',
      'Medical Department Directory',
      'Patient Portal & Schedule View',
      'Health Package & Lab Test Listings',
      '24/7 Emergency Helpline Strip',
    ],
    recommendedPackage: 'PREMIUM',
  },
  {
    id: 'cafes-restaurants',
    name: 'Cafes & Restaurants',
    shortDescription:
      'Editorial hospitality sites featuring interactive digital menus, pricing grids, and instant table reservations.',
    detailedDescription:
      'Replace blurry PDF menus with a crisp, fast-loading digital menu built for mobile guests. Highlights specialty espresso, seasonal kitchen plates, dietary notes, and an intuitive table reservation widget so guests can book seats in under thirty seconds.',
    deliveryTimeline: '7 – 10 Days',
    mockupType: 'cafes',
    image: '/src/assets/images/industry_cafe_website_1796536315123.jpg',
    imageAlt: 'Specialty cafe website showing espresso menu grid and table reservation panel',
    keyModules: [
      'Categorized Digital Food & Drink Menu',
      'Table Reservation Date & Guest Widget',
      'Chef & Roastery Story Showcase',
      'QR Menu Ready Mobile Layout',
      'Branch Map & Opening Hours',
      'Private Event & Catering Inquiry',
    ],
    recommendedPackage: 'STARTER',
  },
  {
    id: 'hotels-hospitality',
    name: 'Hotels & Hospitality',
    shortDescription:
      'Architectural suite showcases with check-in/out availability strips, room rate breakdowns, and direct booking flows.',
    detailedDescription:
      'Helps boutique hotels, resorts, and heritage homestays convert visitors directly instead of losing commissions to third-party platforms. Presents high-resolution room galleries, transparent nightly rates, amenity checklists, and frictionless stay inquiry forms.',
    deliveryTimeline: '2 – 3 Weeks',
    mockupType: 'hotels',
    image: '/src/assets/images/industry_hotel_booking_1796536315906.jpg',
    imageAlt: 'Boutique hotel booking website showing suite gallery, check-in selector, and room cards',
    keyModules: [
      'Room & Suite Photo Gallery',
      'Check-In / Check-Out Date Bar',
      'Transparent Nightly Rate Cards',
      'Direct Reservation Request Flow',
      'Dining, Spa & Amenity Breakdown',
      'Local Sightseeing & Airport Pickup Info',
    ],
    recommendedPackage: 'STANDARD',
  },
  {
    id: 'medical-pharmacies',
    name: 'Medical Shops & Pharmacies',
    shortDescription:
      'Structured medicine search catalogs, prescription upload workflows, and categorized wellness sections.',
    detailedDescription:
      'Gives local pharmacies and medical suppliers an organized online storefront where customers can search OTC wellness items, browse health equipment by category, and submit prescription refill requests with clear store hours and pharmacist contact details.',
    deliveryTimeline: '2 – 3 Weeks',
    mockupType: 'pharmacies',
    image: '/src/assets/images/industry_pharmacy_portal_1796536316036.jpg',
    imageAlt: 'Pharmacy web portal showing medicine search bar, prescription upload card, and health categories',
    keyModules: [
      'Fast Medicine & Brand Search Bar',
      'Prescription Photo Upload Workflow',
      'Health & Wellness Category Grid',
      'Featured Product & Refill Cards',
      'Store Branch Locator & Timings',
      'Direct Pharmacist WhatsApp Support',
    ],
    recommendedPackage: 'STANDARD',
  },
  {
    id: 'ecommerce-businesses',
    name: 'E-commerce Businesses',
    shortDescription:
      'Complete storefront and inventory admin dashboards with product grids, order tracking, and sales summaries.',
    detailedDescription:
      'A scalable direct-to-consumer retail solution combining clean product presentation with structured backend readiness. Includes filterable catalog grids, variant selectors, cart drawer workflows, and an administrative overview for tracking orders and stock levels.',
    deliveryTimeline: '3 – 4 Weeks',
    mockupType: 'ecommerce',
    image: '/src/assets/images/industry_ecommerce_admin_1796536317478.jpg',
    imageAlt: 'E-commerce storefront and admin inventory dashboard showing product grid, sales chart, and order list',
    keyModules: [
      'Filterable Product Catalog Grid',
      'Inventory & Stock Management View',
      'Order Status & Fulfillment Table',
      'Weekly Sales Analytics Summary',
      'Cart & Single-Page Checkout UI',
      'Local Payment Gateway Readiness',
    ],
    recommendedPackage: 'PREMIUM',
  },
  {
    id: 'personal-portfolios',
    name: 'Personal Portfolios',
    shortDescription:
      'Minimal editorial websites for architects, developers, consultants, and independent creative studios.',
    detailedDescription:
      'Crafted to let your work and credentials speak clearly without template clutter. Features full-bleed project case studies, structured biography and CV timelines, press/exhibition credits, and a direct inquiry pathway for prospective clients.',
    deliveryTimeline: '7 – 10 Days',
    mockupType: 'portfolios',
    image: '/src/assets/images/portfolio_editorial_studio_1796531468974.jpg',
    imageAlt: 'Minimalist studio portfolio flat-lay with architectural layout cards',
    keyModules: [
      'Asymmetric Case Study Showcase',
      'Editorial Biography & CV Timeline',
      'Client & Press Credits Index',
      'Downloadable Profile / Resume Link',
      'Fast Image Gallery Optimization',
      'Direct Commission Inquiry Form',
    ],
    recommendedPackage: 'STARTER',
  },
  {
    id: 'travel-tourism',
    name: 'Travel & Tourism',
    shortDescription:
      'Trekking and tour platforms displaying day-by-day itineraries, altitude profiles, and custom group inquiries.',
    detailedDescription:
      'Built for trekking agencies, adventure operators, and tour planners across Nepal. Organizes complex multi-day routes into scannable day-by-day itineraries, gear checklists, seasonal weather notes, and customizable group booking requests.',
    deliveryTimeline: '2 – 3 Weeks',
    mockupType: 'travel',
    image: '/src/assets/images/service_design_tablet_1796533084033.jpg',
    imageAlt: 'Responsive travel itinerary wireframe on digital tablet and smartphone',
    keyModules: [
      'Day-by-Day Interactive Itinerary',
      'Package Inclusions & Exclusions Table',
      'Trek Difficulty & Altitude Overview',
      'Group & Private Departure Inquiry',
      'Filterable Destination Catalog',
      'Packing List & Permit Guidance',
    ],
    recommendedPackage: 'STANDARD',
  },
  {
    id: 'news-media',
    name: 'News & Media',
    shortDescription:
      'High-readability digital broadsheets with topic channels, featured journalism, and clean archive search.',
    detailedDescription:
      'Engineered for editorial speed, long-form reading comfort, and high article volume. Structures headlines, author bylines, category channels, and featured stories with disciplined typography that reads effortlessly on low-bandwidth mobile connections.',
    deliveryTimeline: '3 – 4 Weeks',
    mockupType: 'news',
    image: '/src/assets/images/hero_computer_workspace_1796533083612.jpg',
    imageAlt: 'Editorial broadsheet layout displayed on wide monochrome monitor',
    keyModules: [
      'Broadsheet Lead Story Grid',
      'Category & Topic Navigation Bar',
      'Author Profile & Byline System',
      'Archive Search & Tag Filtering',
      'Clean Ad-Slot & Sponsor Placement',
      'CMS-Ready Article Publishing Structure',
    ],
    recommendedPackage: 'PREMIUM',
  },
  {
    id: 'corporate-businesses',
    name: 'Corporate Businesses',
    shortDescription:
      'Authoritative B2B company websites built for service clarity, governance credentials, and RFP lead capture.',
    detailedDescription:
      'Positioned for engineering firms, consultancies, trading houses, and service enterprises. Establishes immediate credibility with structured capability pillars, leadership profiles, compliance documentation, and qualified consultation capture.',
    deliveryTimeline: '2 – 3 Weeks',
    mockupType: 'corporate',
    image: '/src/assets/images/portfolio_business_tower_1796531468620.jpg',
    imageAlt: 'Modern monochrome corporate glass architecture representing enterprise digital presence',
    keyModules: [
      'Executive Company Overview',
      'Structured Service Pillar Pages',
      'Leadership & Governance Profiles',
      'Partner & Client Proof Showcase',
      'RFP & Consultation Inquiry Form',
      'Downloadable Corporate Profile PDF',
    ],
    recommendedPackage: 'STANDARD',
  },
];
