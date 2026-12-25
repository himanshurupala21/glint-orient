import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy template for ${company.name} — update with legally reviewed terms prior to launch.`,
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Information"
        title="Privacy Policy."
        description="Editable privacy policy template for B2B website visitors and quotation enquiries. Review with qualified legal counsel before publishing."
      />

      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-10 text-[15px] leading-relaxed text-[#5A5A56]">
          <div className="rounded-2xl border border-[#E76F36]/35 bg-[#F6F4EF] p-5 font-mono text-[11px] text-[#5A5A56]">
            Placeholder Notice: Replace bracketed text with your verified legal
            company details and jurisdiction-specific data protection policies.
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#171717]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a quotation or contact enquiry to {company.legalName}
              , we collect the business contact details you choose to provide,
              including your name, company name, email address, phone number,
              country, product interest, and project message.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#171717]">
              2. How We Use Information
            </h2>
            <p>
              Information submitted through this website is used solely to review
              and respond to your B2B product, wholesale, or OEM manufacturing
              enquiries and to maintain relevant commercial correspondence.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#171717]">
              3. Data Sharing & Retention
            </h2>
            <p>
              [Insert confirmed data retention period and any third-party CRM,
              hosting, or email processing providers used by your organization.]
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#171717]">
              4. Contact
            </h2>
            <p>
              For privacy questions or data removal requests, please contact{" "}
              <a
                href={`mailto:${company.email}`}
                className="text-[#171717] underline hover:text-[#E76F36]"
              >
                {company.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
