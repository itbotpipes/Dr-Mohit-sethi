"use client";

import React from "react";
import { MotionStaggerGroup, MotionStaggerItem } from "@/components/MotionWrappers";

const KEY_FACTS = [
  {
    title: "15+ years",
    description: "in orthopaedics, in the UK and internationally",
  },
  {
    title: "FRCS",
    description: "Fellow of the Royal College of Surgeons",
  },
  {
    title: "GMC Specialist Register",
    description: "listed since 2024",
  },
  {
    title: "Accredited trainer",
    description: "teaches and supervises junior doctors",
  },
];

export default function KeyFactsStrip() {
  return (
    <section
      aria-label="Key clinical credentials"
      className="py-14 sm:py-16 lg:py-20 bg-white border-t border-[#0A3562]/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <MotionStaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
          {KEY_FACTS.map((fact, index) => (
            <MotionStaggerItem
              key={fact.title}
              className={`flex flex-col justify-center ${
                index !== 0 ? "lg:border-l lg:border-[#0A3562]/15 lg:pl-8" : ""
              } ${index !== KEY_FACTS.length - 1 ? "lg:pr-8" : ""}`}
            >
              <span className="font-sans text-xl sm:text-2xl font-bold text-[#0A3562] tracking-tight leading-snug mb-1">
                {fact.title}
              </span>
              <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                {fact.description}
              </p>
            </MotionStaggerItem>
          ))}
        </MotionStaggerGroup>
      </div>
    </section>
  );
}
