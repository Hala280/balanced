import Link from "next/link";
import { Plus } from "@phosphor-icons/react/dist/ssr";
import type { Product } from "@/lib/types";
import { price } from "@/lib/format";
import { DELIVERY, RETURNS, SHIPPING_ZONES } from "@/lib/policies";

function Row({
  summary,
  children,
  open = false,
}: {
  summary: string;
  children: React.ReactNode;
  open?: boolean;
}) {
  return (
    <details open={open} className="group border-b border-[var(--line)]">
      <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-[15px] text-[var(--ink)] [&::-webkit-details-marker]:hidden">
        {summary}
        <Plus
          size={16}
          weight="light"
          className="shrink-0 text-[var(--ink-2)] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-open:rotate-45"
        />
      </summary>
      <div className="pb-6 text-[14.5px] leading-relaxed text-[var(--ink-2)]">{children}</div>
    </details>
  );
}

export function ProductDetails({ product }: { product: Product }) {
  return (
    <div className="border-t border-[var(--line)]">
      <Row summary="Fit and construction" open>
        <p>{product.description}</p>
        <p className="mt-3">{product.fit}</p>
      </Row>

      <Row summary="Fabric and wash care">
        <p className="text-[var(--ink)]">{product.fabric}</p>
        <ul className="mt-3 space-y-1.5">
          {product.care.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </Row>

      <Row summary="Delivery and returns">
        <p>
          {SHIPPING_ZONES[0].name} arrives in {SHIPPING_ZONES[0].days}, the rest of Egypt in two
          to six. Delivery is free over {price(DELIVERY.freeShippingThreshold)}, and{" "}
          {price(SHIPPING_ZONES[0].fee)} to {price(SHIPPING_ZONES[SHIPPING_ZONES.length - 1].fee)}{" "}
          by zone below it.
        </p>
        <p className="mt-3">
          Exchanges and returns are open for {RETURNS.windowDays} days on unworn pieces with the
          tag still on. Bring it to the Maadi studio or book a pickup from your order page.
        </p>
        <p className="mt-3">
          <Link
            href="/help/delivery"
            className="underline underline-offset-4 decoration-[var(--line-strong)] transition-colors hover:text-[var(--ink)] hover:decoration-[var(--ink)]"
          >
            Full delivery rates by zone
          </Link>
          {" and "}
          <Link
            href="/help/returns"
            className="underline underline-offset-4 decoration-[var(--line-strong)] transition-colors hover:text-[var(--ink)] hover:decoration-[var(--ink)]"
          >
            how returns work
          </Link>
          .
        </p>
      </Row>
    </div>
  );
}
