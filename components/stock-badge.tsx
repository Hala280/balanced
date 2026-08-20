import { stockState } from "@/lib/types";
import { cx } from "@/lib/format";

/**
 * Availability, stated in words rather than in colour alone.
 * Sold out at zero, almost sold out below fifteen units, in stock above it.
 * The dot is here because it carries real state, not as decoration.
 */
export function StockBadge({
  quantity,
  showCount = false,
  className,
}: {
  quantity: number;
  showCount?: boolean;
  className?: string;
}) {
  const state = stockState(quantity);

  if (state === "in") {
    return (
      <span className={cx("inline-flex items-center gap-2 text-[13px] text-[var(--ink-3)]", className)}>
        In stock
      </span>
    );
  }

  if (state === "low") {
    return (
      <span
        className={cx(
          "inline-flex items-center gap-2 rounded-inner bg-[var(--accent-soft)] px-2.5 py-1",
          "text-[12px] font-medium text-[var(--accent)] ring-1 ring-[var(--accent-line)]",
          className,
        )}
      >
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
        {showCount ? `Almost sold out, ${quantity} left` : "Almost sold out"}
      </span>
    );
  }

  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-inner bg-[var(--surface-sunk)] px-2.5 py-1",
        "text-[12px] font-medium text-[var(--ink-3)] ring-1 ring-[var(--line)]",
        className,
      )}
    >
      Sold out
    </span>
  );
}
