export interface PricingTier {
  id: string;
  name: string;
  price: string;
  currency: string;
  summary: string;
  features: string[];
  highlighted: boolean;
  ctaLabel: string;
}

export interface MaintenanceChargeItem {
  id: string;
  item: string;
  category: string;
  charge: string;
  billingType: string;
  notes: string;
}

export const pricingData: PricingTier[] = [
  {
    id: 'starter',
    name: 'STARTER',
    price: '9,999',
    currency: 'NPR',
    summary: 'Ideal for local businesses establishing a clean, credible first web presence.',
    features: [
      'Basic business website',
      'Responsive design across devices',
      'Essential informational pages',
      'Contact section with inquiry form',
    ],
    highlighted: false,
    ctaLabel: 'Get Started',
  },
  {
    id: 'standard',
    name: 'STANDARD',
    price: '19,999',
    currency: 'NPR',
    summary: 'Built for growing organizations needing tailored visual structure and richer features.',
    features: [
      'Professional multi-page website',
      'Custom design system',
      'Enhanced interactive functionality',
      'Responsive layout & SEO structure',
    ],
    highlighted: true,
    ctaLabel: 'Get Started',
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    price: '29,999',
    currency: 'NPR',
    summary: 'Comprehensive digital platform for businesses ready for dynamic content and control.',
    features: [
      'Advanced website design',
      'Premium UI/UX architecture',
      'Dynamic features & filtering',
      'Admin functionality where included in the agreed scope',
    ],
    highlighted: false,
    ctaLabel: 'Get Started',
  },
];

// Demo rate card for maintenance & individual feature modules
export const maintenanceRateCard: MaintenanceChargeItem[] = [
  {
    id: 'login-page',
    item: 'Login & User Authentication Page',
    category: 'Feature Add-on',
    charge: 'NPR 1,000',
    billingType: 'One-time (Demo)',
    notes: 'Clean sign-in / registration UI with client-side validation',
  },
  {
    id: 'contact-module',
    item: 'Custom Inquiry / Booking Form',
    category: 'Feature Add-on',
    charge: 'NPR 1,000',
    billingType: 'One-time (Demo)',
    notes: 'Tailored fields, validation states, and WhatsApp/Email routing',
  },
  {
    id: 'monthly-maintenance',
    item: 'Website Maintenance & Security Care',
    category: 'Maintenance',
    charge: 'NPR 1,500 / mo',
    billingType: 'Monthly (Demo)',
    notes: 'Routine backups, uptime monitoring, and minor UI fixes',
  },
  {
    id: 'content-updates',
    item: 'Content, Banner & Notice Updates',
    category: 'Maintenance',
    charge: 'NPR 800 / mo',
    billingType: 'Monthly (Demo)',
    notes: 'Up to 4 scheduled text, image, or circular updates per month',
  },
  {
    id: 'seo-optimization',
    item: 'On-Page SEO & Speed Tuning',
    category: 'Optimization',
    charge: 'NPR 2,000',
    billingType: 'One-time (Demo)',
    notes: 'Meta tags, sitemap hygiene, image compression, and Core Web Vitals',
  },
  {
    id: 'payment-integration',
    item: 'Payment Gateway UI (eSewa / Khalti Ready)',
    category: 'Integration',
    charge: 'NPR 2,500',
    billingType: 'One-time (Demo)',
    notes: 'Checkout flow preparation ready for merchant API keys',
  },
  {
    id: 'admin-dashboard',
    item: 'Custom Admin Dashboard Module',
    category: 'Management System',
    charge: 'NPR 4,500+',
    billingType: 'Scoped (Demo)',
    notes: 'Dedicated data tables, status management, and record controls',
  },
];

export const pricingNote =
  'Custom solutions and advanced management systems are quoted separately.';
