"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import {
  FAQ_CATEGORIES,
  CATEGORY_DESCRIPTIONS,
  FAQ_ITEMS,
} from "@/data/faqsData";

import PageHeroBanner from "@/components/PageHeroBanner";

export default function FAQsPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    typeof FAQ_CATEGORIES[number]
  >("General");
  const [openFaqId, setOpenFaqId] = useState<string | null>("gen-1");

  const filteredFaqs = FAQ_ITEMS.filter(
    (item) => item.category === selectedCategory
  );

  const toggleAccordion = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <SiteHeader />

      <main className="flex-1 w-full bg-white">
        
        {/* Top Cinematic Hero Banner */}
        <PageHeroBanner
          pill="Information"
          title="Patient Guidance &amp; FAQs"
          imageSrc="/images/hero/faqs_banner.jpg"
          imageAlt="State of the art surgical lights and medical guidance"
        />

        {/* SECTION A — Intro Overview */}
        <section className="pt-16 pb-10 sm:pt-20 sm:pb-14 bg-white border-b border-[#0A3562]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <div className="max-w-3xl">
              <div className="mb-4">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#038BA3]/10 text-[#038BA3] text-[11px] font-bold tracking-wider uppercase">
                  Patient Guidance
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#0A3562] leading-[1.14] mb-4 text-balance">
                Frequently Asked Questions
              </h2>

              <p className="text-sm sm:text-base text-[#0A3562]/80 leading-relaxed font-normal max-w-2xl">
                Clear clinical answers to help you understand outpatient consultations, diagnostic scans, surgical recovery, and referral options.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION B & C — FAQ Categories & Interactive Two-Column Accordions */}
        <section className="py-20 sm:py-28 bg-white min-h-[500px]">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            {/* Category Segmented Navigation (Understated text-based tabs) */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-6 pb-6 border-b border-[#0A3562]/10 mb-14">
              {FAQ_CATEGORIES.map((cat) => {
                const isActive = cat === selectedCategory;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      // Auto-open first question in new category
                      const first = FAQ_ITEMS.find((f) => f.category === cat);
                      if (first) setOpenFaqId(first.id);
                    }}
                    className={`py-2 px-3 sm:px-4 text-xs sm:text-sm transition-all cursor-pointer focus:outline-hidden relative ${
                      isActive
                        ? "text-[#0A3562] font-bold after:content-[''] after:absolute after:bottom-[-25px] after:left-0 after:right-0 after:h-[2px] after:bg-[#038BA3]"
                        : "text-[#0A3562]/60 hover:text-[#0A3562] font-medium"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Two-Column Layout: Left 30% Category Intro | Right 70% Accordions */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left Column (approx 30% - col-span-4) */}
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3] block mb-2">
                  Category
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#0A3562] mb-4">
                  {selectedCategory}
                </h2>
                <p className="text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                  {CATEGORY_DESCRIPTIONS[selectedCategory]}
                </p>

                <div className="mt-8 pt-6 border-t border-[#0A3562]/10 text-xs text-[#0A3562]/60">
                  <p>
                    Medical decisions are individualized. For specific clinical advice, please arrange a formal consultation.
                  </p>
                </div>
              </div>

              {/* Right Column (approx 70% - col-span-8): Accordions with thin dividers */}
              <div className="lg:col-span-8 divide-y divide-[#0A3562]/10 border-y border-[#0A3562]/10">
                {filteredFaqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;

                  return (
                    <div key={faq.id} className="py-6 sm:py-8 transition-colors">
                      <button
                        type="button"
                        onClick={() => toggleAccordion(faq.id)}
                        className="w-full flex items-start justify-between gap-4 text-left focus:outline-hidden group cursor-pointer"
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${faq.id}`}
                      >
                        <h3 className="text-base sm:text-lg font-bold text-[#0A3562] group-hover:text-[#038BA3] transition-colors leading-snug">
                          {faq.question}
                        </h3>

                        <div
                          className={`mt-1 shrink-0 w-6 h-6 rounded-full border border-[#0A3562]/20 flex items-center justify-center transition-transform duration-300 ${
                            isOpen
                              ? "rotate-180 border-[#038BA3] text-[#038BA3] bg-white"
                              : "text-[#0A3562] group-hover:border-[#038BA3]"
                          }`}
                        >
                          <ChevronDown className="w-3.5 h-3.5" />
                        </div>
                      </button>

                      {/* Accordion Answer Content */}
                      {isOpen && (
                        <div
                          id={`faq-answer-${faq.id}`}
                          className="pt-4 pr-6 sm:pr-12 text-sm sm:text-base text-[#0A3562]/80 leading-relaxed font-normal animate-fadeIn"
                        >
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>

          </div>
        </section>

        {/* SECTION D — Final Enquiry CTA */}
        <section className="py-20 sm:py-28 bg-[#0A3562] text-white">
          <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3] block mb-3">
              Help &amp; Enquiries
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white mb-6">
              Still have a question?
            </h2>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed font-light mb-8 max-w-xl mx-auto">
              If your question is not covered here, please get in touch with Mr Sethi&apos;s administrative team. We will be pleased to assist with outpatient appointments and clinical pathways.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-[#038BA3] text-white hover:bg-white hover:text-[#0A3562] transition-all shadow-xs"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}
