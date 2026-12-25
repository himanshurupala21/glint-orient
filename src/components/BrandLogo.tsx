import React from "react";
import { company } from "@/data/company";

interface BrandLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export default function BrandLogo({
  inverted = false,
  compact = false,
}: BrandLogoProps) {
  const strokeColor = inverted ? "#F6F4EF" : "#171717";
  const textColor = inverted ? "text-[#F6F4EF]" : "text-[#171717]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Minimal architectural toilet-seat aperture mark */}
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="3"
          y="3"
          width="26"
          height="26"
          rx="13"
          stroke={strokeColor}
          strokeWidth="2.2"
        />
        <path
          d="M11 16C11 12.6863 13.2386 10 16 10C18.7614 10 21 12.6863 21 16C21 19.3137 18.7614 22 16 22C13.2386 22 11 19.3137 11 16Z"
          stroke={strokeColor}
          strokeWidth="1.8"
        />
        <circle cx="16" cy="5.5" r="2" fill="#E76F36" />
      </svg>
      {!compact && (
        <span
          className={`font-display text-[15px] font-extrabold uppercase tracking-[0.12em] leading-none ${textColor}`}
        >
          {company.name}
        </span>
      )}
    </span>
  );
}
