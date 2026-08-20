import type { Metadata } from "next";
import { DELIVERY, PAYMENT_METHODS, SHIPPING_ZONES } from "@/lib/policies";
import { price } from "@/lib/format";
import {
  Bullets,
  ContentPage,
  DataTable,
  DefinitionList,
  HELP_NAV,
  Section,
  ShortVersion,
} from "@/components/content/blocks";

export const metadata: Metadata = {
  title: "Delivery",
  description:
    "Shipping rates and delivery times for every Egyptian governorate, payment methods, and how cash on delivery works.",
};

export default function DeliveryPage() {
  return (
    <ContentPage
      section="Help"
      title="Delivery"
      lede="What it costs, how long it takes, and what happens if you are not home. Rates are by zone because a parcel to Aswan does not cost what a parcel to Maadi costs."
      nav={HELP_NAV}
      current="/help/delivery"
      updated="August 2026"
    >
      <ShortVersion
        points={[
          `Free delivery anywhere in Egypt over ${price(DELIVERY.freeShippingThreshold)}.`,
          `Orders placed before ${DELIVERY.cutOff} leave the studio in ${DELIVERY.dispatchWindow}.`,
          "Greater Cairo arrives in 1 to 2 working days, the rest of the country in 2 to 6.",
          "Cash on delivery works nationwide. We confirm on WhatsApp before dispatch.",
        ]}
      />

      <Section title="Rates and times by zone">
        <p>
          The fee is calculated from the governorate on your address at checkout. Working days
          run {DELIVERY.workingWeek.toLowerCase()}
        </p>
        <DataTable
          caption="Delivery fees and times by Egyptian zone"
          columns={["Zone", "Covers", "Fee", "Arrives"]}
          rows={SHIPPING_ZONES.map((z) => [
            z.name,
            <span key={z.zone} className="text-[13.5px]">
              {z.areas}
            </span>,
            <span key={`${z.zone}-fee`} className="tnum whitespace-nowrap">
              {price(z.fee)}
            </span>,
            <span key={`${z.zone}-days`} className="whitespace-nowrap">
              {z.days}
            </span>,
          ])}
        />
        <p>
          Every zone ships free over {price(DELIVERY.freeShippingThreshold)}, including Zone 5.
          We do not discount the threshold by region, because the point of it is that you can
          plan around one number.
        </p>
      </Section>

      <Section title="How the timing actually works">
        <p>
          Two clocks run, and brands often quote only the second one. The first is dispatch, the
          time between your order landing and the parcel leaving us. The second is transit, the
          time {DELIVERY.courier} takes to carry it.
        </p>
        <Bullets
          items={[
            `Dispatch takes ${DELIVERY.dispatchWindow}. Every order is checked and pressed before it is packed, which is where that time goes.`,
            "Transit is the range in the table above, counted from dispatch and not from your order.",
            `Friday is not a working day for us or for the courier. An order placed Thursday afternoon ships Saturday.`,
            "You get a tracking link by SMS and email the moment the parcel is scanned in.",
          ]}
        />
      </Section>

      <Section title="If you are not home">
        <p>
          The courier calls before arriving, so keep the number on your order reachable. If the
          first attempt misses you, {DELIVERY.courier} tries {DELIVERY.deliveryAttempts} times in
          total on separate days, then holds the parcel at the nearest hub for{" "}
          {DELIVERY.holdDays} days for you to collect.
        </p>
        <p>
          After that it comes back to us and we refund the order, minus the delivery fee if it
          was a cash on delivery order that was never opened. Message us before that point and we
          will simply reschedule.
        </p>
      </Section>

      <Section title="Getting the address right">
        <p>
          Most failed deliveries in Egypt are address problems, not courier problems. Two lines
          save the majority of them.
        </p>
        <Bullets
          items={[
            "Add a landmark. Building numbers are inconsistent in a lot of neighbourhoods, and the driver navigates by what he can see.",
            "Give a floor and an apartment number, and the building name if it has one.",
            "Use a mobile number you actually answer. The driver will call, and an unanswered call is what turns into a failed attempt.",
            "Compounds and gated areas: tell us the gate, and leave your name at security if visitors need clearing.",
          ]}
        />
      </Section>

      <Section title="Paying">
        <DefinitionList
          items={PAYMENT_METHODS.map((m) => ({ term: m.name, detail: m.detail }))}
        />
      </Section>

      <Section title="Cash on delivery, specifically">
        <p>
          Cash on delivery is still how a large share of Egypt shops online, so it stays
          available on every order up to {price(DELIVERY.codCeiling)}. There is an{" "}
          {price(DELIVERY.codHandlingFee)} handling fee, which is what the courier charges us to
          collect and bank the money.
        </p>
        <Bullets
          items={[
            "We send one WhatsApp message to confirm before dispatch. If we cannot reach you within 24 hours the order is held, not cancelled.",
            "Pay the driver in cash or by wallet transfer. Drivers carry limited change, so something close to the total helps.",
            "You may open the parcel and check the size and colour at the door. You may not try the piece on before paying.",
            "If it is wrong, refuse the parcel there and then. That costs you nothing and is faster than a return.",
          ]}
        />
      </Section>

      <Section title="Outside Egypt">
        <p>
          We ship internationally on request rather than through checkout. Message us with the
          pieces and the destination and we will quote the courier cost. Duties and customs
          charges in the destination country are yours to settle, and they are not included in
          anything we quote.
        </p>
      </Section>
    </ContentPage>
  );
}
