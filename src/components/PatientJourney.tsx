"use client";

import React from "react";
import Image from "next/image";
import { MotionFade } from "@/components/MotionWrappers";

export default function PatientJourney() {
  return (
    <section
      id="patient-care"
      className="relative py-28 sm:py-36 lg:py-40 bg-[#0A3562] text-white overflow-hidden"
    >
      {/* Subtle background ambient radial teal glow from logo */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-[#038BA3]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading & Concise Narrative */}
          <MotionFade className="lg:col-span-5 flex flex-col justify-center" delay={0.1}>
            {/* Serif Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal tracking-tight text-white leading-[1.15] mb-6 text-balance">
              More than treatment.
              <br />
              A partnership.
            </h2>

            {/* Paragraph */}
            <p className="text-base sm:text-lg text-white/85 leading-relaxed font-light max-w-md mb-7">
              Mr Sethi believes the best outcomes come from working closely with every patient. He combines surgical expertise with a real understanding of each person&apos;s pain, goals and daily life, so every decision about care is made together.
            </p>

            {/* Three short points */}
            <ul className="space-y-3 border-t border-white/15 pt-6 max-w-md text-xs sm:text-sm text-white/80 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#038BA3] mt-2 shrink-0" />
                <span><strong className="text-white font-semibold">Listens first.</strong> Time is taken to understand the problem and what matters most to the patient.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#038BA3] mt-2 shrink-0" />
                <span><strong className="text-white font-semibold">Explains clearly.</strong> Diagnosis and treatment options are explained in plain language, with no jargon.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#038BA3] mt-2 shrink-0" />
                <span><strong className="text-white font-semibold">Decides together.</strong> Every option is discussed openly, including non-surgical ones, and the final choice is the patient&apos;s.</span>
              </li>
            </ul>
          </MotionFade>

          {/* Right Column: Arched Scenic Visual (Hiker Looking over Lake) */}
          <MotionFade className="lg:col-span-7 flex justify-center lg:justify-end" delay={0.25} yOffset={32}>
            <div className="relative w-full max-w-2xl">
              
              {/* Outer decorative subtle arc line in logo teal */}
              <div
                className="absolute -inset-2.5 rounded-l-[180px] rounded-r-3xl border border-[#038BA3]/50 pointer-events-none hidden sm:block"
                aria-hidden="true"
              />

              {/* Arched image mask */}
              <div className="relative aspect-[16/10] w-full rounded-l-[160px] rounded-r-2xl overflow-hidden shadow-2xl bg-[#0A3562]">
                <Image
                  src="/images/editorial/patient_care_hiker.jpg"
                  alt="Solitary hiker on mountain summit enjoying restored movement and freedom"
                  fill
                  sizes="(max-width: 768px) 100vw, 680px"
                  className="object-cover object-center filter contrast-[1.05]"
                />
                
                {/* Vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A3562]/40 via-transparent to-transparent pointer-events-none" />
              </div>

            </div>
          </MotionFade>

        </div>
      </div>
    </section>
  );
}
