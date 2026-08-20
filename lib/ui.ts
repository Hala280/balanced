/* Shared class recipes. Keeping these in one place is what stops the radius
   and easing systems drifting apart across twenty components.

   Shape rule for the whole site:
     interactive controls  -> pill
     media and cards       -> 20px  (rounded-surface)
     bezel wrappers        -> 26px  (rounded-bezel)
     inner chips and notes -> 14px  (rounded-inner)
     text fields           -> 12px  (rounded-field)                        */

export const EASE = "cubic-bezier(0.32,0.72,0,1)";

export const btn = {
  base:
    "group inline-flex items-center justify-center gap-3 rounded-full font-medium " +
    "whitespace-nowrap transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] " +
    "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45",

  primary:
    "bg-[var(--accent)] text-[var(--on-accent)] hover:bg-[var(--accent-hover)] " +
    "shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)]",

  secondary:
    "bg-[var(--surface)] text-[var(--ink)] ring-1 ring-[var(--line)] " +
    "hover:ring-[var(--line-strong)] hover:bg-[var(--paper-2)]",

  quiet:
    "text-[var(--ink-2)] hover:text-[var(--ink)] underline underline-offset-4 " +
    "decoration-[var(--line-strong)] hover:decoration-[var(--ink)]",

  lg: "h-13 px-7 text-[15px]",
  md: "h-11 px-6 text-[14px]",
  sm: "h-9 px-4 text-[13px]",
};

/** The nested circle that carries a trailing arrow inside a button. */
export const btnIcon =
  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-current/10 " +
  "transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] " +
  "group-hover:translate-x-[3px] group-hover:-translate-y-[1px] group-hover:scale-105";

/** Outer shell of the double bezel. The inner core sits inside at 20px. */
export const bezel =
  "rounded-bezel bg-[var(--surface)]/60 p-1.5 ring-1 ring-[var(--line)] " +
  "transition-shadow duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]";

export const bezelCore =
  "rounded-surface overflow-hidden bg-[var(--surface)] " +
  "shadow-[inset_0_1px_0_rgb(255_255_255_/_0.5)]";

export const shell = "mx-auto w-full max-w-[1400px] px-5 md:px-8";

/** Section rhythm. The page breathes. */
export const section = "py-24 md:py-32";

export const display =
  "font-[family-name:var(--font-display)] tracking-[-0.03em] leading-[1.02]";

export const eyebrow =
  "text-[11px] uppercase tracking-[0.2em] text-[var(--ink-3)] font-medium";
