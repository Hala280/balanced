import { cx } from "@/lib/format";
import { readableInk } from "@/lib/contrast";
import { display, eyebrow, section, shell } from "@/lib/ui";
import { Reveal } from "@/components/reveal";

/** Three points, three cells. The grid is shaped to the content rather than
 *  the content being padded out to fill a grid. */
const TONE_LARGE = "#dcd6ca";
const TONE_SMALL = "#cec7b9";

export function Making() {
  return (
    <section className={cx(shell, section)}>
      <Reveal>
        <p className={eyebrow}>How it is made</p>
        <h2 className={cx(display, "mt-3 max-w-[20ch] text-[clamp(1.75rem,3.4vw,2.5rem)] text-[var(--ink)]")}>
          Short supply chain, long lasting cloth
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-12 md:gap-5">
        <Reveal className="md:col-span-7 md:row-span-2">
          <article
            className="relative flex h-full min-h-[340px] flex-col justify-end overflow-hidden rounded-bezel p-7 ring-1 ring-[var(--line)] md:min-h-[440px] md:p-9"
            style={{ background: TONE_LARGE }}
            data-placeholder="editorial-photo"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(120% 90% at 78% 8%, rgb(255 255 255 / 0.5), transparent 62%)," +
                  "linear-gradient(190deg, transparent 40%, rgb(0 0 0 / 0.2))",
              }}
            />
            <div className="relative">
              <h3
                className={cx(display, "text-[clamp(1.5rem,2.6vw,2rem)]")}
                style={{ color: readableInk(TONE_LARGE, 4.5) }}
              >
                Cut and sewn in Maadi
              </h3>
              <p
                className="mt-3 max-w-[42ch] text-[14.5px] leading-relaxed"
                style={{ color: readableInk(TONE_LARGE, 4.5) }}
              >
                One workshop, twenty two people, twelve minutes from the studio. Samples come
                back the same afternoon, which is the only reason the fit gets this much
                attention before a style is signed off.
              </p>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.08} className="md:col-span-5">
          <article className="flex h-full flex-col justify-between rounded-bezel bg-[var(--surface)] p-7 ring-1 ring-[var(--line)] md:p-8">
            <h3 className={cx(display, "text-[22px] text-[var(--ink)]")}>One block, every category</h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--ink-2)]">
              Shoulders, rises and armholes are drafted once and reused across the range. A
              medium in the tee and a medium in the linen shirt are drawn from the same
              measurements, so layering works without guesswork.
            </p>
          </article>
        </Reveal>

        <Reveal delay={0.14} className="md:col-span-5">
          <article
            className="relative flex h-full min-h-[200px] flex-col justify-end overflow-hidden rounded-bezel p-7 ring-1 ring-[var(--line)] md:p-8"
            style={{ background: TONE_SMALL }}
            data-placeholder="editorial-photo"
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(100% 80% at 20% 6%, rgb(255 255 255 / 0.45), transparent 60%)," +
                  "linear-gradient(200deg, transparent 44%, rgb(0 0 0 / 0.18))",
              }}
            />
            <div className="relative">
              <h3 className={cx(display, "text-[22px]")} style={{ color: readableInk(TONE_SMALL, 4.5) }}>
                Fabrics we keep
              </h3>
              <p
                className="mt-3 text-[14.5px] leading-relaxed"
                style={{ color: readableInk(TONE_SMALL, 4.5) }}
              >
                Egyptian cotton jersey, rigid denim and washed linen. Three mills, held across
                seasons so a restock matches what you already own.
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
