"use client";

import React from "react";

interface BrandLogoProps {
  iconOnly?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({
  iconOnly = false,
  className = "",
  size = "md",
}: BrandLogoProps) {
  const iconSize =
    size === "sm" ? "w-8 h-8" : size === "lg" ? "w-11 h-11" : "w-9 h-9";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="16" fill="#102C4C" />
        <path
          d="M32 13L47 21.5V38.5L32 47L17 38.5V21.5L32 13Z"
          stroke="#2878C8"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="30" r="8.5" stroke="#FFFFFF" strokeWidth="3.5" />
        <path
          d="M38 36L45 43"
          stroke="#18B6A4"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="32" cy="30" r="2.75" fill="#18B6A4" />
      </svg>
      {!iconOnly && (
        <span className="flex flex-col leading-none">
          <span className="text-lg font-extrabold tracking-tight text-[#102C4C] dark:text-white">
            QAREEB
          </span>
          <span className="text-[11px] font-semibold text-[#18B6A4] -mt-0.5">
            قريب
          </span>
        </span>
      )}
    </span>
  );
}
