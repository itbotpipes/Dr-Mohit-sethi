"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MotionFade } from "@/components/MotionWrappers";

export default function DoctorIntroduction() {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 lg:py-36 bg-white border-t border-[#0A3562]/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* 3-Part Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Heading & 2 Short Paragraphs */}
          <MotionFade className="lg:col-span-5 flex flex-col justify-center" delay={0.1}>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-[#0A3562] leading-[1.15] mb-6 text-balance">
              Meet Mr Mohit Sethi
            </h2>

            <div className="space-y-4 text-base text-[#0A3562]/80 leading-relaxed font-normal">
              <p>
                Mr Sethi is a Consultant Orthopaedic Surgeon with a specialist interest in foot and ankle surgery. He sees patients at Woodlands Hospital in Darlington and works as an NHS consultant at the University Hospital of North Tees and Hartlepool.
              </p>
              <p>
                He treats conditions such as bunions, sports injuries, big toe arthritis and other foot and ankle problems. Whatever the condition, his approach is the same: listen first, explain clearly, and recommend the treatment that fits each patient&apos;s goals and lifestyle.
              </p>
            </div>

            <div className="mt-7">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#038BA3] hover:text-[#0A3562] transition-colors"
              >
                <span>Read full profile</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </MotionFade>

          {/* Center Column: Candid Portrait Image */}
          <MotionFade className="lg:col-span-4 flex justify-center" delay={0.2} yOffset={28}>
            <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-xl overflow-hidden shadow-xs bg-white border border-[#0A3562]/10">
              <Image
                src="/images/editorial/about_surgeon.jpg"
                alt="Mr Mohit Sethi in clinic consultation"
                fill
                sizes="(max-width: 768px) 100vw, 340px"
                className="object-cover object-center filter contrast-[1.02]"
              />
            </div>
          </MotionFade>

          {/* Right Column: Pull Quote Block */}
          <MotionFade className="lg:col-span-3 flex flex-col justify-center lg:pl-4" delay={0.3}>
            <div className="relative">
              <blockquote className="font-serif italic text-xl sm:text-2xl text-[#0A3562] leading-snug mb-4">
                &ldquo;Better movement, better lives.&rdquo;
              </blockquote>
              
              <div className="pt-2">
                <p className="text-sm font-semibold text-[#0A3562]">
                  Mr Mohit Sethi
                </p>
                <div className="w-8 h-[2px] bg-[#038BA3] mt-2" aria-hidden="true" />
              </div>
            </div>
          </MotionFade>

        </div>
      </div>
    </section>
  );
}
