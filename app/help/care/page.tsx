import type { Metadata } from "next";
import { CARE_GROUPS, CARE_LOCAL_NOTES, CONTACT } from "@/lib/policies";
import {
  Bullets,
  ContentPage,
  DataTable,
  HELP_NAV,
  Section,
  ShortVersion,
} from "@/components/content/blocks";

export const metadata: Metadata = {
  title: "Fabric and care",
  description:
    "How to wash cotton jersey, denim, linen, knitwear and poplin so they last, with notes for Cairo water and Egyptian sun.",
};

export default function CarePage() {
  return (
    <ContentPage
      section="Help"
      title="Fabric and care"
      lede="Most clothes are ruined by heat and by too much detergent, not by wearing them. Here is what each fabric in the range needs."
      nav={HELP_NAV}
      current="/help/care"
      updated="August 2026"
    >
      <ShortVersion
        points={[
          "Wash cold, on a gentle cycle, inside out. That covers nearly everything we make.",
          "Dry in shade. Direct summer sun here fades a dark cotton faster than washing does.",
          "Use about half the detergent the box recommends, because Cairo water is hard.",
          "Repairs are free in the first year. Buttons, seams, hems, belt loops.",
        ]}
      />

      <Section title="By fabric">
        <DataTable
          caption="Wash care by fabric group"
          columns={["Fabric", "Wash", "Dry", "Press"]}
          rows={CARE_GROUPS.map((g) => [
            <span key={g.fabric}>
              {g.fabric}
              <span className="mt-1 block text-[12.5px] font-normal text-[var(--ink-3)]">
                {g.found}
              </span>
            </span>,
            g.wash,
            g.dry,
            g.press,
          ])}
        />
      </Section>

      <Section title="Why each one behaves the way it does">
        <div className="space-y-6">
          {CARE_GROUPS.map((g) => (
            <div key={g.fabric}>
              <h3 className="text-[15px] font-medium text-[var(--ink)]">{g.fabric}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--ink-2)]">{g.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Washing clothes in Egypt">
        <div className="grid gap-4 sm:grid-cols-3">
          {CARE_LOCAL_NOTES.map((n) => (
            <div
              key={n.title}
              className="rounded-surface bg-[var(--surface)] p-5 ring-1 ring-[var(--line)]"
            >
              <h3 className="text-[14.5px] font-medium text-[var(--ink)]">{n.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ink-2)]">{n.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Reading the label">
        <p>
          Every piece carries a woven label with the fabric composition in Arabic and English and
          the standard wash symbols. If the label has faded or you cut it out, the fabric and care
          lines on the product page say the same thing.
        </p>
        <Bullets
          items={[
            "A tub with a number is the maximum water temperature in Celsius. A line under the tub means a gentle cycle.",
            "A crossed out triangle means no bleach, and that applies to every piece we make.",
            "A square with a circle is tumble drying. One dot inside is low heat, a cross through it means do not.",
            "Dots in the iron symbol are heat. One is low for synthetics, two is medium for cotton, three is high for linen.",
          ]}
        />
      </Section>

      <Section title="Repairs and alterations">
        <p>
          The workshop repairs anything we made, free for the first year from purchase and at cost
          after that. Hems taken up, buttons replaced, seams restitched, belt loops rebuilt,
          zips changed.
        </p>
        <p>
          Bring the piece to the Maadi studio, or message {CONTACT.whatsapp} and send it back with
          a courier pickup. Turnaround is three to five working days. We would rather repair a
          jean twice than sell you a third one.
        </p>
      </Section>

      <Section title="When it is finished">
        <p>
          Bring worn out Balanced pieces back to the studio. Cotton and denim go to a recycler in
          Tenth of Ramadan who shreds them into industrial wiping cloth and insulation fibre, and
          you get credit towards the next thing. Nothing we take back goes to landfill through us.
        </p>
      </Section>
    </ContentPage>
  );
}
