"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface Milestone {
  year: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const MILESTONES: Milestone[] = [
  {
    year: "2006",
    badge: "Medical Degree",
    title: "Undergraduate Medical Training (MBBS)",
    description:
      "Graduated with comprehensive undergraduate medical and surgical degrees (MBBS), establishing a rigorous foundation in surgical sciences and anatomy.",
    image: "/images/journey/edge-hill.jpg",
    imageAlt: "Academic Medical Centre",
  },
  {
    year: "2011",
    badge: "Specialist Training",
    title: "Orthopaedic Residency & Gold Medal",
    description:
      "Completed dedicated postgraduate orthopaedic surgical residency with highest distinction, awarded the Gold Medal for outstanding academic and clinical achievement.",
    image: "/images/credentials/colonnade.jpg",
    imageAlt: "Collegiate Medical Architecture",
  },
  {
    year: "2019",
    badge: "2019 Milestone",
    title: "Appointed Consultant Orthopaedic Surgeon",
    description:
      "Awarded Master of Surgery (MCh Ortho) and progressed to consultant surgical appointments, focusing on dedicated foot and ankle reconstruction.",
    image: "/images/journey/uk-fellowship.jpg",
    imageAlt: "Modern British Healthcare Centre",
  },
  {
    year: "2022",
    badge: "Subspecialist Fellowship",
    title: "Advanced Foot & Ankle Fellowship & Clinical Trainer",
    description:
      "Completed intensive UK subspecialist fellowship in complex foot and ankle surgery, joint replacement and deformity correction; accredited trainer for surgical trainees.",
    image: "/images/editorial/contact_hospital.jpg",
    imageAlt: "Specialist Surgical Hospital",
  },
  {
    year: "2024",
    badge: "GMC Specialist Recognition",
    title: "UK Specialist Register & Ongoing Research",
    description:
      "Formal entry onto the GMC Specialist Register in Trauma & Orthopaedics following FRCS qualification; contributing to ongoing clinical research and patient outcomes.",
    image: "/images/journey/uk-fellowship.jpg",
    imageAlt: "Consultant Orthopaedic Surgical Facility",
  },
];

export default function CareerTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isScrollingToRef = useRef(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (isScrollingToRef.current) return;
      if (!sectionRef.current) return;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!sectionRef.current) return;
          const rect = sectionRef.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          const totalScroll = rect.height - windowHeight;

          if (totalScroll > 0) {
            const scrolled = -rect.top;
            const progress = Math.max(0, Math.min(1, scrolled / totalScroll));
            // Distribute 5 milestones evenly across progress [0, 1]
            const index = Math.min(4, Math.floor(progress * 5));
            setActiveIndex(index);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMilestoneClick = (index: number) => {
    setActiveIndex(index);
    if (!sectionRef.current) return;

    isScrollingToRef.current = true;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const totalScroll = rect.height - window.innerHeight;
    // Target the center of the step interval
    const targetScroll = sectionTop + ((index + 0.5) / 5) * totalScroll;

    window.scrollTo({
      top: targetScroll,
      behavior: "smooth",
    });

    setTimeout(() => {
      isScrollingToRef.current = false;
    }, 800);
  };

  const current = MILESTONES[activeIndex];
  const progressPercent = (activeIndex / (MILESTONES.length - 1)) * 100;

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative lg:min-h-[300vh] bg-white border-t border-[#0A3562]/10"
    >
      {/* Pinned Sticky Viewport */}
      <div className="lg:sticky lg:top-[84px] lg:h-[calc(100vh-84px)] flex flex-col justify-center py-20 lg:py-0">
        <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-12 my-auto">
          
          {/* Eyebrow Label with Scroll Progress Hint */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3]">
                Professional Journey
              </span>
              <div className="w-8 h-[2px] bg-[#038BA3]" aria-hidden="true" />
            </div>

            <div className="hidden lg:flex items-center gap-2 text-[11px] font-medium text-[#0A3562]/60">
              <span className="w-1.5 h-1.5 rounded-full bg-[#038BA3] animate-pulse" />
              <span>Scroll down to navigate milestones</span>
              <span className="font-semibold text-[#0A3562]">({activeIndex + 1}/{MILESTONES.length})</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            
            {/* Left Column: Heading & Subtitle */}
            <div className="lg:col-span-4 flex flex-col justify-start">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-[#0A3562] leading-[1.15] mb-5 text-balance">
                A commitment to excellence.
              </h2>
              <p className="text-base text-[#0A3562]/80 leading-relaxed font-normal">
                My journey has been shaped by world-class training, leading institutions and a continual focus on advancing patient care.
              </p>
            </div>

            {/* Right Column: Interactive Horizontal Timeline & Detail Card */}
            <div className="lg:col-span-8 flex flex-col">
              
              {/* Timeline Year Selectors on a Connected Line */}
              <div className="relative mb-8 pb-4">
                {/* Background Line */}
                <div
                  className="absolute top-[22px] left-4 right-4 h-[2px] bg-[#0A3562]/10"
                  aria-hidden="true"
                />

                {/* Animated Progress Fill Line */}
                <div
                  className="absolute top-[22px] left-4 h-[2px] bg-[#038BA3] transition-all duration-500 ease-out"
                  style={{ width: `calc(${progressPercent}% * 0.94)` }}
                  aria-hidden="true"
                />

                {/* Milestones Row */}
                <div className="relative flex justify-between items-center z-10">
                  {MILESTONES.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    const isPassed = idx < activeIndex;

                    return (
                      <button
                        key={item.year}
                        type="button"
                        onClick={() => handleMilestoneClick(idx)}
                        className="group flex flex-col items-center focus:outline-hidden cursor-pointer"
                        aria-label={`Jump to milestone for year ${item.year}: ${item.title}`}
                        aria-pressed={isActive}
                      >
                        {/* Year Label */}
                        <span
                          className={`text-xs sm:text-sm mb-3 transition-colors duration-300 ${
                            isActive
                              ? "text-[#0A3562] font-bold scale-110"
                              : isPassed
                              ? "text-[#038BA3] font-semibold"
                              : "text-[#0A3562]/50 group-hover:text-[#0A3562] font-medium"
                          }`}
                        >
                          {item.year}
                        </span>

                        {/* Milestone Node */}
                        <div
                          className={`w-4 h-4 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                            isActive
                              ? "bg-[#038BA3] border-[#038BA3] ring-4 ring-[#038BA3]/25 scale-125"
                              : isPassed
                              ? "bg-[#038BA3] border-[#038BA3]"
                              : "bg-white border-[#0A3562]/30 group-hover:border-[#038BA3]"
                          }`}
                        >
                          {isActive ? (
                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                          ) : isPassed ? (
                            <div className="w-1 h-1 rounded-full bg-white" />
                          ) : null}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Milestone Detail Panel with smooth transition */}
              <div className="bg-white rounded-2xl border border-[#0A3562]/10 p-6 sm:p-8 lg:p-10 shadow-xs transition-all duration-300 min-h-[290px] flex items-center">
                <div
                  key={current.year}
                  className="w-full grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center animate-fadeIn"
                >
                  
                  {/* Left side of card: Text Content */}
                  <div className="sm:col-span-7 flex flex-col justify-center">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#038BA3] mb-2">
                      {current.year}
                    </span>
                    
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#0A3562] leading-snug mb-3">
                      {current.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#0A3562]/80 leading-relaxed font-normal mb-5">
                      {current.description}
                    </p>

                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#038BA3]">
                      <span>Milestone achievement</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Right side of card: Institutional Architecture Photo */}
                  <div className="sm:col-span-5">
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-white border border-[#0A3562]/10 shadow-2xs">
                      <Image
                        src={current.image}
                        alt={current.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 300px"
                        className="object-cover object-center transition-transform duration-700"
                      />
                    </div>
                  </div>

                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
