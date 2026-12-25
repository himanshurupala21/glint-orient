import React from "react";
import Image from "next/image";
import { company } from "@/data/company";

interface BrandLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export default function BrandLogo({
  inverted = false,
  compact = false,
}: BrandLogoProps) {
  if (compact) {
    return (
      <span className="inline-flex items-center select-none">
        <Image
          src="/images/glint-innovation-mark.png"
          alt={company.legalName}
          width={36}
          height={36}
          priority
          className="h-9 w-9 object-contain"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center select-none">
      <Image
        src={
          inverted
            ? "/images/glint-innovation-logo-horizontal-dark.png"
            : "/images/glint-innovation-logo-horizontal.png"
        }
        alt={company.legalName}
        width={196}
        height={48}
        priority
        className={`w-auto object-contain ${
          inverted ? "h-10 sm:h-11" : "h-9 sm:h-10"
        }`}
      />
    </span>
  );
}
