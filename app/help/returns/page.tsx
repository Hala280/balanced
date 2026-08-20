import Link from "next/link";
import type { Metadata } from "next";
import { CONTACT, RETURNS, RETURN_CONDITIONS, RETURN_EXCLUSIONS } from "@/lib/policies";
import { price } from "@/lib/format";
import {
  Bullets,
  ContentPage,
  HELP_NAV,
  LawNote,
  Section,
  ShortVersion,
  Steps,
} from "@/components/content/blocks";

export const metadata: Metadata = {
  title: "Exchanges and returns",
  description:
    "Fourteen days to return or exchange, thirty if the piece is faulty, and how refunds work on cash on delivery orders.",
};

export default function ReturnsPage() {
  return (
    <ContentPage
      section="Help"
      title="Exchanges and returns"
      lede="Fourteen days, unworn, tags on. Exchanges are the easy path and we collect from your door in Cairo and Alexandria."
      nav={HELP_NAV}
      current="/help/returns"
      updated="August 2026"
    >
      <ShortVersion
        points={[
          `${RETURNS.windowDays} days from the parcel arriving, for a refund or an exchange.`,
          `${RETURNS.faultyWindowDays} days if the piece is faulty, and we cover the shipping both ways.`,
          `Free pickup for exchanges in ${RETURNS.freeExchangePickupZones}. Elsewhere the return costs ${price(RETURNS.returnShippingFee)}.`,
          "Cash on delivery orders are refunded by InstaPay, wallet or bank transfer.",
        ]}
      />

      <Section title="Starting one">
        <Steps
          steps={[
            {
              title: "Message us",
              body: `WhatsApp ${CONTACT.whatsapp} with your order number and which pieces are going back. One message is enough, there is no form.`,
            },
            {
              title: "We book the pickup",
              body: "The courier comes to the address on the order, usually the next working day. Or drop it at the Maadi studio during opening hours.",
            },
            {
              title: "We check it in",
              body: "Same day it reaches us. You get a message either way, including if something fails the condition check.",
            },
            {
              title: "Exchange ships or money moves",
              body: `Exchanges go out the same day. Refunds are back with you in ${RETURNS.refundWorkingDays}.`,
            },
          ]}
        />
      </Section>

      <Section title="What we can take back">
        <Bullets items={RETURN_CONDITIONS} />
        <p>Not covered:</p>
        <Bullets items={RETURN_EXCLUSIONS} />
        <p>
          Trying something on is not wear. We are looking for the difference between a piece that
          went on in a bedroom and one that went out for an evening, and that difference is
          usually obvious.
        </p>
      </Section>

      <Section title="Your rights, and where ours stop">
        <LawNote>
          Under Egyptian Consumer Protection Law 181 of 2018, you may return or exchange a
          purchase within 14 days as long as it is in its original condition and you have the
          receipt. That extends to 30 days where the goods are defective or do not match what was
          described. For distance selling, the law also allows an order to be cancelled within 7
          days of placing it. Nothing on this page reduces those rights.
        </LawNote>
        <p>
          Where we go beyond the minimum: we collect from your door rather than making you ship,
          we pay both legs when the fault is ours, and we will exchange for a different size
          indefinitely on an unworn piece if the reason it did not fit is that our chart was
          wrong.
        </p>
      </Section>

      <Section title="How refunds come back">
        <Bullets
          items={[
            `Card, Apple Pay and Google Pay: back to the same card in ${RETURNS.refundWorkingDays}. Your bank sets the last step, not us.`,
            "InstaPay, wallet or bank transfer: back to the account it came from, usually within two working days.",
            "Fawry: refunded by InstaPay or wallet, because Fawry is a one way rail.",
            "Cash on delivery: we cannot post cash, so we refund by InstaPay, mobile wallet or bank transfer. We will ask for the number or the IBAN when you start the return.",
            "Instalment plans through ValU or Sympl: we refund the provider and they adjust your plan. Allow a full billing cycle.",
          ]}
        />
        <p>
          Delivery fees are refunded when the return is our error and when you cancel the whole
          order before it is dispatched. On a change of mind after delivery, the original delivery
          fee stays spent.
        </p>
      </Section>

      <Section title="Exchanges">
        <p>
          An exchange for a different size or colour in the same style is the fastest route, and
          the first one on any order is free in {RETURNS.freeExchangePickupZones}. We hold the
          incoming size for you for three days from the moment you message, so nothing sells out
          underneath you while the parcel travels.
        </p>
        <p>
          If the size you want is gone, we will tell you when the restock lands rather than
          pushing a refund at you. Sizing questions before you order are always faster than an
          exchange after, and the <Link href="/size-guide" className="underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:decoration-[var(--ink)]">size guide</Link> lists body
          measurements in centimetres and inches.
        </p>
      </Section>

      <Section title="Something arrived wrong or faulty">
        <p>
          Message us within 48 hours with a photograph. Wrong item, missing piece, a seam that
          has failed, a fault from the factory: we collect it, cover both legs of shipping, and
          you choose between a replacement and a full refund including the original delivery fee.
        </p>
        <p>
          Fair wear is different from a fault. A jean that has faded where you sit is doing what
          denim does. A jean whose belt loop has torn off in the first month is a fault, and we
          will repair or replace it.
        </p>
      </Section>

      <Section title="Cancelling before it ships">
        <p>
          Message us and we will stop it, as long as it has not left the studio. Once the parcel
          is scanned by the courier it has to run its course, and then the return process above
          takes over.
        </p>
      </Section>
    </ContentPage>
  );
}
