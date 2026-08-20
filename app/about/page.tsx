import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { cx } from "@/lib/format";
import { btn, btnIcon, display, shell } from "@/lib/ui";
import { Plate } from "@/components/plate";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "About",
  description: "Why Balanced makes a small range, cut on one block, in Cairo.",
};

export default function AboutPage() {
  return (
    <>
      <section className={cx(shell, "pb-16 pt-14 md:pt-20")}>
        <Reveal>
          <h1 className={cx(display, "max-w-[16ch] text-[clamp(2.5rem,6.5vw,4.5rem)] text-[var(--ink)]")}>
            A small range, made close to home.
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-7 max-w-[60ch] text-[17px] leading-relaxed text-[var(--ink-2)]">
            Balanced started because we could not find plain clothes that fit properly and lasted
            more than a season. So we drafted one block, found a workshop twelve minutes from the
            studio, and kept the range small enough to check every piece.
          </p>
        </Reveal>
      </section>

      <section className={cx(shell, "pb-20")}>
        <Reveal>
          <div className="rounded-bezel bg-[var(--surface)]/50 p-1.5 ring-1 ring-[var(--line)]">
            <Plate
              tone="#dad4c8"
              ratio="aspect-[16/9]"
              caption="Workshop, wide shot. Machines running, people working."
            />
          </div>
        </Reveal>
      </section>

      <section className={cx(shell, "pb-24")}>
        <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
          <Reveal>
            <h2 className={cx(display, "text-[24px] text-[var(--ink)]")}>The block</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-2)]">
              Shoulders, armholes and rises are drafted once and reused. It sounds like a
              limitation and it is, deliberately. It means a medium is a medium across the range,
              and it means we spend fitting time on the pieces rather than on redrawing the same
              curves every season.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className={cx(display, "text-[24px] text-[var(--ink)]")}>The cloth</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-2)]">
              Egyptian cotton jersey and poplin from a mill in Mahalla, rigid denim woven for us,
              and washed linen. We hold the same fabrics across seasons so a restock matches the
              piece you already own instead of being a near miss.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <h2 className={cx(display, "text-[24px] text-[var(--ink)]")}>The people</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-2)]">
              Twenty two people in a workshop in Maadi, paid monthly rather than by the piece.
              We visit weekly. You are welcome to come and see it, which is a low bar we think
              more brands should have to clear.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <h2 className={cx(display, "text-[24px] text-[var(--ink)]")}>The pace</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-2)]">
              Two production runs a year and restocks in between. When something sells out we
              would rather wait for the right fabric than substitute it, which is why a restock
              can take six weeks.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 flex flex-wrap gap-3">
            <Link href="/women" className={cx(btn.base, btn.primary, btn.lg, "pr-2")}>
              Shop women
              <span className={btnIcon}>
                <ArrowRight size={15} weight="light" />
              </span>
            </Link>
            <Link href="/men" className={cx(btn.base, btn.secondary, btn.lg)}>
              Shop men
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
