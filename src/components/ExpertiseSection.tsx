"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ExpertiseSection() {
  const featuredAreas = [
    {
      id: "foot-ankle",
      title: "Foot & Ankle Surgery",
      subtitle: "Restoring function and mobility",
      image: "/images/editorial/foot_walking.jpg",
      alt: "Feet walking freely along the coastline",
      href: "#patient-info",
    },
    {
      id: "sports-injuries",
      title: "Sports Injuries",
      subtitle: "Get back to what you love",
      image: "/images/editorial/runner_trail.jpg",
      alt: "Runner on a scenic alpine trail",
      href: "#patient-info",
    },
    {
      id: "bunion-correction",
      title: "Bunion Correction",
      subtitle: "Lasting relief, improved function",
      image: "/images/editorial/bunion_feet.jpg",
      alt: "Healthy feet resting comfortably",
      href: "#patient-info",
    },
  ];

  return (
    <section
      id="expertise"
      className="py-24 sm:py-32 lg:py-36 bg-white border-t border-[#0A3562]/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Eyebrow Label */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3]">
            Expertise
          </span>
          <div className="w-8 h-[2px] bg-[#038BA3]" aria-hidden="true" />
        </div>

        {/* Section Header with Right-Aligned Link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-[#0A3562] leading-[1.15] text-balance max-w-xl">
            Specialist care for an active life.
          </h2>

          <Link
            href="#patient-info"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0A3562] hover:text-[#038BA3] transition-colors self-start md:self-end pb-1"
          >
            <span>View all areas of expertise</span>
            <ArrowRight className="w-4 h-4 text-[#038BA3] transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 3 Featured Image-Led Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mb-16">
          {featuredAreas.map((area) => (
            <Link
              key={area.id}
              href={area.href}
              className="group block focus:outline-hidden"
            >
              {/* Image Container with generous breathing space */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-white border border-[#0A3562]/10 mb-5 shadow-xs">
                <Image
                  src={area.image}
                  alt={area.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 380px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0A3562]/5 group-hover:bg-transparent transition-colors" />
              </div>

              {/* Card Meta */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-xl sm:text-[1.35rem] font-normal text-[#0A3562] group-hover:text-[#038BA3] transition-colors leading-snug">
                    {area.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#0A3562]/70 font-normal mt-1">
                    {area.subtitle}
                  </p>
                </div>
                
                <span className="mt-1 text-[#038BA3] transition-transform group-hover:translate-x-1">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Understated Secondary Specialties Line */}
        <div className="pt-8 border-t border-[#0A3562]/10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-[13px] text-[#0A3562]/80">
          <span className="font-bold uppercase tracking-[0.16em] text-[10.5px] text-[#038BA3]">
            Also Specialising In:
          </span>
          <span className="text-[#0A3562] font-semibold">Big Toe Joint Replacement</span>
          <span className="text-[#0A3562]/30 font-light">|</span>
          <span className="text-[#0A3562] font-semibold">Arthritis Treatment</span>
        </div>

      </div>
    </section>
  );
}
