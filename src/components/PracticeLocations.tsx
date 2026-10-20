import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRACTICE_LOCATIONS } from "@/data/doctorData";

export default function PracticeLocations() {
  return (
    <section
      id="locations"
      className="desktop-screen-section relative min-h-[calc(100svh-76px)] flex flex-col justify-center py-16 lg:py-0 bg-white text-[#172B43] border-b border-[#D8D0C3]/60"
    >
      <div className="max-w-[1340px] w-full mx-auto px-6 sm:px-10 lg:px-12 my-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 lg:mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#A56C4E] block mb-1">
            Clinical Facilities
          </span>
          <h2 className="type-h2 text-[#172B43] text-balance">
            Practice locations.
          </h2>
          <p className="type-body text-sm sm:text-base mt-2">
            Consultant surgical and outpatient orthopaedic care across established NHS and independent hospital services in the United Kingdom.
          </p>
        </div>

        {/* Large Typographic Location Rows */}
        <div className="border-t border-[#D8D0C3] divide-y divide-[#D8D0C3]">
          {PRACTICE_LOCATIONS.map((loc, idx) => (
            <div
              key={loc.name}
              className="py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline group"
            >
              <div className="lg:col-span-1 font-mono text-xs text-[#A56C4E]">
                SITE 0{idx + 1}
              </div>

              <div className="lg:col-span-5 space-y-1">
                <h3 className="text-xl sm:text-2xl font-bold text-[#172B43] tracking-tight group-hover:text-[#A56C4E] transition-colors">
                  {loc.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#66717A] font-medium">
                  {loc.location} · {loc.trustOrGroup}
                </p>
              </div>

              <div className="lg:col-span-4 space-y-1.5">
                <p className="text-xs sm:text-sm text-[#66717A] leading-relaxed">
                  {loc.description}
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-[#172B43] font-medium">
                  {loc.patientTypes.map((t, i) => (
                    <span key={i} className="text-[#66717A]">
                      {t} {i < loc.patientTypes.length - 1 && "·"}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-2 flex lg:justify-end">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#D8D0C3] text-xs font-semibold uppercase tracking-wider text-[#172B43] group-hover:bg-[#172B43] group-hover:text-[#F1EEE8] group-hover:border-[#172B43] transition-all shadow-2xs"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#A56C4E]" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-6 mt-4 border-t border-[#D8D0C3]/60 flex items-center justify-between text-xs text-[#66717A]">
          <span>Accepting GP referrals, private insured, and self-pay patients</span>
          <span className="font-mono text-[#A56C4E] text-[11px]">HOSPITAL PROVISION</span>
        </div>
      </div>
    </section>
  );
}
