import React from "react";
import Image from "next/image";
import { company } from "@/data/company";

interface BrandLogoProps {
  /** Use light (#F6F4EF) wordmark version for dark charcoal backgrounds */
  inverted?: boolean;
  /** Keep compact prop for backwards compatibility; prefer variant="mark" */
  compact?: boolean;
  /**
   * "stacked" — exact original uploaded lockup (emblem above wordmark, 1532×1050)
   * "horizontal" — balanced navbar lockup (emblem left, wordmark right, 703×196)
   * "mark" — standalone hexagonal G emblem (512×512)
   */
  variant?: "stacked" | "horizontal" | "mark";
  className?: string;
}

export default function BrandLogo({
  inverted = false,
  compact = false,
  variant = "horizontal",
  className = "",
}: BrandLogoProps) {
  const mode = compact ? "mark" : variant;

  if (mode === "mark") {
    return (
      <span className={`inline-flex shrink-0 items-center select-none ${className}`}>
        <Image
          src="/images/glint-innovation-mark.png"
          alt={company.legalName}
          width={512}
          height={512}
          priority
          className="h-10 w-10 object-contain"
        />
      </span>
    );
  }

  if (mode === "stacked") {
    return (
      <span className={`inline-flex shrink-0 items-center select-none ${className}`}>
        <Image
          src={
            inverted
              ? "/images/glint-innovation-logo-dark.png"
              : "/images/glint-innovation-logo.png"
          }
          alt={company.legalName}
          width={1532}
          height={1050}
          priority
          className="h-24 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex shrink-0 items-center select-none ${className}`}>
      <Image
        src={
          inverted
            ? "/images/glint-innovation-logo-horizontal-dark.png"
            : "/images/glint-innovation-logo-horizontal.png"
        }
        alt={company.legalName}
        width={703}
        height={196}
        priority
        className="h-10 sm:h-12 w-auto object-contain"
      />
    </span>
  );
}
