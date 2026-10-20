"use client";

import React from "react";
import Image from "next/image";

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
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Eyebrow Label */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3]">
                Patient Care
              </span>
              <div className="w-8 h-[2px] bg-[#038BA3]" aria-hidden="true" />
            </div>

            {/* Serif Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal tracking-tight text-white leading-[1.15] mb-6 text-balance">
              More than treatment.
              <br />
              A partnership.
            </h2>

            {/* Paragraph */}
            <p className="text-base sm:text-lg text-white/85 leading-relaxed font-light max-w-md">
              I believe in working closely with every patient, combining expertise with understanding, to achieve the best possible outcomes together.
            </p>
          </div>

          {/* Right Column: Arched Scenic Visual (Hiker Looking over Lake) */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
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
          </div>

        </div>
      </div>
    </section>
  );
}
