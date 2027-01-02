export type OpportunityStatus = "move-in" | "under-contract" | "coming-soon" | "presale" | "sold";
export type Award = {
  year: number;
  kind: "entry" | "award";
  level?: "Gold" | "Silver" | "Bronze";
  paradeId?: "franklin" | "triangle";
  entryName?: string;
  // Award category as printed on the plaque, e.g. "Category 18".
  category?: string;
};
export type Highlight = { label: string; detail?: string };
export type GalleryImage = { src: string; caption: string; alt: string };
export type RecognitionImage = { src: string; alt: string; caption: string };
export type Project = {
  slug: string;
  address?: string;
  planName?: string;
  city?: string;
  community: string;
  lot: string;
  status:
    | "Move-In Ready"
    | "Under Contract"
    | "Coming Soon"
    | "Pre-Sale Opportunity"
    | "Sold"
    | "Closed"
    | "Completed";
  statusKey?: OpportunityStatus;
  category: "available" | "completed" | "presale";
  price?: string;
  priceLabel?: "Offered at" | "Current plan from";
  bedrooms?: string;
  bathrooms?: string;
  squareFeet?: string;
  acreage?: string;
  garage?: string;
  tags?: string[];
  completed?: string;
  // Month a sold home closed, e.g. "November 2026". Shown in place of the price.
  closed?: string;
  description?: string;
  // Search-result description. Falls back to intro when not set.
  metaDescription?: string;
  intro: string;
  highlights?: Highlight[];
  closingLine?: string;
  communityDescription?: string;
  awards?: Award[];
  awardLine?: string;
  // Award photos shown in a Recognition block. Kept out of the gallery and the hero.
  recognitionImages?: RecognitionImage[];
  listingAgent?: { name: string; company: string; phone: string; phoneHref: string };
  heroImage?: string;
  imageAlt?: string;
  gallery: GalleryImage[];
  tourUrl?: string;
  // Hosted 360 walkthrough of a proposed design. Separate from tourUrl and videoUrl.
  virtualTourUrl?: string;
  videoUrl?: string;
  videoTitle?: string;
  videoPlacement?: "walkthrough" | "project-tour";
  metadataImage?: string;
  published?: boolean;
};

// One switch controls every private-tour surface. Set this to false to remove
// the property CTAs and make the request route return 404.
export const PRIVATE_TOURS_ENABLED = true;

export const site = {
  name: "Russin Homes",
  legalName: "Russin Homes, LLC",
  url: "https://www.russinhomes.com",
  phone: "919-520-7342",
  phoneHref: "+19195207342",
  email: "russinhomes@gmail.com",
  license: "NC General Contractors License #80218",
  markets: ["Youngsville", "Wake Forest", "Raleigh"],
  social: [
    { name: "Instagram", href: "https://www.instagram.com/russin_homes/" },
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61565679703069" },
    { name: "YouTube", href: "https://www.youtube.com/@russinhomes" },
  ],
} as const;
const root = "/images/russin-homes/curated";
const listingAgent = {
  name: "Russell Zuccone",
  company: "The Jim Allen Group",
  phone: "919-522-9337",
  phoneHref: "+19195229337",
};
const gallery = (folder: string, address: string, captions: string[]): GalleryImage[] =>
  captions.map((caption, i) => ({
    src: `${root}/${folder}/${String(i + 1).padStart(2, "0")}-${i ? "gallery" : "hero"}.webp`,
    caption,
    alt: `${address}, ${caption.toLowerCase()}`,
  }));
// For folders whose alt text was supplied per file. The alt doubles as the caption.
const described = (folder: string, alts: string[]): GalleryImage[] =>
  alts.map((alt, i) => ({
    src: `${root}/${folder}/${String(i + 1).padStart(2, "0")}-${i ? "gallery" : "hero"}.webp`,
    caption: alt,
    alt,
  }));
// Shown beneath every presale gallery. Edit here to update all of them.
export const RENDERING_DISCLAIMER =
  "Renderings are for representation only. Exterior and interior colors, finishes, cabinetry, and furnishings are representative and subject to change with final construction, selection, and site conditions.";
const hi = (rows: [string, string][]) => rows.map(([label, detail]) => ({ label, detail }));
const c205 = [
  "Front elevation",
  "Front exterior",
  "Front entry",
  "Rear exterior and deck",
  "Screened porch",
  "Family room",
  "Family room with fireplace",
  "Family room",
  "Kitchen",
  "Kitchen island",
  "Dining area",
  "Primary bedroom",
  "Primary bath",
  "Media room",
  "Media room",
  "Media room wet bar",
  "Study with built-in desk",
  "Laundry room",
];
const c1123 = [
  "Front elevation",
  "Front exterior",
  "Front exterior and landscaping",
  "Front walk and driveway",
  "Aerial view of the homesite",
  "Aerial view of Silverleaf",
  "Foyer",
  "Family room and staircase",
  "Family room with stone fireplace",
  "Family room",
  "Breakfast area",
  "Kitchen",
  "Kitchen island",
  "Kitchen range and pantry",
  "Scullery and pantry",
  "Breakfast area",
  "Beverage station",
  "Study",
  "Study",
  "Bedroom",
  "Bedroom with tray ceiling",
  "Primary bath",
  "Primary bath",
  "Primary shower",
  "Primary bath soaking tub",
  "Laundry room",
];
const a1121 = [
  "Front elevation of 1121 Dovefield Lane, a move-in ready Russin Homes build in Silverleaf",
  "Covered front entry with a stained wood door and board and batten detail",
  "Great room with vaulted ceiling, exposed beams, and a wall of windows",
  "Great room seating area open to the kitchen and staircase",
  "Great room and staircase with built-in shelving",
  "Kitchen island in quartz with pendant lighting and bar seating",
  "Kitchen with custom cabinetry, wall ovens, and a vented hood",
  "Dining room with a coffered ceiling and a wood plank table",
  "Sitting room with built-in cabinetry off the main living area",
  "Hidden pantry with open shelving and prep counter",
  "First-floor primary suite with a beamed ceiling",
  "Primary bath with a double vanity and a walk-in shower",
  "Primary bath soaking tub and tiled shower",
  "Bonus room with a wet bar and built-in cabinetry",
  "Screened porch with a stone fireplace and vaulted wood ceiling",
  "Front elevation from the side approach",
  "View of the home from the driveway",
  "Aerial view of the homesite and surrounding Silverleaf lots",
];
const a315 = [
  "Rendering of the proposed front elevation at 315 Hidden Lake Drive",
  "Rendering of the arched stone entry and covered porch",
  "Rendering of the kitchen with a marble island and custom cabinetry",
  "Rendering of the family room with a stone fireplace and sliding glass wall",
  "Rendering of the den with built-in cabinetry and a linear fireplace",
  "Rendering of the family room fireplace and seating area",
  "Rendering of the two-story steel windows at dusk",
  "Rendering of the rear elevation and lawn",
];
const a163 = [
  "Rendering of the proposed front elevation at 163 Forest Bridge Road",
  "Rendering of the front elevation from the driveway approach",
  "Rendering of the kitchen with a full-height island and wood cabinetry",
  "Rendering of the living room with a vaulted wood ceiling",
  "Rendering of the covered terrace and pool beyond the main living area",
  "Rendering of the primary bedroom with a vaulted ceiling",
  "Rendering of the pool and rear terrace",
  "Rendering of the covered outdoor living area",
];
const a7613 = [
  "Rendering of the proposed front elevation of The Willowbrook at 7613 Thompson Mill Road",
  "Rendering of the front elevation and entry",
  "Rendering of the kitchen with a long island and wall ovens",
  "Rendering of the great room with a fireplace and flanking built-ins",
  "Rendering of the dining room with a view to the rear yard",
  "Rendering of the primary bedroom with a wall of windows",
  "Rendering of the primary bath with a double vanity and soaking tub",
  "Rendering of the screened porch with a fireplace and wood ceiling",
];
const a7609 = [
  "Rendering of the proposed front elevation of The Ashford at 7609 Thompson Mill Road",
  "Rendering of the front elevation with the garage and boat bay",
  "Rendering of the kitchen with a marble island and custom cabinetry",
  "Rendering of the great room with a beamed ceiling and built-ins",
  "Rendering of the dining room with a view to the rear yard",
  "Rendering of the primary bedroom with a vaulted ceiling",
  "Rendering of the primary bath with a freestanding tub and tiled shower",
  "Rendering of the covered porch with a fireplace",
];
const c203 = [
  "Front exterior",
  "Front exterior",
  "Rear exterior",
  "Front exterior and driveway",
  "Front exterior",
  "Staircase",
  "Living room",
  "Great room",
  "Great room",
  "Dining area",
  "Kitchen",
  "Primary bath",
  "Primary bath",
  "Screened porch with fireplace",
];
const c108 = [
  "Front exterior",
  "Garage and driveway",
  "Rear exterior",
  "Staircase",
  "Great room",
  "Kitchen and great room",
  "Kitchen",
  "Kitchen bar",
  "Screened porch",
  "Living room with fireplace",
  "Primary bath",
  "Great room windows",
  "Bedroom",
  "Staircase",
];
const cPrescott = [
  "Front exterior",
  "Rear exterior",
  "Covered porch",
  "Foyer",
  "Dining room",
  "Great room",
  "Great room with fireplace",
  "Kitchen",
  "Kitchen",
  "Primary bedroom",
  "Primary bath",
  "Primary bath soaking tub",
  "Bathroom",
  "Front porch",
];
const cPrescottPond = [
  "Front exterior",
  "Front exterior and driveway",
  "Family room with fireplace",
  "Kitchen and family room",
  "Kitchen",
  "Kitchen island",
  "Gas range and hood",
  "Breakfast area",
  "Foyer",
  "Dining room with coffered ceiling",
  "Primary bath",
  "Bedroom",
  "Bathroom",
  "Laundry room",
  "Screened porch",
  "Rear exterior and screened porch",
];
const cBlackSwan = [
  "Front exterior",
  "Front exterior",
  "Family room with fireplace",
  "Kitchen and family room",
  "Kitchen",
  "Dining area",
  "Family room and screened porch",
  "Study",
  "Primary bedroom",
  "Primary bath soaking tub",
  "Bonus room",
  "Bonus room bar",
  "Bonus room",
  "Bedroom",
  "Bathroom",
  "Screened porch",
];
const red205 = `Custom built by Russin Homes in a private community with tranquil pond views. Featuring 4 bedrooms, 4 1/2 bathrooms and 3,756 square feet of beautifully designed space. The owner's suite and guest suite are conveniently located on the main level with wide plank hardwoods and designer lighting spanning throughout.\n\nThe gourmet kitchen features a stained center island with barstool seating and linear pendant lighting, modern tile backsplash, custom painted ceiling-height cabinetry, and stainless steel appliances including a built-in gas range. An adjoining walk-in pantry adds tons of additional storage, all opening to the vaulted, sun-filled dining area.\n\nThe owner's suite has a tray ceiling with stained floating beams, a designer chandelier, hardwoods, and 2-panel sliding glass doors to a private covered porch. The luxurious en-suite bath features a stained dual vanity with a quartz top and floating pendant lights, a zero-entry spa-style shower with tile-to-ceiling surround, an oversized transom and bench seat, and a huge walk-in closet.\n\nThe family room offers a backlit tray ceiling, a linear fireplace with tile-to-ceiling surround, flanking painted built-in cabinets with stained shelving, and large glass sliding doors to the huge screened porch. Upstairs features an oversized game room with a built-in wet bar and beverage fridge, an open study with a built-in desk, spacious secondary en-suites, and finished storage areas.`;
const dove1123 = `Situated on a serene 1 acre lot in the established neighborhood of Silverleaf. This 4 BR, 4.5 BA, 2 car garage home has a walk-in scullery and pantry, custom cabinets throughout, a professional lighting package, and a professionally designed low voltage system including security, surround sound, and speakers located both inside and out.\n\nThis warm, inviting floor plan features a striking stone fireplace in the family room, a gourmet kitchen, and vaulted ceilings with beams throughout the screened porch, family room, and study. The primary bathroom is appointed with sconce lighting, a zero-entry dual-head shower, and a stand-alone soaking tub. This home is "sitting pretty"!`;
const dove1121 = `For-Evergreen combines stylish design, quality finishes, and comfortable living in this inviting 4-bedroom, 4-bath home. The open-concept floor plan creates a seamless flow for everyday living and entertaining, featuring quartz countertops and a hidden pantry that adds both function and charm to the kitchen.\n\nThe first-floor primary suite offers a private retreat with a soaking tub, spacious walk-in shower, and generous closet space. A dedicated office and study provides a quiet place to work or learn, while the bonus room with a bar is ideal for entertaining family and friends.\n\nEnjoy outdoor living on the screened porch, and appreciate the added value of a sealed crawl space and independent energy testing. With versatile living spaces and a 2-car garage, the attention to detail throughout is stunning!`;

export const projects: Project[] = [
  {
    slug: "205-red-cardinal-court",
    planName: "The Patricia Marie",
    address: "205 Red Cardinal Court",
    city: "Youngsville, NC 27596",
    community: "East Woods of Patterson",
    lot: "Lot 85",
    status: "Closed",
    statusKey: "sold",
    category: "available",
    closed: "November 2026",
    bedrooms: "4",
    bathrooms: "4.5",
    squareFeet: "3,756",
    acreage: "0.80 acre, pond lot",
    garage: "2-car",
    tags: ["Community pool"],
    intro:
      "A Russin Homes residence with tranquil pond views in East Woods of Patterson, closed November 2026.",
    metaDescription:
      "205 Red Cardinal Court, a 2025 Parade of Homes Silver and Best Kitchen winner in East Woods of Patterson, Youngsville. 4 beds, 3,756 sq ft. Closed November 2026.",
    description: red205,
    highlights: hi([
      ["Flexible Layout", "Designed for flexibility and everyday living."],
      ["First-Floor Primary Suite", "A spa-like shower and a large walk-in closet."],
      [
        "First-Floor Guest Suite",
        "Use it as a guest suite or an office. Ideal for extended stays or multi-generational living.",
      ],
      [
        "Gourmet Kitchen",
        "GE Café appliances, custom white oak cabinetry, a large island, and a pantry.",
      ],
      ["Outdoor Living", "An oversized screened porch with an open-air deck overlooking the pond."],
      [
        "Media Room",
        "Designed for game night or movie night, with a wet bar and an undercounter fridge.",
      ],
      [
        "Second Bonus Room",
        "Use it as finished storage, an alternate game room, an exercise room, or an office.",
      ],
      ["Two-Car Garage", "Generous space for two vehicles, with an epoxied garage floor."],
      ["Community Pool", "A community pool in East Woods of Patterson."],
      ["2025 Parade of Homes", "Silver and Best Kitchen."],
    ]),
    closingLine: "This home is complete with timeless design elements and modern amenities.",
    awards: [{ year: 2025, kind: "award", level: "Silver" }],
    awardLine: "2025 Parade of Homes, Silver and Best Kitchen.",
    listingAgent,
    heroImage: `${root}/01-available-205-red-cardinal-court/01-hero.webp`,
    imageAlt: "205 Red Cardinal Court, front elevation",
    gallery: gallery("01-available-205-red-cardinal-court", "205 Red Cardinal Court", c205),
    videoUrl: "https://www.youtube.com/shorts/Lvdp1fC1kXc",
    videoTitle: "205 Red Cardinal Court video tour",
    videoPlacement: "walkthrough",
  },
  {
    slug: "1123-dovefield-lane",
    address: "1123 Dovefield Lane",
    city: "Youngsville, NC 27596",
    community: "Silverleaf",
    lot: "Lot 85",
    status: "Move-In Ready",
    statusKey: "move-in",
    category: "available",
    priceLabel: "Offered at",
    price: "$965,000",
    bedrooms: "4",
    bathrooms: "4.5",
    squareFeet: "3,352",
    acreage: "0.92 acre",
    garage: "2-car",
    intro:
      "Sitting Pretty is a move-in ready Silverleaf home and a 2026 Parade of Homes Bronze award winner in Category 18, $960,000 to $1,100,000.",
    description: dove1123,
    highlights: hi([
      ["Gourmet Kitchen and Scullery", "A gourmet kitchen with a walk-in scullery and pantry."],
      ["Custom Cabinetry", "Custom cabinets throughout the home."],
      ["Stone Fireplace", "A striking stone fireplace in the family room."],
      [
        "Vaulted, Beamed Ceilings",
        "Vaulted ceilings with beams through the screened porch, family room, and study.",
      ],
      [
        "Primary Bath",
        "Sconce lighting, a zero-entry dual-head shower, and a freestanding soaking tub.",
      ],
      ["Professional Lighting", "A professional lighting package."],
      [
        "Low-Voltage System",
        "Professionally designed security, surround sound, and speakers inside and out.",
      ],
      ["Two-Car Garage", "A two-car garage."],
      [
        "Established Neighborhood",
        "Approximately 0.92 acre in the established Silverleaf neighborhood.",
      ],
      [
        "2026 Parade of Homes",
        "Bronze award, Category 18 ($960,000 to $1,100,000), Triangle Parade of Homes. Entry name: Sitting Pretty.",
      ],
    ]),
    awards: [
      {
        year: 2026,
        kind: "award",
        level: "Bronze",
        paradeId: "triangle",
        entryName: "Sitting Pretty",
        category: "Category 18",
      },
    ],
    awardLine: "2026 Parade of Homes, Bronze award, Category 18 ($960,000 to $1,100,000).",
    recognitionImages: [
      {
        src: "/images/russin-homes/parade/2026-bronze-award-sitting-pretty-exterior.webp",
        alt: "Jeremy Russin beside the 2026 Parade of Homes Bronze Winner sign at Sitting Pretty, 1123 Dovefield Lane, Youngsville",
        caption: "Jeremy Russin at Sitting Pretty, 1123 Dovefield Lane.",
      },
      {
        src: "/images/russin-homes/parade/2026-bronze-award-plaque-and-ribbon.webp",
        alt: "2026 Parade of Homes Bronze award plaque for Russin Homes, Sitting Pretty",
        caption: "The 2026 Bronze award for Sitting Pretty.",
      },
    ],
    listingAgent,
    heroImage: `${root}/02-available-1123-dovefield-lane/01-hero.webp`,
    imageAlt:
      "Front elevation of 1123 Dovefield Lane at dusk, a 2026 Triangle Parade of Homes Bronze award winner by Russin Homes in Silverleaf",
    gallery: [
      ...gallery("02-available-1123-dovefield-lane", "1123 Dovefield Lane", c1123),
      {
        src: `${root}/02-available-1123-dovefield-lane/27-gallery.webp`,
        caption: "Front elevation in daylight",
        alt: "Front elevation of 1123 Dovefield Lane in daylight",
      },
    ],
    tourUrl:
      "https://www.zillow.com/view-imx/f01a1c62-9aed-4168-bb39-acaa18df007c?wl=true&setAttribution=mls&initialViewType=pano",
  },
  {
    slug: "1121-dovefield-lane",
    address: "1121 Dovefield Lane",
    city: "Youngsville, NC 27596",
    community: "Silverleaf",
    lot: "Lot 86",
    status: "Move-In Ready",
    statusKey: "move-in",
    category: "available",
    priceLabel: "Offered at",
    price: "$1,025,000",
    bedrooms: "4",
    bathrooms: "4",
    squareFeet: "3,515",
    acreage: "0.92 acre",
    garage: "2-car",
    intro:
      "For-Evergreen is a move-in ready Silverleaf home and a 2026 Franklin County Parade of Homes entry.",
    description: dove1121,
    highlights: hi([
      ["Open-Concept Plan", "An open floor plan that flows for everyday living and entertaining."],
      ["Kitchen", "Quartz countertops and a hidden pantry."],
      [
        "First-Floor Primary Suite",
        "A soaking tub, a spacious walk-in shower, and generous closet space.",
      ],
      ["Dedicated Office", "A dedicated office and study."],
      ["Bonus Room with Bar", "Room to entertain family and friends."],
      ["Screened Porch", "A screened porch for outdoor living."],
      ["Sealed Crawl Space", "A sealed crawl space and independent energy testing."],
      ["Two-Car Garage", "A two-car garage."],
      ["Homesite", "Approximately 0.92 acre in Silverleaf."],
      ["2026 Parade of Homes", "Franklin County Parade of Homes entry, For-Evergreen."],
    ]),
    awards: [{ year: 2026, kind: "entry", paradeId: "franklin", entryName: "For-Evergreen" }],
    listingAgent,
    heroImage: `${root}/06-available-1121-dovefield-lane/01-hero.webp`,
    imageAlt: a1121[0],
    gallery: described("06-available-1121-dovefield-lane", a1121),
    metadataImage: `${root}/06-available-1121-dovefield-lane/01-hero.webp`,
    videoUrl: "https://youtube.com/shorts/Lubwl4tObBU",
    videoTitle: "1121 Dovefield Lane video tour",
    videoPlacement: "walkthrough",
  },
  {
    slug: "315-hidden-lake-drive",
    address: "315 Hidden Lake Drive",
    city: "Youngsville, NC 27596",
    community: "Hidden Lake",
    lot: "Homesite 22",
    status: "Pre-Sale Opportunity",
    statusKey: "presale",
    category: "presale",
    priceLabel: "Current plan from",
    price: "$1,750,000",
    bedrooms: "4",
    bathrooms: "4.5",
    squareFeet: "4,876",
    acreage: "3.21 acres",
    garage: "3-car",
    tags: ["Water view", "Pool-ready"],
    intro: "Come home to Hidden Lake.",
    highlights: hi([
      ["Water-View Homesite", "Approximately 3.21 acres in Hidden Lake."],
      ["Pool-Ready Homesite", "The homesite is ready for a pool."],
      ["Three-Car Garage", "A three-car garage."],
    ]),
    heroImage: `${root}/07-presale-315-hidden-lake-drive/01-hero.webp`,
    imageAlt: a315[0],
    gallery: described("07-presale-315-hidden-lake-drive", a315),
  },
  {
    slug: "163-forest-bridge-road",
    address: "163 Forest Bridge Road",
    city: "Youngsville, NC 27596",
    community: "Hidden Lake",
    lot: "Homesite 75",
    status: "Pre-Sale Opportunity",
    statusKey: "presale",
    category: "presale",
    priceLabel: "Current plan from",
    price: "$2,350,000",
    bedrooms: "5",
    bathrooms: "6",
    squareFeet: "3,278 to 5,395",
    acreage: "1.36 acres",
    garage: "3-car",
    tags: ["Waterfront", "Ranch plan with basement", "Pool-ready"],
    intro: "Come home to Hidden Lake.",
    highlights: hi([
      ["Waterfront Homesite", "Approximately 1.36 acres on the water in Hidden Lake."],
      ["Ranch Plan with Basement", "A ranch plan with a basement."],
      ["Pool-Ready Homesite", "The homesite is ready for a pool."],
      ["Three-Car Garage", "A three-car garage."],
    ]),
    heroImage: `${root}/08-presale-163-forest-bridge-road/01-hero.webp`,
    imageAlt: a163[0],
    gallery: described("08-presale-163-forest-bridge-road", a163),
    virtualTourUrl:
      "https://mcmillandesign.viewin360.co/share/collection/7b3vN?logo=1&info=0&logosize=115&fs=1&vr=1&sd=1&initload=0&thumbs=1",
  },
  {
    slug: "7613-thompson-mill-road",
    planName: "The Willowbrook",
    address: "7613 Thompson Mill Road",
    city: "Wake Forest, NC 27587",
    community: "Thompson Mill",
    lot: "Lot 1",
    status: "Pre-Sale Opportunity",
    statusKey: "presale",
    category: "presale",
    priceLabel: "Current plan from",
    price: "$1,300,000",
    bedrooms: "4",
    bathrooms: "4.5",
    acreage: "Approximately 1.1 acres",
    garage: "3-car",
    tags: ["No HOA", "Pool-ready"],
    intro: "Two exceptional homes. Created with a purpose. Designed for life.",
    highlights: hi([
      ["No HOA", "No homeowners association."],
      ["Pool-Ready Homesite", "Approximately 1.1 acres, ready for a pool."],
      ["First-Floor Living", "A first-floor primary suite, study, and guest suite."],
      ["Gourmet Kitchen", "A gourmet kitchen with a walk-in pantry and scullery."],
      ["Three-Car Garage", "A three-car garage."],
      ["McMillan Design Plan", "A McMillan Design floor plan, or bring your own plan."],
      [
        "Wake Forest Location",
        "Convenient to downtown Wake Forest's restaurants, shops, breweries, and community events.",
      ],
    ]),
    heroImage: `${root}/09-presale-7613-thompson-mill-road/01-hero.webp`,
    imageAlt: a7613[0],
    gallery: described("09-presale-7613-thompson-mill-road", a7613),
  },
  {
    slug: "7609-thompson-mill-road",
    planName: "The Ashford",
    address: "7609 Thompson Mill Road",
    city: "Wake Forest, NC 27587",
    community: "Thompson Mill",
    lot: "Lot 2",
    status: "Pre-Sale Opportunity",
    statusKey: "presale",
    category: "presale",
    priceLabel: "Current plan from",
    price: "$1,300,000",
    bathrooms: "4.5",
    acreage: "Approximately 1.1 acres",
    garage: "3-car, including an oversized boat bay",
    tags: ["No HOA", "Pool-ready"],
    intro: "Two exceptional homes. Created with a purpose. Designed for life.",
    highlights: hi([
      ["No HOA", "No homeowners association."],
      ["Pool-Ready Homesite", "Approximately 1.1 acres, ready for a pool."],
      ["First-Floor Living", "A first-floor primary suite and guest suite."],
      ["Gourmet Kitchen", "A gourmet kitchen with a walk-in pantry."],
      [
        "Three-Car Garage with Boat Bay",
        "A three-car garage, including one oversized 12 by 25 foot bay for your boat.",
      ],
      ["McMillan Design Plan", "A McMillan Design floor plan, or bring your own plan."],
      [
        "Wake Forest Location",
        "Minutes from Wegmans, Harris Teeter, and downtown Wake Forest shopping and dining.",
      ],
    ]),
    heroImage: `${root}/10-presale-7609-thompson-mill-road/01-hero.webp`,
    imageAlt: a7609[0],
    gallery: described("10-presale-7609-thompson-mill-road", a7609),
  },
  {
    slug: "203-red-cardinal-court",
    address: "203 Red Cardinal Court",
    city: "Youngsville, NC 27596",
    community: "East Woods of Patterson",
    lot: "Lot 84",
    status: "Completed",
    category: "completed",
    completed: "September 2024",
    bedrooms: "4",
    bathrooms: "4",
    squareFeet: "3,890",
    acreage: "0.67 acre",
    intro: "A completed Russin Homes residence in East Woods of Patterson, Youngsville.",
    metaDescription:
      "203 Red Cardinal Court, a 2024 Parade of Homes Bronze winner in East Woods of Patterson, Youngsville. 4 beds, 3,890 sq ft, exposed wood beams throughout.",
    description:
      "203 Red Cardinal Court was completed in September 2024 in East Woods of Patterson, Youngsville, and won a Bronze award at the 2024 Parade of Homes. It has 4 bedrooms, 4 baths, and about 3,890 square feet on 0.67 acre.\n\nExposed wood beams carry through the great room, dining area, and kitchen. A linear fireplace with built-in floating shelves anchors the living space, and the kitchen has an oversized island and a walk-in pantry. The primary bath has a frameless glass shower and a freestanding tub. An open staircase with a black metal railing leads upstairs, and the screened porch has a wood-plank ceiling and an outdoor fireplace.",
    highlights: hi([
      ["Exposed Wood Beams", "Exposed wood beams in the great room, dining area, and kitchen."],
      ["Linear Fireplace", "A linear fireplace with built-in floating shelves."],
      ["Gourmet Kitchen", "An oversized island and a walk-in pantry."],
      ["Primary Bath", "A frameless glass shower and a freestanding tub."],
      ["Screened Porch", "A wood-plank ceiling and an outdoor fireplace."],
      ["Open Staircase", "An open staircase with a black metal railing."],
      ["2024 Parade of Homes", "Bronze award."],
    ]),
    awards: [{ year: 2024, kind: "award", level: "Bronze" }],
    heroImage: `${root}/03-completed-203-red-cardinal-court/01-hero.webp`,
    imageAlt: "203 Red Cardinal Court, front exterior",
    gallery: gallery("03-completed-203-red-cardinal-court", "203 Red Cardinal Court", c203),
    videoUrl: "https://youtu.be/auB70R5hF1Y",
    videoTitle: "203 Red Cardinal Court video tour",
    videoPlacement: "walkthrough",
  },
  {
    slug: "303-black-swan-drive",
    address: "303 Black Swan Drive",
    city: "Youngsville, NC 27596",
    community: "East Woods of Patterson",
    lot: "Lot 77",
    status: "Completed",
    category: "completed",
    completed: "October 2023",
    bedrooms: "4",
    bathrooms: "4",
    squareFeet: "3,515",
    acreage: "0.51 acre",
    intro: "A completed Russin Homes residence in East Woods of Patterson, Youngsville.",
    metaDescription:
      "303 Black Swan Drive, a completed Russin Homes custom build in East Woods of Patterson, Youngsville. 4 beds, 4 baths, 3,515 sq ft, wood-beamed ceilings.",
    description:
      "303 Black Swan Drive was completed in October 2023 in East Woods of Patterson, Youngsville. It has 4 bedrooms, 4 baths, and about 3,515 square feet on 0.51 acre.\n\nOutside, white board-and-batten siding meets standing-seam metal accents, wood porch posts, and stone-faced front steps. Inside, light wide-plank floors run through the main level, and an arched hallway with wainscoting leads back to the family room.\n\nWood beams cross the family room's tray ceiling. The fireplace wall is finished in stone-look tile with a wood mantel, flanked by floating shelves on shiplap and built-in cabinets, and sliding glass doors open to the screened porch. The kitchen pairs white shaker cabinets with a shiplap island, a shiplap range hood, a pot filler, and a stained wood cabinet wall around the double wall ovens.\n\nThe primary bedroom has its own wood beam and a sliding barn door to the bath, where a freestanding tub sits against a shiplap wall. Upstairs, a bonus room has a bar with a beverage fridge, and a study has a vaulted ceiling.",
    highlights: hi([
      ["Wood Beams", "Wood beams in the family room and primary bedroom tray ceilings."],
      ["Fireplace Wall", "Stone-look tile, a wood mantel, and floating shelves on shiplap."],
      ["Kitchen", "A shiplap island, a shiplap range hood, a pot filler, and double wall ovens."],
      ["Primary Bath", "A freestanding tub against a shiplap wall."],
      ["Bonus Room", "An upstairs bonus room with a bar and a beverage fridge."],
      ["Study", "A study with a vaulted ceiling."],
      ["Screened Porch", "Sliding glass doors from the family room to the screened porch."],
      [
        "Modern Farmhouse Exterior",
        "Board-and-batten siding, metal roof accents, and wood porch posts.",
      ],
    ]),
    videoUrl: "https://youtu.be/Yfyz1T52S7s",
    videoTitle: "303 Black Swan Drive video tour",
    videoPlacement: "walkthrough",
    heroImage: `${root}/12-completed-303-black-swan-drive/01-hero.webp`,
    imageAlt: "303 Black Swan Drive, front exterior",
    gallery: gallery("12-completed-303-black-swan-drive", "303 Black Swan Drive", cBlackSwan),
  },
  {
    slug: "108-red-cardinal-court",
    address: "108 Red Cardinal Court",
    city: "Youngsville, NC 27596",
    community: "East Woods of Patterson",
    lot: "Lot 93",
    status: "Completed",
    category: "completed",
    completed: "July 2022",
    bedrooms: "4",
    bathrooms: "3",
    squareFeet: "3,150",
    acreage: "0.74 acre",
    intro: "A completed Russin Homes residence in East Woods of Patterson, Youngsville.",
    metaDescription:
      "108 Red Cardinal Court, a 2022 Parade of Homes Silver winner in East Woods of Patterson, Youngsville. 4 beds, 3,150 sq ft, vaulted wood-plank ceilings.",
    description:
      "108 Red Cardinal Court was completed in July 2022 in East Woods of Patterson, Youngsville, and won a Silver award at the 2022 Parade of Homes. It has 4 bedrooms, 3 baths, and about 3,150 square feet on 0.74 acre.\n\nA vaulted wood-plank ceiling with beams spans the kitchen and great room, and natural light fills the main living space. The contemporary kitchen is built around a large custom island, with a kitchen bar and a wine fridge. An open staircase with a metal railing leads upstairs, and the screened porch has a wood-plank ceiling.",
    highlights: hi([
      [
        "Vaulted, Beamed Ceiling",
        "A vaulted wood-plank ceiling with beams over the kitchen and great room.",
      ],
      ["Natural Light", "Natural light galore."],
      ["Contemporary Gourmet Kitchen", "A large custom island."],
      ["Kitchen Bar", "A kitchen bar with a wine fridge."],
      ["Screened Porch", "A screened porch with a wood-plank ceiling."],
      ["Open Staircase", "An open staircase with a metal railing."],
      ["2022 Parade of Homes", "Silver award."],
    ]),
    awards: [{ year: 2022, kind: "award", level: "Silver" }],
    heroImage: `${root}/04-completed-108-red-cardinal-court/01-hero.webp`,
    imageAlt: "108 Red Cardinal Court, front exterior",
    gallery: gallery("04-completed-108-red-cardinal-court", "108 Red Cardinal Court", c108),
    videoUrl: "https://youtu.be/OXzVzdkGsP8",
    videoTitle: "108 Red Cardinal Court video tour",
    videoPlacement: "walkthrough",
  },
  {
    slug: "6033-prescott-pond-drive",
    address: "6033 Prescott Pond Drive",
    city: "Wake Forest, NC 27587",
    community: "Prescott",
    lot: "Lot 15",
    status: "Completed",
    category: "completed",
    completed: "February 2022",
    bedrooms: "5",
    bathrooms: "4.5",
    squareFeet: "3,352",
    acreage: "0.97 acre, pond view",
    intro: "A completed Russin Homes residence in Prescott, Wake Forest.",
    metaDescription:
      "6033 Prescott Pond Drive, a completed Russin Homes custom build in Prescott, Wake Forest. 5 beds, 4.5 baths, 3,352 sq ft on a 0.97-acre pond view lot.",
    description:
      "6033 Prescott Pond Drive was completed in February 2022 in Prescott, Wake Forest. It has 5 bedrooms, 4.5 baths, and about 3,352 square feet on a 0.97-acre pond view lot.\n\nThe front porch has wood columns and brick steps. Inside, the foyer has wainscoting, a tray ceiling, and a sliding barn door, and the dining room has a coffered ceiling. Wide-plank wood floors run through the main level.\n\nThe kitchen is built around a navy island with a stainless farmhouse sink. White shaker cabinets with glass-front uppers run to the ceiling, with subway tile, a gas range under a stainless hood, and double wall ovens. A navy buffet wall with floating wood shelves sits by the breakfast area.\n\nThe family room fireplace is set in a shiplap surround with a wood mantel, built-in cabinets, and floating shelves. The primary bath has a tiled walk-in shower with a bench, a navy double vanity, and herringbone tile floors. Out back, the screened porch has a wood-plank ceiling.",
    highlights: hi([
      ["Pond View Lot", "About 0.97 acre with a pond view."],
      [
        "Kitchen",
        "A navy island with a stainless farmhouse sink, glass-front uppers, and double wall ovens.",
      ],
      ["Buffet Wall", "Navy cabinetry and floating wood shelves by the breakfast area."],
      ["Family Room Fireplace", "A shiplap surround, a wood mantel, and built-ins on both sides."],
      ["Coffered Dining Room", "A coffered ceiling in the dining room."],
      ["Foyer", "Wainscoting, a tray ceiling, and a sliding barn door."],
      ["Primary Bath", "A tiled walk-in shower with a bench and a navy double vanity."],
      ["Screened Porch", "A screened porch with a wood-plank ceiling."],
    ]),
    heroImage: `${root}/11-completed-6033-prescott-pond-drive/01-hero.webp`,
    imageAlt: "6033 Prescott Pond Drive, front exterior",
    gallery: gallery(
      "11-completed-6033-prescott-pond-drive",
      "6033 Prescott Pond Drive",
      cPrescottPond,
    ),
  },
  {
    slug: "6504-prescott-shore-drive",
    address: "6504 Prescott Shore Drive",
    community: "Prescott",
    lot: "Lot 18",
    status: "Completed",
    category: "completed",
    completed: "January 2022",
    bedrooms: "4",
    bathrooms: "4",
    squareFeet: "3,519",
    acreage: "0.97 acre",
    intro: "A completed Russin Homes residence in Prescott.",
    metaDescription:
      "6504 Prescott Shore Drive, a completed Russin Homes custom build in Prescott. 4 beds, 4 baths, 3,519 sq ft on 0.97 acre with exposed cedar beams.",
    description:
      "6504 Prescott Shore Drive is a completed Russin Homes custom build in Prescott, finished in January 2022. It has 4 bedrooms, 4 baths, and about 3,519 square feet on 0.97 acre.\n\nExposed cedar beams run through the great room and kitchen, and the great room fireplace is framed by built-in shelving. The kitchen has a farmhouse sink, and sliding doors open to the covered porch. The primary bedroom has a wood tray ceiling, and the primary bath has a freestanding tub and a glass shower. Wainscoting runs through the foyer and dining room.\n\nOutside, a screened porch and a covered deck give the home two outdoor living spaces.",
    highlights: hi([
      ["Exposed Cedar Beams", "Exposed cedar beams in the great room and kitchen."],
      ["Fireplace", "A fireplace with built-in shelving."],
      ["Covered Porch Access", "Sliding doors to the covered porch."],
      ["Farmhouse Sink", "A farmhouse sink."],
      ["Primary Suite", "A wood tray ceiling in the primary bedroom."],
      ["Primary Bath", "A freestanding tub and a glass shower."],
      ["Wainscoting", "Wainscoting in the foyer and dining room."],
      ["Outdoor Living", "A screened porch and a covered deck."],
    ]),
    heroImage: `${root}/05-completed-prescott-lot-18/01-hero.webp`,
    imageAlt: "6504 Prescott Shore Drive, front exterior",
    gallery: gallery("05-completed-prescott-lot-18", "6504 Prescott Shore Drive", cPrescott),
  },
  {
    slug: "east-woods-lot-57",
    community: "East Woods of Patterson",
    lot: "Lot 57",
    status: "Completed",
    category: "completed",
    intro: "A completed Russin Homes residence in East Woods of Patterson.",
    awards: [{ year: 2020, kind: "award", level: "Gold" }],
    gallery: [],
    published: false,
  },
];
export const opportunities = projects.filter(
  (p) => p.category === "available" || p.category === "presale",
);
// One source of truth for where a home's page lives, so every internal link agrees.
export const projectHref = (p: Project) =>
  `${p.category === "presale" ? "/opportunities" : "/portfolio"}/${p.slug}`;
// "7613 Thompson Mill Road, Wake Forest" style label for text links.
export const projectLinkLabel = (p: Project) => {
  const town = p.city?.split(",")[0];
  const name = p.address || p.planName || p.community;
  return town ? `${name}, ${town}` : name;
};
// A sold home stays on Opportunities, marked Closed, and also shows in the portfolio.
export const isClosed = (p: Project) => p.statusKey === "sold";
// Homes and homesites a buyer can still act on. Used for menus, forms, and "also available".
export const currentOpportunities = opportunities.filter(
  (p) => !isClosed(p) && p.published !== false,
);
export const portfolioProjects = projects.filter(
  (p) => (p.category === "completed" || isClosed(p)) && p.published !== false,
);
export const publishedProjects = projects.filter((p) => p.published !== false);
export const parades = [
  {
    id: "franklin" as const,
    name: "Franklin County Parade of Homes",
    // Source: franklincountyhba.com/parade-of-homes, accessed 2026-10-04.
    hours: "Open 12pm to 5pm each tour day." as string | undefined,
    admission: "Free admission, no ticket required.",
    weekends: [
      { label: "October 3 and 4", start: "2026-10-03", end: "2026-10-04" },
      { label: "October 10 and 11", start: "2026-10-10", end: "2026-10-11" },
      { label: "October 17 and 18", start: "2026-10-17", end: "2026-10-18" },
    ],
  },
  {
    id: "triangle" as const,
    name: "Triangle Parade of Homes",
    // Source: triangleparade.com/about-the-parade, accessed 2026-09-28.
    hours: "Open 12pm to 5pm each tour day." as string | undefined,
    admission: "Free admission, no ticket required.",
    weekends: [
      { label: "October 3 and 4", start: "2026-10-03", end: "2026-10-04" },
      { label: "October 9 through 11", start: "2026-10-09", end: "2026-10-11" },
      { label: "October 16 through 18", start: "2026-10-16", end: "2026-10-18" },
    ],
  },
] as const;
export type Testimonial = {
  attribution: string;
  pullQuote: string;
  quote: string;
};

export const testimonials = [
  {
    attribution: "Todd and Karen Hock",
    pullQuote:
      "He actually answers his phone, which, as anyone who has worked with contractors knows, is surprisingly rare!",
    quote: `The biggest thing that stood out about working with Russin Homes was how accessible, responsive, and genuinely helpful Jeremy was throughout the entire process. He actually answers his phone, which, as anyone who has worked with contractors knows, is surprisingly rare!\n\nEven on the day of closing, Jeremy came out personally just to turn a faucet in a different direction. That small gesture says a lot about the kind of builder he is and the level of care he has for his customers.\n\nWhen we wanted to take on some DIY projects ourselves, Jeremy was incredibly helpful in providing hardware recommendations and building-material information so we could do things the right way. He was always willing to share his knowledge and help us along the way.\n\nRussin Homes isn't just a great builder. They're backed by a great guy. Jeremy takes pride in his work, cares about his customers, and goes above and beyond even after the house is built.\n\nGREAT BUILDER. GREAT GUY. HIGHLY RECOMMENDED!`,
  },
  {
    attribution: "Sharon D.",
    pullQuote:
      "Because I was not living in the area during construction, I especially appreciated how proactive Jeremy was in keeping me informed.",
    quote: `Building a custom home is a significant investment, and choosing the right builder can make all the difference. From the very beginning, Jeremy Russin of Russin Homes exceeded my expectations.\n\nJeremy took the time to truly listen and understand my vision for my new home, and he brought that vision to life with exceptional quality and craftsmanship. What stood out just as much as the quality of the work, however, was his communication throughout the entire process. Because I was not living in the area during construction, I especially appreciated how proactive Jeremy was in keeping me informed. He consistently provided updates, pictures, and clear information about progress and next steps, which gave me confidence that my home was being built with the same care and attention to detail that I would have given it myself.\n\nBefore closing, Jeremy conducted a thorough walkthrough with me to identify and review any outstanding items. He also provided an incredibly detailed binder containing important information about the home, including manufacturers and specifications for the HVAC system and appliances, subcontractors by trade, and details on the cosmetic finishes, colors, stone, siding, and other selections. That level of organization and attention to detail was incredibly valuable and demonstrated how committed he was to delivering not just a beautiful home, but a complete and thoughtful building experience.\n\nEven after closing, Jeremy continued to stand behind his work. A few items identified during the final walkthrough needed attention after I moved in, and they were addressed quickly and professionally within just a couple of weeks.\n\nI could not be happier with my home or with the experience of working with Russin Homes. Jeremy combines quality craftsmanship, attention to detail, integrity, and exceptional communication in a way that is becoming increasingly difficult to find.\n\nIf you are looking for a custom home builder who will listen to your vision, communicate openly throughout the process, and take genuine pride in the quality of the finished product, I would highly recommend Russin Homes.`,
  },
  {
    attribution: "The Francis Family",
    pullQuote:
      "The craftsmanship and finishes throughout the home have been excellent, and we could tell that a lot of care went into the overall build.",
    quote:
      "We had a very positive experience building our home with Russin Homes. From the beginning, we really appreciated the quality, attention to detail, and the ability to make the home feel truly custom to us. The craftsmanship and finishes throughout the home have been excellent, and we could tell that a lot of care went into the overall build. The process was smooth, communication was good, and we always felt like the team wanted us to be happy with the final result. We are very satisfied with our home and would absolutely consider building with Russin Homes again. We would definitely recommend them to anyone looking for a high-quality, custom home and a builder who takes pride in their work.",
  },
  {
    attribution: "Ron & Pat C.",
    pullQuote:
      "We have been in our home close to 5 years and we have not encountered any major problems and we are still happy with our home design and workmanship.",
    quote:
      "We chose Russin Homes because they were a Custom Builder, we came with our own blueprints but Jeremy gave us a 2nd option that we both liked better. We liked Jeremy because he was open to suggestions of changes and he made them upon our request. We have been in our home close to 5 years and we have not encountered any major problems and we are still happy with our home design and workmanship. During the time our home was built it was the Pandemic, when materials and supplies were difficult to get. We would recommend Jeremy to anyone who has interest in buying a custom home or not.",
  },
  {
    attribution: "Maggie C.",
    pullQuote:
      "For anyone considering a custom home, especially if you're building from out of state, we would highly recommend Jeremy and Russin Homes.",
    quote: `We had a wonderful experience building our custom home with Jeremy Russin and Russin Homes in 2021-2022. Choosing the right builder was one of the most important decisions we made, especially since we were building our home largely from out of state before relocating. We wanted someone we could trust, who would communicate well, pay attention to the details, and ultimately bring our vision to life.\n\nJeremy made the process a great experience. Building a custom home involves a lot of decisions and moving parts, and doing so from a distance made having a reliable, responsive builder even more important. We appreciated working with someone who helped us navigate the process and made us feel confident in the decisions we were making, even when we couldn't be there in person.\n\nWhat stood out most was the overall accessibility that Jeremy and his team provided, and the finished product. Having never built a custom home before, we had tons of questions (and ideas!) along the way which were met with patience and encouragement. The process was positive from construction through closing, and we appreciated having a builder we felt comfortable working with throughout such a significant investment. We were also pleased with the support we received after moving in, which matters just as much as the building process itself.\n\nWe are very happy with our home and love having a home that reflects our family's needs and the things that were important to us to prioritize. Looking back, we are grateful we chose Russin Homes and would absolutely build with Jeremy again. For anyone considering a custom home, especially if you're building from out of state, we would highly recommend Jeremy and Russin Homes.`,
  },
  {
    attribution: "Joe J.",
    pullQuote:
      "Being a retired General contractor myself I could easily recognize the quality of this home.",
    quote: `My wife and I moved to Wake Forest back in 2021. We were fortunate to find and buy a custom built home by Russin Homes. Unlike many people that buy from a custom home builder the home we chose was fully completed at the time of purchase. Being a retired General contractor myself I could easily recognize the quality of this home. The attention to detail was over the top… from the conditioned crawl space, the brickwork on the foundation, the insulated garage doors, to the oversized crown moulding and beautiful tray ceilings. Jeremy has been a pleasure to work before and after the closing. Five years after the purchase he even went to bat for us and had some defective windows replaced by the manufacturer. Do NOT hesitate to buy from Jeremy at Russin Homes. His work is top shelf and he stands behind it!`,
  },
  {
    attribution: "Lyndsey M.",
    pullQuote:
      "Even after selling us his home he has been there for us to answer questions and is always responsive!",
    quote: `Jeremy is outstanding! Even after selling us his home he has been there for us to answer questions and is always responsive! We would definitely purchase from him again in the future.`,
  },
  {
    attribution: "Russin Homes Homeowners",
    pullQuote: "What has impressed us even more is the support you've provided after closing.",
    quote: `Looking back on our experience, what stands out most is that we didn't actually set out to find a specific builder. We found a house that we loved, and it just happened to be a Russin home. As we've spent time in the house over the years, we've come to appreciate more and more the quality, craftsmanship, and attention to detail that went into it.\n\nOne thing we really appreciated was how organized and thoughtful you were throughout the process. The binder you put together with surveys, plots, contractor information, and other important details has been an incredibly valuable resource. The extra materials you provided from the original build were another thoughtful touch that demonstrated a level of care we wouldn't have expected but have certainly appreciated.\n\nWhat has impressed us even more is the support you've provided after closing. We've stayed in touch over the years, and you've always been willing to answer questions, offer guidance, and connect us with trusted contractors when we've wanted to tackle additional projects. That ongoing support has meant a lot to us and speaks volumes about the pride you take in your work and your commitment to homeowners.\n\nWe're also proud that our home received a Silver Award during the 2022 Walk of Homes. Since then, we've continued to see many of the homes you've built throughout the neighborhood receive recognition during subsequent Walk of Homes events, which reinforces what we've experienced firsthand: your homes are consistently well-designed, well-built, and highly regarded.\n\nSeveral years later, we remain extremely satisfied with our home and continue to be impressed by its quality. We genuinely enjoy living here and still find ourselves appreciating the details and craftsmanship that make it feel special. We're grateful for the experience we've had and wouldn't hesitate to recommend you to anyone considering a Russin home.`,
  },
  {
    attribution: "Vickie Burrus, Vickie Burrus Interiors",
    pullQuote:
      "We would highly recommend Russin Homes to anyone looking for a builder who truly takes pride in delivering an exceptional finished product.",
    quote: `Working with Russin Homes was an absolute pleasure from beginning to end. As a staging and interior styling company, we truly appreciate the opportunity to collaborate with builders who take such pride in their work, and Jeremy of Russin Homes exceeded every expectation. His professionalism, attention to detail, communication, and genuine dedication to creating beautiful homes made our experience exceptional.\n\nWe thoroughly enjoyed the opportunity to stage his Parade of Homes property. The home was an absolute pleasure to work in, and it was evident throughout the process how much thought, care, and craftsmanship went into bringing it to life.\n\nWe are grateful to have had the opportunity to work alongside Jeremy and look forward to many more collaborations, beautiful homes, and future listings together. We would highly recommend Russin Homes to anyone looking for a builder who truly takes pride in delivering an exceptional finished product.`,
  },
] as const satisfies readonly Testimonial[];
export const HOME_HERO_WORDS = ["Experience", "Personal", "Homebuilding"] as const;
export const assets = {
  logo: `${root}/branding/russin-homes-primary-option-a.svg`,
  headerLogo: `${root}/branding/russin-homes-header-option-d.svg`,
  hero: `${root}/01-available-205-red-cardinal-court/01-hero.webp`,
  exteriorOne: `${root}/03-completed-203-red-cardinal-court/01-hero.webp`,
  exteriorTwo: `${root}/04-completed-108-red-cardinal-court/01-hero.webp`,
  exteriorThree: `${root}/05-completed-prescott-lot-18/01-hero.webp`,
  detailTwo: `${root}/04-completed-108-red-cardinal-court/06-gallery.webp`,
  detailThree: `${root}/05-completed-prescott-lot-18/06-gallery.webp`,
  interiorOne: `${root}/03-completed-203-red-cardinal-court/08-gallery.webp`,
  aboutPortrait: "/images/russin-homes/jeremy-and-patty-russin.jpg",
} as const;
const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
export type LocationFaq = { q: string; a: string };
export type Location = {
  name: string;
  eyebrow: string;
  title: string;
  copy: string;
  detail: string;
  body: readonly string[];
  image: string;
  seoTitle?: string;
  seoDescription?: string;
  storyHeading?: string;
  faq?: readonly LocationFaq[];
};
export const locations: Record<"youngsville" | "wake-forest" | "raleigh", Location> = {
  youngsville: {
    name: "Youngsville",
    eyebrow: "Franklin County",
    seoTitle: "Custom Home Builder in Youngsville, NC | Russin Homes",
    seoDescription:
      "Custom home builder in Youngsville, NC. Move-in ready homes in Silverleaf, presale homesites in Hidden Lake, and completed homes in East Woods of Patterson.",
    title: "Custom home builder in Youngsville, NC.",
    copy: "Move-in ready homes in Silverleaf, waterfront presale homesites in Hidden Lake, and completed homes in East Woods of Patterson. Jeremy Russin is directly involved in every one.",
    storyHeading: "Building in Youngsville right now.",
    detail:
      "Russin Homes builds custom homes in Youngsville, in Franklin County, North Carolina. Right now there are two move-in ready homes on Dovefield Lane in Silverleaf, offered at $965,000 and $1,025,000, and two presale homesites in Hidden Lake, a gated community on a private 75-acre lake, with current plans from $1,750,000.",
    body: [
      "Silverleaf is an established Youngsville neighborhood, and it's where Russin Homes built both of its 2026 Parade of Homes entries, side by side on Dovefield Lane. Sitting Pretty at 1123 Dovefield Lane won Bronze at the 2026 Parade of Homes. It has 4 bedrooms, 4.5 baths, and 3,352 square feet on about 0.92 acre, offered at $965,000. For-Evergreen at 1121 Dovefield Lane has a first-floor primary suite, a dedicated office, and a bonus room with a bar, with 4 bedrooms, 4 baths, and 3,515 square feet, offered at $1,025,000. Both are finished and ready to tour.",
      "In Hidden Lake, a gated community built around a private 75-acre lake, Russin Homes has two presale homesites: Homesite 22 at 315 Hidden Lake Drive, about 3.21 acres with a water view, and Homesite 75 at 163 Forest Bridge Road, about 1.36 acres on the water. Construction has not started on either, so you can talk through the plan with Jeremy before anything is built.",
      "In East Woods of Patterson, completed Russin Homes residences include 108, 203, and 205 Red Cardinal Court and 303 Black Swan Drive. 205 Red Cardinal Court won Silver and Best Kitchen at the 2025 Parade of Homes and closed in November 2026.",
      "Youngsville is in Franklin County, just north of Wake Forest. Russin Homes is a member of the Franklin County Home Builders Association and has been recognized at the Parade of Homes in 2020, 2022, 2024, 2025, and 2026.",
    ],
    faq: [
      {
        q: "Who builds custom homes in Youngsville, NC?",
        a: "Russin Homes builds custom homes in Youngsville, with homes in Silverleaf, East Woods of Patterson, and Hidden Lake. Owner Jeremy Russin has built in the Triangle since 2004, holds NC General Contractor License #80218, and is directly involved in every home.",
      },
      {
        q: "Are there move-in ready new construction homes in Youngsville?",
        a: "Yes. Russin Homes has two finished homes on Dovefield Lane in Silverleaf: 1123 Dovefield Lane, offered at $965,000, and 1121 Dovefield Lane, offered at $1,025,000. Both are available for private tours with Jeremy.",
      },
      {
        q: "Can I build a waterfront home in Youngsville?",
        a: "Yes. In Hidden Lake, Russin Homes has Homesite 75 at 163 Forest Bridge Road, about 1.36 acres on the water, and Homesite 22 at 315 Hidden Lake Drive, about 3.21 acres with a water view. Current presale plans start at $1,750,000, subject to change based on specifications and finished square footage.",
      },
      {
        q: "How long does it take to build a custom home in Youngsville?",
        a: "A new Russin Homes build typically takes 6 to 12 months once construction starts, depending on the size of the floor plan.",
      },
      {
        q: "Does Russin Homes build in Franklin County?",
        a: "Yes. Youngsville is in Franklin County, and Russin Homes is a member of the Franklin County Home Builders Association. Its 2026 Franklin County Parade of Homes entry was For-Evergreen at 1121 Dovefield Lane.",
      },
      {
        q: "Can I tour a finished Russin home in Youngsville?",
        a: "Yes. Request a private tour and Jeremy will walk you through a finished home himself, without the crowd of an open house.",
      },
      {
        q: "What is there to do in Youngsville?",
        a: "Downtown Youngsville has a deli, an ice cream shop, coffee, a brewery and live music within a short walk. Luddy Park is about 2 minutes away, Hill Ridge Farms is about 4, and Joyner Park in Wake Forest is about 8.",
      },
      {
        q: "How long is the commute from Youngsville to Raleigh?",
        a: "Downtown Raleigh is about 38 minutes from downtown Youngsville with clear roads. Leaving at 7:30 on a weekday morning, Google Maps shows 35 minutes to 1 hour 25.",
      },
      {
        q: "What schools serve Youngsville homes?",
        a: "It depends on the address. Hidden Lake listings show Franklin County schools, and the Silverleaf listings on Dovefield Lane show Granville County schools. Confirm the assignment with the district.",
      },
    ],
    image: bySlug("203-red-cardinal-court").heroImage!,
  },
  "wake-forest": {
    name: "Wake Forest",
    eyebrow: "Wake and Franklin counties",
    seoTitle: "Custom Home Builder in Wake Forest, NC | Russin Homes",
    seoDescription:
      "Custom home builder in Wake Forest, NC. Two presale homesites on Thompson Mill Road, about 1.1 acres each with no HOA, plus completed homes in Prescott.",
    title: "Custom home builder in Wake Forest, NC.",
    copy: "New custom homes on about an acre with no HOA, with Jeremy Russin directly involved in every home.",
    storyHeading: "Building in Wake Forest right now.",
    detail:
      "Russin Homes is a custom home builder serving Wake Forest, North Carolina. Two presale homesites on Thompson Mill Road are available now, each about 1.1 acres, pool-ready, with no HOA and current plans from $1,300,000. Completed Russin Homes residences in Prescott show the work nearby.",
    body: [
      "Russin Homes has two presale homesites on Thompson Mill Road in Wake Forest, Lot 1 and Lot 2. Each is about 1.1 acres, pool-ready, with no HOA. The Willowbrook at 7613 Thompson Mill Road and The Ashford at 7609 Thompson Mill Road both start from a McMillan Design floor plan, with current plans from $1,300,000, and you are welcome to bring your own plan instead.",
      "The Willowbrook puts the primary suite, a study, and a guest suite on the first floor, with a walk-in pantry and scullery off the kitchen. The Ashford adds a three-car garage with one oversized 12 by 25 foot bay for a boat.",
      'Russin Homes builds in Wake Forest the same way it builds everywhere: Jeremy Russin is directly involved in every home. One Wake Forest homeowner, a retired general contractor, wrote in his review: "Being a retired General contractor myself I could easily recognize the quality of this home."',
      "In Prescott, 6033 Prescott Pond Drive was finished in February 2022. It has 5 bedrooms, 4.5 baths, and about 3,352 square feet on a 0.97-acre lot with a pond view, with a coffered dining room ceiling, wide-plank wood floors, and a screened porch.",
      "Because both Thompson Mill homesites are presales, construction has not started, and you can talk through the plan with Jeremy before anything is built. A new Russin Homes build typically takes 6 to 12 months once construction starts, depending on the size of the floor plan. Want to see the finish quality first? Jeremy can walk you through a finished Russin home nearby in Youngsville.",
    ],
    faq: [
      {
        q: "Who builds custom homes in Wake Forest, NC?",
        a: "Russin Homes builds custom homes in Wake Forest, with completed homes in Prescott and two presale homesites on Thompson Mill Road. Owner Jeremy Russin has built in the Triangle since 2004 and is directly involved in every home.",
      },
      {
        q: "Can I build a new home on acreage in Wake Forest with no HOA?",
        a: "Yes. Russin Homes has two presale homesites on Thompson Mill Road, each about 1.1 acres, pool-ready, with no HOA.",
      },
      {
        q: "How much does a new Russin Homes custom home in Wake Forest cost?",
        a: "Current plans on Thompson Mill Road start at $1,300,000. Pricing is subject to change based on specifications and finished square footage.",
      },
      {
        q: "Can I bring my own floor plan?",
        a: "Yes. Both Thompson Mill homesites start from a McMillan Design floor plan, and you are welcome to bring your own plan instead.",
      },
      {
        q: "How long does it take to build?",
        a: "A new Russin Homes build typically takes 6 to 12 months once construction starts, depending on the size of the floor plan.",
      },
      {
        q: "Can I build in Wake Forest if I live out of state?",
        a: "Yes. Russin Homes has built for families who lived out of state during construction. Jeremy keeps buyers informed with regular updates, photos, and clear next steps.",
      },
      {
        q: "What is there to do in Wake Forest?",
        a: "Downtown White Street has coffee, tapas, a brewery and a piano bar, with a farmers market on Saturdays all year. Joyner Park and the Wake Forest Reservoir trails are each about 6 minutes from downtown or less.",
      },
      {
        q: "How long is the commute from Wake Forest to Raleigh?",
        a: "Downtown Raleigh is about 34 minutes from downtown Wake Forest with clear roads. Leaving at 7:30 on a weekday morning, Google Maps shows 30 minutes to 1 hour 20.",
      },
      {
        q: "What schools serve Thompson Mill Road?",
        a: "The current listing for 7613 Thompson Mill Road shows Forest Pines Elementary, Wake Forest Middle and Wake Forest High, all in Wake County. Assignments can change, so look up the address with the district.",
      },
    ],
    image: bySlug("6504-prescott-shore-drive").heroImage!,
  },
  raleigh: {
    name: "Raleigh",
    eyebrow: "Wake County",
    seoTitle: "Build on Your Lot in Raleigh, NC | Custom Home Builder | Russin Homes",
    seoDescription:
      "Own a lot in Raleigh? Russin Homes builds custom homes on your homesite, from your plan or a McMillan Design plan. Licensed NC builder since 2004.",
    title: "Build a custom home on your lot in Raleigh.",
    storyHeading: "Start with the homesite.",
    copy: "Russin Homes considers Raleigh projects where the homesite, goals, and timing align.",
    detail:
      "No Raleigh inventory is currently advertised. Start with a conversation about your site and plans.",
    body: [
      "Russin Homes has been building new homes across the Triangle since 2004, and Raleigh is part of that footprint. No Raleigh inventory is advertised right now, so a Raleigh build usually starts with a homesite you own or a lot you are considering.",
      "Bring the address, your goals, and your timing. Jeremy can talk through whether the site fits, what a custom plan could look like, and how a build would be scheduled. You can start from your own plan or from one of the McMillan Design plans Russin Homes uses on current presales.",
      "Russin Homes is a licensed North Carolina general contractor, License #80218, with Parade of Homes recognition across five separate years.",
    ],
    faq: [
      {
        q: "Does Russin Homes build on a lot I already own in Raleigh?",
        a: "Yes, where the homesite, goals and timing align. Bring the address and Jeremy can talk through whether the site fits and what a custom plan could look like.",
      },
      {
        q: "What should I check before buying a lot in Raleigh?",
        a: "Look up the school assignment for the exact address, and drive to work from the lot at the hour you would really leave. Then bring the address to Jeremy before you commit to a plan.",
      },
      {
        q: "How long is the commute from Raleigh to Research Triangle Park?",
        a: "From the State Capitol, Research Triangle Park is about 24 minutes with clear roads. Leaving at 7:30 on a weekday morning, Google Maps shows 24 to 40 minutes.",
      },
      {
        q: "How long does it take to build?",
        a: "A new Russin Homes build typically takes 6 to 12 months once construction starts, depending on the size of the floor plan.",
      },
    ],
    image: bySlug("108-red-cardinal-court").heroImage!,
  },
};
// The page that shows what it is like to live near a home that is still available.
// Closed and completed homes return undefined.
export const livingLink = (p: Project) => {
  if (isClosed(p) || p.category === "completed") return undefined;
  if (p.community === "Hidden Lake")
    return { name: "Hidden Lake", href: "/communities/hidden-lake#living-here" };
  const town = p.city?.split(",")[0];
  const entry = Object.entries(locations).find(([, location]) => location.name === town);
  return entry && { name: entry[1].name, href: `/locations/${entry[0]}#living-here` };
};
export const routes = [
  "/",
  "/portfolio",
  "/opportunities",
  "/parade-of-homes",
  "/about",
  "/contact",
  "/locations/youngsville",
  "/locations/wake-forest",
  "/locations/raleigh",
  "/communities/hidden-lake",
  "/build-updates",
  // /private-tour is noindex, so it stays out of the sitemap.
  ...publishedProjects.map(
    (p) => `${p.category === "presale" ? "/opportunities" : "/portfolio"}/${p.slug}`,
  ),
];
