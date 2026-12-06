export interface TeamMember {
  id: string;
  initials: string;
  namePlaceholder: string;
  role: string;
  bio: string;
  quote?: string;
  skills: string[];
  image: string;
  imageAlt: string;
  linkedinUrl: string;
  portfolioUrl: string;
  githubUrl: string;
  isPlaceholder: boolean;
}

// Single executive spotlight for the Home page
export const ceoProfile: TeamMember = {
  id: 'ceo-founder',
  initials: 'CEO',
  namePlaceholder: 'Dhiraj Gupta',
  role: 'Founder & Chief Executive Officer',
  bio: 'Leading Tsunova IT Solutions with a focus on engineering clarity, practical digital strategy, and dependable web systems for businesses across Nepal. Every client project is guided from discovery to launch with clean code and transparent communication.',
  quote:
    'A business website should never feel generic or confusing—it should earn trust in the first five seconds and support real growth.',
  skills: ['Product Strategy', 'Full-Stack Architecture', 'React & MERN', 'Client Advisory'],
  image: '/src/assets/images/dhiraj1.jpeg',
  imageAlt: 'Placeholder portrait for Founder and CEO at minimalist studio workstation',
  linkedinUrl: 'https://www.linkedin.com/in/dhiraj-gupta-aa813a28b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  portfolioUrl: 'https://example.com',
  githubUrl: 'https://github.com/codebydhiraj144',
  isPlaceholder: true,
};

// Clearly labeled editable placeholders for the full Team section on the About page
export const teamData: TeamMember[] = [
  {
    id: 'member-1',
    initials: 'D1',
    namePlaceholder: 'Niraj Gupta',
    role: 'Founder & Lead Full-Stack Developments',
    bio: 'Founded Tsunova IT Solutions with a vision to deliver modern and reliable digital solutions. Specializes in full-stack web development, building responsive websites, developing applications, and turning ideas into functional digital products.',
    skills: ['React', 'Tailwind CSS', 'MERN-Stack', 'UI Architecture'],
    image: '/src/assets/images/Niraj.jpeg',
    imageAlt: 'Placeholder founder profile beside minimalist computer workstation',
    linkedinUrl: 'https://www.linkedin.com/in/niraj-gupta-670095292',
    portfolioUrl: 'https://nirajkgupta.com.np',
    githubUrl: 'https://github.com/Niraj-dev-Hub',
    isPlaceholder: true,
  },
  {
    id: 'member-2',
    initials: 'D2',
    namePlaceholder: 'Awadhesh Pandit',
    role: 'UI/UX Designer & Frontend Specialist',
    bio: 'Responsible for creating intuitive user experiences and visually engaging interfaces. Also manages social media platforms, brand communication, digital content, and online presence.',
    skills: ['UI/UX Design', 'Design Systems', 'Figma', 'Responsive Web'],
    image: '/src/assets/images/awadhesh.jpeg',
    imageAlt: 'Placeholder designer profile working with laptop and sketchpad at studio desk',
    linkedinUrl: 'https://linkedin.com/',
    portfolioUrl: 'https://www.awadheshkumar.com.np',
    githubUrl: 'https://github.com/nott-awadhesh',
    isPlaceholder: true,
  },
  {
    id: 'member-3',
    initials: 'D3',
    namePlaceholder: 'Anand Keshari',
    role: 'Cybersecurity & Systems Engineer',
    bio: 'Focuses on cybersecurity research, application security, identifying potential vulnerabilities, and developing reliable software solutions. Helps maintain security awareness and improve the technical quality of projects.',
    skills: ['MongoDB', 'Express', 'React', 'Node.js'],
    image: '/src/assets/images/anand.jpeg',
    imageAlt: 'Placeholder developer workstation showing structured React and backend code',
    linkedinUrl: 'https://www.linkedin.com/in/anand0x01/',
    portfolioUrl: 'https://www.anandkeshari.com.np/',
    githubUrl: 'https://github.com/anandksri',
    isPlaceholder: true,
  },
];

export const companyPhilosophy = {
  mission:
    'To equip businesses, schools, and growing organizations in Nepal with clean, reliable, and thoughtfully engineered websites without unnecessary complexity or inflated costs.',
  vision:
    'To set a higher standard for digital craftsmanship locally—where every business website feels clear, fast, trustworthy, and ready to scale into full web applications.',
};
