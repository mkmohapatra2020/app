// Site search: one list of entries from the site's own content (instant, works offline) plus live
// workshops, articles and projects from the API (added when they load; failures are ignored).
// Entry: { type, title, text, to, image?, icon?, keywords? } — `image` is a /public/images name.
import { DIY_IDEAS, TRANSFORMATIONS } from '../../data/ideas.js';
import { LOCAL_SLUGS } from '../../data/localSlugs.js';
import { LOCAL_PAGES } from '../../data/localPages.js';
import { STUDIO_CATEGORIES } from '../../data/studioCategories.js';
import { showcase } from '../../data/site.js';
import { GALLERY } from '../../data/gallery.js';

/** Result groups, in display order. */
export const SEARCH_TYPES = [
  ['idea', 'DIY Ideas', '⭐'],
  ['transformation', 'Transformations', '✨'],
  ['local', 'Local services', '📍'],
  ['studio', 'Design Studio categories', '🎨'],
  ['gallery', 'Gallery', '🖼️'],
  ['workshop', 'Workshops', '🔨'],
  ['article', 'Articles', '📖'],
  ['project', 'Projects', '🏗️'],
  ['page', 'Pages', '🔗'],
];

const PAGES = [
  ['/workshops', 'DIY Workshops', 'Weekend hands-on workshops for families, kids, beginners and seniors in Bhubaneswar.', 'workshop class course learn build'],
  ['/outdoor', 'Outdoor Living', 'Decks, pergolas, gazebos, sit-outs and outdoor spaces.', 'deck pergola gazebo terrace garden'],
  ['/seniors', 'Seniors', 'Senior-friendly home improvements and activities.', 'elderly ramp grab rail parents grandparents'],
  ['/kids', 'Kids', 'Safe, educational DIY projects for children.', 'children school project'],
  ['/design-studio', 'Design Studio', 'Upload a photo of your space and see an AI design concept.', 'ai visualise visualize design photo'],
  ['/diy-ideas', 'DIY Ideas', 'Projects you can build this weekend.', 'diy build make'],
  ['/transform-my-space', 'Transform My Space', 'Before and after ideas for terraces, gardens, balconies and more.', 'makeover renovation before after'],
  ['/weekend-transformations', 'Weekend Transformations', 'Before and after gallery with materials and budgets.', 'gallery photos before after examples'],
  ['/learn', 'Learn', 'Guides, tutorials and learning paths.', 'guide tutorial article'],
  ['/heritage', 'Heritage', 'Heritage restoration and traditional crafts of Odisha.', 'restoration craft carving'],
  ['/elderly-diy', 'DIY for Seniors', 'Gentle DIY activities for older adults.', 'elderly senior craft'],
  ['/build-together', 'Build Together', 'Family and community build programmes.', 'family community'],
  ['/shop', 'Shop', 'Kits, tools and materials.', 'buy kit tools materials'],
  ['/membership', 'Membership', 'Plans and benefits.', 'plan subscription credits'],
  ['/events', 'Events', 'What is on at Weekend-Live.', 'event calendar'],
  ['/community', 'Community', 'Local builder groups and updates.', 'group'],
  ['/contact', 'Contact & Quotes', 'Ask a question or request a quote.', 'quote phone email enquiry'],
];

let staticCache = null;
/** Everything that ships with the site. Built once, on first search. */
export function staticEntries() {
  if (staticCache) return staticCache;
  staticCache = [
    ...DIY_IDEAS.map((i) => ({ type: 'idea', title: i.title, text: i.summary, to: `/diy-ideas/${i.slug}`, image: i.image, icon: i.icon, keywords: `${i.difficulty} ${i.materials.join(' ')} diy build` })),
    ...TRANSFORMATIONS.map((t) => ({ type: 'transformation', title: `${t.title} transformation`, text: t.summary, to: `/transform-my-space/${t.slug}`, image: t.after, icon: t.icon, keywords: `${t.story} makeover before after` })),
    ...LOCAL_SLUGS.map(([slug, label]) => ({ type: 'local', title: LOCAL_PAGES[slug]?.title || label, text: LOCAL_PAGES[slug]?.summary || '', to: `/${slug}`, image: LOCAL_PAGES[slug]?.image, icon: '📍', keywords: `${label} bhubaneswar odisha local near me` })),
    ...STUDIO_CATEGORIES.map((c) => ({ type: 'studio', title: c.name, text: c.description, to: `/design-studio?category=${encodeURIComponent(c.code)}`, icon: c.icon, keywords: `design studio ai visualise ${c.businessArea}` })),
    ...GALLERY.map((g) => ({ type: 'gallery', title: `${g.title} — before & after`, text: g.description, to: `/weekend-transformations#${g.id}`, image: g.after, icon: '🖼️', keywords: `${g.categoryLabel} ${g.materials.join(' ')} gallery before after` })),
    ...showcase.map((s) => ({ type: 'gallery', title: s.title, text: s.text, to: '/outdoor', image: s.image, icon: '🖼️', keywords: s.before ? 'before after' : '' })),
    ...PAGES.map(([to, title, text, keywords]) => ({ type: 'page', title, text, to, icon: '🔗', keywords })),
  ];
  return staticCache;
}

/** API items → entries (anything without a title is skipped). */
export const workshopEntries = (list = []) => list.filter((w) => w.id && w.title).map((w) => ({ type: 'workshop', title: w.title, text: [w.text, w.date && `Date: ${w.date}`, w.location].filter(Boolean).join(' · '), to: `/workshops/${encodeURIComponent(w.id)}`, remoteImage: w.image, icon: '🔨', keywords: `${w.category} ${w.age}` }));
export const articleEntries = (list = []) => list.filter((a) => a.title && (a.slug || a.id)).map((a) => ({ type: 'article', title: a.title, text: a.summary, to: `/learn/${encodeURIComponent(a.slug || a.id)}`, remoteImage: a.image, icon: '📖', keywords: a.category }));
export const projectEntries = (list = []) => list.filter((p) => p.id && p.title).map((p) => ({ type: 'project', title: p.title, text: [p.text, p.location].filter(Boolean).join(' · '), to: `/projects/${encodeURIComponent(p.id)}`, remoteImage: p.image, icon: '🏗️', keywords: `${(p.tags || []).join(' ')} ${(p.materials || []).join(' ')}` }));

const norm = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9଀-୿]+/g, ' ').trim();
// A few everyday words people type that the content spells differently.
const SYNONYMS = { elderly: 'senior', old: 'senior', parents: 'senior', grandparents: 'senior', children: 'kids', child: 'kids', kid: 'kids', roof: 'terrace', rooftop: 'terrace', shed: 'gazebo', makeover: 'transformation', renovation: 'transformation', visualise: 'design', visualize: 'design', class: 'workshop', course: 'workshop', classes: 'workshop' };
// Light stemming so "pergolas" finds "pergola" and "benches" finds "bench".
const stem = (w) => (w.length > 4 && w.endsWith('es') ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w);

/**
 * Rank entries for a query. Every word must appear somewhere (title, text or keywords); title hits
 * count most. Returns [] for an empty query.
 */
export function searchEntries(entries, query) {
  const words = norm(query).split(' ').filter(Boolean).map((w) => stem(SYNONYMS[w] || w));
  if (!words.length) return [];
  const results = [];
  for (const e of entries) {
    const title = norm(e.title);
    const body = `${norm(e.text)} ${norm(e.keywords)}`;
    let score = 0;
    let all = true;
    for (const w of words) {
      const inTitle = title.includes(w);
      const inBody = body.includes(w) || (SYNONYMS[w] && body.includes(SYNONYMS[w]));
      if (!inTitle && !inBody) { all = false; break; }
      score += inTitle ? (title.split(' ').some((t) => t.startsWith(w)) ? 10 : 6) : 2;
    }
    if (all) results.push({ ...e, score: score + (title.startsWith(words[0]) ? 3 : 0) });
  }
  const order = Object.fromEntries(SEARCH_TYPES.map(([t], i) => [t, i]));
  return results.sort((a, b) => b.score - a.score || order[a.type] - order[b.type] || a.title.localeCompare(b.title));
}
