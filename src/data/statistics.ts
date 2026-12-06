export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
  isDemo: boolean;
}

// Demo placeholders stored separately so they can be replaced with verified metrics or fetched from an API later.
export const statisticsData: StatItem[] = [
  {
    id: 'happy-clients',
    value: 100,
    suffix: '+',
    label: 'Happy Clients',
    context: 'Demo benchmark across business engagements',
    isDemo: true,
  },
  {
    id: 'websites-delivered',
    value: 50,
    suffix: '+',
    label: 'Websites Delivered',
    context: 'Demo benchmark across web launches',
    isDemo: true,
  },
  {
    id: 'industries-served',
    value: 10,
    suffix: '+',
    label: 'Industries Served',
    context: 'Education, hospitality, retail, and services',
    isDemo: true,
  },
  {
    id: 'client-satisfaction',
    value: 98,
    suffix: '%',
    label: 'Client Satisfaction',
    context: 'Demo satisfaction benchmark target',
    isDemo: true,
  },
];
