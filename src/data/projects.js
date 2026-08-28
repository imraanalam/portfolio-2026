/**
 * The work index. Every surface that lists projects reads from here, so a
 * project's framing can never drift between the home page, the work index
 * and the case study itself.
 *
 * `metrics` are countable facts only. Outcome claims that were never
 * instrumented live in the case study prose, where they can be qualified.
 */

export const PROJECTS = [
  {
    slug: 'shipeezi',
    href: '/work/shipeezi.html',
    shortTitle: 'Design system from scratch',
    index: '01',
    year: '2025',
    client: 'Shipeezi',
    title: 'A design system built from scratch',
    argument:
      'A freight platform its customers resell under their own brand, rebuilt on one token system without the roadmap ever pausing.',
    discipline: 'Design systems · Multi-brand tokens',
    role: 'Senior Product Designer, sole designer on the system',
    duration: '10 months',
    sector: 'B2B logistics SaaS',
    tags: ['Design system', 'White-label', 'B2B SaaS'],
    image: '/images/shipeezi/system.webp',
    imageAlt:
      'The Shipeezi DS V2 Figma file with the variable collections panel open beside Kanban card instances, in light and dark',
    metrics: [
      { value: '50+', label: 'Components' },
      { value: '156', label: 'Design variables' },
      { value: '2', label: 'Brands, one system' },
    ],
    accent: 'wide',
    migrated: true,
  },
  {
    slug: 'shipeezi-filter',
    href: '/work/shipeezi-filter.html',
    shortTitle: 'Advanced filter for a shipment table',
    index: '02',
    year: '2025',
    client: 'Shipeezi',
    title: "They could see their freight data. They couldn't question it",
    argument:
      'A search box and column filters became a bounded filter builder, and the ceiling on it fell out of one decision about surface.',
    discipline: 'UX research · Interaction design',
    role: 'Product Designer, research through to handoff',
    duration: '2025',
    sector: 'Data table UX',
    tags: ['Research', 'Data tables', 'Interaction'],
    image: '/images/shipeezi-filter/anatomy.webp',
    imageAlt:
      'Anatomy of the filter popover with every element numbered and a legend explaining each decision',
    metrics: [
      { value: '7', label: 'Directions explored' },
      { value: '3', label: 'Condition ceiling' },
      { value: '10', label: 'Findings from testing' },
    ],
    accent: 'tall',
    migrated: true,
  },
  {
    slug: 'ikea',
    href: '/work/ikea.html',
    shortTitle: 'Supply chain traceability',
    index: '03',
    year: '2024',
    client: 'IKEA',
    title: 'Tracing raw materials from forest to facility',
    argument:
      'Twelve roles needed to see where a material was, and the record had to answer all twelve questions without being reorganised for each.',
    discipline: 'Enterprise UX · Information architecture',
    role: 'Solo designer in an eight-person Agile squad',
    duration: '4 months',
    sector: 'Supply chain',
    tags: ['Enterprise', 'Traceability', 'WCAG'],
    image: '/images/ikea/04.webp',
    imageAlt:
      'The Tracing Events screen: lot and batch cards beside a linked chain of transformation events',
    metrics: [
      { value: '12', label: 'User types served' },
      { value: '130+', label: 'Products traced' },
      { value: '4mo', label: 'Discovery to delivery' },
    ],
    accent: 'wide',
    migrated: true,
  },
  {
    slug: 'petsworld',
    href: '/work/petsworld.html',
    shortTitle: 'eCommerce app built for restocking',
    index: '04',
    year: '2024',
    client: 'Petsworld',
    title: 'Customers were not shopping. They were restocking',
    argument:
      'Research reframed the brief: a repeat purchase problem wearing the clothes of a browsing problem.',
    discipline: 'Mobile commerce · Research',
    role: 'UI/UX Designer, research through to UI on both platforms',
    duration: '4 months',
    sector: 'eCommerce',
    tags: ['Mobile', 'eCommerce', 'Research'],
    image: '/images/petsworld/01.webp',
    imageAlt: 'The Petsworld app: OTP sign-in and the personalised home screen',
    metrics: [
      { value: '1-tap', label: 'Reordering' },
      { value: '3', label: 'Journeys mapped' },
      { value: '2', label: 'Platforms shipped' },
    ],
    accent: 'tall',
    migrated: true,
  },
  {
    slug: 'kaiser',
    href: '/work/kaiser.html',
    shortTitle: 'POS monitoring portal',
    index: '05',
    year: '2023',
    client: 'Kaiser Permanente',
    title: 'Monitoring a POS estate where downtime is a care problem',
    argument:
      'Admins read raw logs by hand while a register stayed down. Triage, not monitoring, turned out to be the design problem.',
    discipline: 'Enterprise UX · Operational tooling',
    role: 'Solo designer, research through to annotated handoff',
    duration: '4 months',
    sector: 'Healthcare',
    tags: ['Healthcare', 'Enterprise', 'RBAC'],
    image: '/images/kaiser/03.webp',
    imageAlt: 'The portal dashboard showing every point of sale location on one screen',
    metrics: [
      { value: '39', label: 'Hospitals covered' },
      { value: '700+', label: 'Medical stores' },
      { value: 'RBAC', label: 'Role-based access' },
    ],
    accent: 'wide',
    migrated: true,
  },
  {
    slug: 'liverpool',
    href: '/work/liverpool.html',
    shortTitle: 'Mobile POS for the shop floor',
    index: '06',
    year: '2023',
    client: 'Liverpool',
    title: 'A till that walks the shop floor',
    argument:
      'A rep who has to walk a customer to a till often arrives without them. Every decision was settled on seconds.',
    discipline: 'Mobile POS · Retail',
    role: 'Solo designer, concept to handoff',
    duration: '2 months',
    sector: 'Retail',
    tags: ['Retail', 'Mobile POS', 'Pilot tested'],
    image: '/images/liverpool/01.webp',
    imageAlt: 'Mobile POS app screens covering product search, checkout and the rep dashboard',
    metrics: [
      { value: '4', label: 'Core rep tasks' },
      { value: '2mo', label: 'Concept to handoff' },
      { value: 'Pilot', label: 'Tested in store' },
    ],
    accent: 'tall',
    migrated: true,
  },
];

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug);

export const getNext = (slug) => {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
};
