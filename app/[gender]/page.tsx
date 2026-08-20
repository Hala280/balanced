import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { GENDERS, categoriesFor, type Gender } from "@/lib/types";
import { productsIn } from "@/lib/products";
import { cx } from "@/lib/format";
import { btn, btnIcon, display, section, shell } from "@/lib/ui";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";

export function generateStaticParams() {
  return GENDERS.map((g) => ({ gender: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ gender: string }>;
}): Promise<Metadata> {
  const { gender } = await params;
  const meta = GENDERS.find((g) => g.slug === gender);
  if (!meta) return {};
  return { title: meta.label, description: meta.blurb };
}

export default async function GenderPage({ params }: { params: Promise<{ gender: string }> }) {
  const { gender } = await params;
  const meta = GENDERS.find((g) => g.slug === gender);
  if (!meta) notFound();

  const categories = categoriesFor(gender as Gender);

  return (
    <>
      <section className={cx(shell, "pb-10 pt-14 md:pb-14 md:pt-20")}>
        <Reveal>
          <h1 className={cx(display, "text-[clamp(2.5rem,6vw,4rem)] text-[var(--ink)]")}>
            {meta.label}
          </h1>
          <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-[var(--ink-2)]">
            {meta.blurb}
          </p>
        </Reveal>
      </section>

      {categories.map((c, index) => {
        const products = productsIn(gender, c.slug).slice(0, 4);

        return (
          <section
            key={c.slug}
            className={cx(
              shell,
              "pb-16 md:pb-20",
              index === 0 && "border-t border-[var(--line)] pt-14 md:pt-16",
              index > 0 && "pt-4",
            )}
          >
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className={cx(display, "text-[clamp(1.5rem,3vw,2.1rem)] text-[var(--ink)]")}>
                    {c.label}
                  </h2>
                  <p className="mt-2 max-w-[54ch] text-[14.5px] leading-relaxed text-[var(--ink-2)]">
                    {c.blurb}
                  </p>
                </div>
                <Link
                  href={`/${gender}/${c.slug}`}
                  className={cx(btn.base, btn.secondary, btn.md, "pr-2")}
                >
                  All {c.label.toLowerCase()}
                  <span className={btnIcon}>
                    <ArrowRight size={14} weight="light" />
                  </span>
                </Link>
              </div>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((p, i) => (
                <Reveal key={p.slug} delay={Math.min(i, 3) * 0.06}>
                  <ProductCard product={p} priority={index === 0 && i < 4} />
                </Reveal>
              ))}
            </div>
          </section>
        );
      })}

      <section className={cx(shell, section, "pt-0")}>
        <div className="rounded-bezel bg-[var(--paper-2)] p-8 ring-1 ring-[var(--line)] md:p-12">
          <div className="max-w-[46ch]">
            <h2 className={cx(display, "text-[clamp(1.4rem,2.6vw,1.9rem)] text-[var(--ink)]")}>
              Not sure of your size?
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--ink-2)]">
              Every style is drafted on the same block, so once you know your size in one piece
              you know it across the range. The chart lists body measurements in centimetres.
            </p>
            <Link href="/size-guide" className={cx(btn.base, btn.primary, btn.md, "mt-6 pr-2")}>
              Open the size guide
              <span className={btnIcon}>
                <ArrowRight size={14} weight="light" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
