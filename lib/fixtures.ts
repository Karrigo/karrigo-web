/**
 * Sample kitchens, kept for the photo credits page. Nothing here is shown as a
 * real listing. Money is kobo.
 */

export type PhotoCredit = {
  artist: string;
  license: string;
  source: string;
};

export type Kitchen = {
  slug: string;
  image: string;
  /** Absent while we are still chasing the source for a replaced photo. */
  credit?: PhotoCredit;
  name: string;
  cuisine: string;
  area: string;
  emoji: string;
  distanceKm: number;
  etaMinutes: [number, number];
  deliveryFeeKobo: number;
  closedUntil?: string;
  /** A short opening-hours notice shown on the kitchen's card — the kitchen
   *  is still browsable, just not taking orders yet today. */
  opensAt?: string;
  /** The filter chip this kitchen sits under on /kitchens. */
  category: string;
  /** Checkout is blocked below this, with the shortfall shown. */
  minOrderKobo: number;
  menu: Dish[];
};

export type Dish = {
  id: string;
  name: string;
  description: string;
  priceKobo: number;
  soldOut?: boolean;
};

export const kitchens: Kitchen[] = [
  {
    slug: "terkimbis-kitchen",
    image: "/food/poundo.jpg",
    // TODO: credit unknown for poundo.jpg — add artist, licence and source before launch.
    name: "Terkimbi's Kitchen",
    cuisine: "Swallow & soups",
    area: "Wurukum",
    emoji: "🍲",
    distanceKm: 0.8,
    etaMinutes: [20, 30],
    deliveryFeeKobo: 0,
    category: "Swallow",
    minOrderKobo: 150000,
    menu: [
      { id: "pounded-yam-egusi", name: "Pounded yam & egusi", description: "With assorted meat", priceKobo: 280000, },
      { id: "amala-ewedu", name: "Amala & ewedu", description: "Gbegiri and stew on the side", priceKobo: 240000, },
      { id: "semo-okra", name: "Semo & okra soup", description: "With fresh fish", priceKobo: 260000, },
      { id: "goat-pepper-soup", name: "Goat meat pepper soup", description: "Hot, one bowl", priceKobo: 300000, },
      { id: "zobo", name: "Zobo", description: "Chilled, 50cl", priceKobo: 50000, },
    ],
  },
  {
    slug: "sewuese-rice-spot",
    image: "/food/jollof-chicken.jpg",
    // TODO: credit unknown for jollof-chicken.jpg — add artist, licence and source before launch.
    name: "Sewuese Rice Spot",
    cuisine: "Jollof & chicken",
    area: "North Bank",
    emoji: "🍛",
    distanceKm: 1.4,
    etaMinutes: [25, 35],
    deliveryFeeKobo: 50000,
    category: "Rice",
    minOrderKobo: 150000,
    menu: [
      { id: "jollof-chicken", name: "Jollof rice & chicken", description: "Party-style, with plantain", priceKobo: 250000, },
      { id: "fried-rice-turkey", name: "Fried rice & turkey", description: "With coleslaw", priceKobo: 320000, },
      { id: "ofada-ayamase", name: "Ofada rice & ayamase", description: "Green pepper sauce", priceKobo: 270000, },
      { id: "extra-plantain", name: "Extra plantain", description: "Dodo, one portion", priceKobo: 60000, },
      { id: "chapman", name: "Chapman", description: "Chilled, 50cl", priceKobo: 80000, },
    ],
  },
  {
    slug: "benue-grills",
    image: "/food/barbeque.jpg",
    // TODO: credit unknown for barbeque.jpg — add artist, licence and source before launch.
    name: "Benue Grills",
    cuisine: "Grills & barbecue",
    area: "Judges Quarters",
    emoji: "🍖",
    distanceKm: 2.6,
    etaMinutes: [35, 45],
    deliveryFeeKobo: 80000,
    category: "Grills",
    minOrderKobo: 200000,
    menu: [
      { id: "grilled-chicken-half", name: "Grilled chicken (half)", description: "Peppered, with chips", priceKobo: 450000, },
      { id: "bbq-fish", name: "Barbecue fish", description: "Whole catfish, spicy sauce", priceKobo: 600000, },
      { id: "beef-skewers", name: "Beef skewers", description: "Four sticks", priceKobo: 280000, },
      { id: "roasted-yam", name: "Roasted yam", description: "With palm oil sauce", priceKobo: 150000, },
      { id: "malt", name: "Chilled malt", description: "33cl can", priceKobo: 70000, },
    ],
  },
  {
    slug: "modern-market-suya",
    image: "/food/meat.jpg",
    // TODO: credit unknown for meat.jpg — add artist, licence and source before launch.
    name: "Modern Market Suya",
    cuisine: "Suya & grills",
    area: "Modern Market",
    emoji: "🍢",
    distanceKm: 3.1,
    etaMinutes: [30, 40],
    deliveryFeeKobo: 90000,
    opensAt: "Opens 6pm",
    category: "Suya",
    minOrderKobo: 150000,
    menu: [
      { id: "beef-suya", name: "Beef suya", description: "Wrapped, with onions and yaji", priceKobo: 200000, },
      { id: "ram-suya", name: "Ram suya", description: "Wrapped, extra yaji", priceKobo: 250000, },
      { id: "kilishi", name: "Kilishi", description: "100g pack", priceKobo: 180000, },
      { id: "chicken-suya", name: "Chicken suya", description: "Half bird", priceKobo: 350000, },
      { id: "kunu", name: "Kunu", description: "Chilled, 50cl", priceKobo: 50000, },
    ],
  },
  {
    slug: "ankpa-bukka",
    image: "/food/egusi.jpg",
    // TODO: credit unknown for egusi.jpg — add artist, licence and source before launch.
    name: "Ankpa Bukka",
    cuisine: "Local dishes",
    area: "Ankpa Ward",
    emoji: "🍗",
    distanceKm: 3.6,
    etaMinutes: [35, 45],
    deliveryFeeKobo: 90000,
    category: "Swallow",
    minOrderKobo: 150000,
    menu: [
      { id: "egusi-eba", name: "Eba & egusi", description: "With goat meat", priceKobo: 230000, },
      { id: "vegetable-soup", name: "Pounded yam & vegetable soup", description: "Ugu and waterleaf", priceKobo: 260000, },
      { id: "ofe-onugbu", name: "Fufu & bitterleaf soup", description: "With stockfish", priceKobo: 250000, soldOut: true, },
      { id: "moi-moi", name: "Moi moi", description: "Two wraps", priceKobo: 80000, },
    ],
  },
  {
    slug: "aondona-breakfast",
    image: "/food/aondona-breakfast.jpg",
    credit: {
      artist: "Ceentia",
      license: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:Bean_cake_(Akara).jpg",
    },
    name: "Aondona Breakfast",
    cuisine: "Pap, akara & tea",
    area: "High Level",
    emoji: "🥣",
    distanceKm: 1.9,
    etaMinutes: [20, 30],
    deliveryFeeKobo: 50000,
    closedUntil: "Opens 6:30am tomorrow",
    category: "Breakfast",
    minOrderKobo: 100000,
    menu: [
      { id: "akara-pap", name: "Akara & pap", description: "Six akara, one cup", priceKobo: 120000, },
      { id: "bread-egg", name: "Bread & fried egg", description: "With sweet tea", priceKobo: 110000, },
      { id: "tea", name: "Hot tea", description: "Milo or Lipton", priceKobo: 40000, },
    ],
  },
];

export function findKitchen(slug: string): Kitchen | undefined {
  return kitchens.find((kitchen) => kitchen.slug === slug);
}

/** The cheapest main — drinks and sides under ₦1,000 would make every
 *  kitchen look like it starts at ₦500. */
export function fromPriceKobo(kitchen: Kitchen): number {
  const mains = kitchen.menu.filter((dish) => dish.priceKobo > 100000);
  return Math.min(...(mains.length ? mains : kitchen.menu).map((d) => d.priceKobo));
}

export const areasComingNext = [
  "Gyado Villa",
  "Achusa",
  "Logo 1",
  "Gboko — being asked for a lot",
];
