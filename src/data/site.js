/**
 * Single source of truth for site-wide facts. Anything that appears in more
 * than one place lives here, so a change to a job title or a component count
 * cannot go out of sync between pages.
 */

export const SITE = {
  name: 'Imraan Alam',
  role: 'Product Designer',
  domain: 'https://imraan.co.in',
  email: 'imraan.ux@gmail.com',
  location: 'Hyderabad, India',
  timezone: 'Asia/Kolkata',
  availability: 'Open to Senior, Lead and Principal roles',
  current: {
    title: 'Senior UI/UX Designer',
    company: 'Z2Data',
    note: 'supply chain risk and compliance intelligence',
  },
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/imraanalam/' },
    { label: 'Dribbble', href: 'https://dribbble.com/imraanalam' },
  ],
};

export const NAV = [
  { label: 'Work', href: '/work/' },
  { label: 'About', href: '/about.html' },
  { label: 'System', href: '/system.html' },
  { label: 'Playground', href: '/playground.html' },
  { label: 'Contact', href: '/contact.html' },
];

/**
 * Domains, not a skills list. These are the kinds of problem the work is
 * actually about, which is what a hiring manager is scanning for.
 */
export const DISCIPLINES = [
  'Design systems',
  'B2B and SaaS platforms',
  'Complex data interfaces',
  'Research and strategy',
  'AI product surfaces',
];
