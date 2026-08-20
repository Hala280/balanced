import { cx } from "@/lib/format";
import { shell } from "@/lib/ui";
import { ProductCardSkeleton } from "@/components/product-card";

export default function Loading() {
  return (
    <div className={cx(shell, "pb-24 pt-10 md:pt-14")}>
      <div className="skeleton h-4 w-48 rounded-full" />
      <div className="space-y-4 py-8 md:py-10">
        <div className="skeleton h-12 w-80 max-w-full rounded-full" />
        <div className="skeleton h-4 w-full max-w-xl rounded-full" />
      </div>
      <div className="skeleton h-12 w-full rounded-full" />
      <div className="mt-10 grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
