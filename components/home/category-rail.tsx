import Link from "next/link";
import { CATEGORIES } from "@/lib/types";
import { cx } from "@/lib/format";
import { display, shell } from "@/lib/ui";
import { Plate } from "@/components/plate";
import { Reveal } from "@/components/reveal";

/* One warm ladder, stepped by value rather than hue, so the rail reads as a
   run of surfaces in the same light instead of a run of different colours.
   Longer than CATEGORIES on purpose: it has room for the categories still
   waiting on their shoot. */
const TONE = ["#e4dfd5", "#d8d1c4", "#e0dacd", "#cec7b8", "#dcd5c9", "#d3ccbe"];

/* One shot per category, keyed the same way the rail is. Deliberately not the
   colours used in the hero or the gender panels, so the home page shows six
   different garments rather than the same three twice. A category with no
   entry here falls back to its colour plate. */
const SHOT: Record<string, { src: string; alt: string }> = {
  "women-tops": {
    src: "/products/boxy-poplin-shirt/lilac-1.webp",
    alt: "Boxy Poplin Shirt in lilac",
  },
  "women-jeans": {
    src: "/products/column-straight-jean/light-wash-1.webp",
    alt: "Column Straight Jean in light wash",
  },
  "women-dresses": {
    src: "/products/linen-midi-dress/baby-pink-1.jpg",
    alt: "Linen Midi Dress in baby pink",
  },
  "men-tops": {
    src: "/products/sahel-linen-shirt/mint-1.webp",
    alt: "Sahel Linen Shirt in mint",
  },
};

export function CategoryRail() {
  return (
    <section className="py-20 md:py-24">
      <div className={cx(shell, "mb-8 flex items-end justify-between gap-6")}>
        <h2 className={cx(display, "text-[clamp(1.6rem,3vw,2.25rem)] text-[var(--ink)]")}>
          Four categories, one wardrobe
        </h2>
      </div>

      {/* Rail rather than a grid, so the row reads as browsable at a glance. */}
      <div className="no-scrollbar snap-x snap-mandatory overflow-x-auto scroll-smooth">
        <ul className="flex gap-4 px-5 pb-2 md:px-8">
          {CATEGORIES.map((c, i) => (
            <li key={`${c.gender}-${c.slug}`} className="w-[68vw] shrink-0 snap-start sm:w-[42vw] lg:w-[22vw]">
              <Reveal delay={Math.min(i, 3) * 0.06}>
                <Link href={`/${c.gender}/${c.slug}`} className="group block">
                  <div className="overflow-hidden rounded-surface ring-1 ring-[var(--line)]">
                    <Plate
                      tone={TONE[i]}
                      src={SHOT[`${c.gender}-${c.slug}`]?.src}
                      alt={SHOT[`${c.gender}-${c.slug}`]?.alt}
                      sizes="(min-width:1024px) 22vw, (min-width:640px) 42vw, 68vw"
                      ratio="aspect-[3/4]"
                      className={cx(
                        "rounded-none transition-transform duration-[1000ms]",
                        "ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform group-hover:scale-[1.06]",
                      )}
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <p className="text-[15px] text-[var(--ink)]">
                      {c.gender === "women" ? "Women" : "Men"} {c.label.toLowerCase()}
                    </p>
                    <span className="text-[13px] text-[var(--ink-3)] transition-colors group-hover:text-[var(--ink)]">
                      View
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
