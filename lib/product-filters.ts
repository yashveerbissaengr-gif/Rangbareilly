import type { Product } from "@/types";

/* ------------------------------------------------------------------ */
/* Category config — canonical slugs used by /collections/[slug]       */
/* and /category/[slug]                                               */
/* ------------------------------------------------------------------ */

export interface CategoryMeta {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
}

export const CATEGORIES: Record<string, CategoryMeta> = {
  rings: {
    slug: "rings",
    title: "Rings",
    description: "Shop beautiful rings — daily-wear, statement, adjustable & anti-tarnish styles.",
    keywords: ["ring", "rings", "anguthi", "finger ring", "band", "solitaire"],
  },
  "bag-charms": {
    slug: "bag-charms",
    title: "Bag Charms",
    description: "Shop cute handcrafted bag charms, keychains, shell latkans & playful everyday accessories.",
    keywords: ["bag charm", "bag-charm", "bagcharm", "keychain", "key chain", "latkan", "bag accessory", "purse charm"],
  },
  "stainless-steel": {
    slug: "stainless-steel",
    title: "Stainless Steel",
    description: "Shop 100% waterproof & anti-tarnish stainless steel jewellery for everyday elegance.",
    keywords: ["stainless", "steel", "anti-tarnish", "antitarnish", "waterproof", "water-resistant", "pvd"],
  },
  earrings: {
    slug: "earrings",
    title: "Earrings",
    description: "Shop earrings — jhumkas, drops, studs, hoops & statement chandbalis.",
    keywords: ["earring", "earrings", "jhumka", "jhumki", "jhumkas", "dangle", "stud", "studs", "hoop", "hoops", "chandbali"],
  },
  bracelets: {
    slug: "bracelets",
    title: "Bracelets",
    description: "Shop handcrafted bangles, kadas, stacks & stylish bracelets for daily and festive wear.",
    keywords: ["bracelet", "bracelets", "bangle", "bangles", "kada", "kadas", "wristlet", "stack", "choodi"],
  },
  necklace: {
    slug: "necklace",
    title: "Necklace",
    description: "Shop necklaces — pendants, chains, chokers, malas & layered neckpieces.",
    keywords: ["necklace", "necklaces", "pendant", "pendants", "chain", "chains", "choker", "chokers", "mala", "neckpiece"],
  },
  "arm-cuffs": {
    slug: "arm-cuffs",
    title: "Arm Cuffs",
    description: "Shop bold arm cuffs, broad handcuffs & festive statement pieces.",
    keywords: ["arm cuff", "arm-cuff", "armcuff", "broad cuff", "cuff", "cuffs", "handcuff", "bajuband", "vanki"],
  },
};

/* Aliases → canonical category slug (covers typos, plurals, shortcuts) */
const CATEGORY_ALIASES: Record<string, string> = {
  rings: "rings",
  ring: "rings",
  anguthi: "rings",
  "finger-rings": "rings",

  earrings: "earrings",
  earring: "earrings",
  earing: "earrings",
  earings: "earrings",
  jhumka: "earrings",
  jhumkas: "earrings",
  studs: "earrings",
  dangles: "earrings",
  chandbali: "earrings",

  necklace: "necklace",
  necklaces: "necklace",
  neckpiece: "necklace",
  chains: "necklace",
  chain: "necklace",
  choker: "necklace",
  chokers: "necklace",
  mala: "necklace",

  bracelets: "bracelets",
  bracelet: "bracelets",
  bangle: "bracelets",
  bangles: "bracelets",
  kada: "bracelets",
  kadas: "bracelets",
  choodi: "bracelets",

  "bag-charms": "bag-charms",
  "bag-charm": "bag-charms",
  bagcharms: "bag-charms",
  bagcharm: "bag-charms",
  bag_charms: "bag-charms",
  charms: "bag-charms",
  charm: "bag-charms",
  keychain: "bag-charms",
  keychains: "bag-charms",
  latkan: "bag-charms",

  "stainless-steel": "stainless-steel",
  stainlesssteel: "stainless-steel",
  stainless_steel: "stainless-steel",
  stainlessstell: "stainless-steel",
  stainless: "stainless-steel",
  steel: "stainless-steel",
  antitarnish: "stainless-steel",
  "anti-tarnish": "stainless-steel",
  waterproof: "stainless-steel",

  "arm-cuffs": "arm-cuffs",
  "arm-cuff": "arm-cuffs",
  armcuffs: "arm-cuffs",
  armcuff: "arm-cuffs",
  arm_cuffs: "arm-cuffs",
  armcuffes: "arm-cuffs",
  "broad-cuff": "arm-cuffs",
  "broad-cuffs": "arm-cuffs",
  cuff: "arm-cuffs",
  cuffs: "arm-cuffs",
  handcuff: "arm-cuffs",
  handcuffs: "arm-cuffs",
};

export function normalizeCategorySlug(raw: string): string | null {
  const key = raw.toLowerCase().trim();
  if (CATEGORIES[key]) return key;
  const aliased = CATEGORY_ALIASES[key];
  if (aliased && CATEGORIES[aliased]) return aliased;
  // compact search without punctuation/spaces
  const compact = key.replace(/[-_\s]+/g, "");
  for (const [alias, canonical] of Object.entries(CATEGORY_ALIASES)) {
    if (alias.replace(/[-_\s]+/g, "") === compact) return canonical;
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Curated Collection Catalog                                         */
/* High quality dedicated products for categories with authentic       */
/* imagery & prices tailored to ₹199 / ₹299 / ₹399 / ₹499 tiers       */
/* ------------------------------------------------------------------ */

export const CURATED_PRODUCTS: Product[] = [
  // --- RINGS ---
  {
    id: "curated-ring-1",
    slug: "anti-tarnish-floral-statement-ring",
    title: "Anti-Tarnish Floral Statement Ring",
    description: "Exquisite 18K gold-plated adjustable floral ring with anti-tarnish waterproof finish. Perfect for everyday wear and festive occasions.",
    price: 199,
    compareAtPrice: 399,
    collection: "rings",
    images: [{ url: "/category/rings.jpg", alt: "Anti-Tarnish Floral Statement Ring", isPrimary: true }],
    variants: [{ id: "curated-ring-1-v1", name: "Adjustable / Free Size", sku: "RB-RN-101", priceDelta: 0, stock: 50 }],
    tags: ["rings", "ring", "anti-tarnish", "gold plated", "floral ring", "bestseller"],
    productType: "Rings",
    isBestSeller: true,
  },
  {
    id: "curated-ring-2",
    slug: "minimalist-18k-gold-plated-band",
    title: "Minimalist 18K Gold Plated Wave Band",
    description: "Sleek and versatile 18K gold-plated wave band ring. Sweat-proof, hypoallergenic and comfortable for all-day wear.",
    price: 249,
    compareAtPrice: 499,
    collection: "rings",
    images: [{ url: "/dummy-products/ring-1.jpg", alt: "Minimalist 18K Gold Plated Wave Band", isPrimary: true }],
    variants: [{ id: "curated-ring-2-v1", name: "Adjustable / Free Size", sku: "RB-RN-102", priceDelta: 0, stock: 45 }],
    tags: ["rings", "ring", "band", "minimalist", "gold plated", "anti-tarnish"],
    productType: "Rings",
  },
  {
    id: "curated-ring-3",
    slug: "classic-zirconia-solitaire-ring",
    title: "Classic Zirconia Solitaire Ring",
    description: "Brilliant micro-pave zirconia solitaire statement ring on an anti-tarnish stainless band.",
    price: 299,
    compareAtPrice: 599,
    collection: "rings",
    images: [{ url: "/dummy-products/ring-2.jpg", alt: "Classic Zirconia Solitaire Ring", isPrimary: true }],
    variants: [{ id: "curated-ring-3-v1", name: "Adjustable / Free Size", sku: "RB-RN-103", priceDelta: 0, stock: 30 }],
    tags: ["rings", "ring", "solitaire", "zirconia", "anti-tarnish"],
    productType: "Rings",
    isBestSeller: true,
  },
  {
    id: "curated-ring-4",
    slug: "boho-textured-stacking-rings",
    title: "Boho Textured Stacking Rings Set",
    description: "Set of 3 complementary textured gold-tone stacking rings for modern bohemian aesthetics.",
    price: 349,
    compareAtPrice: 699,
    collection: "rings",
    images: [{ url: "/dummy-products/ring-3.jpg", alt: "Boho Textured Stacking Rings Set", isPrimary: true }],
    variants: [{ id: "curated-ring-4-v1", name: "Set of 3", sku: "RB-RN-104", priceDelta: 0, stock: 25 }],
    tags: ["rings", "ring", "stacking rings", "boho", "gold finish"],
    productType: "Rings",
  },

  // --- BAG CHARMS ---
  {
    id: "curated-bagcharm-1",
    slug: "handcrafted-cowrie-tassel-bag-charm",
    title: "Handcrafted Cowrie Shell & Tassel Bag Charm",
    description: "Artisanal Gujarati cowrie shell and vivid silk tassel bag hanging accessory. Adds a bohemian festive touch to any tote or handbag.",
    price: 199,
    compareAtPrice: 399,
    collection: "bag-charms",
    images: [{ url: "/category/bag-charms1.png", alt: "Handcrafted Cowrie Shell & Tassel Bag Charm", isPrimary: true }],
    variants: [{ id: "curated-bagcharm-1-v1", name: "Multicolor Tassel", sku: "RB-CH-201", priceDelta: 0, stock: 40 }],
    tags: ["bag-charms", "bag charm", "keychain", "latkan", "tassel", "charm"],
    productType: "Bag Charms",
    isBestSeller: true,
  },
  {
    id: "curated-bagcharm-2",
    slug: "boho-ghungroo-mirror-keychain-charm",
    title: "Boho Ghungroo Mirror Keychain Charm",
    description: "Traditional mirror work medallion accented with melodious miniature brass ghungroos and sturdy carabiner clip.",
    price: 249,
    compareAtPrice: 499,
    collection: "bag-charms",
    images: [{ url: "/category/bag-charms1.png", alt: "Boho Ghungroo Mirror Keychain Charm", isPrimary: true }],
    variants: [{ id: "curated-bagcharm-2-v1", name: "Standard", sku: "RB-CH-202", priceDelta: 0, stock: 35 }],
    tags: ["bag-charms", "bag charm", "ghungroo", "mirror work", "charm", "keychain"],
    productType: "Bag Charms",
  },
  {
    id: "curated-bagcharm-3",
    slug: "evil-eye-macrame-bag-charm",
    title: "Evil Eye Macrame Bag Charm",
    description: "Handcrafted protective evil eye ceramic bead braided with cotton macrame cords and gold hardware.",
    price: 299,
    compareAtPrice: 549,
    collection: "bag-charms",
    images: [{ url: "/category/bag-charms1.png", alt: "Evil Eye Macrame Bag Charm", isPrimary: true }],
    variants: [{ id: "curated-bagcharm-3-v1", name: "Standard", sku: "RB-CH-203", priceDelta: 0, stock: 30 }],
    tags: ["bag-charms", "bag charm", "evil eye", "macrame", "charm"],
    productType: "Bag Charms",
  },
  {
    id: "curated-bagcharm-4",
    slug: "traditional-kutch-latkan-bag-charm",
    title: "Traditional Kutch Latkan Bag Charm",
    description: "Statement Kutchi embroidery bag charm embellished with colorful thread pom-poms, mirrors, and metallic beads.",
    price: 349,
    compareAtPrice: 699,
    collection: "bag-charms",
    images: [{ url: "/category/bag-charms1.png", alt: "Traditional Kutch Latkan Bag Charm", isPrimary: true }],
    variants: [{ id: "curated-bagcharm-4-v1", name: "Standard", sku: "RB-CH-204", priceDelta: 0, stock: 20 }],
    tags: ["bag-charms", "bag charm", "kutch", "latkan", "handcrafted"],
    productType: "Bag Charms",
  },

  // --- STAINLESS STEEL ---
  {
    id: "curated-steel-1",
    slug: "stainless-steel-waterproof-chunky-hoops",
    title: "Stainless Steel Waterproof Chunky Hoops",
    description: "Hypoallergenic 316L stainless steel chunky hollow hoops with 18K gold PVD vacuum coating. 100% waterproof and sweatproof.",
    price: 299,
    compareAtPrice: 599,
    collection: "stainless-steel",
    images: [{ url: "/category/stainless-steel.jpg", alt: "Stainless Steel Waterproof Chunky Hoops", isPrimary: true }],
    variants: [{ id: "curated-steel-1-v1", name: "Gold / 25mm", sku: "RB-SS-301", priceDelta: 0, stock: 40 }],
    tags: ["stainless-steel", "stainless steel", "waterproof", "anti-tarnish", "hoops", "earrings"],
    productType: "Stainless Steel",
    isBestSeller: true,
  },
  {
    id: "curated-steel-2",
    slug: "anti-tarnish-waterproof-snake-chain",
    title: "Anti-Tarnish Waterproof Snake Chain",
    description: "Timeless herringbone snake flat chain forged in premium stainless steel with long-lasting golden luster.",
    price: 349,
    compareAtPrice: 699,
    collection: "stainless-steel",
    images: [{ url: "/category/stainless-steel.jpg", alt: "Anti-Tarnish Waterproof Snake Chain", isPrimary: true }],
    variants: [{ id: "curated-steel-2-v1", name: "Gold / 16 inch + 2 inch extender", sku: "RB-SS-302", priceDelta: 0, stock: 35 }],
    tags: ["stainless-steel", "stainless steel", "anti-tarnish", "waterproof", "snake chain", "necklace"],
    productType: "Stainless Steel",
  },
  {
    id: "curated-steel-3",
    slug: "18k-gold-pvd-stainless-steel-cuff",
    title: "18K Gold PVD Stainless Steel Oval Cuff",
    description: "Modern minimalist oval hinged cuff bracelet crafted from tarnish-free stainless steel. Clean luxury for everyday styling.",
    price: 399,
    compareAtPrice: 799,
    collection: "stainless-steel",
    images: [{ url: "/category/stainless-steel.jpg", alt: "18K Gold PVD Stainless Steel Oval Cuff", isPrimary: true }],
    variants: [{ id: "curated-steel-3-v1", name: "Free Size Oval", sku: "RB-SS-303", priceDelta: 0, stock: 30 }],
    tags: ["stainless-steel", "stainless steel", "anti-tarnish", "cuff", "18k gold", "bracelet"],
    productType: "Stainless Steel",
  },

  // --- EARRINGS ---
  {
    id: "curated-earring-1",
    slug: "classic-oxidised-silver-jhumkas",
    title: "Classic Oxidised Silver Jhumkas",
    description: "Intricately detailed German silver oxidised jhumkas featuring delicate floral studs and tinkling ghungroo hangings.",
    price: 199,
    compareAtPrice: 399,
    collection: "earrings",
    images: [{ url: "/dummy-products/earring-1.jpg", alt: "Classic Oxidised Silver Jhumkas", isPrimary: true }],
    variants: [{ id: "curated-earring-1-v1", name: "Oxidised Silver", sku: "RB-ER-401", priceDelta: 0, stock: 50 }],
    tags: ["earrings", "earring", "jhumka", "oxidised", "silver", "ethnic"],
    productType: "Earrings",
    isBestSeller: true,
  },
  {
    id: "curated-earring-2",
    slug: "bohemian-gold-drop-earrings",
    title: "Bohemian Gold Drop Earrings",
    description: "Geometric lightweight hammered gold drop earrings designed for everyday casual and chic styling.",
    price: 249,
    compareAtPrice: 499,
    collection: "earrings",
    images: [{ url: "/dummy-products/earring-2.jpg", alt: "Bohemian Gold Drop Earrings", isPrimary: true }],
    variants: [{ id: "curated-earring-2-v1", name: "Gold Finish", sku: "RB-ER-402", priceDelta: 0, stock: 40 }],
    tags: ["earrings", "earring", "gold drop", "bohemian", "dangles"],
    productType: "Earrings",
  },
  {
    id: "curated-earring-3",
    slug: "floral-anti-tarnish-stud-earrings",
    title: "Floral Anti-Tarnish Stud Earrings",
    description: "Hypoallergenic textured floral tops crafted with high-grade anti-tarnish plating for sensitive ears.",
    price: 299,
    compareAtPrice: 599,
    collection: "earrings",
    images: [{ url: "/dummy-products/earring-3.jpg", alt: "Floral Anti-Tarnish Stud Earrings", isPrimary: true }],
    variants: [{ id: "curated-earring-3-v1", name: "Pair", sku: "RB-ER-403", priceDelta: 0, stock: 35 }],
    tags: ["earrings", "earring", "stud", "anti-tarnish", "floral"],
    productType: "Earrings",
  },
  {
    id: "curated-earring-4",
    slug: "statement-gujarati-mirror-chandbalis",
    title: "Statement Gujarati Mirror Chandbalis",
    description: "Grand crescent chandbali earrings embellished with genuine mirrors and vibrant thread accents.",
    price: 349,
    compareAtPrice: 699,
    collection: "earrings",
    images: [{ url: "/category/earrings.jpg", alt: "Statement Gujarati Mirror Chandbalis", isPrimary: true }],
    variants: [{ id: "curated-earring-4-v1", name: "Multicolor Mirror", sku: "RB-ER-404", priceDelta: 0, stock: 25 }],
    tags: ["earrings", "earring", "chandbali", "mirror work", "festive", "navratri"],
    productType: "Earrings",
  },

  // --- NECKLACE ---
  {
    id: "curated-necklace-1",
    slug: "anti-tarnish-pendant-herringbone-chain",
    title: "Anti-Tarnish Pendant Herringbone Chain",
    description: "Chic everyday layered pendant chain with waterproof golden coating. Sweatproof and skin-friendly.",
    price: 299,
    compareAtPrice: 599,
    collection: "necklace",
    images: [{ url: "/dummy-products/necklace-1.jpg", alt: "Anti-Tarnish Pendant Herringbone Chain", isPrimary: true }],
    variants: [{ id: "curated-necklace-1-v1", name: "18 inch", sku: "RB-NK-501", priceDelta: 0, stock: 40 }],
    tags: ["necklace", "pendant", "chain", "anti-tarnish", "gold"],
    productType: "Necklace",
    isBestSeller: true,
  },
  {
    id: "curated-necklace-2",
    slug: "minimalist-18k-gold-layered-necklace",
    title: "Minimalist 18K Gold Layered Necklace",
    description: "Two-strand delicate gold chain necklace with celestial medallion and bead charms.",
    price: 349,
    compareAtPrice: 699,
    collection: "necklace",
    images: [{ url: "/dummy-products/necklace-2.jpg", alt: "Minimalist 18K Gold Layered Necklace", isPrimary: true }],
    variants: [{ id: "curated-necklace-2-v1", name: "Layered Dual Chain", sku: "RB-NK-502", priceDelta: 0, stock: 35 }],
    tags: ["necklace", "layered necklace", "chain", "18k gold"],
    productType: "Necklace",
  },
  {
    id: "curated-necklace-3",
    slug: "boho-oxidised-statement-choker-necklace",
    title: "Boho Oxidised Statement Choker Necklace",
    description: "Traditional tribal silver choker featuring coin motifs and rhythmic hanging ghungroo bells.",
    price: 399,
    compareAtPrice: 799,
    collection: "necklace",
    images: [{ url: "/category/necklace.jpg", alt: "Boho Oxidised Statement Choker Necklace", isPrimary: true }],
    variants: [{ id: "curated-necklace-3-v1", name: "Adjustable Thread", sku: "RB-NK-503", priceDelta: 0, stock: 30 }],
    tags: ["necklace", "choker", "oxidised", "statement necklace", "boho"],
    productType: "Necklace",
    isBestSeller: true,
  },
  {
    id: "curated-necklace-4",
    slug: "traditional-mirror-work-choker-mala",
    title: "Traditional Mirror Work Choker & Mala",
    description: "Artisan-embroidered colorful festive choker with mirror mosaic work and matching adjustable dori tie.",
    price: 449,
    compareAtPrice: 899,
    collection: "necklace",
    images: [{ url: "/category/necklace.jpg", alt: "Traditional Mirror Work Choker & Mala", isPrimary: true }],
    variants: [{ id: "curated-necklace-4-v1", name: "Standard", sku: "RB-NK-504", priceDelta: 0, stock: 25 }],
    tags: ["necklace", "choker", "mala", "mirror work", "navratri"],
    productType: "Necklace",
  },
];

export function getCuratedProductBySlug(slug: string): Product | undefined {
  const norm = slug.toLowerCase().trim();
  return CURATED_PRODUCTS.find(
    (p) => p.slug.toLowerCase() === norm || p.id.toLowerCase() === norm
  );
}

/* ------------------------------------------------------------------ */
/* Precise Category Matching                                          */
/* ------------------------------------------------------------------ */

export function productHaystack(p: Product): string {
  return `${p.title ?? ""} ${(p.tags ?? []).join(" ")} ${(p as { productType?: string }).productType ?? ""} ${p.collection ?? ""} ${p.slug ?? ""}`.toLowerCase();
}

export function matchesCategory(p: Product, canonicalSlug: string): boolean {
  const meta = CATEGORIES[canonicalSlug];
  if (!meta) return false;

  const hay = productHaystack(p);
  const title = (p.title || "").toLowerCase();
  const slug = (p.slug || "").toLowerCase();

  switch (canonicalSlug) {
    case "rings": {
      // Must be a ring: standalone word \brings?\b, "anguthi", "solitaire", "band" (when not watchband/wristband)
      // Or explicit handle "save" (the floral spiral bypass ring)
      if (slug === "save") return true;
      if (hay.includes("earring") || hay.includes("bangle") || hay.includes("kada") || hay.includes("cuff") || hay.includes("necklace")) {
        return false;
      }
      return /\brings?\b/.test(hay) || hay.includes("anguthi") || hay.includes("solitaire") || (hay.includes("band") && !hay.includes("wristband"));
    }

    case "bag-charms": {
      // Must be a dedicated bag charm, keychain, or latkan accessory.
      // Do NOT falsely match bangles that just have shells/cowries!
      if (hay.includes("bangle") || hay.includes("kada") || hay.includes("wristlet")) {
        return false;
      }
      return (
        hay.includes("bag charm") ||
        hay.includes("bag-charm") ||
        hay.includes("bagcharm") ||
        hay.includes("keychain") ||
        hay.includes("key chain") ||
        hay.includes("latkan") ||
        hay.includes("purse charm") ||
        (hay.includes("charm") && !hay.includes("bracelet"))
      );
    }

    case "stainless-steel": {
      // Stainless steel, anti-tarnish, waterproof, or the luxury snake watch
      if (slug === "watch" || slug.includes("watch111")) return true;
      return (
        hay.includes("stainless") ||
        hay.includes("steel") ||
        hay.includes("anti-tarnish") ||
        hay.includes("antitarnish") ||
        hay.includes("waterproof") ||
        hay.includes("water-resistant") ||
        hay.includes("pvd")
      );
    }

    case "earrings": {
      // Must be earrings: earring, jhumka, dangle, stud, hoop, chandbali.
      // CRITICAL: Bangles/kadas that feature jhumka-drops are bangles, NOT earrings!
      if (
        hay.includes("bangle") ||
        hay.includes("kada") ||
        hay.includes("cuff") ||
        hay.includes("handcuff") ||
        hay.includes("wristlet") ||
        hay.includes("choodi") ||
        (p.productType && p.productType.toLowerCase().includes("bangle"))
      ) {
        return false;
      }
      return (
        hay.includes("earring") ||
        hay.includes("jhumka") ||
        hay.includes("jhumki") ||
        hay.includes("dangle") ||
        hay.includes("stud") ||
        hay.includes("hoop") ||
        hay.includes("chandbali")
      );
    }

    case "bracelets": {
      // Bangles, bracelets, kadas, stacks, wristlets, wristbands, choodi, or bracelet watch
      if (slug === "bangle" || slug === "watch") return true;
      return (
        hay.includes("bracelet") ||
        hay.includes("bangle") ||
        hay.includes("kada") ||
        hay.includes("wristlet") ||
        hay.includes("stack") ||
        hay.includes("choodi") ||
        hay.includes("wristband") ||
        Boolean(p.productType && p.productType.toLowerCase().includes("bangle"))
      );
    }

    case "necklace": {
      // Necklaces, pendants, chains, chokers, malas
      if (hay.includes("bangle") || hay.includes("kada") || hay.includes("cuff")) {
        return false;
      }
      return (
        hay.includes("necklace") ||
        hay.includes("pendant") ||
        hay.includes("choker") ||
        hay.includes("mala") ||
        hay.includes("neckpiece") ||
        hay.includes("mangalsutra") ||
        (hay.includes("chain") && !hay.includes("keychain"))
      );
    }

    case "arm-cuffs": {
      // Arm cuffs, broad cuffs, handcuffs, cuffs
      return (
        hay.includes("arm cuff") ||
        hay.includes("arm-cuff") ||
        hay.includes("armcuff") ||
        hay.includes("broad cuff") ||
        hay.includes("cuff") ||
        hay.includes("handcuff") ||
        hay.includes("bajuband") ||
        hay.includes("vanki") ||
        title.includes("cuff")
      );
    }

    default:
      return meta.keywords.some((k) => hay.includes(k.toLowerCase()));
  }
}

/**
 * Filter products strictly by category.
 * Merges Shopify matching items with curated items for that category.
 * NEVER falls back to unrelated products!
 */
export function filterByCategory(
  products: Product[],
  rawSlug: string
): { canonical: string | null; filtered: Product[] } {
  const canonical = normalizeCategorySlug(rawSlug);
  if (!canonical) return { canonical: null, filtered: [] };

  // 1. Match from passed products (e.g. from Shopify)
  const shopifyMatches = products.filter((p) => matchesCategory(p, canonical));

  // 2. Fetch curated items for this category
  const curatedMatches = CURATED_PRODUCTS.filter((p) => matchesCategory(p, canonical));

  // 3. Deduplicate by slug and id
  const seen = new Set<string>();
  const combined: Product[] = [];

  for (const p of [...shopifyMatches, ...curatedMatches]) {
    const key = (p.slug || p.id).toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      combined.push(p);
    }
  }

  return { canonical, filtered: combined };
}

/* ------------------------------------------------------------------ */
/* Price filters — "UNDER X" matches homepage tiers                   */
/* ------------------------------------------------------------------ */

export const PRICE_LIMITS = [199, 299, 399, 499] as const;

export function normalizePriceSlug(raw: string): number | null {
  const key = raw.toLowerCase().trim().replace(/^[₹rs.\s]*/, "");
  const m = key.match(/under[-_\s]*(\d{2,4})/);
  if (m) {
    const n = parseInt(m[1], 10);
    if (!Number.isNaN(n)) return n;
  }
  return null;
}

/**
 * Strict price tier filtering that directly mirrors the homepage sections:
 * - 199: ₹1 to ₹199
 * - 299: ₹200 to ₹299
 * - 399: ₹300 to ₹399
 * - 499: ₹400 to ₹499
 *
 * Always excludes price <= 0.
 * Merges with curated products in that exact price bracket.
 */
export function filterByPriceTier(products: Product[], tier: number): Product[] {
  // Combine all active products with curated catalog (deduplicated)
  const seen = new Set<string>();
  const allPool: Product[] = [];
  for (const p of [...products, ...CURATED_PRODUCTS]) {
    const key = (p.slug || p.id).toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      allPool.push(p);
    }
  }

  let matched: Product[] = [];

  if (tier === 199) {
    matched = allPool.filter((p) => p.price > 0 && p.price <= 199);
  } else if (tier === 299) {
    matched = allPool.filter((p) => p.price > 199 && p.price <= 299);
  } else if (tier === 399) {
    matched = allPool.filter((p) => p.price > 299 && p.price <= 399);
  } else if (tier === 499) {
    matched = allPool.filter((p) => p.price > 399 && p.price <= 499);
  } else {
    matched = allPool.filter((p) => p.price > 0 && p.price <= tier);
  }

  return matched;
}

/**
 * Filter by price limit. Uses tier partitioning for 199, 299, 399, 499.
 */
export function filterByPrice(products: Product[], limit: number): Product[] {
  if (limit === 199 || limit === 299 || limit === 399 || limit === 499) {
    return filterByPriceTier(products, limit);
  }
  return products.filter((p) => p.price > 0 && p.price <= limit);
}
