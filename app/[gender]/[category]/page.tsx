import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATEGORIES, findCategory, type Gender } from "@/lib/types";
import { productsIn } from "@/lib/products";
import { cx } from "@/lib/format";
import { display, shell } from "@/lib/ui";
import { CategoryBrowser } from "@/components/category-browser";
import { Reveal } from "@/components/reveal";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ gender: c.gender, category: c.slug }));
}

/**
 * Only the routed categories exist. Without this, `loading.tsx` streams a 200
 * shell before `notFound()` runs, so a retired category such as /men/jeans
 * answers 200 with an empty body instead of a real 404.
 */
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ gender: string; category: string }>;
}): Promise<Metadata> {
  const { gender, category } = await params;
  const meta = findCategory(gender as Gender, category);
  if (!meta) return {};
  const who = gender === "women" ? "Women" : "Men";
  return { title: `${who} ${meta.label.toLowerCase()}`, description: meta.blurb };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ gender: string; category: string }>;
}) {
  const { gender, category } = await params;
  const meta = findCategory(gender as Gender, category);
  if (!meta) notFound();

  const products = productsIn(gender, category);
  const who = gender === "women" ? "Women" : "Men";

  return (
    <div className={cx(shell, "pb-24 pt-10 md:pt-14")}>
      <nav aria-label="Breadcrumb" className="text-[13px] text-[var(--ink-3)]">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="transition-colors hover:text-[var(--ink)]">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href={`/${gender}`} className="transition-colors hover:text-[var(--ink)]">
              {who}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-[var(--ink-2)]">{meta.label}</li>
        </ol>
      </nav>

      <Reveal>
        <header className="max-w-[60ch] py-8 md:py-10">
          <h1 className={cx(display, "text-[clamp(2.25rem,5vw,3.5rem)] text-[var(--ink)]")}>
            {who} {meta.label.toLowerCase()}
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-[var(--ink-2)]">{meta.blurb}</p>
        </header>
      </Reveal>

      <CategoryBrowser products={products} />
    </div>
  );
}
