export const DESTINATIONS = [
  {
    id: 'malibu',
    name: 'Malibu · Point Dume',
    country: 'California, USA',
    coordinates: '34.0029° N, 118.8065° W',
    listingsCount: 4,
    avgValuation: '$28.5M',
    aviation: '18 min from Van Nuys Private Terminal',
    climate: 'Mediterranean Coastal · 285 Sunny Days',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
    summary:
      'Dramatic oceanfront bluffs, private coves, and cantilevered modernist estates overlooking the Pacific.',
  },
  {
    id: 'manhattan',
    name: 'Manhattan · Billionaires’ Row',
    country: 'New York, USA',
    coordinates: '40.7644° N, 73.9745° W',
    listingsCount: 6,
    avgValuation: '$42.0M',
    aviation: '22 min helicopter transfer to JFK / Teterboro',
    climate: 'Four-Season Metropolis · Central Park Canopy',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=85',
    summary:
      'Full-floor supertall glass penthouses with private elevator arrivals and panoramic Central Park vistas.',
  },
  {
    id: 'lake-como',
    name: 'Lake Como · Bellagio Shore',
    country: 'Lombardy, Italy',
    coordinates: '45.9875° N, 9.2572° E',
    listingsCount: 3,
    avgValuation: '$24.8M',
    aviation: '45 min from Milan Linate Prime',
    climate: 'Alpine Lake Microclimate · Cypress & Olive Groves',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
    summary:
      'Historic terraced estates reimagined with Lombard minimalism, private Riva boathouses, and lakeside pools.',
  },
  {
    id: 'beverly-hills',
    name: 'Beverly Hills · Trousdale',
    country: 'California, USA',
    coordinates: '34.0958° N, 118.3965° W',
    listingsCount: 5,
    avgValuation: '$36.9M',
    aviation: '20 min from Burbank / Santa Monica Jet Center',
    climate: 'Warm Dry Hills · 270° City-to-Ocean Views',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1400&q=85',
    summary:
      'Mid-century pedigree meets monumental blackened-steel promontories with museum-grade auto galleries.',
  },
  {
    id: 'verbier',
    name: 'Verbier · High Valais',
    country: 'Swiss Alps, Switzerland',
    coordinates: '46.0961° N, 7.2286° E',
    listingsCount: 3,
    avgValuation: '$19.4M',
    aviation: '35 min from Sion Private Airport',
    climate: 'High Alpine · Direct Ski-In / Ski-Out Access',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=85',
    summary:
      'Charred larch and Vals quartzite sanctuaries carved into sunlit ridges facing the Combins and Matterhorn.',
  },
  {
    id: 'karuizawa',
    name: 'Karuizawa · Nagano Forest',
    country: 'Nagano, Japan',
    coordinates: '36.3489° N, 138.5970° E',
    listingsCount: 2,
    avgValuation: '$14.2M',
    aviation: '70 min from Tokyo via Private Shinkansen / Heli',
    climate: 'Crisp Mountain Forest · Natural Thermal Onsen',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85',
    summary:
      'Hinoki cypress pavilions surrounded by ancient moss gardens, koi reflecting courts, and private hot springs.',
  },
];

export const ARCHITECTURAL_MATERIALS = [
  {
    name: 'Honed Roman Travertine',
    origin: 'Tivoli, Italy',
    spec: '40mm Vein-Cut Architectural Cladding',
    note: 'Naturally porous limestone selected for monolithic plinths and sunlit coastal terraces.',
    swatch: '#e4dccb',
  },
  {
    name: 'Pietra Serena Sandstone',
    origin: 'Firenzuola, Tuscany',
    spec: 'Flamed & Brushed Interior/Exterior Slabs',
    note: 'Fine-grained blue-grey stone prized since the Renaissance for serene galleries and hearths.',
    swatch: '#5d6268',
  },
  {
    name: 'Brushed Architectural Bronze',
    origin: 'Zurich Foundry, Switzerland',
    spec: 'Hand-Patinated Muntz Alloy Fins',
    note: 'Precision-milled colonnade mullions and cantilever fascia trims that deepen over decades.',
    swatch: '#b6914d',
  },
  {
    name: 'Vitrocsa Low-Iron Glass',
    origin: 'Orbe, Switzerland',
    spec: 'Triple-Glazed Motorized 18ft Walls',
    note: 'Virtually invisible sightlines engineered to dissolve interior-exterior thresholds.',
    swatch: '#cde3ee',
  },
];

export const PRIVATE_SERVICES = [
  {
    id: 'off-market',
    code: '01',
    title: 'Off-Market Acquisitions',
    subtitle: 'Quiet Representation & Pocket Mandates',
    description:
      'Over 65% of Aurelia’s transactions occur privately without public listing. We structure NDA-protected introductions between principals, family offices, and sovereign buyers.',
    deliverables: ['Discreet valuation & comparable dossier', 'Cross-border tax & trust coordination', 'Private architectural due diligence'],
  },
  {
    id: 'commissioning',
    code: '02',
    title: 'Architectural Commissioning',
    subtitle: 'Bespoke Ground-Up Sanctuary Creation',
    description:
      'From acquiring rare coastal or alpine land to pairing you with Pritzker-caliber studios, our project directors oversee structural engineering, acoustic glazing, and museum lighting.',
    deliverables: ['Architect & interior studio curation', 'BIM & 3D WebGL spatial prototyping', 'Turnkey art-ready climate systems'],
  },
  {
    id: 'aviation',
    code: '03',
    title: 'Aviation & Maritime Access',
    subtitle: 'Door-to-Helipad Seamless Arrival',
    description:
      'Coordinate private jet FBO slots, coastal helicopter transfers, and deep-water superyacht moorings directly synchronized with your estate viewings.',
    deliverables: ['Private helipad & marina permitting', 'Chauffeur & security motorcade', 'Multi-country viewing itineraries'],
  },
  {
    id: 'vaults',
    code: '04',
    title: 'Collector Vaults & Wine',
    subtitle: 'Subterranean Preservation Engineering',
    description:
      'Design museum-grade subterranean auto galleries, humidity-locked fine art storage, and 2,000-bottle sommelier cellars integrated into your residence.',
    deliverables: ['Seismic & biometric vault integration', 'Circadian gallery lighting design', 'Sommelier cellar stocking'],
  },
];

export const JOURNAL_ARTICLES = [
  {
    id: 'cantilever-poetics',
    category: 'Architecture',
    readTime: '6 min read',
    date: 'Winter 2026',
    title: 'The Poetics of the Cantilever: Engineering Weightlessness Over Water',
    author: 'Elena Vance, Chief Architectural Editor',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
    excerpt:
      'How post-tensioned concrete and Swiss bronze framing allow modern coastal residences to float 32 feet beyond cliffside foundations.',
    body: [
      'Across Point Dume and the western shores of Lake Como, a quiet structural revolution is redefining residential architecture. Rather than anchoring heavy masonry walls along the water’s edge, contemporary studios are recessing steel-and-concrete cores deep into bedrock, allowing living pavilions to project effortlessly toward the horizon.',
      'This structural honesty creates an unmistakable sensory calm: floor-to-ceiling low-iron glass eliminates visual barriers, while honed Roman travertine absorbs golden-hour light without glare. In our 3D WebGL pavilion study, you can inspect how a single 12-meter upper roof plane shades the lower terrace while framing uninterrupted ocean vistas.',
    ],
  },
  {
    id: 'alpine-materiality',
    category: 'Materiality',
    readTime: '5 min read',
    date: 'Autumn 2026',
    title: 'Vals Quartzite & Charred Larch: Building for Alpine Permanence',
    author: 'Marcus Lindqvist, European Partner',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=85',
    excerpt:
      'Inside the thermal craft of high-altitude Swiss sanctuaries where centuries-old timber joinery meets geothermal stone spas.',
    body: [
      'High-altitude living demands materials that weather snow, intense UV, and rapid temperature swings with grace. Charred Swiss larch—treated using traditional flame-preservation—develops a velvety obsidian patina that requires zero synthetic sealants.',
      'Paired with dense Vals quartzite slabs, these chalets retain geothermal warmth throughout winter while opening seamlessly onto sunlit summer ridges.',
    ],
  },
  {
    id: 'quiet-luxury-interiors',
    category: 'Interiors',
    readTime: '4 min read',
    date: 'Autumn 2026',
    title: 'Warm Alabaster & Acoustic Silence in Urban Sky Penthouses',
    author: 'Claire Moreau, Interior Curatorial Lead',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
    excerpt:
      'Why ultra-high-net-worth collectors are trading ornate gilding for limewash plaster, oak millwork, and hospital-grade acoustic calm.',
    body: [
      'Seventy-eight stories above Manhattan, true luxury is measured in decibels and daylight. Triple-laminated acoustic glass reduces city soundscapes to a whisper, allowing hand-troweled alabaster plaster and brushed bronze hardware to take center stage.',
      'By pairing circadian lighting with museum-grade UV filtration, sky residences function simultaneously as tranquil private homes and archival galleries for post-war sculpture and painting.',
    ],
  },
];

export const LEADERSHIP_TEAM = [
  {
    name: 'Julian Sterling',
    role: 'Managing Partner · Global Private Office',
    office: 'Geneva & London',
    bio: '19 years advising sovereign wealth principals and family offices on trophy residential acquisitions across Europe and North America.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=85',
  },
  {
    name: 'Camille Laurent',
    role: 'Head of Architectural Curation',
    office: 'Milan & Lake Como',
    bio: 'Former architectural curator specializing in modernist preservation, bespoke commissioning, and coastal engineering.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=85',
  },
  {
    name: 'Kenji Takahashi',
    role: 'Director · Asia-Pacific & Alpine',
    office: 'Tokyo & Zurich',
    bio: 'Leads cross-border off-market mandates connecting Tokyo, Singapore, and Swiss alpine sanctuaries.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=85',
  },
];
