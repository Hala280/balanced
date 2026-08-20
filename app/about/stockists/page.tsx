import type { Metadata } from "next";
import { CONTACT, STOCKISTS } from "@/lib/policies";
import {
  Bullets,
  COMPANY_NAV,
  ContentPage,
  Section,
  ShortVersion,
  Steps,
} from "@/components/content/blocks";

export const metadata: Metadata = {
  title: "Stockists",
  description:
    "Where to see and try Balanced in person, and how to enquire about carrying the range in your shop.",
};

export default function StockistsPage() {
  return (
    <ContentPage
      section="Company"
      title="Stockists"
      lede="The full range lives at the Maadi studio, with a fitting room and every colourway on the rail. Retail partners are added here as they open."
      nav={COMPANY_NAV}
      current="/about/stockists"
      updated="August 2026"
    >
      <ShortVersion
        points={[
          "The Maadi studio carries everything, Saturday to Thursday, 10:00 to 18:00.",
          "There is a fitting room, and no pressure to buy on the day.",
          "Pieces reserved online can be tried and collected in person, free of delivery.",
          `Shops interested in carrying the range: ${CONTACT.wholesaleEmail}.`,
        ]}
      />

      <Section title="Where to find us">
        <div className="grid gap-4 sm:grid-cols-2">
          {STOCKISTS.map((s) => (
            <div
              key={s.name}
              className="rounded-surface bg-[var(--surface)] p-5 ring-1 ring-[var(--line)]"
            >
              <h3 className="text-[15px] font-medium text-[var(--ink)]">{s.name}</h3>
              <address className="mt-2 text-[14px] not-italic leading-relaxed text-[var(--ink-2)]">
                {s.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-2 text-[13px] text-[var(--ink-3)]">{s.hours}</p>
              {s.note && (
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ink-2)]">{s.note}</p>
              )}
            </div>
          ))}
        </div>
        <p>
          That is the honest state of it. We would rather list one address that is true than pad
          the page with partners we do not have yet. As shops come on, they appear here with
          their own hours.
        </p>
      </Section>

      <Section title="Try before you buy">
        <p>
          Reserve up to four pieces online and collect them at the studio instead of having them
          delivered. Nothing is charged until you have tried them and decided, and there is no
          delivery fee either way.
        </p>
        <Bullets
          items={[
            "Message us with the styles, sizes and colours you want on the rail.",
            "We hold them for three working days from the moment you confirm.",
            "Try everything, take what works, leave the rest. No fee for a reservation you walk away from.",
          ]}
        />
      </Section>

      <Section title="Carrying Balanced in your shop">
        <p>
          We work with a small number of independent shops in Egypt and the Gulf. What we look
          for is a buyer who will actually merchandise the range rather than bury it, and a shop
          whose customers are already buying at this price.
        </p>
        <Steps
          steps={[
            {
              title: "Send an introduction",
              body: `Email ${CONTACT.wholesaleEmail} with your shop, its location, the brands you already carry and your buying season.`,
            },
            {
              title: "We send the line sheet",
              body: "Wholesale pricing, minimum order, lead times and the delivery windows for the current run.",
            },
            {
              title: "Samples and a call",
              body: "We send a sample set so you can feel the cloth and check the make, then talk through the order.",
            },
            {
              title: "First order",
              body: "Minimum thirty pieces across at least three styles. Lead time is four to six weeks from confirmation.",
            },
          ]}
        />
      </Section>

      <Section title="Terms we work on">
        <Bullets
          items={[
            "Wholesale, not consignment. We are too small to finance stock sitting on someone else's rail.",
            "Fifty percent on order, the balance before dispatch.",
            "No exclusivity by city, but we will not place two shops on the same street.",
            "Faulty pieces are replaced or credited without argument. Unsold stock is not returnable.",
            "Recommended retail is exactly what we charge here, and we ask partners to hold it.",
          ]}
        />
      </Section>
    </ContentPage>
  );
}
