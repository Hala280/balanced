import { newArrivals } from "@/lib/products";
import { cx } from "@/lib/format";
import { display, eyebrow, section, shell } from "@/lib/ui";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";

export function NewArrivals() {
  const products = newArrivals(8);

  return (
    <section className={cx(shell, section)}>
      <Reveal>
        <p className={eyebrow}>Just landed</p>
        <h2 className={cx(display, "mt-3 max-w-[18ch] text-[clamp(1.75rem,3.4vw,2.5rem)] text-[var(--ink)]")}>
          The pieces we made most of
        </h2>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p, i) => (
          <Reveal key={p.slug} delay={Math.min(i, 3) * 0.06}>
            <ProductCard product={p} priority={i < 4} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
