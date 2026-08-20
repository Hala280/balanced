import Link from "next/link";
import type { Metadata } from "next";
import { CONTACT, DELIVERY, RETURNS } from "@/lib/policies";
import { price } from "@/lib/format";
import {
  Bullets,
  ContentPage,
  LEGAL_NAV,
  LawNote,
  Section,
  ShortVersion,
} from "@/components/content/blocks";

/* NOTE FOR LAUNCH: drafted around Egyptian Consumer Protection Law No. 181 of
   2018 and its executive regulations. Have a lawyer review before publishing,
   and add your commercial register and tax card numbers below. */

export const metadata: Metadata = {
  title: "Terms",
  description:
    "The terms of sale for orders placed with Balanced: pricing, ordering, delivery, returns and liability.",
};

export default function TermsPage() {
  return (
    <ContentPage
      section="Legal"
      title="Terms"
      lede="The terms an order is placed under. Short, because a long one usually means someone is hiding in it."
      nav={LEGAL_NAV}
      current="/legal/terms"
      updated="August 2026"
    >
      <ShortVersion
        points={[
          "Prices are in Egyptian pounds and include VAT.",
          "A contract exists once we confirm your order, not when you click pay.",
          `${RETURNS.windowDays} days to return, ${RETURNS.faultyWindowDays} if the piece is faulty.`,
          "Egyptian law governs, and your statutory rights come before anything here.",
        ]}
      />

      <Section title="Who you are buying from">
        <p>
          Balanced, {CONTACT.address.join(", ")}. Commercial register and tax card numbers are
          printed on every invoice. Contact: {CONTACT.email}, {CONTACT.phone}.
        </p>
      </Section>

      <Section title="Ordering">
        <Bullets
          items={[
            "Placing an order is an offer to buy. The contract forms when we send the confirmation, which is also when stock is committed to you.",
            "If a piece sells out between your order and our confirmation, we will tell you and refund that line in full.",
            "Cash on delivery orders are confirmed by WhatsApp before dispatch. An order we cannot confirm within 24 hours is held, not cancelled.",
            "We may decline an order where the address is undeliverable, where previous cash on delivery parcels were refused, or where we suspect resale of pieces bought at a discount.",
          ]}
        />
      </Section>

      <Section title="Prices and payment">
        <Bullets
          items={[
            "All prices are in Egyptian pounds and include value added tax at the current rate.",
            "Delivery is charged by zone at checkout, and is free over " + price(DELIVERY.freeShippingThreshold) + ".",
            `Cash on delivery carries an ${price(DELIVERY.codHandlingFee)} handling fee and a ${price(DELIVERY.codCeiling)} ceiling.`,
            "Instalment plans through ValU or Sympl are contracts with that provider. Their terms, rates and any late fees are theirs, not ours.",
            "If a price is displayed wrongly through an obvious error, we will contact you before dispatch and you may cancel without penalty.",
          ]}
        />
      </Section>

      <Section title="Delivery">
        <p>
          Times quoted on the{" "}
          <Link
            href="/help/delivery"
            className="underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:decoration-[var(--ink)]"
          >
            delivery page
          </Link>{" "}
          are estimates in working days and are not guarantees. Risk passes to you when the parcel
          is handed over at your address. Where a delivery fails after{" "}
          {DELIVERY.deliveryAttempts} attempts and a {DELIVERY.holdDays} day hold, the order
          returns to us and is refunded less the delivery fee.
        </p>
      </Section>

      <Section title="Returns and your statutory rights">
        <LawNote>
          Consumer Protection Law No. 181 of 2018 gives you 14 days to return or exchange a
          purchase in its original condition with the receipt, and 30 days where the goods are
          defective or do not match the description. For distance selling it also allows
          cancellation within 7 days of placing the order. Nothing in these terms limits those
          rights, and where anything here conflicts with them, the law wins.
        </LawNote>
        <p>
          Our own process, including free pickup and how refunds reach you, is on the{" "}
          <Link
            href="/help/returns"
            className="underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:decoration-[var(--ink)]"
          >
            exchanges and returns page
          </Link>
          .
        </p>
      </Section>

      <Section title="Product descriptions">
        <p>
          We describe fabric, fit and measurements as accurately as we can, and measurements carry
          a tolerance of about one centimetre because cloth is cut by people. Screens render
          colour differently, so a colourway may vary slightly from what you see. Natural fibres
          vary between production runs, and washed linen and denim in particular are meant to.
        </p>
      </Section>

      <Section title="Liability">
        <Bullets
          items={[
            "We are responsible for the goods being as described, of satisfactory quality and fit for normal use.",
            "We are not responsible for damage caused by ignoring the care instructions, by alterations made elsewhere, or by fair wear over time.",
            "Nothing here excludes liability that Egyptian law does not allow us to exclude.",
          ]}
        />
      </Section>

      <Section title="Intellectual property">
        <p>
          The name, the photography, the copy and the patterns are ours. Buying a piece buys the
          piece. Reproducing our patterns or photography for commercial use is not included.
        </p>
      </Section>

      <Section title="Complaints and law">
        <p>
          Send complaints to {CONTACT.email} and we will respond within one working day. You may
          also raise a complaint with the Consumer Protection Agency. These terms are governed by
          Egyptian law and disputes fall to the Egyptian courts.
        </p>
      </Section>
    </ContentPage>
  );
}
