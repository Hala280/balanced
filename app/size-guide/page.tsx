import type { Metadata } from "next";
import { cx } from "@/lib/format";
import { display, shell } from "@/lib/ui";
import { SizeTables } from "@/components/size-tables";

export const metadata: Metadata = {
  title: "Size guide",
  description: "Body measurements in centimetres and inches for every Balanced category.",
};

export default function SizeGuidePage() {
  return (
    <div className={cx(shell, "max-w-[900px] pb-24 pt-14 md:pt-20")}>
      <h1 className={cx(display, "text-[clamp(2.25rem,5vw,3.25rem)] text-[var(--ink)]")}>
        Size guide
      </h1>
      <p className="mt-4 max-w-[58ch] text-[16px] leading-relaxed text-[var(--ink-2)]">
        These are body measurements, not garment measurements. Measure over light clothing and
        keep the tape level. Each style page notes whether it is cut close, regular or relaxed.
      </p>

      <div className="mt-10">
        <SizeTables />
      </div>
    </div>
  );
}
