import { cx } from "@/lib/format";
import { display, shell } from "@/lib/ui";
import { Reveal } from "@/components/reveal";

/** A single full-width type moment. The message is the layout here, which is
 *  the one place on this page where centring is the right call. */
export function Statement() {
  return (
    <section className="border-y border-[var(--line)] bg-[var(--paper-2)] py-24 md:py-32">
      <div className={cx(shell, "text-center")}>
        <Reveal>
          <p
            className={cx(
              display,
              "mx-auto max-w-[22ch] text-[clamp(1.9rem,5vw,3.5rem)] text-[var(--ink)]",
            )}
          >
            We would rather make forty pieces properly than four hundred badly.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-7 max-w-[54ch] text-[15px] leading-relaxed text-[var(--ink-2)] md:text-[16px]">
            Every style is cut on the same block and fitted on real bodies in the studio before
            it goes into production. When a fabric works, we keep it and build the next season
            around it instead of starting over.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
