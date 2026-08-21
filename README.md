# Balanced

Storefront for an Egyptian clothing brand. Every style on the site is shot: women
is four tops, one jean and two dresses, men is two tops. Styles still waiting on
photography are not routed rather than shown on a placeholder, which is why men's
jeans and shorts are absent for now. Next.js 15 App Router, Tailwind v4, Motion.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. The first `npm install` needs internet, and so does the
first build, because the two typefaces are pulled through `next/font/google` and
then self-hosted from your own domain after that.

```bash
npm run build && npm start   # production
```

## Routes

| Path | What it is |
| --- | --- |
| `/` | Home |
| `/women`, `/men` | Section landing, up to four styles per category |
| `/women/tops`, `/women/jeans`, `/women/dresses` | Category grid with filters |
| `/men/tops` | Category grid with filters |
| `/product/[slug]` | Product page, 9 of them |
| `/size-guide` | All three charts, centimetres and inches |
| `/about` | Brand page |
| `/about/making`, `/about/stockists`, `/about/careers` | Company pages |
| `/help/delivery`, `/help/returns`, `/help/care`, `/help/contact` | Help pages |
| `/legal/privacy`, `/legal/terms` | Legal pages |

## Operating policy

Rates, windows, fees, contact details, opening hours and open roles live in
**`lib/policies.ts`**, and nothing else hardcodes them. The announcement bar, the
cart drawer's free-shipping meter, the delivery accordion on a product page and
the help pages all read from it, so changing the free shipping threshold or the
returns window in that one file changes every place a customer sees it.

The help, company and legal pages share one template in
`components/content/blocks.tsx`, which also owns the three link groups the header
and footer render. Adding a page there puts it in the nav automatically.

## Adding the real products

Everything lives in **`lib/products.ts`**. One array, 9 entries, no database.
Replace the entries and nothing else has to change.

Two helpers build a colourway. `cw()` is one still waiting on photography, which
renders the colour plate. `shot()` is one that has been photographed: frames are
named `<colour>-1`, `-2`, … under `/public/products/<slug>/`, and you pass either
a single extension for the usual three-frame set or one extension per frame.

```ts
{
  slug: "everyday-rib-tank",          // becomes /product/everyday-rib-tank
  name: "Everyday Rib Tank",
  gender: "women",                    // "women" | "men"
  category: "tops",                   // tops | jeans | dresses | shorts
  price: 890,                         // EGP, whole pounds
  compareAtPrice: 1200,               // optional, renders a struck-through was-price
  shortDescription: "...",            // one line on the card, under 90 characters
  description: "...",                 // two or three sentences on the product page
  fabric: "...",
  fit: "...",
  care: ["...", "..."],               // wash instructions, one per line
  flag: "new",                        // optional label on the card
  colorways: [
    // Shot: three frames, first is the cover, second shows on card hover.
    shot("White", "#DEDEE2", HEALTHY, "everyday-rib-tank/white", "webp"),
    // Not shot yet: renders the colour plate.
    cw("Chalk", "#EDEDEA", { S: 34, M: 52, L: 41, XL: 26 }),
  ],
}
```

Stock drives availability on its own. Zero units reads as **Sold out**, anything
under fifteen reads as **Almost sold out** with the count, and the size button is
disabled and struck through when that size is gone in the selected colour. The
threshold is `LOW_STOCK_THRESHOLD` in `lib/types.ts`.

Size charts are separate, in `lib/size-charts.ts`, one per category group.

## Photography slots

The product catalogue is fully shot, and so is every editorial slot on the home
page except the two bento cells. Anywhere a photograph is missing the site
renders a lit colour plate instead, so nothing looks broken while you shoot.
Only the unshot slots carry `data-placeholder`, so the three below are what you
find in devtools - `editorial-photo` for an editorial slot, `product-photo` for
a colourway without images.

**Filled.** Editorial slots take a `src` on `<Plate>`; the shot is named next to
the slot in its own component, so swapping one is a one-line change.

| Where | Component | Ratio | Shot |
| --- | --- | --- | --- |
| Home hero, main | `components/home/hero.tsx` | 4:5 vertical | Linen shirt, white |
| Home hero, inset detail | `components/home/hero.tsx` | 1:1 | Linen shirt, white, weave detail |
| Women and men panels | `components/home/gender-panels.tsx` | 3:4 | Rib tank and crew tee, both black |
| Category rail | `components/home/category-rail.tsx` | 3:4 | One per routed category, in `SHOT` |
| Product cards and product pages | per colourway in `lib/products.ts` | 4:5 | 3 per colourway |

**Still open.** These two render raw rather than through `<Plate>`, so wiring a
photograph in means swapping the placeholder `div` for a `next/image` fill.

| Where | Component | Ratio | Count |
| --- | --- | --- | --- |
| Workshop cell, bento | `components/home/making.tsx` | fills cell | 1 |
| Fabric cell, bento | `components/home/making.tsx` | fills cell | 1 |
| About, workshop wide | `app/about/page.tsx` | 16:9 | 1 |

Drop files in `public/products/<slug>/` and wire them up with `shot()`, or add your
CDN hostname to `remotePatterns` in `next.config.ts`.

## Design system

**Palette.** Cool limestone neutrals with a single lapis accent. Deliberately not
the warm cream and brass family that most fashion sites reach for. Tokens are CSS
variables in `app/globals.css` and switch on `prefers-color-scheme`, so light and
dark are one system rather than two stylesheets.

**Type.** Familjen Grotesk for display, Instrument Sans for everything else.

**Shape.** One radius rule, applied everywhere: interactive controls are pills,
media and cards are 20px, bezel wrappers are 26px, inner chips are 14px, text
fields are 12px.

**Motion.** Entry reveals and hover physics run on `transform` and `opacity` only,
on a `cubic-bezier(0.32, 0.72, 0, 1)` curve. Everything collapses to static under
`prefers-reduced-motion`, both in CSS and through Motion's `useReducedMotion`.

**Contrast.** Text sitting on a colour field does not use a fixed opacity, because
a value that works on bone is unreadable on sage. `lib/contrast.ts` solves the
lowest ink opacity that clears WCAG AA for that specific colour. Every colourway
in the catalogue and every editorial tone has been checked against it.

## What is not built

Checkout, accounts, search and the CMS. The cart is real and persists in
`localStorage`, but the checkout button is where a payment provider goes. The
newsletter form validates and shows its states, and needs a list provider wired
into `components/newsletter-form.tsx`.
