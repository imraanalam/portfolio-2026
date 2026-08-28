/**
 * Generates the HTML entry for every route from one manifest.
 *
 * In a multi-page build each route needs its own document, and hand-writing
 * them is how head tags drift: one page ends up without a canonical, another
 * keeps a stale OG image. This makes the shell a single source of truth and
 * the per-page difference a few lines of data.
 *
 *   node scripts/gen-pages.mjs
 */
import { writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROJECTS } from '../src/data/projects.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://imraan.co.in';
const DEFAULT_OG = '/images/covers/shipeezi.webp';

export const PAGES = [
  {
    file: 'index.html',
    url: '/',
    entry: '/src/entries/home.jsx',
    title: 'Imraan Alam · Product Designer · Design Systems & B2B SaaS',
    description:
      'Product designer working on B2B and SaaS systems that got too complex to use. Design systems, complex data interfaces and research-led product work.',
    ogTitle: 'Imraan Alam · Product Designer',
    ogDescription: 'Product design for systems that got too complex to use.',
    preloadSerif: true,
    person: true,
  },
  {
    file: 'work/index.html',
    url: '/work/',
    entry: '/src/entries/work.jsx',
    title: 'Work · Imraan Alam',
    description:
      'Six case studies in design systems, complex data interfaces and enterprise UX, for Shipeezi, IKEA, Petsworld, Kaiser Permanente and Liverpool.',
    ogTitle: 'Work · Imraan Alam',
    ogDescription: 'Six systems that got too complex, and what changed them.',
  },
  {
    file: 'about.html',
    url: '/about.html',
    entry: '/src/entries/about.jsx',
    title: 'About · Imraan Alam',
    description:
      'Product designer with a psychology background, working on enterprise, B2B and SaaS products across supply chain, logistics, healthcare and commerce.',
    ogTitle: 'About · Imraan Alam',
    ogDescription: 'Designer, systems thinker, problem chooser.',
    preloadSerif: true,
  },
  {
    file: 'system.html',
    url: '/system.html',
    entry: '/src/entries/system.jsx',
    title: 'Design system · Imraan Alam',
    description:
      'The tokens, type scale, spacing and components this site is built from, documented live from the stylesheet it actually runs on.',
    ogTitle: 'The design system behind this site',
    ogDescription: 'Not a screenshot of a component library. The real thing, documented.',
  },
  {
    file: 'playground.html',
    url: '/playground.html',
    entry: '/src/entries/playground.jsx',
    title: 'Playground · Imraan Alam',
    description:
      'Small interaction experiments, each drawn from a real product problem: a filter builder, a brand ramp generator and a density study.',
    ogTitle: 'Playground · Imraan Alam',
    ogDescription: 'Interaction experiments, each from a real product problem.',
  },
  {
    file: 'contact.html',
    url: '/contact.html',
    entry: '/src/entries/contact.jsx',
    title: 'Contact · Imraan Alam',
    description:
      'Open to Senior, Lead and Principal product design roles. Based in Hyderabad, working with teams globally.',
    ogTitle: 'Contact · Imraan Alam',
    ogDescription: 'Have a complex product worth simplifying?',
  },
];

const personLd = `
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Imraan Alam",
    "url": "${ORIGIN}/",
    "jobTitle": "Senior Designer",
    "email": "mailto:imraan.ux@gmail.com",
    "address": { "@type": "PostalAddress", "addressLocality": "Hyderabad", "addressCountry": "IN" },
    "sameAs": [
      "https://www.linkedin.com/in/imraanalam/",
      "https://dribbble.com/imraanalam"
    ],
    "knowsAbout": [
      "Product Design", "Design Systems", "B2B SaaS", "UX Research", "Interaction Design"
    ]
  }
  </script>`;

function template(p) {
  const og = p.ogImage ?? DEFAULT_OG;
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <title>${p.title}</title>
  <meta name="description" content="${p.description}" />
  <link rel="canonical" href="${ORIGIN}${p.url}" />

  <meta property="og:type" content="${p.url === '/' ? 'website' : 'article'}" />
  <meta property="og:url" content="${ORIGIN}${p.url}" />
  <meta property="og:title" content="${p.ogTitle}" />
  <meta property="og:description" content="${p.ogDescription}" />
  <meta property="og:image" content="${ORIGIN}${og}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${p.ogTitle}" />
  <meta name="twitter:description" content="${p.ogDescription}" />
  <meta name="twitter:image" content="${ORIGIN}${og}" />

  <meta name="theme-color" content="#faf8f5" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#0d0d0f" media="(prefers-color-scheme: dark)" />

  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />

  <link rel="preload" href="/fonts/geist-600-latin.woff2" as="font" type="font/woff2" crossorigin />${
    p.preloadSerif
      ? `
  <link rel="preload" href="/fonts/instrument-serif-400-italic-latin.woff2" as="font" type="font/woff2" crossorigin />`
      : ''
  }
${p.person ? personLd : ''}
  <!-- Applied before first paint so the correct theme never flashes. -->
  <script>
    document.documentElement.classList.remove('no-js');
    try {
      var t = localStorage.getItem('ia-theme');
      if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    } catch (e) {}
  </script>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="${p.entry}"></script>
</body>
</html>
`;
}

/* Case studies derive their head tags from the project data, so a project's
   framing is written once and cannot drift between the index and its page. */
const CASE_STUDIES = PROJECTS.filter((p) => p.migrated).map((p) => ({
  file: `work/${p.slug}.html`,
  url: p.href,
  entry: `/src/entries/work-${p.slug}.jsx`,
  title: `${p.client} · ${p.shortTitle} · Imraan Alam`,
  description: p.argument,
  ogTitle: `${p.client} · ${p.title}`,
  // og description can run longer than the meta one; search snippets cap ~160.
  ogDescription: p.argument,
  ogImage: `/images/covers/${p.slug}.webp`,
  preloadSerif: true,
}));

for (const p of [...PAGES, ...CASE_STUDIES]) {
  const out = resolve(root, p.file);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, template(p));
  console.log(`wrote ${p.file}`);
}
