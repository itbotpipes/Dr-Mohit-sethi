"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MotionFade, MotionStaggerGroup, MotionStaggerItem } from "@/components/MotionWrappers";

export default function ExpertiseSection() {
  const treatmentAreas = [
    {
      id: "foot-ankle",
      title: "Foot and ankle surgery",
      subtitle: "Surgical care for painful, stiff or unstable feet and ankles",
      image: "/images/editorial/foot_walking.jpg",
      alt: "Feet walking freely along the coastline",
      href: "/blogs/preparing-for-foot-and-ankle-surgery",
    },
    {
      id: "sports-injuries",
      title: "Sports injuries",
      subtitle: "Treatment to help active people recover and return to sport",
      image: "/images/editorial/runner_trail.jpg",
      alt: "Runner on a scenic alpine trail",
      href: "/blogs/recovering-from-ankle-ligament-injuries",
    },
    {
      id: "bunion-correction",
      title: "Bunion correction",
      subtitle: "Surgery to relieve pain and restore comfortable walking",
      image: "/images/editorial/bunion_feet.jpg",
      alt: "Healthy feet resting comfortably",
      href: "/blogs/understanding-bunions-hallux-valgus",
    },
    {
      id: "big-toe-replacement",
      title: "Big toe joint replacement",
      subtitle: "A joint replacement option for painful big toe arthritis",
      image: "/images/editorial/big_toe_mobility.jpg",
      alt: "Smooth pain-free stride showing restored big toe mobility",
      href: "/blogs/big-toe-joint-arthritis-cheilectomy-fusion-replacement",
    },
    {
      id: "arthritis-treatment",
      title: "Arthritis treatment",
      subtitle: "Non-surgical and surgical options for foot and ankle arthritis",
      image: "/images/editorial/arthritis_recovery.jpg",
      alt: "Active walking comfortably along a sunlit park path",
      href: "/blogs/big-toe-joint-arthritis-cheilectomy-fusion-replacement",
    },
  ];

  return (
    <section
      id="expertise"
      className="lg:min-h-[calc(100vh-84px)] flex flex-col justify-center py-12 sm:py-14 lg:py-8 bg-white border-t border-[#0A3562]/10"
    >
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-12 my-auto">
        {/* Section Header with Right-Aligned Link */}
        <MotionFade className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 lg:mb-7" delay={0.1}>
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.45rem] font-normal tracking-tight text-[#0A3562] leading-[1.12] text-balance mb-1.5">
              Conditions and treatments
            </h2>
            <p className="text-sm text-[#0A3562]/75 leading-relaxed font-normal">
              Choose the area closest to your problem to learn more.
            </p>
          </div>

          <Link
            href="#patient-info"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0A3562] hover:text-[#038BA3] transition-colors self-start md:self-end pb-1 shrink-0"
          >
            <span>View all areas of expertise</span>
            <ArrowRight className="w-4 h-4 text-[#038BA3] transition-transform group-hover:translate-x-1" />
          </Link>
        </MotionFade>

        {/* Balanced 3+2 Larger Image-Led Cards Fitting in One Screen */}
        <MotionStaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-x-6 gap-y-5 lg:gap-x-8 lg:gap-y-6">
          {treatmentAreas.map((area, index) => (
            <MotionStaggerItem
              key={area.id}
              className={`lg:col-span-2 ${index === 3 ? "lg:col-start-2" : ""}`}
            >
              <Link
                href={area.href}
                className="group block focus:outline-hidden"
              >
                {/* Image Container */}
                <div className="relative h-[190px] sm:h-[175px] lg:h-[160px] xl:h-[180px] w-full rounded-xl overflow-hidden bg-white border border-[#0A3562]/10 mb-2.5 shadow-xs">
                  <Image
                    src={area.image}
                    alt={area.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#0A3562]/5 group-hover:bg-transparent transition-colors" />
                </div>

                {/* Card Meta */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-lg sm:text-[1.2rem] font-normal text-[#0A3562] group-hover:text-[#038BA3] transition-colors leading-snug">
                      {area.title}
                    </h3>
                    <p className="text-xs text-[#0A3562]/70 font-normal mt-0.5 leading-snug">
                      {area.subtitle}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#038BA3] mt-1">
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

      </div>
    </section>
  );
}
