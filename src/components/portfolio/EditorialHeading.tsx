import React from "react";

interface EditorialHeadingProps {
  eyebrow?: string;
  title: string;
  accentWord?: string;
  annotation?: string;
  className?: string;
}

export function EditorialHeading({
  eyebrow,
  title,
  accentWord,
  annotation,
  className = "",
}: EditorialHeadingProps) {
  return (
    <div className={`relative ${className}`}>
      {eyebrow && (
        <div className="mb-4 flex items-center gap-3">
          <span className="inline-block h-[2px] w-8 bg-[#E10613]" />
          <span className="font-mono text-xs tracking-[0.26em] text-[#E10613] uppercase">
            {eyebrow}
          </span>
        </div>
      )}

      <div className="relative inline-block">
        <h1 className="font-display text-5xl leading-[0.88] tracking-tight text-white uppercase sm:text-7xl md:text-8xl lg:text-[7rem]">
          {title}
          {accentWord && (
            <>
              {" "}
              <span className="text-[#E10613]">{accentWord}</span>
            </>
          )}
        </h1>

        {annotation && (
          <span className="font-hand mt-2 block -rotate-2 text-2xl text-[#F1EFEA]/80 sm:text-3xl">
            {annotation}
          </span>
        )}
      </div>
    </div>
  );
}
