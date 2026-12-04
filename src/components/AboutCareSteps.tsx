"use client";

import React, { useState, useEffect, useRef } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { MotionFade } from "@/components/MotionWrappers";

interface CareStep {
  step: string;
  label: string;
  title: string;
  description: string;
  keyPoint: string;
}

const CARE_STEPS: CareStep[] = [
  {
    step: "01",
    label: "Step 01",
    title: "Get in touch.",
    description:
      "Book online, call, or send an enquiry. The secretary will help choose an appointment date.",
    keyPoint: "Fast secretarial scheduling",
  },
  {
    step: "02",
    label: "Step 02",
    title: "Consultation and assessment.",
    description:
      "Mr Sethi examines the foot or ankle, reviews any scans or X-rays, and explains what is causing the problem.",
    keyPoint: "Thorough diagnostic review",
  },
  {
    step: "03",
    label: "Step 03",
    title: "Your plan.",
    description:
      "All options are discussed, including non-surgical ones, along with the benefits and risks of each. The decision always rests with the patient.",
    keyPoint: "Shared decision-making",
  },
  {
    step: "04",
    label: "Step 04",
    title: "Treatment.",
    description:
      "If surgery is the right choice, patients know what to expect before, during and after the operation.",
    keyPoint: "Clear procedural guidance",
  },
  {
    step: "05",
    label: "Step 05",
    title: "Recovery and follow-up.",
    description:
      "Patients receive clear guidance and follow-up so they can return to normal activities safely.",
    keyPoint: "Safe return to activity",
  },
];

export default function AboutCareSteps() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isScrollingToRef = useRef(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (isScrollingToRef.current || !sectionRef.current) return;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!sectionRef.current) return;
          const rect = sectionRef.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          const totalScroll = rect.height - windowHeight;

          if (totalScroll > 0) {
            const scrolled = -rect.top;
            const progress = Math.max(0, Math.min(1, scrolled / totalScroll));
            const index = Math.min(CARE_STEPS.length - 1, Math.floor(progress * CARE_STEPS.length));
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

  const handleStepClick = (index: number) => {
    setActiveIndex(index);
    if (!sectionRef.current) return;

    isScrollingToRef.current = true;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const totalScroll = rect.height - window.innerHeight;
    const targetScroll = sectionTop + ((index + 0.5) / CARE_STEPS.length) * totalScroll;

    window.scrollTo({
      top: targetScroll,
      behavior: "smooth",
    });

    setTimeout(() => {
      isScrollingToRef.current = false;
    }, 750);
  };

  const current = CARE_STEPS[activeIndex];
  const progressPercent = (activeIndex / (CARE_STEPS.length - 1)) * 100;

  return (
    <section
      ref={sectionRef}
      id="patient-pathway"
      className="relative lg:min-h-[260vh] bg-white border-t border-[#0A3562]/10"
    >
      {/* Pinned Sticky Viewport */}
      <div className="lg:sticky lg:top-[84px] lg:h-[calc(100vh-84px)] flex flex-col justify-center py-16 sm:py-20 lg:py-0">
        <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-12 my-auto">
          
          {/* Scroll Progress Hint */}
          <div className="flex items-center justify-end mb-5">
            <div className="hidden lg:flex items-center gap-2 text-[11px] font-medium text-[#0A3562]/60">
              <span className="w-1.5 h-1.5 rounded-full bg-[#038BA3] animate-pulse" />
              <span>Scroll down to follow each step</span>
              <span className="font-semibold text-[#0A3562]">
                ({activeIndex + 1}/{CARE_STEPS.length})
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            
            {/* Left Column: Heading, Subtitle & Vertical Step Selector */}
            <MotionFade className="lg:col-span-4 flex flex-col justify-start" delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal tracking-tight text-[#0A3562] leading-[1.15] mb-3 text-balance">
                Your care, step by step
              </h2>
              <p className="text-sm sm:text-base text-[#0A3562]/75 leading-relaxed font-normal mb-7">
                What to expect at each stage of your consultation, treatment planning, and recovery.
              </p>

              {/* Clickable Step List */}
              <div className="flex flex-col space-y-1.5 border-l border-[#0A3562]/10 pl-4">
                {CARE_STEPS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const isPassed = idx < activeIndex;

                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => handleStepClick(idx)}
                      className={`text-left py-1.5 text-xs sm:text-sm transition-all duration-300 cursor-pointer focus:outline-hidden flex items-center gap-2.5 ${
                        isActive
                          ? "text-[#0A3562] font-bold -ml-[17px] pl-4 border-l-2 border-[#038BA3]"
                          : isPassed
                          ? "text-[#038BA3] font-medium"
                          : "text-[#0A3562]/55 hover:text-[#0A3562]"
                      }`}
                    >
                      <span className="font-mono text-[11px] text-[#038BA3] font-bold">
                        {item.step}
                      </span>
                      <span>{item.title}</span>
                    </button>
                  );
                })}
              </div>
            </MotionFade>

            {/* Right Column: Connected Stepper Track & Active Step Panel */}
            <div className="lg:col-span-8 flex flex-col">
              
              {/* Horizontal Step Track */}
              <div className="relative mb-8 pb-2">
                <div
                  className="absolute top-[19px] left-5 right-5 h-[2px] bg-[#0A3562]/10"
                  aria-hidden="true"
                />
                <div
                  className="absolute top-[19px] left-5 h-[2px] bg-[#038BA3] transition-all duration-500 ease-out"
                  style={{ width: `calc(${progressPercent}% * 0.94)` }}
                  aria-hidden="true"
                />

                <div className="relative flex justify-between items-center z-10">
                  {CARE_STEPS.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    const isPassed = idx < activeIndex;

                    return (
                      <button
                        key={item.step}
                        type="button"
                        onClick={() => handleStepClick(idx)}
                        className="group flex flex-col items-center focus:outline-hidden cursor-pointer"
                        aria-label={`Jump to ${item.label}: ${item.title}`}
                        aria-pressed={isActive}
                      >
                        <div
                          className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-sans text-xs font-bold transition-all duration-300 ${
                            isActive
                              ? "bg-[#038BA3] border-[#038BA3] text-white ring-4 ring-[#038BA3]/20 scale-110"
                              : isPassed
                              ? "bg-[#038BA3] border-[#038BA3] text-white"
                              : "bg-white border-[#0A3562]/25 text-[#0A3562]/70 group-hover:border-[#038BA3]"
                          }`}
                        >
                          {item.step}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Step Detail Card */}
              <div className="bg-white rounded-2xl border border-[#0A3562]/12 p-7 sm:p-10 shadow-xs min-h-[270px] flex flex-col justify-between transition-all duration-300">
                <div key={current.step} className="animate-fadeIn space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#038BA3]">
                      {current.label} of 0{CARE_STEPS.length}
                    </span>
                    <span className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562]/15 leading-none">
                      {current.step}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#0A3562] leading-snug mb-3">
                      {current.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#0A3562]/80 leading-relaxed font-normal max-w-2xl">
                      {current.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#0A3562]/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#038BA3]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{current.keyPoint}</span>
                  </div>

                  {activeIndex < CARE_STEPS.length - 1 && (
                    <button
                      type="button"
                      onClick={() => handleStepClick(activeIndex + 1)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A3562] hover:text-[#038BA3] transition-colors cursor-pointer"
                    >
                      <span>Next: {CARE_STEPS[activeIndex + 1].title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
