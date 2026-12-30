export type ProductCategory = "Flora" | "Vessels";

export interface ProductVariant {
  label: string;
  priceDelta: number;
}

export interface BotanicalProduct {
  id: string;
  number: string;
  name: string;
  latin: string;
  category: ProductCategory;
  price: number;
  height: string;
  light: string;
  water: string;
  vessel: string;
  availability: string;
  aspect: string;
  offsetClass: string;
  image: string;
  imageAlt: string;
  description: string;
  variants: ProductVariant[];
}

export interface JournalEntry {
  id: string;
  number: string;
  issue: string;
  title: string;
  readTime: string;
  date: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  body: string[];
  closingNote: string;
}

export const EASE_ORGANIC: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const HERO_IMAGE = "/src/assets/images/hero_olive_plaster_1798625944453.jpg";
export const PHILOSOPHY_IMAGE = "/src/assets/images/philosophy_shadow_study_1798625946657.jpg";

export const COLLECTION: BotanicalProduct[] = [
  {
    id: "olive-tree",
    number: "01",
    name: "Olive Tree",
    latin: "Olea europaea",
    category: "Flora",
    price: 165,
    height: "95 – 115 cm",
    light: "Bright, direct southern light",
    water: "Allow top 5 cm of soil to dry",
    vessel: "Hand-thrown chalk stoneware cylinder",
    availability: "In stock · Acclimated 21 days",
    aspect: "aspect-[3/4]",
    offsetClass: "lg:mt-0",
    image: "/src/assets/images/product_olive_tree_1798625944061.jpg",
    imageAlt:
      "Slender indoor olive tree in a matte off-white stoneware pot on a travertine plinth against warm plaster",
    description:
      "Silver-green foliage shaped over four seasons in coastal light. Chosen for its sculptural trunk movement and quiet, architectural silhouette indoors.",
    variants: [
      { label: "Standard · 95 cm", priceDelta: 0 },
      { label: "Mature · 125 cm", priceDelta: 60 },
    ],
  },
  {
    id: "ficus-audrey",
    number: "02",
    name: "Ficus Audrey",
    latin: "Ficus benghalensis",
    category: "Flora",
    price: 130,
    height: "80 – 95 cm",
    light: "Filtered, indirect morning sun",
    water: "Weekly deep soak; mist softly",
    vessel: "Raw matte terracotta cylinder",
    availability: "In stock · Ready for placement",
    aspect: "aspect-[3/4]",
    offsetClass: "lg:mt-16",
    image: "/src/assets/images/product_ficus_audrey_1798625944624.jpg",
    imageAlt:
      "Ficus Audrey tree with velvety sage-emerald leaves in a raw terracotta clay pot beside warm cream plaster",
    description:
      "Velvety emerald leaves traced with pale celadon veins. A calmer, more forgiving cousin to the fiddle leaf, thriving in still corners near sunlit plaster.",
    variants: [
      { label: "80 cm · Terracotta", priceDelta: 0 },
      { label: "105 cm · Tall Clay", priceDelta: 45 },
    ],
  },
  {
    id: "raw-clay-vessel",
    number: "03",
    name: "Raw Clay Vessel",
    latin: "Kiln-fired unglazed terracotta",
    category: "Vessels",
    price: 85,
    height: "24 cm × 21 cm",
    light: "Develops natural mineral patina",
    water: "Breathable porous walls for root health",
    vessel: "Includes matching wheel-thrown saucer",
    availability: "Small batch · 6 remaining",
    aspect: "aspect-[3/4]",
    offsetClass: "lg:mt-6",
    image: "/src/assets/images/product_raw_clay_vessel_1798625945007.jpg",
    imageAlt:
      "Hand-thrown unglazed terracotta planter vessel with matching saucer and dried olive twig on pale travertine",
    description:
      "Thrown in small batches using iron-rich Mediterranean clay. Left unglazed so moisture evaporates gently through the walls, keeping soil aerated and cool.",
    variants: [
      { label: "Small · 18 cm", priceDelta: -20 },
      { label: "Medium · 24 cm", priceDelta: 0 },
      { label: "Large · 30 cm", priceDelta: 35 },
    ],
  },
  {
    id: "moss-kokedama",
    number: "04",
    name: "Moss Kokedama",
    latin: "Hypnum curvifolium & fern",
    category: "Flora",
    price: 72,
    height: "22 – 28 cm",
    light: "Soft, dappled northern shade",
    water: "Submerge root sphere every 8–10 days",
    vessel: "Bound in raw linen twine on basalt slab",
    availability: "Made to order · Ships in 3 days",
    aspect: "aspect-[3/4]",
    offsetClass: "lg:-mt-6",
    image: "/src/assets/images/product_moss_kokedama_1798625945122.jpg",
    imageAlt:
      "Living woodland moss kokedama bound with natural linen twine sprouting delicate ferns on a honed basalt slab",
    description:
      "Living woodland moss wrapped around volcanic soil and slow-release humus, resting effortlessly on brushed basalt stone or suspended by waxed hemp.",
    variants: [
      { label: "With Basalt Slab", priceDelta: 0 },
      { label: "Hanging Linen Cord", priceDelta: -12 },
    ],
  },
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "winter-light",
    number: "01",
    issue: "Autumn / Winter",
    title: "Notes on dormancy and low winter light",
    readTime: "4 min read",
    date: "November 2026",
    image: PHILOSOPHY_IMAGE,
    imageAlt:
      "Delicate shadows of olive branches cast across a warm limewash plaster wall beside terracotta",
    excerpt:
      "When daylight shortens, indoor flora enters a quiet pause. Resisting the urge to overwater is often the truest form of care.",
    body: [
      "Between November and February, photosynthesis slows to a gentle murmur. Soil that dried in five days during July may remain cool and damp for three weeks in December.",
      "Before reaching for the watering can, press a finger deep into the potting medium or lift the terracotta vessel to gauge its weight. Dry air from indoor heating calls for soft misting on foliage rather than saturated roots.",
      "Rotate each specimen a quarter-turn every Sunday morning so stems lean evenly toward pale winter windows. Let stillness do the rest.",
    ],
    closingNote: "Recorded in the shade house, late afternoon.",
  },
  {
    id: "porosity-of-clay",
    number: "02",
    issue: "Material Study",
    title: "The quiet porosity of unglazed clay",
    readTime: "3 min read",
    date: "October 2026",
    image: "/src/assets/images/product_raw_clay_vessel_1798625945007.jpg",
    imageAlt: "Unglazed wheel-thrown terracotta vessel with organic mineral patina",
    excerpt:
      "Why living roots breathe better inside raw, mineral-rich earthenware that gathers character alongside the room.",
    body: [
      "Unlike sealed plastics or thick vitrified glazes, low-fired terracotta remains microscopically open. Moisture migrates outward through the clay body, drawing fresh oxygen down into the root zone.",
      "Over months of watering, natural calcium and mineral salts bloom gently across the exterior surface—an honest patina that records the seasons shared between plant, water, and vessel.",
      "When repotting, soak a fresh clay cylinder in cool water for twenty minutes so the dry walls do not pull immediate moisture away from tender root hairs.",
    ],
    closingNote: "Kiln firing notes, 1040°C oxidation.",
  },
  {
    id: "mineral-soil",
    number: "03",
    issue: "Studio Craft",
    title: "Building a peat-free mineral substrate",
    readTime: "3 min read",
    date: "September 2026",
    image: "/src/assets/images/product_moss_kokedama_1798625945122.jpg",
    imageAlt: "Moss kokedama resting on dark basalt stone",
    excerpt:
      "Our hand-blended balance of volcanic pumice, aged pine bark, and living humus designed for calm, unhurried roots.",
    body: [
      "Most potted plants struggle not from a lack of water, but from a lack of air around their roots. Conventional peat mixes compact quickly and turn hydrophobic once dry.",
      "In the studio we combine three parts coarse volcanic pumice, two parts composted pine bark, and one part sifted worm castings. The structure drains cleanly in seconds while holding gentle pockets of humidity.",
      "Healthy soil smells faintly of rain and forest floor—never sour, never dense.",
    ],
    closingNote: "Mixed weekly in small studio batches.",
  },
];

export const MARQUEE_PHRASES = [
  "Hand-thrown terracotta",
  "Rare indoor flora",
  "Sustainable soil",
  "Mindful living",
];
