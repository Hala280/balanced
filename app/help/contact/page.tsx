import type { Metadata } from "next";
import { CONTACT } from "@/lib/policies";
import {
  ContentPage,
  DataTable,
  HELP_NAV,
  Section,
  ShortVersion,
} from "@/components/content/blocks";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "WhatsApp, phone, email and the Maadi studio address, with the hours and response times we actually keep to.",
};

export default function ContactPage() {
  return (
    <ContentPage
      section="Help"
      title="Contact"
      lede="WhatsApp is the fastest way to reach us and the one a person is watching all day. Everything else is below it."
      nav={HELP_NAV}
      current="/help/contact"
      updated="August 2026"
    >
      <ShortVersion
        points={[
          `WhatsApp ${CONTACT.whatsapp}, answered within two working hours.`,
          `Email ${CONTACT.careEmail} for anything with an order number attached.`,
          "The studio in Maadi is open Saturday to Thursday, 10:00 to 18:00.",
          "Friday and public holidays are closed, including WhatsApp.",
        ]}
      />

      <Section title="Ways through">
        <div className="grid gap-4 sm:grid-cols-2">
          <a
            href={CONTACT.whatsappHref}
            className="group rounded-surface bg-[var(--surface)] p-5 ring-1 ring-[var(--line)] transition-shadow duration-500 hover:shadow-[var(--shadow-soft)]"
          >
            <h3 className="text-[15px] font-medium text-[var(--ink)]">WhatsApp</h3>
            <p className="tnum mt-1.5 text-[14px] text-[var(--ink-2)]">{CONTACT.whatsapp}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-3)]">
              Orders, sizing, exchanges, repairs. Send a photograph if it is easier than
              describing it.
            </p>
          </a>

          <a
            href={`mailto:${CONTACT.careEmail}`}
            className="group rounded-surface bg-[var(--surface)] p-5 ring-1 ring-[var(--line)] transition-shadow duration-500 hover:shadow-[var(--shadow-soft)]"
          >
            <h3 className="text-[15px] font-medium text-[var(--ink)]">Email</h3>
            <p className="mt-1.5 text-[14px] text-[var(--ink-2)]">{CONTACT.careEmail}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-3)]">
              Best when there is a paper trail to attach. Put the order number in the subject.
            </p>
          </a>

          <a
            href={CONTACT.phoneHref}
            className="group rounded-surface bg-[var(--surface)] p-5 ring-1 ring-[var(--line)] transition-shadow duration-500 hover:shadow-[var(--shadow-soft)]"
          >
            <h3 className="text-[15px] font-medium text-[var(--ink)]">Phone</h3>
            <p className="tnum mt-1.5 text-[14px] text-[var(--ink-2)]">{CONTACT.phone}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-3)]">
              The studio landline, during opening hours.
            </p>
          </a>

          <div className="rounded-surface bg-[var(--surface)] p-5 ring-1 ring-[var(--line)]">
            <h3 className="text-[15px] font-medium text-[var(--ink)]">Visit</h3>
            <address className="mt-1.5 text-[14px] not-italic leading-relaxed text-[var(--ink-2)]">
              {CONTACT.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-3)]">
              Off Road 9, five minutes from Maadi metro. There is a fitting room.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Hours and how fast we answer">
        <DataTable
          caption="Opening hours"
          columns={["When", "Open"]}
          rows={CONTACT.hours.map((h) => [h.days, h.time])}
        />
        <DataTable
          caption="Response times by channel"
          columns={["Channel", "You hear back"]}
          rows={CONTACT.responseTimes.map((r) => [r.channel, r.time])}
        />
        <p>
          These are commitments, not averages. If a message goes past them, send it again and it
          will be treated as a complaint rather than a query.
        </p>
      </Section>

      <Section title="Other desks">
        <p>
          Wholesale and stockist enquiries: {CONTACT.wholesaleEmail}. Press, shoots and sample
          requests: {CONTACT.pressEmail}. Jobs: {CONTACT.jobsEmail}, and the open roles are on
          the work with us page.
        </p>
      </Section>

      <Section title="Send a message">
        <p>
          If none of the above suits, this reaches the same inbox as {CONTACT.careEmail}. It is
          slower than WhatsApp.
        </p>
        <ContactForm />
      </Section>
    </ContentPage>
  );
}
