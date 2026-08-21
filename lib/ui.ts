/* Shared class recipes. Keeping these in one place is what stops the radius
   and easing systems drifting apart across twenty components.

   Shape rule for the whole site:
     interactive controls  -> pill
     media and cards       -> 20px  (rounded-surface)
     bezel wrappers        -> 26px  (rounded-bezel)
     inner chips and notes -> 14px  (rounded-inner)
     text fields           -> 12px  (rounded-field)

   Depth rule for the whole site:
     .press and .bloom in globals.css carry the physics. A recipe here only
     picks its two elevation steps with --rest-shadow and --lift-shadow, so
     no component ever writes a shadow transition of its own.                */

export const EASE = "cubic-bezier(0.32,0.72,0,1)";

export const btn = {
  /* .press supplies the hover lift, the press sink and the shadow crossfade.
     No transition utility here: .press owns the transition list, and adding
     transition-all back would put box-shadow on it. */
  base:
    "press group inline-flex items-center justify-center gap-3 rounded-full font-medium " +
    "whitespace-nowrap disabled:pointer-events-none disabled:opacity-45",

  /* A vertical face rather than a flat fill, an inner top highlight, and a
     shadow cast in the accent's own hue. The three together are what make it
     read as an object with light on it. */
  primary:
    "bg-[color:var(--accent)] bg-[image:var(--face)] text-[var(--on-accent)] " +
    "hover:bg-[color:var(--accent-hover)] shadow-[var(--sheen-fill)] " +
    "[--rest-shadow:var(--shadow-accent)] [--lift-shadow:var(--shadow-accent-lift)]",

  /* Same structure, one step down: the face is a pale sheen instead of a
     shade, and the shadow is the neutral scale rather than the accent one. */
  secondary:
    "bg-[color:var(--surface)] bg-[image:var(--face-quiet)] text-[var(--ink)] " +
    "ring-1 ring-[var(--line)] hover:ring-[var(--line-strong)] hover:bg-[color:var(--paper-2)] " +
    "[--rest-shadow:var(--elev-1)] [--lift-shadow:var(--elev-2)]",

  /* Same physics, no elevation at all. A quiet control is still an object you
     can push, it just does not sit above the page to begin with. */
  quiet:
    "text-[var(--ink-2)] hover:text-[var(--ink)] underline underline-offset-4 " +
    "decoration-[var(--line-strong)] hover:decoration-[var(--ink)] " +
    "[--rest-shadow:none] [--lift-shadow:none]",

  lg: "h-13 px-7 text-[15px]",
  md: "h-11 px-6 text-[14px]",
  sm: "h-9 px-4 text-[13px]",
};

/** The nested circle that carries a trailing arrow inside a button.
 *  .icon-spring moves it out on the page easing and settles it back with an
 *  overshoot, so the return has weight rather than just stopping. */
export const btnIcon =
  "icon-spring flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-current/10";

/** Outer shell of the double bezel. The inner core sits inside at 20px.
 *  .bloom gives the whole wrapper one lift and one shadow bloom, on the same
 *  900ms curve the product image scales on. */
export const bezel =
  "bloom rounded-bezel bg-[var(--surface)]/60 p-1.5 ring-1 ring-[var(--line)] " +
  "[--rest-shadow:var(--elev-1)] [--lift-shadow:var(--elev-3)]";

export const bezelCore =
  "rounded-surface overflow-hidden bg-[var(--surface)] shadow-[var(--sheen)]";

/** Lit top edge and grounded bottom edge for a media well, laid over the
 *  image rather than under it, because an inset shadow would be covered. */
export const wellEdge =
  "pointer-events-none absolute inset-0 rounded-surface " +
  "shadow-[inset_0_1px_0_rgb(255_255_255_/_0.3),inset_0_-1px_0_rgb(58_55_51_/_0.06)]";

/** Text fields read as recessed, which is the inverse of every raised
 *  surface and agrees with the same light source. */
export const field =
  "rounded-field bg-[var(--surface)] text-[var(--ink)] ring-1 " +
  "shadow-[var(--well)] placeholder:text-[var(--ink-3)] " +
  "transition-colors duration-300";

export const shell = "mx-auto w-full max-w-[1400px] px-5 md:px-8";

/** Section rhythm. The page breathes. */
export const section = "py-24 md:py-32";

export const display =
  "font-[family-name:var(--font-display)] tracking-[-0.03em] leading-[1.02]";

export const eyebrow =
  "text-[11px] uppercase tracking-[0.2em] text-[var(--ink-3)] font-medium";
