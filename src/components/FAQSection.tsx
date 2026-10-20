"use client";

import React, { useState } from "react";
import { FAQS } from "@/data/doctorData";
import { Plus, Minus } from "lucide-react";

export default function FAQSection() {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="faqs"
      className="desktop-screen-section relative min-h-[calc(100svh-76px)] flex flex-col justify-center py-16 lg:py-0 bg-white text-[#172B43] border-b border-[#D8D0C3]/60"
    >
      <div className="max-w-[1340px] w-full mx-auto px-6 sm:px-10 lg:px-12 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Column (5 Cols): Heading & Description */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A56C4E] block">
              Patient Clarifications
            </span>
            <h2 className="type-h2 text-[#172B43] text-balance">
              Common questions.
            </h2>
            <p className="type-body text-sm sm:text-base max-w-sm">
              Clear information regarding consultations, referrals, diagnostic reviews, and surgical considerations.
            </p>
            <div className="w-12 h-[2px] bg-[#A56C4E]" />
          </div>

          {/* Right Column (7 Cols): Compact Accordion List */}
          <div className="lg:col-span-7 divide-y divide-[#D8D0C3] border-y border-[#D8D0C3]">
            {FAQS.map((faq) => {
              const isOpen = openIds.includes(faq.id);

              return (
                <div key={faq.id} className="py-3.5 sm:py-4 transition-colors">
                  <button
                    type="button"
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full flex items-baseline justify-between gap-4 text-left group focus:outline-hidden"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${faq.id}`}
                  >
                    <h3 className="text-base sm:text-lg font-bold text-[#172B43] group-hover:text-[#A56C4E] transition-colors tracking-tight">
                      {faq.question}
                    </h3>

                    <div className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center border border-[#D8D0C3] group-hover:border-[#A56C4E] text-[#172B43] group-hover:text-[#A56C4E] group-hover:bg-[#F8F6F2] transition-all">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </div>
                  </button>

                  {/* Answer Panel */}
                  {isOpen && (
                    <div id={`faq-${faq.id}`} className="pt-2 pr-4">
                      <p className="text-xs sm:text-sm text-[#66717A] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
