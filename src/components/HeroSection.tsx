"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MotionFade, MotionStaggerGroup, MotionStaggerItem } from "@/components/MotionWrappers";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:min-h-screen lg:flex lg:items-center lg:pt-[84px] lg:pb-12 bg-white overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Calm Typography & Actions */}
          <MotionFade className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center pt-4 sm:pt-6 lg:pt-10" delay={0.05} yOffset={20}>
            {/* Serif Main Headline */}
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal tracking-tight text-[#0A3562] leading-[1.12] mb-4 text-balance">
              Specialist foot and ankle surgery in Darlington and Teesside
            </h1>

            {/* Teal accent line from logo */}
            <div className="w-10 h-[2px] bg-[#038BA3] mb-4" aria-hidden="true" />

            {/* Short Supporting Description */}
            <p className="text-sm sm:text-base text-[#0A3562]/80 leading-relaxed max-w-lg mb-6 font-normal">
              Mr Mohit Sethi is a Consultant Orthopaedic Surgeon who helps people overcome foot and ankle pain and get back to the activities they enjoy.
            </p>

            {/* CTA Group */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-8">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold bg-[#038BA3] text-white hover:bg-[#0A3562] active:scale-[0.99] transition-all shadow-xs"
              >
                <span>Request an appointment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="#expertise"
                className="text-xs sm:text-sm font-medium text-[#0A3562] hover:text-[#038BA3] underline underline-offset-4 decoration-[#038BA3]/50 hover:decoration-[#038BA3] transition-colors"
              >
                See what he treats
              </Link>
            </div>

            {/* 3 Small Minimal Supporting Trust Points */}
            <MotionStaggerGroup className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#0A3562]/10">
              {/* Trust Point 1 */}
              <MotionStaggerItem className="flex items-start gap-2.5">
                <div className="mt-0.5 text-[#038BA3]">
                  <svg
                    className="w-4 h-4"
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
                    Over 15 years&apos; experience in orthopaedics
                  </p>
                </div>
              </MotionStaggerItem>

              {/* Trust Point 2 */}
              <MotionStaggerItem className="flex items-start gap-2.5">
                <div className="mt-0.5 text-[#038BA3]">
                  <svg
                    className="w-4 h-4"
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
                    NHS, self-pay and insured patients welcome
                  </p>
                </div>
              </MotionStaggerItem>

              {/* Trust Point 3 */}
              <MotionStaggerItem className="flex items-start gap-2.5">
                <div className="mt-0.5 text-[#038BA3]">
                  <svg
                    className="w-4 h-4"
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
                    Consultant at Woodlands Hospital, Darlington, and University Hospital of North Tees and Hartlepool
                  </p>
                </div>
              </MotionStaggerItem>
            </MotionStaggerGroup>

          </MotionFade>

          {/* Right Column: Doctor Portrait */}
          <MotionFade className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end" delay={0.2} yOffset={32}>
            <div className="relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[380px] xl:max-w-[400px] aspect-[3.8/5] rounded-2xl overflow-hidden shadow-sm bg-white border border-[#0A3562]/10">
              <Image
                src="/images/editorial/hero_surgeon.jpg"
                alt="Mr Mohit Sethi — Consultant Orthopaedic Surgeon"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
                className="object-cover object-top filter contrast-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A3562]/15 via-transparent to-transparent pointer-events-none" />
            </div>
          </MotionFade>

        </div>
      </div>
    </section>
  );
}
