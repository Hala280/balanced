import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS, findProduct, relatedTo } from "@/lib/products";
import { findCategory } from "@/lib/types";
import { cx } from "@/lib/format";
import { display, shell } from "@/lib/ui";
import { ProductView } from "@/components/pdp/product-view";
import { ProductDetails } from "@/components/pdp/details";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) return {};
  return { title: product.name, description: product.shortDescription };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  const category = findCategory(product.gender, product.category);
  const related = relatedTo(product, 4);
  const who = product.gender === "women" ? "Women" : "Men";

  return (
    <div className={cx(shell, "pb-24 pt-10 md:pt-14")}>
      <nav aria-label="Breadcrumb" className="mb-8 text-[13px] text-[var(--ink-3)]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={`/${product.gender}`} className="transition-colors hover:text-[var(--ink)]">
              {who}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link
              href={`/${product.gender}/${product.category}`}
              className="transition-colors hover:text-[var(--ink)]"
            >
              {category?.label}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-[var(--ink-2)]">{product.name}</li>
        </ol>
      </nav>

      <ProductView product={product} chart={category?.chart ?? "upper"} />

      <div className="mt-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <ProductDetails product={product} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <Reveal>
            <h2 className={cx(display, "text-[clamp(1.4rem,2.6vw,1.9rem)] text-[var(--ink)]")}>
              More {category?.label.toLowerCase()}
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={Math.min(i, 3) * 0.06}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
