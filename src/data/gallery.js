// Weekend Transformations gallery (/weekend-transformations): before/after examples by category, each
// with materials, an indicative budget, a workshop suggestion, Create Similar Design and Share.
// Built from the Transform My Space data (ideas.js) so text and images stay in one place. The photos
// are illustrative examples — real customer projects from the API are added on the page when present.
import { DIY_IDEAS, TRANSFORMATIONS, studioLink } from './ideas.js';

export const GALLERY_CATEGORIES = [
  ['house-numbers', 'House Numbers', '🔢'],
  ['pergolas', 'Pergolas', '🏡'],
  ['gazebos', 'Gazebos', '⛺'],
  ['terraces', 'Terraces', '🌇'],
  ['gardens', 'Gardens', '🌳'],
  ['outdoor-kitchens', 'Outdoor Kitchens', '🍳'],
  ['farmhouses', 'Farmhouses', '🌾'],
  ['senior-friendly', 'Senior-Friendly Homes', '👵'],
  ['exteriors', 'Home Exteriors', '🏢'],
];

// Transformation slug → [gallery category, materials, related DIY idea for the workshop suggestion]
const EXTRA = {
  pergola: ['pergolas', ['Teak or WPC rafters', 'Powder-coated steel posts', 'Polycarbonate cover', 'Climbers such as bougainvillea'], 'pergolas'],
  courtyard: ['pergolas', ['Kota stone flooring', 'Retractable pergola cover', 'Recirculating fountain', 'Potted palms and tulsi'], 'garden-decor'],
  gazebo: ['gazebos', ['Treated timber frame', 'Clay tile roof', 'Concrete footings', 'Built-in benches'], 'mini-gazebos'],
  terrace: ['terraces', ['WPC deck tiles', 'Teak or WPC pergola', 'Planters with drip irrigation', 'Outdoor furniture'], 'garden-planters'],
  'roof-garden': ['terraces', ['Lightweight potting mix', 'Raised beds with root barrier', 'Drip irrigation', 'Shade net or pergola'], 'garden-planters'],
  balcony: ['terraces', ['Interlocking deck tiles', 'Vertical garden frame', 'Bamboo privacy screen', 'Folding furniture'], 'garden-decor'],
  garden: ['gardens', ['Natural stone paving', 'Timber deck', 'Native plants and mulch', 'Solar path lights'], 'outdoor-benches'],
  landscape: ['gardens', ['Laterite or granite stone', 'Gravel and pavers', 'Native trees and shrubs', 'Drip irrigation'], 'outdoor-lighting'],
  'outdoor-kitchen': ['outdoor-kitchens', ['Granite counter', 'Brick or block base', 'Tandoor or barbecue', 'Covered roof'], 'workshop-furniture'],
  farmhouse: ['farmhouses', ['Treated timber or steel frame', 'Clay roof tiles', 'Stone paving', 'Outdoor lighting'], 'farmhouse-utilities'],
  'senior-friendly': ['senior-friendly', ['Grab rails', 'Anti-skid tiles', 'Ramp with handrails', 'Motion-sensor lighting'], null],
  'front-elevation': ['exteriors', ['Exterior texture paint', 'Stone cladding', 'WPC louvres', 'LED wall lights'], 'house-numbers'],
};

const houseNumbers = DIY_IDEAS.find((i) => i.slug === 'house-numbers');

export const GALLERY = [
  {
    id: 'house-numbers', category: 'house-numbers', title: 'Wooden house number sign', after: houseNumbers.image, before: null,
    description: `${houseNumbers.summary} Made from an offcut in an afternoon and fixed with rust-proof screws and spacers.`,
    materials: houseNumbers.materials, budget: 'Under ₹2,000', workshop: ['/diy-ideas/house-numbers', 'House Numbers — DIY project'],
    similar: studioLink({ studio: houseNumbers.studio, prompt: houseNumbers.prompt, goal: 'build' }), guide: '/diy-ideas/house-numbers',
  },
  ...TRANSFORMATIONS.map((t) => {
    const [category, materials, diy] = EXTRA[t.slug] || ['exteriors', [], null];
    const idea = diy && DIY_IDEAS.find((i) => i.slug === diy);
    return {
      id: t.slug, category, title: `${t.title} transformation`, before: t.before, after: t.after,
      description: `${t.summary} ${t.story}`, materials, budget: t.budget,
      workshop: idea ? [`/diy-ideas/${idea.slug}`, `${idea.title} — DIY project`] : ['/workshops', 'Weekend workshops'],
      similar: studioLink({ studio: t.studio, prompt: t.prompt, goal: 'transform' }), guide: `/transform-my-space/${t.slug}`,
    };
  }),
].map((g) => ({ ...g, categoryLabel: GALLERY_CATEGORIES.find(([c]) => c === g.category)?.[1] || '' }));

/** Gallery category for a live API project, from its tags and title (null when nothing fits). */
export function categoryForProject(p) {
  const s = `${(p.tags || []).join(' ')} ${p.title || ''}`.toLowerCase();
  const rules = [['house-numbers', /house ?number|name ?plate|sign/], ['pergolas', /pergola/], ['gazebos', /gazebo/], ['outdoor-kitchens', /kitchen|bbq|tandoor/],
    ['farmhouses', /farm|orchard/], ['senior-friendly', /senior|elder|ramp|grab/], ['terraces', /terrace|roof|balcony|deck/], ['gardens', /garden|landscape|lawn|courtyard/], ['exteriors', /elevation|facade|exterior/]];
  return rules.find(([, re]) => re.test(s))?.[0] || null;
}
