import type { Metadata } from "next";
import { CONTACT } from "@/lib/policies";
import {
  Bullets,
  ContentPage,
  DataTable,
  LEGAL_NAV,
  LawNote,
  Section,
  ShortVersion,
} from "@/components/content/blocks";

/* NOTE FOR LAUNCH: this page is written to the structure Egypt's Personal Data
   Protection Law No. 151 of 2020 expects, including the 2025 Executive
   Regulations. It is a starting draft, not legal advice. Have a lawyer read it
   before you publish, and register with the Data Protection Centre if your
   processing volume requires it. */

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What Balanced collects, why, how long it is kept, and the rights you have over it under Egyptian data protection law.",
};

export default function PrivacyPage() {
  return (
    <ContentPage
      section="Legal"
      title="Privacy"
      lede="What we collect, why we collect it, and how to make us delete it. Written to be read rather than to be survived."
      nav={LEGAL_NAV}
      current="/legal/privacy"
      updated="August 2026"
    >
      <ShortVersion
        points={[
          "We collect what an order needs: name, address, phone, email, and what you bought.",
          "We never sell your data, and we do not share it for anyone else's advertising.",
          "Marketing email only if you asked for it, and one click to stop.",
          `Ask us to show, correct or delete what we hold: ${CONTACT.email}.`,
        ]}
      />

      <Section title="Who is responsible">
        <p>
          Balanced, at {CONTACT.address.join(", ")}, is the controller of the personal data
          described here. Questions and requests go to {CONTACT.email}.
        </p>
      </Section>

      <Section title="What we collect and why">
        <DataTable
          caption="Categories of personal data"
          columns={["What", "Why", "Kept for"]}
          rows={[
            [
              "Name, phone, delivery address",
              "To make and deliver your order, and for the courier to reach you",
              "Five years, because tax law requires the invoice record",
            ],
            [
              "Email address",
              "Order confirmations and delivery updates. Marketing only if you opted in",
              "Until you unsubscribe or ask us to delete it",
            ],
            [
              "Order history and sizes",
              "Handling exchanges, warranty repairs, and answering what you bought last time",
              "Five years",
            ],
            [
              "Payment reference",
              "Matching a payment to an order, and processing refunds",
              "Five years. We never see or store your full card number",
            ],
            [
              "Site analytics",
              "Understanding which pages fail, aggregated and not tied to your name",
              "Fourteen months",
            ],
          ]}
        />
      </Section>

      <Section title="Payment data">
        <p>
          Card details are entered on the payment provider's page and are handled by them, not by
          us. We receive a transaction reference, the last four digits and whether it succeeded.
          Nothing that could be used to charge your card is stored on our systems at any point.
        </p>
      </Section>

      <Section title="Who else sees it">
        <Bullets
          items={[
            "The courier gets your name, address and phone number, because that is the delivery.",
            "The payment provider gets what it needs to take the payment.",
            "Our email and hosting providers process data on our instruction under contract.",
            "Authorities, only where Egyptian law obliges us to hand something over.",
          ]}
        />
        <p>
          That is the complete list. We do not sell personal data, we do not trade it, and we do
          not pass it to advertising networks for them to build profiles on you.
        </p>
      </Section>

      <Section title="Your rights">
        <LawNote>
          Under Personal Data Protection Law No. 151 of 2020, you have the right to know what
          data we hold about you, to access it, to have it corrected, to have it erased, to
          withdraw consent you previously gave, and to object to processing. You may also
          complain to the Personal Data Protection Centre.
        </LawNote>
        <p>
          Email {CONTACT.email} and we will answer within thirty days. We will ask you to confirm
          your identity first, which usually means replying from the address on the order. There
          is no charge.
        </p>
        <p>
          Erasure has one limit worth stating plainly: invoices and tax records have to be kept
          for five years by law, so we can remove you from everything else while that record
          stays.
        </p>
      </Section>

      <Section title="Cookies">
        <Bullets
          items={[
            "Strictly necessary: your bag, your session, and security. These cannot be switched off because the site stops working without them.",
            "Analytics: only after you accept. Aggregated page and error data.",
            "We do not run advertising or cross site tracking cookies.",
          ]}
        />
        <p>
          Your bag is stored in your own browser rather than on our servers, which is why it
          survives a refresh and disappears when you clear your browser data.
        </p>
      </Section>

      <Section title="Marketing">
        <p>
          Email marketing goes only to people who asked for it. Every message has an unsubscribe
          link that works immediately rather than in ten days. Order confirmations and delivery
          updates are not marketing and will keep arriving while an order is live.
        </p>
      </Section>

      <Section title="Children">
        <p>
          The site is not intended for anyone under 18 and we do not knowingly collect their
          data. If you believe a child has given us information, tell us and we will remove it.
        </p>
      </Section>

      <Section title="Changes">
        <p>
          If this policy changes in a way that affects you, we will say so by email rather than
          quietly editing the page. The date at the bottom is when it last changed.
        </p>
      </Section>
    </ContentPage>
  );
}
