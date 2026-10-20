"use client";

import React from "react";
import Image from "next/image";

export default function DoctorIntroduction() {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 lg:py-36 bg-white border-t border-[#0A3562]/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Eyebrow Label */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3]">
            About
          </span>
          <div className="w-8 h-[2px] bg-[#038BA3]" aria-hidden="true" />
        </div>

        {/* 3-Part Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Heading & 2 Short Paragraphs */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-[#0A3562] leading-[1.15] mb-6 text-balance">
              Care built around the individual.
            </h2>

            <div className="space-y-4 text-base text-[#0A3562]/80 leading-relaxed font-normal">
              <p>
                I am a consultant orthopaedic surgeon with a specialist interest in foot and ankle surgery, helping people overcome pain and get back to the activities that matter most.
              </p>
              <p>
                My approach is centred on personalised care, combining evidence-based treatment with a genuine focus on each individual&apos;s goals and lifestyle.
              </p>
            </div>
          </div>

          {/* Center Column: Candid Portrait Image */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-xl overflow-hidden shadow-xs bg-white border border-[#0A3562]/10">
              <Image
                src="/images/editorial/about_surgeon.jpg"
                alt="Mr Mohit Sethi in clinic consultation"
                fill
                sizes="(max-width: 768px) 100vw, 340px"
                className="object-cover object-center filter contrast-[1.02]"
              />
            </div>
          </div>

          {/* Right Column: Pull Quote Block */}
          <div className="lg:col-span-3 flex flex-col justify-center lg:pl-4">
            <div className="relative">
              <blockquote className="font-serif italic text-xl sm:text-2xl text-[#0A3562] leading-snug mb-4">
                &ldquo;My aim is simple &mdash; better movement, better lives.&rdquo;
              </blockquote>
              
              <div className="pt-2">
                <p className="text-sm font-semibold text-[#0A3562]">
                  Mr Mohit Sethi
                </p>
                <div className="w-8 h-[2px] bg-[#038BA3] mt-2" aria-hidden="true" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
