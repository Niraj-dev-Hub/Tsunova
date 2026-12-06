export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export const processData: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    description: "Understand the client's goals, audience, and technical requirements.",
    deliverable: 'Project brief, scope outline & sitemap',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Create a clean, editorial, and intuitive UI/UX design system.',
    deliverable: 'Wireframes, visual direction & page layouts',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Build a responsive, accessible, and fast-loading modern website.',
    deliverable: 'Production frontend code & component library',
  },
  {
    step: '04',
    title: 'Launch',
    description: 'Test thoroughly across devices, optimize SEO, and deploy cleanly.',
    deliverable: 'Cross-browser QA, speed audit & live deployment',
  },
  {
    step: '05',
    title: 'Support',
    description: 'Provide ongoing maintenance, updates, and future system scaling.',
    deliverable: 'Routine care, backups & feature enhancements',
  },
];
