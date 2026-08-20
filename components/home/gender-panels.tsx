import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { GENDERS } from "@/lib/types";
import { cx } from "@/lib/format";
import { display, section, shell } from "@/lib/ui";
import { Plate } from "@/components/plate";
import { Reveal } from "@/components/reveal";

const TONE: Record<string, string> = {
  women: "#ded8cc",
  men: "#d0c9bb",
};

/* One shot per section, both black so the pair reads as a set rather than as
   two unrelated pictures. The tone behind each is the ground it decodes over. */
const SHOT: Record<string, { src: string; alt: string }> = {
  women: {
    src: "/products/everyday-rib-tank/black-1.webp",
    alt: "Everyday Rib Tank in black",
  },
  men: {
    src: "/products/heavyweight-crew-tee/black-1.webp",
    alt: "Heavyweight Crew Tee in black",
  },
};

export function GenderPanels() {
  return (
    <section className={cx(shell, section, "pt-4 md:pt-8")}>
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        {GENDERS.map((g, i) => (
          <Reveal key={g.slug} delay={i * 0.08}>
            <Link
              href={`/${g.slug}`}
              className={cx(
                "group relative block overflow-hidden rounded-bezel ring-1 ring-[var(--line)]",
                "transition-shadow duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
                "hover:shadow-[var(--shadow-lift)]",
              )}
            >
              <div className="overflow-hidden">
                <Plate
                  tone={TONE[g.slug]}
                  src={SHOT[g.slug].src}
                  alt={SHOT[g.slug].alt}
                  sizes="(min-width:768px) 48vw, 100vw"
                  priority={i === 0}
                  ratio="aspect-[4/5] md:aspect-[3/4]"
                  className={cx(
                    "rounded-none transition-transform duration-[1100ms]",
                    "ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform group-hover:scale-[1.05]",
                  )}
                />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <div className="rounded-surface bg-[var(--surface)]/85 p-5 backdrop-blur-md ring-1 ring-[var(--line)] md:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className={cx(display, "text-[clamp(1.75rem,3.4vw,2.5rem)] text-[var(--ink)]")}>
                      {g.label}
                    </h2>
                    <span
                      className={cx(
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
                        "bg-[var(--accent)] text-[var(--on-accent)] transition-transform duration-500",
                        "ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:-translate-y-1",
                      )}
                    >
                      <ArrowUpRight size={17} weight="light" />
                    </span>
                  </div>
                  <p className="mt-2 max-w-[44ch] text-[14px] leading-relaxed text-[var(--ink-2)]">
                    {g.blurb}
                  </p>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
