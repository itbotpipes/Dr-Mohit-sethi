"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MotionFade, MotionStaggerGroup, MotionStaggerItem } from "@/components/MotionWrappers";

export default function ExpertiseSection() {
  const featuredAreas = [
    {
      id: "foot-ankle",
      title: "Foot and ankle surgery",
      subtitle: "Assessment and surgical treatment for painful, stiff or unstable feet and ankles",
      image: "/images/editorial/foot_walking.jpg",
      alt: "Feet walking freely along the coastline",
      href: "#patient-info",
    },
    {
      id: "sports-injuries",
      title: "Sports injuries",
      subtitle: "Treatment to help active people recover and return to sport",
      image: "/images/editorial/runner_trail.jpg",
      alt: "Runner on a scenic alpine trail",
      href: "#patient-info",
    },
    {
      id: "bunion-correction",
      title: "Bunion correction",
      subtitle: "Surgery to relieve pain and improve how the foot works",
      image: "/images/editorial/bunion_feet.jpg",
      alt: "Healthy feet resting comfortably",
      href: "#patient-info",
    },
  ];

  const additionalAreas = [
    {
      title: "Big toe joint replacement",
      description: "A joint replacement option for painful big toe arthritis",
      href: "#patient-info",
    },
    {
      title: "Arthritis treatment",
      description: "Options for arthritis of the foot and ankle, from non-surgical care to surgery",
      href: "#patient-info",
    },
  ];

  return (
    <section
      id="expertise"
      className="py-24 sm:py-32 lg:py-36 bg-white border-t border-[#0A3562]/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Section Header with Right-Aligned Link */}
        <MotionFade className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16" delay={0.1}>
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-[#0A3562] leading-[1.15] text-balance mb-3">
              Conditions and treatments
            </h2>
            <p className="text-sm sm:text-base text-[#0A3562]/75 leading-relaxed font-normal">
              Not sure what is causing your pain? Start with the area that sounds most like your problem.
            </p>
          </div>

          <Link
            href="#patient-info"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0A3562] hover:text-[#038BA3] transition-colors self-start md:self-end pb-1"
          >
            <span>View all areas of expertise</span>
            <ArrowRight className="w-4 h-4 text-[#038BA3] transition-transform group-hover:translate-x-1" />
          </Link>
        </MotionFade>

        {/* 3 Featured Image-Led Cards */}
        <MotionStaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mb-16">
          {featuredAreas.map((area) => (
            <MotionStaggerItem key={area.id}>
              <Link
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
                    <p className="text-xs sm:text-[13px] text-[#0A3562]/70 font-normal mt-1 leading-relaxed">
                      {area.subtitle}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#038BA3] mt-2">
                      Learn more
                    </span>
                  </div>
                  
                  <span className="mt-1 text-[#038BA3] transition-transform group-hover:translate-x-1 shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </MotionStaggerItem>
          ))}
        </MotionStaggerGroup>

        {/* Understated Secondary Specialties Row */}
        <MotionFade className="pt-8 border-t border-[#0A3562]/10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10" delay={0.2}>
          {additionalAreas.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex items-start justify-between gap-4 p-4 rounded-xl border border-[#0A3562]/10 hover:border-[#038BA3]/40 transition-colors"
            >
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#0A3562] group-hover:text-[#038BA3] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#0A3562]/70 mt-1">
                  {item.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#038BA3] shrink-0 mt-0.5">
                <span>Learn more</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </MotionFade>

      </div>
    </section>
  );
}
