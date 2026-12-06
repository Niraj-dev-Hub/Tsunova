export type ServiceIconKey =
  | 'globe'
  | 'shopping-bag'
  | 'graduation-cap'
  | 'layers'
  | 'pen-tool'
  | 'shield-check';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  deliverables: string[];
  icon: ServiceIconKey;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'website-development',
    index: '01',
    title: 'Website Development',
    shortDescription:
      'Fast, responsive corporate and business websites engineered for clarity, search visibility, and conversion.',
    detailedDescription:
      'We build bespoke, mobile-first business websites structured around clean editorial hierarchy, rapid load performance, and straightforward content updates.',
    deliverables: [
      'Responsive desktop & mobile layouts',
      'Clean semantic HTML & performance optimization',
      'Contact capture & WhatsApp integration',
    ],
    icon: 'globe',
    image: '/src/assets/images/service_code_screen_1796533083927.jpg',
    imageAlt: 'Laptop displaying clean React code and minimalist component architecture',
    featured: true,
  },
  {
    id: 'ecommerce-development',
    index: '02',
    title: 'E-commerce Development',
    shortDescription:
      'Streamlined online storefronts with structured product catalogs, cart workflows, and local payment readiness.',
    detailedDescription:
      'Designed for retail brands looking to sell directly online with intuitive product filtering, variant selection, and order management workflows.',
    deliverables: [
      'Product catalog & category architecture',
      'Shopping cart & checkout flow',
      'Order tracking & inventory structure',
    ],
    icon: 'shopping-bag',
    image: '/src/assets/images/portfolio_ecommerce_studio_1796531467669.jpg',
    imageAlt: 'Minimalist monochrome studio product showcase',
  },
  {
    id: 'school-website-development',
    index: '03',
    title: 'School Website Development',
    shortDescription:
      'Dedicated portals for schools and colleges featuring notices, admissions, academic calendars, and faculty directories.',
    detailedDescription:
      'Purpose-built academic websites that help parents, students, and prospective families find admission details, notices, and exam schedules effortlessly.',
    deliverables: [
      'Admissions inquiry & prospectus pages',
      'Notice board & event calendar structure',
      'Department & faculty showcase',
    ],
    icon: 'graduation-cap',
    image: '/src/assets/images/portfolio_school_campus_1796531466724.jpg',
    imageAlt: 'Modern monochrome academic campus courtyard architecture',
  },
  {
    id: 'custom-management-systems',
    index: '04',
    title: 'Custom Management Systems',
    shortDescription:
      'Tailored web dashboards and internal portals built on scalable MERN-ready architectures for daily operations.',
    detailedDescription:
      'When off-the-shelf spreadsheets slow teams down, we architect custom booking, inventory, clinic, or administrative dashboards tailored to your workflow.',
    deliverables: [
      'Role-based admin dashboard interfaces',
      'Structured records, search & reporting',
      'Scalable REST API & database readiness',
    ],
    icon: 'layers',
    image: '/src/assets/images/service_workstation_setup_1796533085318.jpg',
    imageAlt: 'Modern desktop workstation monitor and precision hardware setup',
    featured: true,
  },
  {
    id: 'ui-ux-design',
    index: '05',
    title: 'UI/UX Design',
    shortDescription:
      'Thoughtful wireframes, design systems, and interface prototypes crafted for effortless navigation and trust.',
    detailedDescription:
      'Every product starts with clear information architecture. We design restrained, accessible interfaces that make complex actions feel natural.',
    deliverables: [
      'User flows & wireframe architecture',
      'Reusable component & typography systems',
      'Interactive clickable prototypes',
    ],
    icon: 'pen-tool',
    image: '/src/assets/images/service_design_tablet_1796533084033.jpg',
    imageAlt: 'Digital tablet, smartphone wireframes, and UI design notebook flat-lay',
  },
  {
    id: 'seo-website-maintenance',
    index: '06',
    title: 'SEO & Website Maintenance',
    shortDescription:
      'Ongoing technical SEO hygiene, content updates, uptime checks, and speed tuning to keep your site reliable.',
    detailedDescription:
      'Launching is only day one. We keep websites updated, indexed properly for local search, and continuously tuned for stability and security.',
    deliverables: [
      'On-page SEO metadata & structure',
      'Routine backups & content updates',
      'Core Web Vitals & uptime monitoring',
    ],
    icon: 'shield-check',
    image: '/src/assets/images/hero_computer_workspace_1796533083612.jpg',
    imageAlt: 'Minimalist studio computer workstation displaying geometric web layout',
  },
];
