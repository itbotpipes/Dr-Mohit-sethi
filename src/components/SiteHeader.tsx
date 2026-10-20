"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: "About", href: "/about" },
    { label: "Achievements", href: "/achievements" },
    { label: "FAQs", href: "/faqs" },
    { label: "Insights", href: "/blogs" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[84px] transition-all duration-300 flex items-center ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md border-b border-[#0A3562]/10 shadow-xs"
            : "bg-white/90 backdrop-blur-xs border-b border-[#0A3562]/5"
        }`}
      >
        <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-12 flex items-center justify-between">
          
          {/* FAST Logo */}
          <Link
            href="/"
            className="group flex items-center focus:outline-hidden"
            aria-label="FAST — Foot & Ankle Surgery Teeside"
          >
            <div className="relative h-11 sm:h-12 w-auto aspect-[2.2/1] shrink-0 transition-opacity hover:opacity-90">
              <Image
                src="/logo.jpg"
                alt="FAST - Foot & Ankle Surgery Teeside Logo"
                fill
                priority
                sizes="140px"
                className="object-contain"
              />
            </div>
          </Link>

          {/* Clean Navigation Links with Active State */}
          <nav
            className="hidden md:flex items-center gap-7 lg:gap-9 text-[13.5px] font-medium text-[#0A3562]"
            aria-label="Primary Navigation"
          >
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/#contact" && link.href !== "/" && pathname.startsWith(link.href));

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`py-1 transition-colors relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#038BA3] after:transition-all after:duration-300 ${
                    isActive
                      ? "text-[#038BA3] font-semibold after:w-full"
                      : "text-[#0A3562]/80 hover:text-[#038BA3] after:w-0 hover:after:w-full"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: Pill Button in Logo Teal */}
          <div className="flex items-center gap-4">
            <Link
              href="/#contact"
              className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold bg-[#038BA3] text-white hover:bg-[#0A3562] active:scale-[0.99] transition-all shadow-xs"
            >
              <span>Request an appointment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#0A3562] hover:text-[#038BA3] rounded-full hover:bg-[#0A3562]/5 transition-colors focus:outline-hidden"
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden bg-[#0A3562]/60 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="fixed top-0 right-0 bottom-0 w-[84%] max-w-sm bg-white border-l border-[#0A3562]/10 p-8 pt-24 flex flex-col justify-between z-50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-6">
              <div className="border-b border-[#0A3562]/10 pb-4">
                <div className="relative h-12 w-auto aspect-[2.2/1]">
                  <Image
                    src="/logo.jpg"
                    alt="FAST Logo"
                    fill
                    sizes="140px"
                    className="object-contain"
                  />
                </div>
              </div>

              <nav className="flex flex-col space-y-3.5 text-base font-medium text-[#0A3562]">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 text-[#0A3562] hover:text-[#038BA3] transition-colors border-b border-[#0A3562]/5"
                >
                  <span>Home</span>
                  <ArrowRight className="w-4 h-4 text-[#038BA3]" />
                </Link>
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2 text-[#0A3562] hover:text-[#038BA3] transition-colors border-b border-[#0A3562]/5"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#038BA3]" />
                  </Link>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#0A3562]/10 space-y-3">
              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-semibold bg-[#038BA3] text-white hover:bg-[#0A3562] transition-all text-center"
              >
                <span>Request an appointment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="text-center text-[11px] text-[#0A3562]/70">
                Woodlands Hospital & NHS North Tees
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
