import Link from "next/link";
import { cx } from "@/lib/format";
import { btn, display, shell } from "@/lib/ui";

export default function NotFound() {
  return (
    <div className={cx(shell, "flex min-h-[60dvh] flex-col items-center justify-center py-24 text-center")}>
      <h1 className={cx(display, "text-[clamp(2rem,5vw,3rem)] text-[var(--ink)]")}>
        That page is not here
      </h1>
      <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-[var(--ink-2)]">
        The link may be old, or the style may have sold through and come off the site.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/women" className={cx(btn.base, btn.primary, btn.md)}>
          Shop women
        </Link>
        <Link href="/men" className={cx(btn.base, btn.secondary, btn.md)}>
          Shop men
        </Link>
      </div>
    </div>
  );
}
