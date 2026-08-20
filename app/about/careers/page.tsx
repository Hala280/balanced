import type { Metadata } from "next";
import { CONTACT, EMPLOYMENT_TERMS, OPEN_ROLES } from "@/lib/policies";
import {
  Bullets,
  COMPANY_NAV,
  ContentPage,
  Section,
  ShortVersion,
  Steps,
} from "@/components/content/blocks";

export const metadata: Metadata = {
  title: "Work with us",
  description:
    "Open roles at Balanced in Maadi, what we pay for, and how the hiring process runs.",
};

export default function CareersPage() {
  return (
    <ContentPage
      section="Company"
      title="Work with us"
      lede="A small team in Maadi. Contracts and insurance from day one, salaries on the twenty fifth, and a hiring process that gives you an answer either way."
      nav={COMPANY_NAV}
      current="/about/careers"
      updated="August 2026"
    >
      <ShortVersion
        points={[
          `${OPEN_ROLES.length} ${OPEN_ROLES.length === 1 ? "role" : "roles"} open right now, all based at the Maadi studio.`,
          "Written contract and social insurance from your first day.",
          "We reply to every application within ten days, including the rejections.",
          `Apply to ${CONTACT.jobsEmail} with the role in the subject line.`,
        ]}
      />

      <Section title="Open roles">
        {OPEN_ROLES.length === 0 ? (
          <div className="rounded-bezel bg-[var(--paper-2)] p-6 ring-1 ring-[var(--line)]">
            <p className="text-[15px] text-[var(--ink)]">Nothing open at the moment.</p>
            <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-2)]">
              Send a note to {CONTACT.jobsEmail} anyway if you make patterns, sew, or have run a
              small fulfilment operation. We keep good applications on file and come back to them.
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {OPEN_ROLES.map((role) => (
              <li
                key={role.title}
                className="rounded-surface bg-[var(--surface)] p-6 ring-1 ring-[var(--line)]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-[17px] font-medium text-[var(--ink)]">{role.title}</h3>
                  <p className="text-[13px] text-[var(--ink-3)]">
                    {role.team}, {role.type}, {role.location}
                  </p>
                </div>
                <p className="mt-2.5 max-w-[62ch] text-[14.5px] leading-relaxed text-[var(--ink-2)]">
                  {role.summary}
                </p>
                <a
                  href={`mailto:${CONTACT.jobsEmail}?subject=${encodeURIComponent(role.title)}`}
                  className="mt-3 inline-block text-[13.5px] text-[var(--ink-2)] underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:decoration-[var(--ink)]"
                >
                  Apply for this role
                </a>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section title="What the job comes with">
        <Bullets items={EMPLOYMENT_TERMS} />
        <p>
          None of that is remarkable. It is listed because informal arrangements are common
          enough in this industry that saying it out loud is worth something.
        </p>
      </Section>

      <Section title="How hiring runs">
        <Steps
          steps={[
            {
              title: "Send it in",
              body: `Email ${CONTACT.jobsEmail} with the role in the subject. A CV, or for machinists and patternmakers, photographs of work you have made.`,
            },
            {
              title: "A short call",
              body: "Twenty minutes, to work out whether the role is what you thought it was.",
            },
            {
              title: "A paid trial day",
              body: "In the studio, doing the actual work, paid at the day rate for the role. We do not ask anyone to work unpaid.",
            },
            {
              title: "An answer",
              body: "Within ten days of applying, every time, including when it is a no.",
            },
          ]}
        />
      </Section>

      <Section title="What we look for">
        <Bullets
          items={[
            "Care about the part nobody sees. The inside of a seam, the packing of a parcel, the tone of a reply at five in the afternoon.",
            "Willingness to say a fit is wrong when four people have already signed off on it.",
            "Written Arabic and English for anything customer facing. Machinists and patternmakers need neither.",
            "No degree requirement on any role here, including the studio ones.",
          ]}
        />
      </Section>

      <Section title="Internships and trials">
        <p>
          We take two fashion or textile students a year, for eight weeks, paid. They sit with the
          patternmakers rather than fetching things. Applications open in February and September
          at {CONTACT.jobsEmail}.
        </p>
      </Section>
    </ContentPage>
  );
}
