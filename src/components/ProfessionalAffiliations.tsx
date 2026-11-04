"use client";

import React from "react";
import { GraduationCap, BookOpen } from "lucide-react";
import { MotionFade, MotionStaggerGroup, MotionStaggerItem } from "@/components/MotionWrappers";

export default function ProfessionalAffiliations() {
  return (
    <section
      id="credentials"
      className="py-24 sm:py-32 lg:py-36 bg-white border-t border-[#0A3562]/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Section Heading */}
        <MotionFade delay={0.1}>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-[#0A3562] leading-[1.15] mb-14 text-balance">
            Recognised. Respected. Committed.
          </h2>
        </MotionFade>

        {/* 4 Collegiate Memberships in a Clean Horizontal Row */}
        <MotionStaggerGroup className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 pb-14 border-b border-[#0A3562]/10">
          
          {/* 1. Royal College of Surgeons of Edinburgh */}
          <MotionStaggerItem className="flex items-center gap-3.5 group">
            <div className="w-12 h-12 shrink-0 flex items-center justify-center text-[#0A3562]">
              <svg className="w-10 h-10 text-[#0A3562]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M24 4L10 10v12c0 11.5 6 18.5 14 22 8-3.5 14-10.5 14-22V10L24 4z" />
                <path d="M24 14v16M17 21h14" strokeWidth="1.5" />
                <circle cx="24" cy="22" r="3" fill="#038BA3" fillOpacity="0.2" />
              </svg>
            </div>
            <div>
              <p className="text-xs sm:text-[13px] font-bold text-[#0A3562] leading-snug">
                Royal College
              </p>
              <p className="text-xs sm:text-[13px] font-bold text-[#0A3562] leading-snug">
                of Surgeons
              </p>
              <p className="text-[11px] text-[#038BA3] font-medium">
                of Edinburgh
              </p>
            </div>
          </MotionStaggerItem>

          {/* 2. British Orthopaedic Association */}
          <MotionStaggerItem className="flex items-center gap-3.5 group">
            <div className="w-12 h-12 shrink-0 flex items-center justify-center text-[#0A3562]">
              <svg className="w-10 h-10 text-[#0A3562]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2">
                <rect x="8" y="8" width="32" height="32" rx="4" />
                <path d="M16 24h16M24 16v16" strokeWidth="1.2" />
                <path d="M12 12l24 24M36 12L12 36" strokeOpacity="0.2" strokeWidth="0.8" />
                <circle cx="24" cy="24" r="5" strokeWidth="1.5" stroke="#038BA3" />
              </svg>
            </div>
            <div>
              <p className="text-xs sm:text-[13px] font-bold text-[#0A3562] leading-snug">
                British
              </p>
              <p className="text-xs sm:text-[13px] font-bold text-[#0A3562] leading-snug">
                Orthopaedic
              </p>
              <p className="text-[11px] text-[#038BA3] font-medium">
                Association
              </p>
            </div>
          </MotionStaggerItem>

          {/* 3. British Foot & Ankle Society */}
          <MotionStaggerItem className="flex items-center gap-3.5 group">
            <div className="w-12 h-12 shrink-0 flex items-center justify-center text-[#0A3562]">
              <svg className="w-10 h-10 text-[#0A3562]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M26 8c-4 0-8 6-8 12 0 6 3 10 3 16 0 3 1.5 5 3 5s3-2 3-5c0-6 3-10 3-16 0-6-4-12-8-12z" fill="#038BA3" fillOpacity="0.15" />
                <circle cx="21" cy="7" r="1.5" fill="#038BA3" />
                <circle cx="25" cy="6" r="1.5" fill="#038BA3" />
                <circle cx="29" cy="7.5" r="1.2" fill="#038BA3" />
                <circle cx="32" cy="10" r="1" fill="#038BA3" />
              </svg>
            </div>
            <div>
              <p className="text-xs sm:text-[13px] font-bold text-[#0A3562] leading-snug">
                British Foot &amp;
              </p>
              <p className="text-xs sm:text-[13px] font-bold text-[#0A3562] leading-snug">
                Ankle Society
              </p>
              <p className="text-[11px] text-[#038BA3] font-medium">
                BOFAS Member
              </p>
            </div>
          </MotionStaggerItem>

          {/* 4. British Medical Association */}
          <MotionStaggerItem className="flex items-center gap-3.5 group">
            <div className="w-12 h-12 shrink-0 flex items-center justify-center text-[#0A3562]">
              <div className="w-10 h-10 rounded-full border-2 border-[#0A3562] flex items-center justify-center font-serif font-bold text-base text-[#0A3562]">
                BMA
              </div>
            </div>
            <div>
              <p className="text-xs sm:text-[13px] font-bold text-[#0A3562] leading-snug">
                British Medical
              </p>
              <p className="text-xs sm:text-[13px] font-bold text-[#0A3562] leading-snug">
                Association
              </p>
              <p className="text-[11px] text-[#038BA3] font-medium">
                National Member
              </p>
            </div>
          </MotionStaggerItem>

        </MotionStaggerGroup>

        {/* 2 Supporting Blocks Beneath Divider */}
        <MotionStaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 pt-12">
          
          {/* Block 1: Clinical Trainer */}
          <MotionStaggerItem className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-white border border-[#038BA3]/30 flex items-center justify-center shrink-0 text-[#038BA3] shadow-2xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[#0A3562] mb-1">
                Accredited Clinical Trainer
              </h3>
              <p className="text-xs sm:text-[13px] text-[#0A3562]/75 leading-relaxed">
                Training the next generation of orthopaedic surgeons through clinical mentorship and surgical fellowships.
              </p>
            </div>
          </MotionStaggerItem>

          {/* Block 2: Research Contributions */}
          <MotionStaggerItem className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-white border border-[#038BA3]/30 flex items-center justify-center shrink-0 text-[#038BA3] shadow-2xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[#0A3562] mb-1">
                Research Contributions
              </h3>
              <p className="text-xs sm:text-[13px] text-[#0A3562]/75 leading-relaxed">
                Contributing to advancing clinical knowledge, surgical outcomes, and evidence-based foot and ankle care.
              </p>
            </div>
          </MotionStaggerItem>

        </MotionStaggerGroup>

      </div>
    </section>
  );
}
