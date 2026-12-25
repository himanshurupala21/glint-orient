import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description: string;
  dark?: boolean;
  backHref?: string;
  backLabel?: string;
}

export default function PageHero({
  eyebrow,
  title,
  accentWord,
  description,
  dark = false,
  backHref,
  backLabel,
}: PageHeroProps) {
  const parts = accentWord ? title.split(accentWord) : [title];

  return (
    <section
      className={`relative border-b pt-32 pb-16 lg:pt-40 lg:pb-24 ${
        dark
          ? "bg-[#171717] text-[#F6F4EF] border-white/10 grid-hairline-dark"
          : "bg-[#F6F4EF] text-[#171717] border-[#D9D9D5] grid-hairline"
      }`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {backHref && backLabel && (
          <Link
            href={backHref}
            className={`mb-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
              dark
                ? "text-[#D9D9D5]/70 hover:text-[#E76F36]"
                : "text-[#5A5A56] hover:text-[#E76F36]"
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {backLabel}
          </Link>
        )}

        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#E76F36]" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#E76F36]">
            {eyebrow}
          </span>
        </div>

        <h1 className="mt-5 max-w-5xl font-display-tight text-[clamp(2.8rem,6.8vw,6rem)] uppercase">
          {accentWord && parts.length > 1 ? (
            <>
              {parts[0]}
              <span className="text-[#E76F36]">{accentWord}</span>
              {parts.slice(1).join(accentWord)}
            </>
          ) : (
            title
          )}
        </h1>

        <p
          className={`mt-6 max-w-2xl text-base sm:text-lg leading-relaxed ${
            dark ? "text-[#D9D9D5]/80" : "text-[#5A5A56]"
          }`}
        >
          {description}
        </p>
      </div>
    </section>
  );
}
