export interface NavItem {
  label: string;
  path: string;
}

export interface SiteConfig {
  brandName: string;
  brandShort: string;
  tagline: string;
  footerTagline: string;
  description: string;
  location: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  whatsappUrl: string;
  businessHours: string;
  copyrightYear: number;
  navLinks: NavItem[];
  socialLinks: {
    label: string;
    href: string;
  }[];
}

export const siteConfig: SiteConfig = {
  brandName: 'TSUNOVA IT SOLUTIONS',
  brandShort: 'TSUNOVA',
  tagline: 'Digital Craft & Engineering Studio',
  footerTagline: 'Built for Nepal. Designed for Growth.',
  description:
    'We design and engineer dependable websites, e-commerce storefronts, and bespoke digital systems for ambitious businesses.',
  location: 'Kathmandu, Nepal',
  email: 'tsunovaitsolution@gmail.com',
  phone: '+977 9749947069',
  whatsappNumber: '+977 9749947069',
  whatsappUrl:'https://wa.me/9779749947069',
  businessHours: 'Sun – Fri · 10:00 AM – 6:00 PM NPT',
  copyrightYear: 2026,
  navLinks: [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Our Work', path: '/work' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ],
  socialLinks: [
    { label: 'TikTok', href: 'https://vm.tiktok.com/ZS95PooUhJxkg-HgukE/' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Facebook', href: 'https://www.facebook.com/share/1CSJFQDFzo/' },
  ],
};
