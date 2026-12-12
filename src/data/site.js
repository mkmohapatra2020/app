// All homepage content lives here, so text, dates and contacts can be edited
// without touching the components.

// USE_SAMPLE_DATA = false → every list and detail screen shows ONLY real data
// from the Weekend-Live API (via APIM). If the API returns nothing or fails,
// the screen shows an empty / error message — never built-in sample content.
// Set to true only for offline demos.
export const USE_SAMPLE_DATA = false;

// "Sample" tags are shown only when sample data is switched on.
export const SHOW_SAMPLE_TAGS = USE_SAMPLE_DATA;

export const contact = {
  phone: '+91 89172 50407',
  phoneHref: 'tel:+918917250407',
  whatsapp: '918917250407', // assumed to be the same number as the phone
  email: 'connect@weekend-live.com',
  address: ['Lingipur, Sisupalgarh', 'Bhubaneswar, Odisha'],
  // Add your profile links here; empty ones are hidden.
  social: {
    Facebook: '',
    Instagram: '',
    YouTube: '',
  },
};

export const tagline = 'Building Skills, Creating Spaces, Connecting Generations.';

// Header: five core sections. Paths starting with "/#" scroll to a home-page section.
// Each item lists its links in `groups` (rendered as a dropdown): [to, label, description, icon].
// `feature` is the highlight card shown in the dropdown. Auxiliary links live in the footer.
export const mainNav = [
  // Entry points that feed Design Studio (DIY-first): browse without signing in.
  { key: 'diy-ideas', label: 'DIY Ideas', to: '/diy-ideas', icon: '⭐' },
  { key: 'transform', label: 'Transform My Space', to: '/transform-my-space', icon: '✨' },
  {
    key: 'workshops', label: 'DIY Workshops', to: '/workshops', icon: '🔨',
    groups: [
      { title: 'DIY Campaigns', items: [
        ['/heritage#restoration', 'Heritage Restoration', 'Restore family pieces', '🏛️'],
        ['/incubator', 'DIY Incubator', 'Turn an idea into a product', '🚀'],
        ['/elderly-diy', 'Elderly DIY', 'Gentle programmes for seniors', '🪴'],
        ['/kids', 'Kids DIY', 'Young builders, ages 8–15', '🧒'],
        ['/build-together', 'Build Together', 'Family build days', '👨‍👩‍👧'],
      ] },
    ],
    feature: { image: 'diy-woodworking-workshop-bhubaneswar', title: 'Learn by building', text: 'Weekend sessions for families, kids and first-time builders.', to: '/workshops', cta: 'Book a session' },
  },
  {
    key: 'outdoor', label: 'Outdoor', to: '/outdoor', icon: '🌿',
    groups: [{ title: 'Outdoor living', items: [
      ['/outdoor#visualizer', 'AI Space Visualizer', 'See your space transformed', '✨'],
      ['/outdoor', 'Outdoor Living Showcase', 'Featured projects', '🏡'],
      ['/outdoor#gallery', 'Structure Types', 'Pergolas, gazebos, decks', '⛺'],
    ] }],
    feature: { image: 'roof-garden-design-bhubaneswar', title: 'Generate on your photo', text: 'Upload your terrace and see a pergola added at your exact size.', to: '/outdoor#visualizer', cta: 'Try the visualizer' },
  },
  {
    key: 'seniors', label: 'Seniors', to: '/seniors', icon: '🧓',
    groups: [
      { title: 'Senior living', items: [
        ['/seniors#safety-score', 'Senior Safety Score Assessment', '2-minute home check', '🛡️'],
      ] },
      { title: 'Related campaigns', items: [
        ['/elderly-diy', 'Elderly DIY', 'Social DIY for seniors', '🪴'],
        ['/heritage#restoration', 'Heritage Restoration', 'Craft and memory', '🏛️'],
        ['/build-together', 'Build Together', 'Three generations, one project', '👨‍👩‍👧'],
      ] },
    ],
    feature: { image: 'senior-friendly-living-bhubaneswar', title: 'Free home assessment', text: 'Our team visits and suggests simple safety upgrades.', to: '/seniors#safety-score', cta: 'Check safety score' },
  },
  {
    // No sub-menu: the Kids page shows a single "School Project Work →" button (SectionMenu).
    key: 'kids', label: 'Kids', to: '/kids', icon: '🧒',
    action: { to: '/image-generator?for=school', label: 'School Project Work' },
  },
  { key: 'studio', label: 'Design Studio', to: '/design-studio', icon: '🎨' },
];

// Top bar: six clear choices. Items without `to` open a list instead of a page.
// `covers` = mainNav section keys whose pages highlight this item.
// (`mainNav` above still drives each section's own sub-menu and active state.)
export const headerNav = [
  // Two clear choices, shown as coloured buttons; everything else is in "More".
  { key: 'diy-ideas', label: 'DIY Ideas & Workshops', to: '/diy-ideas', icon: '🔨', tone: 'gold', covers: ['workshops'] },
  { key: 'design', label: 'Transform My Space', to: '/transform-my-space', icon: '🏡', tone: 'green', covers: ['transform', 'studio'] },
  {
    key: 'more', label: 'More', icon: '☰', covers: ['outdoor', 'kids', 'seniors', 'real-estate'],
    groups: [
      { title: 'Workshops & families', items: [
        ['/workshops', 'Workshops', 'Weekend dates and booking', '🔨'],
        ['/kids', 'Kids', 'Young builders, ages 8–15', '🧒'],
        ['/seniors', 'Seniors', 'Safer homes for parents', '🧓'],
        ['/build-together', 'Build Together', 'Family build days', '👨‍👩‍👧'],
      ] },
      { title: 'Outdoor & community', items: [
        ['/outdoor', 'Outdoor', 'Decks, pergolas, gazebos', '🌿'],
        ['/heritage', 'Heritage', 'Restore family pieces', '🏛️'],
        ['/community', 'Community', 'Builders near you', '🤝'],
        ['/real-estate', 'Real Estate', 'Plots and homes', '🏡'],
      ] },
      { title: 'Learn & shop', items: [
        ['/learn', 'Learn', 'Guides and tutorials', '📚'],
        ['/shop', 'Shop', 'Kits, tools, materials', '🛒'],
        ['/membership', 'Membership', 'Plans and benefits', '⭐'],
      ] },
    ],
  },
];

// Flat [to, label] list of every header link (used for section highlighting).
export const nav = mainNav.flatMap((m) => [[m.to, m.label], ...(m.groups || []).flatMap((g) => g.items.map(([to, label]) => [to, label]))]);

export const hero = {
  eyebrow: tagline,
  title: ['Live Better.', 'Build Together.', 'Learn Forever.'],
  lede: 'We run DIY workshops, design outdoor spaces and make homes safer for seniors — in Bhubaneswar, Odisha.',
  slides: [
    { src: 'family-diy-workshop-bhubaneswar-weekend-live', alt: 'Three generations of a family building a wooden birdhouse together under a pergola' },
    { src: 'diy-woodworking-workshop-bhubaneswar', alt: 'Adults of all ages at workbenches during a weekend woodworking workshop' },
    { src: 'senior-friendly-home-improvements-odisha', alt: 'An elderly man walking up a gentle ramp holding a grab rail' },
    { src: 'diy-projects-odisha-weekend-live', alt: 'Two pairs of hands sanding a small wooden stool together' },
  ],
};

// Home "What would you like to do?" — one card per visitor goal, written as "I want to…".
export const pillars = [
  {
    id: 'diy', title: 'I want to build something myself', image: 'diy-projects-odisha-weekend-live', href: '/diy-ideas',
    text: 'Pick a DIY project and see the steps, tools, time and cost.', cta: 'Find a project',
    points: ['Step-by-step guides', 'Free to browse'],
  },
  {
    id: 'outdoor', title: 'I want to redesign my terrace, garden or home', image: 'pergola-design-bhubaneswar-weekend-live', href: '/transform-my-space',
    text: 'Upload a photo of your space and see a new design on it.', cta: 'Upload a photo',
    points: ['Pergolas, decks, gardens', 'No sign-up needed'],
  },
  {
    id: 'learn', title: 'I want to learn with my family or kids', image: 'diy-woodworking-workshop-bhubaneswar', href: '/workshops',
    text: 'Join a hands-on weekend workshop with our team.', cta: 'See dates',
    points: ['Kids, parents, grandparents', 'All tools provided'],
  },
  {
    id: 'seniors', title: 'I want a safer home for my parents', image: 'senior-friendly-home-improvements-odisha', href: '/seniors',
    text: 'Grab rails, ramps and simple safety upgrades, with a free home check.', cta: 'Free safety check',
    points: ['Free 2-minute check', 'Our team visits'],
  },
];

// Upcoming DIY campaigns. Dates are ISO (YYYY-MM-DD).
export const campaigns = [
  {
    id: 'birdhouse', title: 'October Family Bird House Workshop', date: '2026-10-24', age: '6+',
    seatsLeft: 5, cta: 'Book Seat', image: 'diy-bird-house-kids-workshop-bhubaneswar',
    text: 'Build, paint and take home a birdhouse for your balcony or garden. Tools and materials included.',
  },
  {
    id: 'toolbox', title: 'Kids Build Their First Toolbox', date: '2026-11-07', age: '8+',
    seatsLeft: 8, cta: 'Register', image: 'diy-wooden-toolbox-workshop-odisha',
    text: 'A first real woodworking project: measure, cut, nail and finish a toolbox to keep.',
  },
];

// Community map: projects per place. Placeholder content — replace with real
// projects, participant numbers and stories.
export const communityPlaces = [
  {
    id: 'bhubaneswar', name: 'Bhubaneswar', sample: true,
    projects: ['Family birdhouse workshops', 'Rooftop terrace garden', 'Senior-friendly bathroom upgrade'],
    participants: 'Families from across the city',
    story: 'Neighbours who met at a weekend workshop now build planters for their colony park together.',
  },
  {
    id: 'cuttack', name: 'Cuttack', sample: true,
    projects: ['Kids toolbox workshop', 'Waterproof balcony deck'],
    participants: 'Parents and children, first-time builders',
    story: 'A grandfather and grandson built their first bookshelf side by side.',
  },
  {
    id: 'puri', name: 'Puri', sample: true,
    projects: ['Rain-proof sit-out near the coast', 'Salt-air resistant pergola'],
    participants: 'Weekend-home owners',
    story: 'A seaside sit-out that stays dry through the monsoon, built with marine plywood and WPC.',
  },
  {
    id: 'khordha', name: 'Khordha', sample: true,
    projects: ['Farmhouse gazebo', 'Bamboo living space', 'Orchard paths'],
    participants: 'Farmhouse owners and their families',
    story: 'A mango orchard clearing turned into a gazebo where three generations gather on Sundays.',
  },
];

// Outdoor showcase. Items with a `before` image get the before → after slider.
export const showcase = [
  { id: 'deck', title: 'Waterproof Deck', image: 'waterproof-garden-deck-bhubaneswar', before: 'backyard-before-deck-makeover-bhubaneswar', text: 'An unused backyard turned into a deck that shrugs off monsoon rain.' },
  { id: 'gazebo', title: 'Farmhouse Gazebo', image: 'farmhouse-gazebo-design-odisha', before: 'orchard-before-gazebo-farmhouse-odisha', text: 'A hexagonal gazebo in the orchard, with a stone path to the house.' },
  { id: 'roof', title: 'Weekend Roof Garden', image: 'roof-garden-design-bhubaneswar', before: 'bare-terrace-before-roof-garden-bhubaneswar', text: 'A bare terrace becomes a pergola-shaded garden for evenings.' },
  { id: 'bamboo', title: 'Bamboo Living Space', image: 'bamboo-balcony-sit-out-odisha', text: 'Treated bamboo and cane for a cool, eco-friendly sit-out.' },
  { id: 'kitchen', title: 'Outdoor Kitchen', image: 'outdoor-kitchen-design-odisha', text: 'Stone and timber counters with a roof canopy for farmhouse cooking.' },
  { id: 'sitout', title: 'Rain-Proof Sitout', image: 'rain-proof-sit-out-pergola-odisha', text: 'A clear polycarbonate roof keeps tea time dry in heavy rain.' },
];

export const seniorFeatures = [
  ['Grab Rails', 'Sturdy rails at entrances, stairs, toilets and showers.'],
  ['Wheelchair Movement', 'Ramps, wider doorways and step-free thresholds.'],
  ['Anti-Slip Flooring', 'Textured tiles and coatings for wet areas and walkways.'],
  ['Smart Lighting', 'Motion-sensor night lights and switches where you need them.'],
  ['Bathroom Improvements', 'Shower seats, raised toilets and easy-reach fittings.'],
  ['Garden Seating', 'Comfortable benches with armrests along garden paths.'],
];

// Knowledge center articles. `body` is shown when "Read more" is opened.
export const articles = [
  {
    id: 'woodworking', title: 'Woodworking Basics', image: 'diy-projects-odisha-weekend-live', minutes: 4,
    summary: 'The five tools and three habits every beginner needs.',
    body: [
      'Start with a small kit: a tape measure, a try square, a fine-tooth hand saw, a hammer and a set of sandpaper (80, 120 and 220 grit). These cover most first projects.',
      'Measure twice and mark with a sharp pencil. Cut on the waste side of the line so the piece keeps its size.',
      'Sand in the direction of the grain, moving from coarse to fine grit. Wipe off the dust before applying any finish.',
      'Choose soft, easy woods like pine or rubberwood for first projects; save teak and sheesham for when your cuts are confident.',
    ],
  },
  {
    id: 'toolsafety', title: 'Power Tool Safety', image: 'power-tool-safety-guide', minutes: 3,
    summary: 'Simple rules that prevent most workshop injuries.',
    body: [
      'Always wear safety glasses. Add ear protection for saws and sanders, and a dust mask when sanding.',
      'Clamp the workpiece instead of holding it by hand, and keep both hands behind the blade or bit.',
      'Unplug or remove the battery before changing blades, bits or sanding discs.',
      'Tie back long hair, remove loose clothing and jewellery, and keep the floor free of off-cuts and cables.',
      'Children should use hand tools only, under direct adult supervision.',
    ],
  },
  {
    id: 'furniturecare', title: 'Outdoor Furniture Care', image: 'outdoor-furniture-care-guide', minutes: 3,
    summary: "Keep timber and cane looking good through Odisha's seasons.",
    body: [
      'Wash wooden furniture with mild soap and water every few months, then let it dry fully in the shade.',
      'Re-oil teak and other hardwoods before the monsoon and again after it, using a lint-free cloth.',
      'Lift legs off wet floors with small rubber or plastic feet so water does not soak into the end grain.',
      'Cover or move cushions indoors during heavy rain, and store cane pieces away from direct sun to stop cracking.',
    ],
  },
  {
    id: 'seniorhomes', title: 'Senior Friendly Homes', image: 'senior-friendly-living-bhubaneswar', minutes: 4,
    summary: 'Small changes that make a big difference for parents and grandparents.',
    body: [
      'Start with the bathroom: grab rails beside the toilet and shower, an anti-slip floor and a shower seat.',
      'Light the route from bedroom to bathroom with motion-sensor night lights.',
      'Remove loose rugs or fix them with anti-slip underlay, and keep walkways free of wires and clutter.',
      'Fit handrails on both sides of stairs and at any entrance step, and mark step edges with contrasting tape.',
    ],
  },
  {
    id: 'kidsdiy', title: 'Kids DIY Activities', image: 'diy-wooden-toolbox-workshop-odisha', minutes: 3,
    summary: 'Age-appropriate projects that build confidence.',
    body: [
      'Ages 6–8: painting and assembling pre-cut kits, sanding, gluing and simple nailing with a light hammer.',
      'Ages 9–12: measuring and marking, hand-sawing soft wood with a clamp, and screwing with a hand screwdriver.',
      'Teens: supervised use of a cordless drill, with safety glasses on every time.',
      'Keep sessions short, celebrate the finished piece, and let children choose the colours.',
    ],
  },
  {
    id: 'sustainable', title: 'Sustainable Living', image: 'sustainable-garden-planters-diy', minutes: 4,
    summary: 'Eco-friendly building choices for homes and farmhouses.',
    body: [
      'Reuse reclaimed timber for planters, shelves and raised beds; check it for nails before cutting.',
      'Harvest rainwater from the roof into covered barrels for the garden.',
      'Choose bamboo and locally sourced wood, and finish them with low-VOC oils and paints.',
      'Use solar garden lights and compost kitchen waste to feed your plants.',
    ],
  },
];

export const journey = [
  ['Register', 'Pick a workshop and book your seats on WhatsApp.'],
  ['Attend Workshop', 'Meet the crew and your fellow builders on the weekend.'],
  ['Build Project', 'Measure, cut and assemble with expert guidance.'],
  ['Take Home Creation', 'Your finished piece goes home with you the same day.'],
  ['Join Community', 'Share your build, earn badges and join the next project.'],
];

export const heritage = [
  { title: 'Traditional Wood Crafts', image: 'odisha-carved-wood-heritage-restoration', text: 'Carving and joinery skills passed down by Odisha craftspeople.' },
  { title: 'Village Living Ideas', image: 'odisha-heritage-village-craft', text: 'Courtyards, verandas and natural cooling from village homes.' },
  { title: 'Eco-Friendly Construction', image: 'sustainable-garden-planters-diy', text: 'Local materials and low-waste methods that respect the land.' },
  { title: 'Bamboo Projects', image: 'odisha-bamboo-craft-heritage', text: 'Woven bamboo screens, lamps and furniture.' },
  { title: 'Handmade Utilities', image: 'diy-wooden-toolbox-workshop-odisha', text: 'Toolboxes, racks and storage made to last.' },
];

// Sample quotes from the brief. Replace with real participant stories
// (with their permission) before removing the "Sample" tags.
export const stories = [
  { quote: 'My son built his first wooden stool.', who: 'Parent, Bhubaneswar', sample: true },
  { quote: 'We transformed our terrace into a weekend retreat.', who: 'Homeowner, Cuttack', sample: true },
  { quote: 'Weekend-Live made our home safe for our parents.', who: 'Family, Khordha', sample: true },
];

// Membership plans, families and benefits come only from the membership API
// (src/services/membershipService.js) — never hardcode them here.

// Footer "Explore": the five header sections.
export const footerLinks = [
  ['/workshops', 'DIY Workshops'],
  ['/outdoor', 'Outdoor Living'],
  ['/seniors', 'Seniors'],
  ['/kids', 'Kids'],
  ['/design-studio', 'Design Studio'],
  ['/diy-ideas', 'DIY Ideas'],
  ['/transform-my-space', 'Transform My Space'],
  ['/weekend-transformations', 'Weekend Transformations'],
];

// Footer "More": auxiliary links kept out of the header.
export const footerMore = [
  ['/learn', 'Learn', 'Guides & DIY tutorials'],
  ['/shop', 'Shop', 'Kits, tools, materials'],
  ['/community', 'Community', 'Local builder groups & updates'],
  ['/#about', 'About Us', 'Our story and mission across Odisha'],
  ['/contact', 'Contact & Quotes', 'Inquiries, quotes, direct support'],
  ['/membership', 'Membership', 'Plans and benefits'],
  ['/events', 'Events', 'What is on'],
];
