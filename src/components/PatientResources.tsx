"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MotionFade } from "@/components/MotionWrappers";

interface ConditionInfo {
  id: string;
  name: string;
  title: string;
  image: string;
  description: string;
  href: string;
}

const CONDITIONS: ConditionInfo[] = [
  {
    id: "bunions",
    name: "Bunions",
    title: "Bunions",
    image: "/images/anatomy/bunions.jpg",
    description:
      "A bump at the base of the big toe that causes pain, swelling and difficulty with shoes. Treatment ranges from footwear changes and orthotics to corrective surgery.",
    href: "/blogs/understanding-bunions-hallux-valgus",
  },
  {
    id: "sports",
    name: "Sports injuries",
    title: "Sports injuries",
    image: "/images/anatomy/sports-injuries.jpg",
    description:
      "Ankle sprains, tendon injuries and other problems caused by running, football and other activity. Many settle with physiotherapy; some need surgery.",
    href: "/blogs/recovering-from-ankle-ligament-injuries",
  },
  {
    id: "arthritis",
    name: "Foot and ankle arthritis",
    title: "Foot and ankle arthritis",
    image: "/images/anatomy/arthritis.jpg",
    description:
      "Wear and tear in the joints of the foot and ankle, causing pain and stiffness. Options range from supportive footwear and medication to joint replacement or fusion.",
    href: "/blogs/big-toe-joint-arthritis-cheilectomy-fusion-replacement",
  },
  {
    id: "general",
    name: "Other foot and ankle conditions",
    title: "Other foot and ankle conditions",
    image: "/images/anatomy/foot-ankle.jpg",
    description:
      "Persistent pain, swelling or deformity not listed above. A consultation gives a clear diagnosis and a plan.",
    href: "/blogs",
  },
];

export default function PatientResources() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isScrollingToRef = useRef(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (isScrollingToRef.current) return;
      if (!sectionRef.current) return;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!sectionRef.current) return;
          const rect = sectionRef.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          const totalScroll = rect.height - windowHeight;

          if (totalScroll > 0) {
            const scrolled = -rect.top;
            const progress = Math.max(0, Math.min(1, scrolled / totalScroll));
            // Distribute 4 conditions evenly across progress [0, 1]
            const index = Math.min(3, Math.floor(progress * 4));
            setSelectedIndex(index);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleConditionClick = (index: number) => {
    setSelectedIndex(index);
    if (!sectionRef.current) return;

    isScrollingToRef.current = true;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const totalScroll = rect.height - window.innerHeight;
    // Target the center of the step interval
    const targetScroll = sectionTop + ((index + 0.5) / 4) * totalScroll;

    window.scrollTo({
      top: targetScroll,
      behavior: "smooth",
    });

    setTimeout(() => {
      isScrollingToRef.current = false;
    }, 800);
  };

  const selected = CONDITIONS[selectedIndex];

  return (
    <section
      ref={sectionRef}
      id="patient-info"
      className="relative lg:min-h-[260vh] bg-white border-t border-[#0A3562]/10"
    >
      {/* Pinned Sticky Viewport */}
      <div className="lg:sticky lg:top-[84px] lg:h-[calc(100vh-84px)] flex flex-col justify-center py-20 lg:py-0">
        <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-12 my-auto">
          
          {/* Scroll Progress Indicator */}
          <div className="flex items-center justify-end mb-6">
            <div className="hidden lg:flex items-center gap-2 text-[11px] font-medium text-[#0A3562]/60">
              <span className="w-1.5 h-1.5 rounded-full bg-[#038BA3] animate-pulse" />
              <span>Scroll down to explore conditions</span>
              <span className="font-semibold text-[#0A3562]">({selectedIndex + 1}/{CONDITIONS.length})</span>
            </div>
          </div>

          {/* 3-Column Editorial Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Heading & Subtitle */}
            <MotionFade className="lg:col-span-4 flex flex-col justify-center" delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-[#0A3562] leading-[1.15] mb-5 text-balance">
                Understand
                <br />
                your condition
              </h2>
              <p className="text-base text-[#0A3562]/80 leading-relaxed font-normal mb-6">
                Short, clear guides to common foot and ankle problems.
              </p>
              <div>
                <Link
                  href="/blogs"
                  className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#038BA3] hover:text-[#0A3562] transition-colors"
                >
                  <span>Browse all patient information</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </MotionFade>

            {/* Center Column: Medical Illustration */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-full max-w-[340px] aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-[#0A3562]/10 p-3 shadow-xs">
                <div key={selected.id} className="relative w-full h-full rounded-xl overflow-hidden animate-fadeIn">
                  <Image
                    src={selected.image}
                    alt={`${selected.title} medical illustration`}
                    fill
                    sizes="(max-width: 768px) 100vw, 340px"
                    className="object-contain object-center transition-all duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Condition Selector List & Detail Card */}
            <div className="lg:col-span-4 flex flex-col justify-center space-y-6">
              
              {/* Nav list */}
              <div className="flex flex-col space-y-2 border-l border-[#0A3562]/10 pl-4">
                {CONDITIONS.map((cond, idx) => {
                  const isActive = idx === selectedIndex;
                  return (
                    <button
                      key={cond.id}
                      type="button"
                      onClick={() => handleConditionClick(idx)}
                      className={`text-left text-xs sm:text-[13.5px] py-1.5 transition-all duration-300 cursor-pointer focus:outline-hidden ${
                        isActive
                          ? "text-[#0A3562] font-bold -ml-[17px] pl-4 border-l-2 border-[#038BA3]"
                          : "text-[#0A3562]/60 hover:text-[#0A3562]"
                      }`}
                    >
                      {cond.name}
                    </button>
                  );
                })}
              </div>

              {/* Selected Condition Preview with Fade In Transition */}
              <div key={selected.id} className="pt-2 min-h-[140px] animate-fadeIn">
                <h3 className="font-serif text-lg sm:text-xl font-normal text-[#0A3562] mb-2">
                  {selected.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#0A3562]/80 leading-relaxed font-normal mb-4">
                  {selected.description}
                </p>
                <Link
                  href={selected.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#038BA3] hover:text-[#0A3562] transition-colors group"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
