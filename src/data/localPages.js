// Content for the local SEO landing pages (/pergola-design-bhubaneswar, ...). Slugs and labels are in
// localSlugs.js. `areas` lists the localities each page mentions — edit them to match where the team
// actually works. Nothing here claims project counts, ratings or reviews: add real ones when you have them.

const BBSR_AREAS = ['Patia', 'Chandrasekharpur', 'Nayapalli', 'Saheed Nagar', 'Jaydev Vihar', 'Khandagiri', 'Old Town', 'Lingipur & Sisupalgarh', 'Kalinga Nagar', 'Rasulgarh', 'Tamando', 'Jatni'];
const ODISHA_AREAS = ['Bhubaneswar', 'Cuttack', 'Puri', 'Khordha', 'Konark', 'Jatni', 'Dhenkanal', 'Berhampur', 'Balasore', 'Sambalpur'];

export const LOCAL_PAGES = {
  'pergola-design-bhubaneswar': {
    title: 'Pergola Design in Bhubaneswar',
    service: 'Pergola design and installation',
    place: 'Bhubaneswar', image: 'pergola-design-bhubaneswar-weekend-live', studio: 'pergola',
    summary: 'Teak, WPC and steel pergolas for terraces, gardens, car porches and entrances in Bhubaneswar — designed for Odisha\'s sun, monsoon and cyclone winds.',
    prompt: 'Design a pergola for my terrace or garden in Bhubaneswar that gives shade and suits my home.',
    lead: "A pergola is one of the quickest ways to make a Bhubaneswar terrace or garden usable for more of the year. It gives dappled shade in the long hot season, a frame for climbers like bougainvillea and jasmine, and a defined outdoor room for evening tea or family gatherings. Weekend-Live helps homeowners in Bhubaneswar plan, visualise and build pergolas that suit their homes and our climate — or learn to build a smaller one themselves at our weekend workshops.",
    sections: [
      ['Why pergolas suit Bhubaneswar homes', [
        "Bhubaneswar summers are long and intense, and many homes have a roof terrace or a small front garden that sits empty from March to June because there is no shade. A pergola changes that. Unlike a solid roof, its open slats let hot air escape and breezes pass through, so the space underneath stays comfortable. Add a polycarbonate cover or a fabric canopy and it also keeps the seating dry during sudden monsoon showers.",
        "Pergolas also add character. On a modern duplex in Patia or Chandrasekharpur, a slim steel-and-wood pergola gives the facade depth. On a traditional home in Old Town, a teak pergola with climbers feels at home beside carved doors and laterite walls.",
      ]],
      ['Materials that work in our climate', [
        "Teak and sal are the classic choices: beautiful, strong and naturally resistant to rot, though they need oiling every year or two. WPC (wood-plastic composite) and aluminium look similar from a distance and need very little upkeep, which suits busy families and rental homes. Powder-coated steel allows slim posts and long spans and is often combined with wooden slats on top. Bamboo is affordable and charming for gardens and farmhouses, but lasts fewer years outdoors.",
        "Whatever the material, fixings should be galvanised or stainless to avoid rust in our humid air, and timber posts should sit on metal bases above the floor so they stay dry in the rains.",
      ]],
      ['Terrace pergolas: structure and safety', [
        "Most pergola requests in Bhubaneswar are for roof terraces. Here, two things matter above all. First, waterproofing: posts should not be drilled through the roof membrane without a plan; we prefer base plates bolted to raised plinths with proper sealing. Second, wind: coastal Odisha faces cyclones, and a pergola with a solid cover catches wind like a sail. Bracing, post sizes and fixings should be checked by an engineer for large or covered pergolas.",
        "We also look at where the afternoon sun comes from, where rainwater drains and how people will move around, so the pergola shades the seating without blocking outlets or walkways.",
      ]],
      ['From photo to finished pergola', [
        "Start in Design Studio: upload a photo of your terrace, garden or car porch and choose the pergola category. You will see a concept of a pergola in your own space, and you can try teak, WPC or steel, open slats or a covered roof. Share the image with your family and refine it until it feels right.",
        "When you are ready, contact the Weekend-Live team for a site visit and quote, or bring the design to a workshop if you want to build a smaller garden pergola yourself with guidance. Either way, everyone works from the same picture, which avoids surprises during construction.",
      ]],
      ['What affects the cost', [
        "The main factors are size, material, whether the pergola is covered, the height and access of the site, and any electrical work for lights and fans. A small open timber pergola over a garden bench is a modest project; a large covered steel pergola on a third-floor terrace is a bigger one. Our Transform My Space pages give indicative ranges, and a site visit gives you a firm quote.",
      ]],
      ["Pergola ideas for Bhubaneswar homes", [
        "A terrace pergola with WPC slats and a bronze polycarbonate cover over a swing and two chairs. A teak entrance pergola over the gate, with jasmine trained up the posts and a lit house number sign. A slim black steel pergola over the car porch that doubles as shade for evening badminton. A bamboo pergola in a back garden, with hanging terracotta pots and solar string lights. A lean-to pergola along one wall of a courtyard, fixed to the house on one side, that keeps the kitchen door shaded. Each of these can be tried on your own photo in Design Studio before you decide.",
      ]],
    ],
    faqs: [
      ['Do I need permission to build a pergola on my terrace in Bhubaneswar?', 'Small open pergolas on private property often do not need permission, but rules can differ by authority and apartment society, especially for covered or large structures. Check with your local authority or society before building.'],
      ['Which climbers grow well on a pergola in Bhubaneswar?', 'Bougainvillea, jasmine, Thunbergia, passion fruit, money plant and Rangoon creeper all do well with sun and regular watering.'],
      ['How long does it take to install a pergola?', 'A standard terrace or garden pergola usually takes a few days to two weeks once materials are ready, depending on size, finish and covering.'],
      ['Can I add lights and a ceiling fan to a pergola?', 'Yes. Plan cable routes before installation and use outdoor-rated fittings installed by a licensed electrician.'],
      ["Is WPC better than wood for a pergola in Bhubaneswar?", "WPC needs almost no maintenance and does not rot or attract termites, which suits our humid climate. Teak looks warmer and can be refinished, but needs oiling every year or two."],
    ],
    links: [['/transform-my-space/pergola', 'Pergola transformation ideas'], ['/diy-ideas/pergolas', 'Build a pergola yourself'], ['/outdoor', 'Outdoor living']],
  },

  'gazebo-design-bhubaneswar': {
    title: 'Gazebo Design in Bhubaneswar',
    service: 'Gazebo design and installation',
    place: 'Bhubaneswar', image: 'farmhouse-gazebo-design-odisha', studio: 'gazebo',
    summary: 'Garden and farmhouse gazebos in timber, steel and bamboo for homes in and around Bhubaneswar — shade in summer and shelter in the monsoon.',
    prompt: 'Design a garden gazebo for my home in Bhubaneswar with seating for my family.',
    lead: "A gazebo gives a garden a true all-weather room. In Bhubaneswar, where summer heat and sudden monsoon showers can end any outdoor plan, a gazebo with a solid roof becomes the place for morning tea, children's homework, birthday gatherings and quiet evenings. Weekend-Live helps families design gazebos that fit their gardens, lawns and farmhouses, and see them in place before construction starts.",
    sections: [
      ['Choosing the right gazebo for your garden', [
        "Start with how many people you usually host. A compact gazebo of about 2.5 metres across seats two to four people around a small table; 3 to 3.5 metres seats six comfortably with built-in benches; larger pavilions suit farmhouses and joint families. Square gazebos fit neatly into the corner of a city garden in Nayapalli or Saheed Nagar, while hexagonal and octagonal shapes make a striking centrepiece on a larger lawn.",
        "Think about the view and the path. Place the gazebo where you can see the best part of the garden, connect it to the house with a firm, lit path, and keep it close enough that people actually use it.",
      ]],
      ['Roofs and materials for Odisha weather', [
        "Clay or concrete tiles keep a gazebo cool and look traditional. Metal sheets are lighter and cheaper but need insulation underneath to cut heat and the drumming of heavy rain. Thatch and bamboo give a resort feel and suit farmhouses on the outskirts. For the frame, teak and sal look warm and classic, treated hardwood is economical, and powder-coated steel gives a slim, modern frame with very little maintenance.",
        "A generous roof overhang of 30 to 45 centimetres keeps rain off the seats, and gutters stop water splashing onto paths and planting.",
      ]],
      ['Built for wind and rain', [
        "Because a gazebo has a solid roof, it catches the wind strongly during storms and cyclones. A safe gazebo needs a firm concrete base or footings, posts anchored with metal brackets, bracing between posts and beams, and roof members tied down with straps. The floor should be raised slightly and sloped so rainwater drains away, and timber should be treated against termites, which are common in Odisha gardens.",
      ]],
      ['Visualise it, then build it', [
        "Upload a photo of your garden, lawn or farmhouse to Design Studio and choose the gazebo category. Try a square teak gazebo, a hexagonal tiled pavilion or a bamboo hut, and compare them with your family. When you have chosen, contact us for a site visit and quote. If you are a confident DIYer, our workshops can guide you through building a mini gazebo over a few weekends.",
      ]],
      ['Comfort extras', [
        "Built-in benches with storage, a central table, roll-down mosquito nets for evenings, bamboo blinds for afternoon sun, warm lights and a ceiling fan all make a gazebo far more usable. Plan wiring before the floor is finished, and choose outdoor-rated fittings. Cushions with quick-dry foam survive the occasional splash and are easy to store during heavy rain.",
      ]],
      ["Gazebo ideas to inspire you", [
        "A hexagonal teak gazebo with a clay tile roof in the middle of a lawn, with built-in benches and a round table for family tea. A square steel-and-wood gazebo in the corner of a compact city garden, with bamboo blinds on the west side. A thatched bamboo gazebo beside a farmhouse pond, with mosquito nets for evenings. A gazebo next to a children's play lawn so parents can sit in the shade while kids play. A covered gazebo beside an outdoor kitchen, so cooking and dining stay dry in the rain.",
      ]],
    ],
    faqs: [
      ['What size gazebo is best for a Bhubaneswar garden?', 'For most city gardens, 2.5 to 3.5 metres across works well. Measure your space and leave at least a metre of clear path around the gazebo.'],
      ['Is a metal roof too hot for a gazebo?', 'A bare metal roof can be hot and noisy. Insulated sheets or an underlay solve this; clay tiles stay cooler naturally.'],
      ['How do I protect a wooden gazebo from termites?', 'Use treated timber, keep posts on metal shoes above the ground, avoid soil contact and inspect twice a year.'],
      ['Can a gazebo be built on a terrace?', 'Yes, with a structural check of the slab, proper waterproofing around the fixings and secure anchoring against wind.'],
      ["Can a gazebo have electricity for lights and a fan?", "Yes. Plan the cable route before the floor is laid and have a licensed electrician fit outdoor-rated lights, sockets and a fan."],
    ],
    links: [['/transform-my-space/gazebo', 'Gazebo transformation ideas'], ['/diy-ideas/mini-gazebos', 'Build a mini gazebo'], ['/farmhouse-design-odisha', 'Farmhouse design in Odisha']],
  },

  'diy-workshops-bhubaneswar': {
    title: 'DIY Workshops in Bhubaneswar',
    service: 'DIY woodworking and making workshops',
    place: 'Bhubaneswar', image: 'diy-woodworking-workshop-bhubaneswar', studio: 'family-diy', cta: ['/workshops', 'See upcoming workshops'],
    summary: 'Hands-on weekend DIY workshops in Bhubaneswar for families, kids, beginners and seniors — build real projects with expert guidance.',
    prompt: 'Design a simple DIY project my family can build together at a weekend workshop.',
    lead: "Weekend-Live runs hands-on DIY workshops in Bhubaneswar where families, children, beginners and grandparents build real things together: bird houses, planters, benches, house number signs, toolboxes and, for confident builders, pergolas and gazebos. Every session is led by experienced instructors, all tools and safety equipment are provided, and you go home with something you made yourself.",
    sections: [
      ['Who our workshops are for', [
        "Families who want a screen-free weekend activity that everyone can join. Children aged about 8 to 15 who enjoy making things and learning how they work, with adults handling every cutting and power-tool step. Complete beginners who have never held a saw but want to start. Seniors who enjoy craft, want to stay active and like working at a comfortable pace with seating available. And homeowners who want to build something specific for their garden or terrace with expert help.",
      ]],
      ['What you will build and learn', [
        "Beginner sessions cover measuring and marking, safe use of hand tools, sanding, gluing, assembling with screws and finishing with oil or paint. Typical projects are bird houses, pen stands, planters and house number signs that can be finished in a single session. Intermediate workshops move on to benches, stools, shelves and workbenches, introducing joinery and accurate cutting. Advanced multi-weekend courses guide you through building garden structures such as pergolas and mini gazebos.",
        "Along the way you learn to read a simple plan, choose the right wood for Odisha's climate, protect finished work from sun and monsoon, and look after your tools.",
      ]],
      ['Safety comes first', [
        "Every workshop starts with a safety briefing. Safety glasses, ear protection and gloves are provided where needed. Instructors handle or closely supervise all power tools, and children never use them. Workspaces are kept clear, sawdust is cleaned up as we go, and sessions include breaks. Parents or guardians are welcome to stay and build alongside younger children.",
      ]],
      ['Plan your project before the workshop', [
        "Many participants arrive with an idea already in mind. Use Design Studio to upload a photo of the spot at home where your project will live — a gate for a house number, a balcony for planters, a garden corner for a bench — and see your version before the workshop. Bring the image along so the instructor can help you adapt sizes and materials.",
        "Our DIY Ideas pages list projects by difficulty and time, with materials and step-by-step guides you can read in advance.",
      ]],
      ['Where and when', [
        "Workshops take place on weekends in Bhubaneswar. Dates, timings, ages and prices change through the year, so check the Workshops page for the current schedule and to book a place. Group and school bookings, birthday sessions and corporate team-building workshops can be arranged on request — contact us with your preferred dates.",
      ]],
      ["Popular workshop projects", [
        "Bird houses and pen stands are quick wins for younger children and first-timers. House number signs and wall planters are popular with families who want something useful for home. Garden benches, step stools and shoe racks introduce real joinery and take one or two sessions. Workbenches and tool walls help people set up their own home workshop. Pergolas and mini gazebos are advanced multi-weekend projects for confident builders. Seniors often enjoy carving, finishing and painting work that can be done seated at a comfortable pace.",
      ]],
    ],
    faqs: [
      ['Do I need any experience to join a DIY workshop?', 'No. Beginner workshops start from the basics and instructors guide every step.'],
      ['What age can children join?', 'Kids workshops are generally for ages 8 to 15, with adults handling all hazardous steps. Check each workshop listing for its age range.'],
      ['Do I need to bring tools?', 'No. Tools, materials for the project and safety equipment are provided. Wear comfortable clothes and closed shoes.'],
      ['Can I take my project home the same day?', 'Most single-session projects are finished and taken home the same day; finishes may need a little extra drying time at home.'],
      ["Can I book a workshop for a school or company group?", "Yes. Contact us with your group size, age range and preferred dates, and we will suggest a suitable project."],
      ["Are workshops suitable for grandparents and seniors?", "Yes. Many seniors enjoy our sessions, especially carving, finishing and painting work. Seating is available, the pace is relaxed, and instructors adapt tasks so everyone can take part comfortably, often alongside their children and grandchildren."],
    ],
    links: [['/workshops', 'Upcoming workshops'], ['/diy-ideas', 'DIY Ideas'], ['/kids', 'Kids projects']],
  },

  'roof-garden-design-bhubaneswar': {
    title: 'Roof Garden Design in Bhubaneswar',
    service: 'Roof and terrace garden design',
    place: 'Bhubaneswar', image: 'roof-garden-design-bhubaneswar', studio: 'terrace',
    summary: 'Roof and terrace gardens for Bhubaneswar homes — raised beds, planters, shade, seating and drip irrigation, planned around your slab and our climate.',
    prompt: 'Design a roof garden for my terrace in Bhubaneswar with planters, shade and seating.',
    lead: "Many Bhubaneswar homes have a roof terrace that bakes in the sun and is used only for water tanks and drying clothes. A well-planned roof garden turns it into a cool, green retreat: vegetables and herbs in raised beds, flowering shrubs in planters, a patch of lawn tiles for children, shade over a seating area and drip irrigation to keep everything alive through summer. Weekend-Live helps families design roof gardens that are beautiful, practical and safe for the building.",
    sections: [
      ['Start with the roof itself', [
        "Before any planting, check the waterproofing and the slope towards rainwater outlets. Fix cracks and leaks first, because repairing them later means moving everything you have built. Keep every outlet clear and never block the slope with soil or planters. A root barrier under any bed that sits directly on the slab protects the waterproofing from roots.",
        "Load matters too. Wet soil is heavy, so large beds and big planters belong near columns, beams and parapet walls rather than in the middle of the slab. For older buildings or big gardens, ask a structural engineer to check the load.",
      ]],
      ['Plants that thrive on Bhubaneswar roofs', [
        "Roofs are hot, sunny and windy, so choose tough plants. Bougainvillea, ixora, hibiscus, lantana, portulaca, periwinkle, lemongrass and curry leaf cope well with exposure. For food, tomatoes, chillies, brinjal, okra, beans, gourds, leafy greens and herbs grow through most of the year, and lemon, guava and pomegranate do well in large containers. Use a light growing mix of cocopeat, compost and perlite rather than heavy garden soil.",
      ]],
      ['Shade, seating and water', [
        "Shade makes the difference between a garden you look at and one you sit in. A pergola, shade sails, a cantilever umbrella or a solar canopy over the seating area keeps it comfortable in the afternoons. Deck tiles or artificial grass make the floor pleasant underfoot. Drip irrigation on a timer is one of the best investments for a roof garden: it waters early in the morning, saves water and keeps plants alive when you travel.",
      ]],
      ['See your roof garden first', [
        "Upload a photo of your terrace to Design Studio and choose the terrace category. Ask for raised beds along the parapet, a lawn-tile play area, a pergola over seating or a kitchen garden corner, and compare versions. You can build simple parts yourself — planters and benches are popular workshop projects — and ask our team to quote for waterproofing checks, shade structures and irrigation.",
      ]],
      ['Looking after it through the year', [
        "Before the monsoon, clear outlets and check drainage layers. During the rains, water less and watch for fungal problems. After the rains, top up beds with compost and prune. In summer, mulch the soil, run drip irrigation early and use shade nets for delicate plants. Inspect the waterproofing every year along parapets and around outlets.",
      ]],
      ["Roof garden ideas for Bhubaneswar terraces", [
        "A kitchen garden of raised beds along the parapet growing tomatoes, chillies, greens and herbs, with a potting table and tap nearby. A green lounge with artificial grass, a pergola, a swing and potted palms. A flowering garden of bougainvillea, hibiscus, ixora and jasmine in large planters around a small seating deck. A children's corner with lawn tiles, a sandpit tray and a shade sail. A quiet yoga deck with a few large plants and a bamboo screen for privacy from neighbouring buildings.",
      ]],
    ],
    faqs: [
      ['Will a roof garden cause leakage in my house?', 'Not if the waterproofing is sound, outlets stay clear and beds have a root barrier and drainage layer. Most leaks come from blocked drains or damaged membranes, not from plants.'],
      ['How much weight can my roof take?', 'It depends on the building. Lightweight mixes and containers near columns are safe for most homes; large built-in beds need an engineer\'s check.'],
      ['What is the best season to start a roof garden in Bhubaneswar?', 'Late monsoon to early winter is ideal for planting; summer is the hardest season for new plants.'],
      ['Can I grow vegetables on my terrace all year?', 'Yes, with the right choice for each season, shade in summer and good drainage in the monsoon.'],
      ["Is drip irrigation worth it for a small terrace garden?", "Yes. A simple drip kit with a timer saves daily watering, uses less water and keeps plants alive in summer and when you travel."],
    ],
    links: [['/transform-my-space/roof-garden', 'Roof garden ideas'], ['/transform-my-space/terrace', 'Terrace transformations'], ['/diy-ideas/garden-planters', 'Build garden planters']],
  },

  'outdoor-living-odisha': {
    title: 'Outdoor Living Spaces in Odisha',
    service: 'Outdoor living design: decks, sit-outs, pergolas, gardens and lighting',
    place: 'Odisha', image: 'waterproof-garden-deck-bhubaneswar', studio: 'terrace', cta: ['/outdoor', 'Explore Outdoor Living'],
    summary: 'Decks, sit-outs, pergolas, gazebos, gardens and outdoor kitchens for homes across Odisha — designed for tropical heat, heavy monsoons and coastal winds.',
    prompt: 'Design an outdoor living space for my home in Odisha with seating, shade and plants.',
    lead: "Odisha's climate invites life outdoors: mild winters, long bright evenings and the scent of jasmine and champa after the rain. Yet many homes have terraces, courtyards and gardens that go unused because they are too hot, too exposed or simply unplanned. Weekend-Live helps families across Odisha create outdoor living spaces — decks, sit-outs, pergolas, gazebos, roof gardens and outdoor kitchens — that are comfortable through the seasons and built to last.",
    sections: [
      ['Designing for heat, rain and wind', [
        "Good outdoor spaces in Odisha start with the climate. Shade comes first: pergolas, gazebos, trees and screens make spaces usable from March to June. Drainage comes next: floors should slope to drains, decks should sit above standing water and roofs should throw rain clear of seating. Along the coast from Puri to Balasore, cyclone winds mean structures must be properly anchored and braced, and salt air means stainless or galvanised fixings.",
        "Materials should breathe and age well. Teak and sal, laterite and Khondalite stone, terracotta, bamboo and cane are local, cool to the touch and suit both modern and traditional homes.",
      ]],
      ['Spaces we help create', [
        "Terrace makeovers with deck tiles, planters, shade and seating. Garden sit-outs and decks connected to the house by a firm path. Pergolas over terraces, entrances and car porches. Gazebos for gardens and farmhouses. Courtyard revivals with water features and tulsi chauras. Roof gardens with drip irrigation. Outdoor kitchens with a tandoor or barbecue. And lighting that makes all of these spaces welcoming after sunset.",
      ]],
      ['A space for every generation', [
        "Outdoor spaces work best when everyone in the family can use them. That means level paths and handrails for grandparents, benches with armrests at a comfortable height, soft and safe surfaces for children to play, and shaded spots for reading and rest. Our senior-friendly and kids sections share ideas for making outdoor spaces safe and inviting for all ages.",
      ]],
      ['Visualise before you build', [
        "Upload a photo of your terrace, garden or courtyard to Design Studio, choose what you want to create and see a concept in your own space within minutes. Compare a few versions, share them with your family and use the chosen design as a brief for your contractor or for our team. If you enjoy building, many outdoor pieces — planters, benches, trellises, bird houses and lighting — are weekend DIY projects you can make at our workshops.",
      ]],
      ['Serving families across Odisha', [
        "We are based in Bhubaneswar and work with homeowners in the city and across Odisha. Design Studio works from anywhere: you can plan your outdoor space online and contact us to discuss building it, whether your home is in Cuttack, Puri, Berhampur or a farmhouse outside town.",
      ]],
      ["Ideas for outdoor living in Odisha", [
        "A sit-out under a mango tree with a stone floor, a swing and a terracotta water pot. A terrace lounge with deck tiles, a pergola, cushions and warm string lights for monsoon evenings. A courtyard with a tulsi chaura, a small fountain and potted frangipani. A front verandah with cane chairs, hanging ferns and a bamboo blind against the afternoon sun. A backyard outdoor kitchen with a tandoor and a long dining table for festival gatherings. Each can be visualised on your own photo before any work begins.",
      ]],
    ],
    faqs: [
      ['What is the most affordable way to improve an outdoor space?', 'Shade, a few good planters, comfortable seating and warm lighting change how a space feels for a modest budget. Structural work can come later in phases.'],
      ['Which flooring is best outdoors in Odisha?', 'Textured natural stone, terracotta, WPC deck tiles and kota stone with a rough finish stay cooler and less slippery than glossy tiles.'],
      ['Can outdoor furniture stay out in the monsoon?', 'Teak, aluminium and powder-coated steel furniture can, with cushions stored indoors; covers extend their life.'],
      ['Do you work outside Bhubaneswar?', 'Yes. Design Studio is available everywhere, and you can contact us to discuss projects elsewhere in Odisha.'],
      ["How do I keep mosquitoes away from an outdoor sitting area?", "Remove standing water, keep plants trimmed near seating, use a ceiling fan under a roof and add roll-down mosquito nets for evenings."],
      ["Which plants make an outdoor space feel cooler?", "Trees and large shrubs that shade hard surfaces help most: frangipani, neem, karanja and banana in the ground, or palms, bougainvillea and jasmine in large planters. Climbers on a pergola and green walls on sunny sides also cool the space noticeably."],
    ],
    links: [['/outdoor', 'Outdoor Living'], ['/transform-my-space', 'Transform My Space'], ['/pergola-design-bhubaneswar', 'Pergola design in Bhubaneswar']],
  },

  'farmhouse-design-odisha': {
    title: 'Farmhouse Design in Odisha',
    service: 'Farmhouse and orchard outdoor design',
    place: 'Odisha', image: 'rain-proof-sit-out-pergola-odisha', studio: 'gazebo',
    summary: 'Gazebos, sit-outs, paths, outdoor kitchens and utility structures for weekend farmhouses and orchards across Odisha.',
    prompt: 'Design a weekend farmhouse layout in Odisha with a gazebo, sit-out and garden paths.',
    lead: "A weekend farmhouse or orchard outside Bhubaneswar, Cuttack or Puri is where many Odisha families go to slow down, grow food and gather. The best farmhouses have a few welcoming outdoor spaces — a shaded sit-out or gazebo, a place to cook outdoors, a lawn for children, paths that work in the rain — plus practical structures that make farm life easy. Weekend-Live helps families plan these spaces, visualise them on their own land and build them in phases.",
    sections: [
      ['Reading your land', [
        "Walk the site at different times of day and in different seasons if you can. Note where the best views are, where the breeze comes from, which trees give shade, where water collects in the monsoon and how you arrive from the gate. Place gathering spaces where there is shade and a view, keep parking and storage out of the main sightlines, and connect everything with paths that stay firm in the rain.",
        "Water and power are often the biggest constraints on rural land. Plan borewell, tank, irrigation and cable routes at the start so they do not have to be dug up for every new addition.",
      ]],
      ['Structures that make a farmhouse', [
        "A gazebo or sit-out is usually the heart of a farmhouse: shade for lunch, shelter from sudden rain and a place for evening conversation. An outdoor kitchen with a tandoor or barbecue makes weekend meals easy. Stone or gravel paths, a fire pit area, a children's play lawn, raised vegetable beds near the house and a simple tool shed and compost area complete the picture.",
        "Rural Odisha style suits farmhouses well: tiled or thatched roofs, laterite and stone, bamboo screens and terracotta. They are local, affordable and age beautifully.",
      ]],
      ['Built for rural conditions', [
        "Farmhouses face termites, snakes, heavy rain and long periods without anyone on site. Raise structures on concrete or stone bases, treat all timber, keep grass short around sitting areas and light paths at night. Choose low-maintenance materials and plants so the property looks good even after a few weeks away, and give the caretaker a simple seasonal checklist.",
      ]],
      ['Plan it on your own photos', [
        "Upload photos of your farmhouse or orchard to Design Studio and choose the gazebo, terrace or product category to explore a sit-out, gazebo, outdoor kitchen or tool shed on your own land. Compare options with the family, decide on a first phase and contact us to discuss building it. Smaller utilities such as potting tables, compost bins and gates are great DIY weekend projects.",
      ]],
      ['Phasing the work', [
        "Few families build everything at once. A sensible order is: paths and drainage first, then one gathering space such as a gazebo or sit-out, then outdoor cooking, then planting and lighting. Each phase makes the farmhouse more usable, and seeing the full plan in Design Studio first keeps every phase consistent in style.",
      ]],
      ["Farmhouse ideas to get you started", [
        "A tiled gazebo beside the orchard with a long table for Sunday lunches. A stone-paved sit-out on the shady side of the house with a fire pit for winter evenings. An outdoor kitchen with a clay tandoor and a washing area. A gravel path lined with marigold and lemongrass from the gate to the house, lit with solar bollards. A raised vegetable patch and compost bins near the kitchen door. A simple tool shed and a potting table under a tree. A children's lawn with a rope swing hung from a strong branch.",
      ]],
    ],
    faqs: [
      ['What kind of gazebo suits an Odisha farmhouse?', 'Timber or bamboo gazebos with tiled or thatched roofs suit rural settings; steel frames with wooden cladding need less maintenance.'],
      ['How do I keep a farmhouse sit-out safe from snakes and insects?', 'Use raised decks or paved floors, keep grass short around seating, avoid piles of wood or debris nearby and light paths at night.'],
      ['Can you help with farmhouses outside Bhubaneswar?', 'Yes. Design Studio works anywhere, and you can contact us to discuss projects across Odisha.'],
      ['What should I build first at a new farmhouse?', 'Paths, drainage and one shaded gathering space give the most value early on.'],
      ["Is solar lighting enough for farmhouse paths?", "For paths and accent lighting, good solar lights work well. For sit-outs and outdoor kitchens, wired lighting gives brighter, more reliable light."],
      ["How do I protect farmhouse structures during cyclones?", "Anchor posts to concrete footings, brace frames, tie roofs down with metal straps, and remove loose fabric shades and cushions before a storm. Inspect fixings after each cyclone season and repair anything that has loosened."],
    ],
    links: [['/transform-my-space/farmhouse', 'Farmhouse transformation ideas'], ['/diy-ideas/farmhouse-utilities', 'Farmhouse DIY utilities'], ['/gazebo-design-bhubaneswar', 'Gazebo design']],
  },

  'senior-home-improvements-odisha': {
    title: 'Senior-Friendly Home Improvements in Odisha',
    service: 'Senior-friendly home improvements: ramps, grab rails, lighting and safe flooring',
    place: 'Odisha', image: 'senior-friendly-living-bhubaneswar', studio: 'senior', cta: ['/seniors', 'Explore Seniors'],
    summary: 'Ramps, grab rails, anti-skid flooring, better lighting and accessible gardens that help parents and grandparents in Odisha live safely and independently.',
    prompt: 'Design senior-friendly improvements for my parents\' home in Odisha, such as a ramp, grab rails and better lighting.',
    lead: "Many families in Odisha have parents and grandparents living with them or nearby, often in homes with steps at the entrance, slippery bathroom floors and dim corridors. Small, well-planned changes make these homes far safer and help older family members stay confident and independent. Weekend-Live helps families plan and visualise senior-friendly improvements — ramps, grab rails, anti-skid flooring, better lighting and accessible outdoor spaces.",
    sections: [
      ['Where to start', [
        "Most falls at home happen in bathrooms, on steps and stairs, at entrances and on wet floors, often at night. So the first improvements are usually grab rails beside the toilet and in the shower, anti-skid flooring in wet areas, a night-light route from bedroom to bathroom, and handrails on every step. These changes are affordable, quick to install and make an immediate difference.",
        "Involve the person who will use the space. Their routines, strength and preferences should shape every decision, so the home feels like their home rather than a hospital.",
      ]],
      ['Entrances and ramps', [
        "Many Odisha homes have a raised plinth with several steps to the entrance, which protects against monsoon water but becomes a barrier with age. A ramp with a gentle slope, around 1 in 12 or gentler, a rough non-slip surface and handrails on both sides solves this. Where there is no room for a ramp, a strong handrail, contrasting edge strips on each step and good lighting make steps much safer. A bench near the door gives somewhere to sit while removing footwear.",
      ]],
      ['Bathrooms, floors and lighting', [
        "Grab rails must be fixed into solid wall with proper anchors so they hold full body weight. A shower seat, a level-entry shower, a raised toilet seat and lever taps reduce strain. Anti-skid tiles or treatments in bathrooms, kitchens and verandahs prevent slips, especially in the humid monsoon months. Lighting is one of the cheapest and most effective improvements: switches at every doorway and bedside, motion-sensor night lights, and bright, glare-free light on stairs.",
      ]],
      ['Outdoor spaces for seniors', [
        "Time outdoors is good for health and mood. Level, well-lit paths, benches with armrests in the shade, raised planting beds at 60 to 75 centimetres so gardening needs no bending, and a sheltered sit-out make gardens and terraces accessible. Many families also add a simple pergola for shade over a favourite chair.",
      ]],
      ['See the changes before you make them', [
        "Upload photos of the entrance, bathroom, stairs or garden to Design Studio and choose the senior category. You will see ramps, rails, lighting and seating in your own home, which makes it easier to discuss the changes with your parents and agree on priorities. Contact our team to plan and install the improvements, or visit our Seniors section for more ideas and activities.",
      ]],
      ["Common senior-friendly upgrades", [
        "Grab rails beside the toilet, in the shower and next to the washbasin. A shower seat and a hand shower. Anti-skid tiles or treatment in bathrooms, the kitchen and the verandah. A ramp or a strong handrail at the entrance steps, with contrasting edge strips. Motion-sensor night lights along the route from bedroom to bathroom. Switches at every doorway and beside the bed. A bench with armrests near the door and in the garden. Raised planting beds so gardening needs no bending. Lever door handles and taps for hands with arthritis.",
      ]],
    ],
    faqs: [
      ['What is the first senior-friendly change I should make?', 'Bathroom grab rails, anti-skid flooring in wet areas and night lighting from bed to bathroom address the most common fall risks.'],
      ['Can a ramp be added to an existing house?', 'Usually yes. Its length depends on the height of the steps it replaces; where space is short, a handrail and better step design may be safer than a steep ramp.'],
      ['Are grab rails safe on tiled walls?', 'Yes, when drilled carefully and fixed into solid masonry with the right anchors. Avoid fixing them only into tiles or hollow partitions.'],
      ['Do you help families outside Bhubaneswar?', 'Yes. Use Design Studio from anywhere and contact us to discuss improvements across Odisha.'],
      ["How long does it take to make a home senior-friendly?", "Grab rails, lighting and anti-skid treatments can often be done in a day or two. Ramps and bathroom changes take longer, depending on the work."],
      ["Can senior-friendly changes look good, not clinical?", "Yes. Grab rails come in brushed steel and wood finishes, anti-skid tiles in warm natural colours, and ramps can be finished in stone or tiles that match the house. Good design makes safety features feel like part of a well-planned home."],
    ],
    links: [['/transform-my-space/senior-friendly', 'Senior-friendly transformations'], ['/seniors', 'Seniors'], ['/elderly-diy', 'DIY for seniors']],
  },
};

export const areasFor = (page) => (page.place === 'Bhubaneswar' ? BBSR_AREAS : ODISHA_AREAS);
