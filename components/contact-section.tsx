"use client";

import Link from "next/link";

import type { SiteConfig } from "@/config/site";

import { ContactForm } from "./contact-form";
import { MotionReveal } from "./motion-reveal";
import { SectionHeading } from "./section-heading";

type ContactSectionProps = {
  contact: SiteConfig["contact"];
};

export function ContactSection({ contact }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="scroll-mt-28 bg-steel-100 py-20 md:scroll-mt-32 md:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="shell">
        <SectionHeading
          id="contact-heading"
          eyebrow={contact.eyebrow}
          title={contact.title}
          description={contact.description}
        />

        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr] xl:items-start">
          <MotionReveal>
            <div id="contact-form" className="surface-card scroll-mt-24 p-6 md:scroll-mt-28 md:p-8">
              <ContactForm
                fields={contact.form.fields}
                projectTypeOptions={contact.form.projectTypeOptions}
                honeypotName={contact.form.honeypotName}
                selectPlaceholder={contact.form.selectPlaceholder}
                submitLabel={contact.form.submitLabel}
                submittingLabel={contact.form.submittingLabel}
                successLabel={contact.form.successLabel}
                errorLabel={contact.form.errorLabel}
              />
              <p className="mt-4 text-xs leading-5 text-steel-500">
                {contact.form.privacyNote}{" "}
                <Link href="/privacy" className="text-accent-600 underline underline-offset-4">
                  {contact.form.privacyLinkLabel}
                </Link>
                .
              </p>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08}>
          <aside className="surface-card p-6 md:p-8">
            <div className="grid gap-6">
              <div>
                <p className="eyebrow text-steel-500">{contact.addressLabel}</p>
                <address className="mt-3 not-italic text-base leading-7 text-steel-900">
                  {contact.address.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </address>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-3 inline-flex text-sm font-semibold text-accent-600 underline decoration-accent-500/30 underline-offset-4 transition hover:text-accent-500"
                >
                  {contact.email}
                </a>
              </div>

              <div className="grid gap-3">
                {contact.companyDetails.map((detail) => (
                  <div key={detail.label} className="flex items-start justify-between gap-4 rounded-2xl border border-steel-200 bg-steel-50 px-4 py-3">
                    <span className="text-sm text-steel-500">{detail.label}</span>
                    <span className="max-w-[65%] text-right text-sm leading-6 text-steel-900">{detail.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
