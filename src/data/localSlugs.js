// Local SEO landing pages (Bhubaneswar / Odisha). Kept tiny: App.jsx (routes), the footer and the
// idea pages import this list; the page text lives in localPages.js and loads only on those pages.
// [slug, short label, related Transform My Space slug, related DIY idea slug]
export const LOCAL_SLUGS = [
  ['pergola-design-bhubaneswar', 'Pergola Design Bhubaneswar', 'pergola', 'pergolas'],
  ['gazebo-design-bhubaneswar', 'Gazebo Design Bhubaneswar', 'gazebo', 'mini-gazebos'],
  ['diy-workshops-bhubaneswar', 'DIY Workshops Bhubaneswar', null, 'kids-projects'],
  ['roof-garden-design-bhubaneswar', 'Roof Garden Design Bhubaneswar', 'roof-garden', 'garden-planters'],
  ['outdoor-living-odisha', 'Outdoor Living Odisha', 'terrace', 'outdoor-benches'],
  ['farmhouse-design-odisha', 'Farmhouse Design Odisha', 'farmhouse', 'farmhouse-utilities'],
  ['senior-home-improvements-odisha', 'Senior Home Improvements Odisha', 'senior-friendly', null],
];

/** Local page linked to a Transform My Space or DIY idea slug, if any: [slug, label]. */
export const localFor = ({ transform, diy }) => {
  const hit = LOCAL_SLUGS.find(([, , t, d]) => (transform && t === transform) || (diy && d === diy));
  return hit ? [hit[0], hit[1]] : null;
};
