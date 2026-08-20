import type { Colorway, Product, SizeCode } from "./types";

/* ==========================================================================
   CATALOGUE

   Every style below is shot: real photography on every colourway, with swatch
   hexes sampled off the garment. Styles that were still waiting on a shoot
   have been pulled rather than left on a placeholder plate, which is why women
   is four tops, one jean and two dresses, and men is two tops only. Men's
   jeans and shorts went with them, so those two categories are gone from
   lib/types.ts as well. Add both back as the frames arrive.

   To attach photography, use `shot()`. Files live in /public/products/<slug>/,
   or on a CDN whose hostname you have added to next.config.ts.

   `cw()` and the GONE preset are unused at the moment and kept on purpose:
   they are how you add a style before its shoot, and any colourway without
   images falls back to the designed placeholder plate so nothing looks broken.
   ========================================================================== */

type Stock = Partial<Record<SizeCode, number>>;

/** A colourway still waiting on photography. Renders the colour plate. */
function cw(name: string, hex: string, stock: Stock): Colorway {
  return { name, hex, stock };
}

type Ext = "webp" | "avif" | "png" | "jpg";

/**
 * A colourway that has been shot. Frames are named `<stem>-1`, `-2`, ... and
 * they scroll in that order on the product page.
 *
 * Pass a single extension for the usual three-frame set. Pass an array when a
 * colour came back from the shoot with a different number of frames, or in
 * mixed formats: one entry per frame, in order.
 */
function shot(
  name: string,
  hex: string,
  stock: Stock,
  path: `${string}/${string}`,
  ext: Ext | Ext[],
): Colorway {
  const frames = Array.isArray(ext) ? ext : [ext, ext, ext];
  return {
    name,
    hex,
    stock,
    images: frames.map((e, i) => `/products/${path}-${i + 1}.${e}`),
  };
}

/** Stock presets, written so every availability state is visible in the UI. */
const HEALTHY: Stock = { S: 34, M: 52, L: 41, XL: 26 };
const STEADY: Stock = { S: 21, M: 30, L: 28, XL: 17 };
const GAPPED: Stock = { S: 0, M: 24, L: 19, XL: 8 };
const RUNNING_OUT: Stock = { S: 6, M: 4, L: 9, XL: 2 };
const NEARLY_GONE: Stock = { S: 2, M: 0, L: 3, XL: 0 };
const GONE: Stock = { S: 0, M: 0, L: 0, XL: 0 };

const CARE = {
  jersey: [
    "Machine wash cold on a gentle cycle",
    "Wash with like colours, inside out",
    "Do not bleach",
    "Tumble dry low or dry flat in shade",
    "Warm iron on the reverse if needed",
  ],
  denim: [
    "Wash cold and sparingly to keep the colour",
    "Turn inside out before washing",
    "Do not bleach",
    "Line dry in shade, avoid the tumble dryer",
    "Iron on the reverse while slightly damp",
  ],
  linen: [
    "Machine wash cold on a gentle cycle",
    "Do not bleach",
    "Dry flat in shade to keep the shape",
    "Iron on the reverse while damp",
    "Store folded rather than hung",
  ],
  knit: [
    "Hand wash cold, or use the wool cycle",
    "Do not wring or twist",
    "Do not bleach",
    "Dry flat in shade, reshape while damp",
    "Steam rather than iron",
  ],
  poplin: [
    "Machine wash cold on a gentle cycle",
    "Wash with like colours",
    "Do not bleach",
    "Tumble dry low, remove while slightly damp",
    "Medium iron for a crisp finish",
  ],
};

export const PRODUCTS: Product[] = [
  /* ------------------------------- WOMEN / TOPS ------------------------------ */
  {
    slug: "everyday-rib-tank",
    name: "Everyday Rib Tank",
    gender: "women",
    category: "tops",
    price: 890,
    shortDescription: "Fine 2x1 rib that holds its shape through a full day of wear.",
    description:
      "A close but not tight tank in a fine two by one rib. The neckline is bound rather than folded, so it stays flat after washing. Cut long enough to tuck without pulling out.",
    fabric: "94% Egyptian cotton, 6% elastane rib jersey, 220 gsm",
    fit: "Close fit. Take your usual size.",
    care: CARE.jersey,
    flag: "new",
    colorways: [
      shot("White", "#DEDEE2", HEALTHY, "everyday-rib-tank/white", "webp"),
      shot("Black", "#1A1C20", STEADY, "everyday-rib-tank/black", "webp"),
    ],
  },
  {
    slug: "boxy-poplin-shirt",
    name: "Boxy Poplin Shirt",
    gender: "women",
    category: "tops",
    price: 1850,
    shortDescription: "Crisp cotton poplin with a dropped shoulder and a squared hem.",
    description:
      "Woven from a dense poplin that presses flat and stays that way. The shoulder is dropped by two centimetres for a relaxed line through the arm, and the hem is squared so it reads clean untucked.",
    fabric: "100% Egyptian cotton poplin, 130 gsm",
    fit: "Boxy. Size down for a closer line.",
    care: CARE.poplin,
    colorways: [shot("Lilac", "#D8C8D6", STEADY, "boxy-poplin-shirt/lilac", "webp")],
  },
  {
    slug: "sahel-linen-blouse",
    name: "Sahel Linen Blouse",
    gender: "women",
    category: "tops",
    price: 1650,
    shortDescription: "Washed linen with a soft collar, cut for heat rather than for show.",
    description:
      "Garment washed so it arrives already soft. The collar is unfused and rolls naturally, and the body is cut wide enough to move air. This is the shirt for August in Alexandria.",
    fabric: "100% washed European linen, 165 gsm",
    fit: "Relaxed. Take your usual size.",
    care: CARE.linen,
    colorways: [
      shot("Ivory", "#E3DCD9", HEALTHY, "sahel-linen-blouse/ivory", "png"),
      shot("Black", "#1B181C", STEADY, "sahel-linen-blouse/black", [
        "png",
        "png",
        "png",
        "webp",
      ]),
      shot("Burgundy", "#4E2A3A", RUNNING_OUT, "sahel-linen-blouse/burgundy", [
        "png",
        "png",
        "jpg",
      ]),
      shot("Navy", "#193E76", GAPPED, "sahel-linen-blouse/navy", "png"),
    ],
  },
  {
    slug: "fine-gauge-crew-knit",
    name: "Fine Gauge Crew Knit",
    gender: "women",
    category: "tops",
    price: 2200,
    shortDescription: "Twelve gauge cotton knit that layers flat under a jacket.",
    description:
      "Knitted at twelve gauge so it sits under a jacket without bulk. Fully fashioned at the shoulder and armhole, which means the seams follow the body instead of being cut through.",
    fabric: "100% combed cotton, twelve gauge",
    fit: "Regular. Take your usual size.",
    care: CARE.knit,
    colorways: [
      shot("Grey", "#B8B5B9", HEALTHY, "fine-gauge-crew-knit/grey", "avif"),
      shot("Lemon Yellow", "#F6EDD1", STEADY, "fine-gauge-crew-knit/lemon-yellow", "avif"),
      shot("Pale Pink", "#E5CDCE", NEARLY_GONE, "fine-gauge-crew-knit/pale-pink", "avif"),
    ],
  },

  /* ------------------------------ WOMEN / JEANS ----------------------------- */
  {
    slug: "column-straight-jean",
    name: "Column Straight Jean",
    gender: "women",
    category: "jeans",
    price: 2900,
    shortDescription: "A true straight leg from hip to hem in rigid Egyptian denim.",
    description:
      "No taper at all, which is what gives it the column line. Woven and cut locally in rigid denim that breaks in around the knee after a few wears and then stays there.",
    fabric: "100% cotton rigid denim, 12.5 oz",
    fit: "High rise, straight leg. Take your usual size.",
    care: CARE.denim,
    flag: "new",
    colorways: [
      shot("Black", "#17181C", HEALTHY, "column-straight-jean/black", ["webp", "webp"]),
      shot("Light Wash", "#7F96B3", STEADY, "column-straight-jean/light-wash", "webp"),
      shot("Navy", "#232838", RUNNING_OUT, "column-straight-jean/navy", ["webp", "webp"]),
    ],
  },

  /* ----------------------------- WOMEN / DRESSES ---------------------------- */
  {
    slug: "column-knit-dress",
    name: "Column Knit Dress",
    gender: "women",
    category: "dresses",
    price: 3400,
    shortDescription: "Dense rib knitted in one piece, no side seams to twist.",
    description:
      "Knitted circular so there are no side seams, which is what stops a rib dress rotating as you walk. Heavy enough to hold a straight line from shoulder to hem.",
    fabric: "88% viscose, 12% nylon rib knit, 300 gsm",
    fit: "Close fit, stretches to the body. Take your usual size.",
    care: CARE.knit,
    colorways: [shot("Butter Yellow", "#DCC199", STEADY, "column-knit-dress/yellow", "webp")],
  },
  {
    slug: "linen-midi-dress",
    name: "Linen Midi Dress",
    gender: "women",
    category: "dresses",
    price: 2750,
    shortDescription: "Washed linen with a gathered skirt and deep side pockets.",
    description:
      "The bodice is lined, the skirt is not, which keeps it cool without going sheer. Pockets are set into the side seam and cut deep enough to actually use.",
    fabric: "100% washed linen, 180 gsm",
    fit: "Fitted bodice, full skirt. True to size.",
    care: CARE.linen,
    colorways: [
      shot("Baby Blue", "#98AEBA", HEALTHY, "linen-midi-dress/baby-blue", "jpg"),
      shot("Baby Pink", "#D8C4C2", STEADY, "linen-midi-dress/baby-pink", "jpg"),
    ],
  },

  /* -------------------------------- MEN / TOPS ------------------------------ */
  {
    slug: "heavyweight-crew-tee",
    name: "Heavyweight Crew Tee",
    gender: "men",
    category: "tops",
    price: 950,
    shortDescription: "A 240 gsm tee with a ribbed collar that will not go wavy.",
    description:
      "Knitted at 240 gsm so it hangs off the shoulder rather than clinging. The collar is a double thickness rib, taped across the back, which is the part that usually fails first.",
    fabric: "100% Egyptian cotton jersey, 240 gsm",
    fit: "Regular. Take your usual size.",
    care: CARE.jersey,
    flag: "new",
    colorways: [
      shot("Black", "#333037", HEALTHY, "heavyweight-crew-tee/black", "webp"),
      shot("Sand", "#C4B296", STEADY, "heavyweight-crew-tee/cream", ["webp"]),
      shot("Grey", "#57616F", RUNNING_OUT, "heavyweight-crew-tee/grey", ["webp"]),
    ],
  },
  {
    slug: "sahel-linen-shirt",
    name: "Sahel Linen Shirt",
    gender: "men",
    category: "tops",
    price: 1750,
    shortDescription: "Open weave linen, cut long enough to leave out.",
    description:
      "An open weave that moves air, garment washed so it does not need breaking in. The hem is cut straight and long enough to wear untucked without looking short.",
    fabric: "100% washed European linen, 170 gsm",
    fit: "Relaxed. Take your usual size.",
    care: CARE.linen,
    colorways: [
      shot("White", "#E9E7E5", HEALTHY, "sahel-linen-shirt/white", ["webp", "webp", "jpg"]),
      shot("Mint", "#A9C8CD", STEADY, "sahel-linen-shirt/mint", "webp"),
      shot("Black", "#232122", GAPPED, "sahel-linen-shirt/black", "webp"),
    ],
  },


];

/* ------------------------------- selectors -------------------------------- */

export function productsIn(gender: string, category: string): Product[] {
  return PRODUCTS.filter((p) => p.gender === gender && p.category === category);
}

export function productsForGender(gender: string): Product[] {
  return PRODUCTS.filter((p) => p.gender === gender);
}

export function findProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function newArrivals(limit = 8): Product[] {
  const flagged = PRODUCTS.filter((p) => p.flag === "new");
  const rest = PRODUCTS.filter((p) => p.flag !== "new");
  return [...flagged, ...rest].slice(0, limit);
}

/** Same category, different style. Used for the "goes with this" rail. */
export function relatedTo(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) => p.gender === product.gender && p.category === product.category && p.slug !== product.slug,
  ).slice(0, limit);
}
