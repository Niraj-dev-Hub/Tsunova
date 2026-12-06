export interface TestimonialItem {
  id: string;
  quote: string;
  authorPlaceholder: string;
  rolePlaceholder: string;
  organizationPlaceholder: string;
  projectType: string;
  isPlaceholder: boolean;
}

// Clearly labeled placeholder testimonials — replace with verified client quotes once collected.
export const testimonialsData: TestimonialItem[] = [
  {
    id: 'testimonial-1',
    quote:
      'Placeholder Client Review: Working with Tsunova IT Solutions gave our institution a clean, easy-to-navigate website. Parents can now find admission details and notices on their phones in seconds.',
    authorPlaceholder: '[Client Name Placeholder]',
    rolePlaceholder: 'Principal / Administrator',
    organizationPlaceholder: '[Partner School Placeholder, Kathmandu]',
    projectType: 'School Website Concept',
    isPlaceholder: true,
  },
  {
    id: 'testimonial-2',
    quote:
      'Placeholder Client Review: Their monochrome design approach made our catalog look sharper and more trustworthy. Communication from wireframe review to launch was structured and punctual.',
    authorPlaceholder: '[Client Name Placeholder]',
    rolePlaceholder: 'Founder & Managing Director',
    organizationPlaceholder: '[Retail Brand Placeholder, Lalitpur]',
    projectType: 'E-commerce Storefront Concept',
    isPlaceholder: true,
  },
  {
    id: 'testimonial-3',
    quote:
      'Placeholder Client Review: Instead of pushing unnecessary features, the team listened to our operational workflow and delivered a crisp corporate site with room to add custom dashboards later.',
    authorPlaceholder: '[Client Name Placeholder]',
    rolePlaceholder: 'Operations Lead',
    organizationPlaceholder: '[Business Enterprise Placeholder, Pokhara]',
    projectType: 'Corporate Website Concept',
    isPlaceholder: true,
  },
];
