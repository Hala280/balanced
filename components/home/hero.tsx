import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { cx } from "@/lib/format";
import { btn, btnIcon, display, shell } from "@/lib/ui";
import { Plate } from "@/components/plate";
import { Reveal } from "@/components/reveal";

export function Hero() {
  return (
    <section className={cx(shell, "pb-20 pt-14 md:pb-28 md:pt-20")}>
      <div className="grid items-center gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-6 lg:col-span-6">
          <Reveal>
            <h1
              className={cx(
                display,
                "text-[clamp(2.75rem,7vw,4.75rem)] text-[var(--ink)]",
              )}
            >
              Basics that hold
              <br />
              their line.
            </h1>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 max-w-[46ch] text-[16px] leading-relaxed text-[var(--ink-2)] md:text-[17px]">
              Tops, jeans and dresses cut on one block in Cairo, so everything you own
              from us layers without fighting.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-9 flex flex-wrap gap-3">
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
        </div>

        {/* Two shots on slightly different depths: the full look, and the same
            shirt close enough to read the weave. Both carry the linen shirt so
            the inset looks like a detail of the picture above it, not a second
            garment. The hero is the LCP, so it loads with priority. */}
        <div className="md:col-span-6 lg:col-span-5 lg:col-start-8">
          <Reveal delay={0.1}>
            <div className="relative">
              <div className="rounded-bezel bg-[var(--surface)]/50 p-1.5 ring-1 ring-[var(--line)] shadow-[var(--shadow-soft)]">
                <Plate
                  tone="#e0dbd0"
                  src="/products/sahel-linen-shirt/white-1.webp"
                  alt="Sahel Linen Shirt in white, worn open over white linen trousers"
                  sizes="(min-width:1024px) 40vw, (min-width:768px) 48vw, 100vw"
                  priority
                  ratio="aspect-[4/5]"
                />
              </div>

              <div className="absolute -bottom-10 -left-6 hidden w-[42%] rounded-bezel bg-[var(--surface)]/70 p-1.5 ring-1 ring-[var(--line)] shadow-[var(--shadow-lift)] backdrop-blur-sm sm:block">
                <Plate
                  tone="#d2cbbd"
                  src="/products/sahel-linen-shirt/white-3.jpg"
                  alt="Close detail of the open weave linen at the collar and placket"
                  sizes="(min-width:1024px) 17vw, (min-width:768px) 20vw, 40vw"
                  ratio="aspect-square"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
