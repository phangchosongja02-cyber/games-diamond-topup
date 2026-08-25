/** NOVA Worldline: configuration drives game identity, routes, discovery, and provider readiness without frontend supplier logic. */
export type GameProduct = {
  title: string;
  total: string;
  price: string;
  category: string;
  badge?: string;
  note: string;
};

export type NovaGame = {
  slug: string;
  name: string;
  title: string;
  genre: string;
  platform: string;
  currency: string;
  accent: string;
  accentSoft: string;
  hero: string;
  kicker: string;
  description: string;
  about: string;
  playerFields: string[];
  regions: string[];
  active: boolean;
  status: string;
  products: GameProduct[];
};

export const GAME_REGISTRY: NovaGame[] = [
  {
    slug: "mobile-legends",
    name: "Mobile Legends",
    title: "Mobile Legends: Bang Bang",
    genre: "MOBA",
    platform: "Mobile",
    currency: "Diamonds & Passes",
    accent: "#45c8ff",
    accentSoft: "#0e3151",
    hero: "/manus-storage/nova-universe-mlbb_215cbe24.png",
    kicker: "Enter the arena",
    description: "Explore diamond packs, passes, and a Player ID checkout journey built around account confirmation.",
    about: "A competitive mobile MOBA experience with a player-identifier flow for eligible digital credit products.",
    playerFields: ["Player ID", "Zone ID"],
    regions: ["India", "Provider-supported regions"],
    active: true,
    status: "ACTIVE PROVIDER ROUTE",
    products: [
      { title: "156 + 16", total: "172 total diamonds", price: "₹239", category: "Diamonds", badge: "Popular", note: "Balanced account credit" },
      { title: "Weekly Pass", total: "Daily diamond rewards", price: "₹149", category: "Passes", badge: "Featured", note: "Pass eligibility applies" },
      { title: "625 + 81", total: "706 total diamonds", price: "₹899", category: "Diamonds", badge: "Best value", note: "Higher-volume top-up" },
      { title: "Twilight Pass", total: "Premium pass benefits", price: "₹749", category: "Passes", note: "Available by supplier catalog" },
    ],
  },
  {
    slug: "valorant",
    name: "VALORANT",
    title: "VALORANT",
    genre: "Tactical Shooter",
    platform: "PC / supported platforms",
    currency: "VP",
    accent: "#ff5764",
    accentSoft: "#46161d",
    hero: "/manus-storage/nova-universe-valorant_97df4297.png",
    kicker: "Precision is everything",
    description: "A tactical game environment for VP and eligible product discovery when a provider route is activated.",
    about: "A precise, tactical game environment configured separately from the NOVA commerce shell.",
    playerFields: ["Provider-defined account field", "Eligible region"],
    regions: ["Available when provider support is confirmed"],
    active: false,
    status: "ROUTE IN REVIEW",
    products: [
      { title: "VP catalog", total: "Provider-defined products", price: "—", category: "VP", note: "Activation is pending provider support" },
    ],
  },
  {
    slug: "genshin-impact",
    name: "Genshin Impact",
    title: "Genshin Impact",
    genre: "Fantasy Adventure",
    platform: "Mobile / PC / supported platforms",
    currency: "Genesis Crystals",
    accent: "#b9a4ff",
    accentSoft: "#2d2652",
    hero: "/manus-storage/nova-universe-genshin_203271d9.png",
    kicker: "The next horizon",
    description: "A calm, editorial discovery space for eligible Genesis Crystal and pass products.",
    about: "A fantasy adventure environment with game-specific regional and delivery requirements.",
    playerFields: ["UID", "Server"],
    regions: ["Available when provider support is confirmed"],
    active: false,
    status: "ROUTE IN REVIEW",
    products: [
      { title: "Crystal catalog", total: "Provider-defined products", price: "—", category: "Crystals", note: "Activation is pending provider support" },
    ],
  },
  {
    slug: "pubg-mobile",
    name: "PUBG Mobile",
    title: "PUBG Mobile",
    genre: "Battle Royale",
    platform: "Mobile",
    currency: "UC",
    accent: "#f3a94f",
    accentSoft: "#4c2b15",
    hero: "/manus-storage/nova-universe-pubg_50d3873f.png",
    kicker: "Deploy with intent",
    description: "A tactical discovery route for UC and provider-confirmed product availability.",
    about: "A battle-royale game environment with distinct product and eligibility checks.",
    playerFields: ["Provider-defined account field"],
    regions: ["Available when provider support is confirmed"],
    active: false,
    status: "ROUTE IN REVIEW",
    products: [
      { title: "UC catalog", total: "Provider-defined products", price: "—", category: "UC", note: "Activation is pending provider support" },
    ],
  },
  {
    slug: "free-fire",
    name: "Free Fire",
    title: "Free Fire",
    genre: "Battle Royale",
    platform: "Mobile",
    currency: "Diamonds",
    accent: "#f7be57",
    accentSoft: "#4f3517",
    hero: "",
    kicker: "Ready when verified",
    description: "A future game environment that will activate only after an approved product route is connected.",
    about: "A separate game experience ready for provider-specific content and regional rules.",
    playerFields: ["Provider-defined account field"],
    regions: ["Route not active"],
    active: false,
    status: "COMING SOON",
    products: [
      { title: "Diamond catalog", total: "Awaiting provider route", price: "—", category: "Diamonds", note: "No product is purchasable yet" },
    ],
  },
];

export const getGame = (slug: string | undefined) => GAME_REGISTRY.find((game) => game.slug === slug);
export const FEATURED_GAMES = GAME_REGISTRY.slice(0, 4);
