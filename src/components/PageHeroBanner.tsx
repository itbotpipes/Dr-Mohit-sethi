import React from "react";
import Image from "next/image";

interface PageHeroBannerProps {
  pill: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
}

export default function PageHeroBanner({
  pill,
  title,
  imageSrc,
  imageAlt,
}: PageHeroBannerProps) {
  return (
    <section className="relative w-full pt-[84px] bg-[#0A3562] overflow-hidden">
      {/* Cinematic Banner Container */}
      <div className="relative w-full h-[340px] sm:h-[400px] lg:h-[450px] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        {/* Background Image */}
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter contrast-[1.05]"
        />

        {/* Dual Overlay: Brand Navy + Dark Film for High Contrast & Warmth */}
        <div
          className="absolute inset-0 bg-[#0A3562]/55 mix-blend-multiply pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-black/35 pointer-events-none"
          aria-hidden="true"
        />

        {/* Content Container */}
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          {/* Translucent Frosted Pill */}
          <div className="mb-3.5 sm:mb-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/25 text-white text-[11px] font-semibold uppercase tracking-[0.2em] shadow-2xs">
              {pill}
            </span>
          </div>

          {/* Bold White Page Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight leading-[1.15] text-balance drop-shadow-xs">
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}
