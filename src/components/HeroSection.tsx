"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-36 lg:pb-24 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Calm Typography & Actions */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-start pt-6 sm:pt-10 lg:pt-24">
            {/* Serif Main Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.25rem] font-normal tracking-tight text-[#0A3562] leading-[1.08] mb-6">
              Movement
              <br />
              matters.
            </h1>

            {/* Teal accent line from logo */}
            <div className="w-12 h-[2.5px] bg-[#038BA3] mb-6" aria-hidden="true" />

            {/* Short Supporting Description */}
            <p className="text-base sm:text-lg text-[#0A3562]/80 leading-relaxed max-w-md mb-8 font-normal">
              Expert orthopaedic care for a more active, healthier tomorrow.
            </p>

            {/* CTA Group */}
            <div className="flex flex-wrap items-center gap-5 sm:gap-7 mb-14">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-[#038BA3] text-white hover:bg-[#0A3562] active:scale-[0.99] transition-all shadow-xs"
              >
                <span>Request an Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="#about"
                className="text-xs sm:text-sm font-medium text-[#0A3562] hover:text-[#038BA3] underline underline-offset-4 decoration-[#038BA3]/50 hover:decoration-[#038BA3] transition-colors"
              >
                Learn about my approach
              </Link>
            </div>

            {/* 3 Small Minimal Supporting Trust Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#0A3562]/10">
              {/* Trust Point 1 */}
              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-[#038BA3]">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 16c2-4 5-7 9-7 4 0 6 3 7 7" />
                    <circle cx="8" cy="8" r="2" />
                    <path d="M14 14l3 3 4-2" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0A3562] leading-snug">
                    Restoring mobility
                  </p>
                </div>
              </div>

              {/* Trust Point 2 */}
              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-[#038BA3]">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M13 4v6l4-2-4 12" />
                    <circle cx="9" cy="5" r="2" />
                    <path d="M6 14l3-2 3 3" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0A3562] leading-snug">
                    Getting you back to what you love
                  </p>
                </div>
              </div>

              {/* Trust Point 3 */}
              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-[#038BA3]">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0A3562] leading-snug">
                    Personalised, evidence-based care
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Doctor Portrait */}
          <div className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end pt-0 -mt-2 sm:-mt-4 lg:-mt-8 xl:-mt-10">
            <div className="relative w-full max-w-[380px] lg:max-w-[440px] xl:max-w-[470px] aspect-[3.6/5] rounded-2xl overflow-hidden shadow-sm bg-white border border-[#0A3562]/10">
              <Image
                src="/images/editorial/hero_surgeon.jpg"
                alt="Mr Mohit Sethi — Consultant Orthopaedic Surgeon"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 540px"
                className="object-cover object-top filter contrast-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A3562]/15 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
