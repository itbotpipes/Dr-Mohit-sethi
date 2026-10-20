import React from "react";

interface SectionHeadingProps {
  number?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export default function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className = "",
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={`max-w-3xl ${
        align === "center" ? "mx-auto text-center" : ""
      } ${className}`}
    >
      <div className="flex items-center gap-3 mb-4">
        {number && (
          <span
            className={`text-xs font-semibold tracking-widest uppercase font-mono px-2 py-0.5 rounded border ${
              isDark
                ? "text-[#78918B] border-[#78918B]/30 bg-[#203D39]"
                : "text-[#294D49] border-[#D9DEDA] bg-[#ECEFEB]"
            }`}
          >
            {number}
          </span>
        )}
        <span
          className={`text-xs font-semibold tracking-[0.2em] uppercase ${
            isDark ? "text-[#78918B]" : "text-[#78918B]"
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.15] text-balance mb-4 hyphens-none ${
          isDark ? "text-[#F7F6F2]" : "text-[#202B2B]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`text-base sm:text-lg leading-relaxed text-pretty ${
            isDark ? "text-[#F7F6F2]/80" : "text-[#68726E]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
