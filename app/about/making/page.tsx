import type { Metadata } from "next";
import { CONTACT } from "@/lib/policies";
import {
  Bullets,
  COMPANY_NAV,
  ContentPage,
  DataTable,
  Section,
  ShortVersion,
} from "@/components/content/blocks";
import { Plate } from "@/components/plate";

export const metadata: Metadata = {
  title: "Where we make",
  description:
    "The workshop in Maadi, the mills in Mahalla and Damietta, how a style gets from a sketch to a production run, and what the people who sew it are paid.",
};

export default function MakingPage() {
  return (
    <ContentPage
      section="Company"
      title="Where we make"
      lede="One workshop in Maadi, three mills, two production runs a year. Small enough that we can name everyone involved, which is the point."
      nav={COMPANY_NAV}
      current="/about/making"
      updated="August 2026"
    >
      <ShortVersion
        points={[
          "Cut and sewn in a workshop in Maadi, twelve minutes from the studio.",
          "Twenty two people, on written contracts with social insurance, paid monthly.",
          "Cotton from Mahalla, denim woven to order, linen from a European spinner.",
          "You are welcome to visit. Message us and we will arrange a morning.",
        ]}
      />

      <Section title="The workshop">
        <p>
          Everything we sell is made in one workshop in Maadi. We do not split production across
          suppliers to chase a lower unit price, because the moment you do that you stop being
          able to answer basic questions about your own clothes.
        </p>
        <p>
          Twenty two people work there. Six machinists on flat lock and overlock, four on
          lockstitch, two patternmakers, a cutter, a presser, three in quality control, and the
          rest across finishing and dispatch. Samples come back the same afternoon, which is the
          only reason a fit gets revised four or five times before it is signed off.
        </p>
        <div className="rounded-bezel bg-[var(--surface)]/50 p-1.5 ring-1 ring-[var(--line)]">
          <Plate
            tone="#d5d2c9"
            ratio="aspect-[16/10]"
            caption="Workshop floor. Machinists at work, wide shot."
          />
        </div>
      </Section>

      <Section title="What the people making your clothes get">
        <Bullets
          items={[
            "A written contract and social insurance registration from the first day, not after a probation period.",
            "Monthly salary, paid on the twenty fifth, never in arrears and never by the piece.",
            "Private medical cover, extended to the workshop team on the same terms as the studio team.",
            "Overtime paid at the statutory rate when a run overshoots, and we would rather move a launch date than run a night shift.",
          ]}
        />
        <p>
          Paying monthly rather than per piece costs more and is slower. It also means a
          machinist who slows down to fix a seam properly is not choosing between quality and her
          own wage, which is the trade that quietly ruins most garment production.
        </p>
      </Section>

      <Section title="The cloth">
        <DataTable
          caption="Fabric sources"
          columns={["Fabric", "Where", "Used in"]}
          rows={[
            [
              "Cotton jersey and poplin",
              "A spinner and knitter in Mahalla El Kubra, Gharbia",
              "Tees, tanks, sweats, shirts, jersey dresses",
            ],
            [
              "Denim",
              "Woven to our specification, finished in Tenth of Ramadan",
              "Every jean and the denim short",
            ],
            [
              "Linen",
              "European flax, spun and woven in Europe, garment washed here",
              "Shirts, blouses, midi dress, linen short",
            ],
            [
              "Trims and labels",
              "Cairo, within a morning's drive of the workshop",
              "Buttons, zips, woven labels, thread",
            ],
          ]}
        />
        <p>
          Egyptian cotton is a real advantage and also a phrase that gets used loosely. Ours is
          extra long staple grown in the Delta and spun in Mahalla, and the reason it matters is
          not romance. Longer fibres mean fewer ends poking out of the yarn, which means less
          pilling on a tee after twenty washes.
        </p>
        <p>
          We hold the same fabrics across seasons on purpose. A restock should match the piece
          already in your wardrobe rather than being a near miss in a slightly different weight.
        </p>
      </Section>

      <Section title="From sketch to a run">
        <Bullets
          items={[
            "The block comes first. Shoulders, armholes and rises are drafted once and reused across every category, so a medium is a medium everywhere.",
            "First sample, then a fitting on real bodies in the studio. Not on a mannequin and not on one body type.",
            "Three to five revisions is normal. A style that needs more than six usually gets dropped instead.",
            "A pre production run of about thirty pieces, worn by us for a month, washed repeatedly.",
            "Only then the full run, which is between two hundred and eight hundred pieces depending on the style.",
          ]}
        />
        <p>
          Two production runs a year, with restocks in between. When a style sells out we wait
          for the same fabric rather than substituting a similar one, which is why a restock can
          take six weeks and why we will tell you the date instead of quietly changing the
          composition.
        </p>
      </Section>

      <Section title="What we are not">
        <p>
          We are not carbon neutral, we do not have a recycled fibre programme, and we have not
          audited the flax farms behind our linen. Those are real gaps and we would rather list
          them than buy a certificate.
        </p>
        <p>
          What we can stand behind is narrow and checkable: one workshop, named mills, contracts
          and insurance for everyone who sews, and a repair service that keeps pieces in use.
        </p>
      </Section>

      <Section title="Come and see it">
        <p>
          The workshop takes visitors on Tuesday and Wednesday mornings. Message {CONTACT.whatsapp}{" "}
          or email {CONTACT.email} a few days ahead. There is no tour script and no showroom at
          the end of it, just the floor and whoever is working that day.
        </p>
      </Section>
    </ContentPage>
  );
}
