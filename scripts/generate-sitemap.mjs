// Writes public/sitemap.xml from the site's public pages, DIY ideas, transformations and local SEO
// pages. Runs before every build (npm "prebuild"), so new ideas or local pages are listed automatically.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { DIY_IDEAS, TRANSFORMATIONS } from '../src/data/ideas.js';
import { LOCAL_SLUGS } from '../src/data/localSlugs.js';

const ORIGIN = 'https://weekend-live.com';

// Public pages only — nothing behind sign-in (profile, checkout, admin, real estate...).
const STATIC = ['/', '/diy-ideas', '/transform-my-space', '/weekend-transformations', '/design-studio', '/workshops', '/outdoor', '/seniors', '/kids',
  '/build-together', '/events', '/community', '/learn', '/heritage', '/elderly-diy', '/incubator', '/shop', '/membership', '/contact'];

export function sitemapPaths() {
  return [
    ...STATIC,
    ...LOCAL_SLUGS.map(([slug]) => `/${slug}`),
    ...DIY_IDEAS.map((i) => `/diy-ideas/${i.slug}`),
    ...TRANSFORMATIONS.map((t) => `/transform-my-space/${t.slug}`),
  ];
}

export function sitemapXml() {
  const urls = sitemapPaths().map((p) => `  <url><loc>${ORIGIN}${p === '/' ? '/' : p}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(new URL('../public/sitemap.xml', import.meta.url), sitemapXml());
  console.log(`sitemap.xml: ${sitemapPaths().length} pages`);
}
