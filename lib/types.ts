export type Gender = "women" | "men";

export type CategorySlug = "tops" | "jeans" | "dresses" | "shorts";

/** The live size run is S to XL. XS and XXL are typed so you can extend
 *  a style later without touching component code. */
export type SizeCode = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export const SIZE_RUN: SizeCode[] = ["S", "M", "L", "XL"];

export interface Colorway {
  /** Shown under the swatch, e.g. "Limestone". */
  name: string;
  /** Swatch fill, sampled from the garment in the photograph. */
  hex: string;
  /**
   * The shots for this colourway, in the order they should be scrolled
   * through. The first is the cover, the second is revealed on card hover.
   * Leave empty to render the designed placeholder plate instead.
   */
  images?: string[];
  /** Units on hand per size. 0 means sold out for that size. */
  stock: Partial<Record<SizeCode, number>>;
}

/** The shot a card, a thumbnail or a cart line should show. */
export function coverImage(colorway: Colorway): string | undefined {
  return colorway.images?.[0];
}

/** The second angle, revealed on card hover. Undefined when there is only one. */
export function hoverImage(colorway: Colorway): string | undefined {
  return colorway.images?.[1];
}

export interface Product {
  slug: string;
  name: string;
  gender: Gender;
  category: CategorySlug;
  /** Price in EGP, whole piastres are not used. */
  price: number;
  /** Set only when the style is marked down. Renders a struck-through was-price. */
  compareAtPrice?: number;
  /** One line, shown on the product card. Keep it under 90 characters. */
  shortDescription: string;
  /** Two or three sentences, shown on the product page. */
  description: string;
  fabric: string;
  fit: string;
  care: string[];
  colorways: Colorway[];
  /** Optional flag rendered as a small label on the card. */
  flag?: "new" | "restocked";
}

export type StockState = "in" | "low" | "out";

/** The threshold the brief asked for: under 15 units reads as almost sold out. */
export const LOW_STOCK_THRESHOLD = 15;

export function stockState(quantity: number): StockState {
  if (quantity <= 0) return "out";
  if (quantity < LOW_STOCK_THRESHOLD) return "low";
  return "in";
}

export function colorwayTotal(colorway: Colorway): number {
  return Object.values(colorway.stock).reduce((sum, n) => sum + (n ?? 0), 0);
}

export function productTotal(product: Product): number {
  return product.colorways.reduce((sum, c) => sum + colorwayTotal(c), 0);
}

export interface CategoryMeta {
  gender: Gender;
  slug: CategorySlug;
  label: string;
  /** Sits under the category title. One sentence. */
  blurb: string;
  /** Which size chart to open from the product page. */
  chart: "upper" | "lower" | "dress";
}

export const CATEGORIES: CategoryMeta[] = [
  {
    gender: "women",
    slug: "tops",
    label: "Tops",
    blurb: "Knits, poplin, linen and jersey cut to sit clean under a jacket or on their own.",
    chart: "upper",
  },
  {
    gender: "women",
    slug: "jeans",
    label: "Jeans",
    blurb: "Rigid denim on a high rise, cut on a block we fit in Cairo.",
    chart: "lower",
  },
  {
    gender: "women",
    slug: "dresses",
    label: "Dresses",
    blurb: "Column and midi shapes that hold their line through a long day.",
    chart: "dress",
  },
  {
    gender: "men",
    slug: "tops",
    label: "Tops",
    blurb: "Heavyweight jersey and washed linen with a shoulder that stays put.",
    chart: "upper",
  },
  // Men's jeans and shorts are drafted but unshot, so they are not routed yet.
  // Add them back here and the nav, footer, category rail and sitemap follow.
];

export function categoriesFor(gender: Gender): CategoryMeta[] {
  return CATEGORIES.filter((c) => c.gender === gender);
}

export function findCategory(gender: Gender, slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.gender === gender && c.slug === slug);
}

export const GENDERS: { slug: Gender; label: string; blurb: string }[] = [
  {
    slug: "women",
    label: "Women",
    blurb: "Tops, jeans and dresses built on one block so pieces layer without fighting.",
  },
  {
    slug: "men",
    label: "Men",
    blurb: "Jersey and linen tops in fabrics chosen for an Egyptian summer.",
  },
];
