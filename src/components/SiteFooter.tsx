"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import LegalModal from "./LegalModals";

export default function SiteFooter() {
  const [legalModalType, setLegalModalType] = useState<"privacy" | "accessibility" | null>(null);

  const footerLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Achievements", href: "/achievements" },
    { label: "FAQs", href: "/faqs" },
    { label: "Insights", href: "/blogs" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <footer className="bg-[#0A3562] text-white py-12 sm:py-16 border-t border-[#0A3562]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            
            {/* Left: FAST Logo & Doctor Title */}
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <Link href="#hero" className="relative h-12 w-auto aspect-[2.1/1] shrink-0 bg-white p-1 rounded-md">
                <Image
                  src="/logo.jpg"
                  alt="FAST - Foot & Ankle Surgery Teeside Logo"
                  fill
                  sizes="120px"
                  className="object-contain"
                />
              </Link>

              
            </div>

            {/* Center: Clean Horizontal Navigation Links */}
            <nav
              className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs sm:text-[13px] text-white/85"
              aria-label="Footer Navigation"
            >
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#038BA3] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right: Copyright & Legal Modals */}
            <div className="flex flex-col items-center md:items-end text-center md:text-right text-xs text-white/70 space-y-1.5">
              <p>© 2024 Mr Mohit Sethi. All rights reserved.</p>
              <div className="flex items-center gap-4 text-[11px] text-white/60">
                <button
                  type="button"
                  onClick={() => setLegalModalType("privacy")}
                  className="hover:text-[#038BA3] transition-colors cursor-pointer"
                >
                  Privacy Notice
                </button>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => setLegalModalType("accessibility")}
                  className="hover:text-[#038BA3] transition-colors cursor-pointer"
                >
                  Accessibility
                </button>
              </div>
            </div>

          </div>

        </div>
      </footer>

      {/* Legal Information Modal */}
      <LegalModal
        isOpen={legalModalType !== null}
        onClose={() => setLegalModalType(null)}
        type={legalModalType}
      />
    </>
  );
}
