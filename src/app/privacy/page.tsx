import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${company.legalName} website visitors and B2B quotation enquiries.`,
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Information"
        title="Privacy Policy."
        description={`How ${company.legalName} collects, uses, and protects information submitted through this website.`}
      />

      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-10 text-[15px] leading-relaxed text-[#5A5A56]">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#171717]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a quotation or contact enquiry to {company.legalName}
              , we collect the business contact details you provide — including
              your name, company name, email address, phone number, country,
              product selection, optional drawing files, and project message.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#171717]">
              2. How We Use Information
            </h2>
            <p>
              Submitted information is used strictly to review and respond to
              your B2B product, wholesale, or OEM manufacturing enquiries and to
              maintain relevant commercial correspondence.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#171717]">
              3. Data Sharing & Retention
            </h2>
            <p>
              We do not sell visitor enquiry data to third parties. Business
              enquiries are retained only as long as necessary to support
              quotation review, order coordination, and applicable legal
              obligations.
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
