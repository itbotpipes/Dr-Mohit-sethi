"use client";

import React, { useEffect } from "react";
import { X, Shield, Eye, Check } from "lucide-react";

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "privacy" | "accessibility" | null;
}

export default function LegalModal({ isOpen, onClose, type }: LegalModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  if (!isOpen || !type) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A3562]/70 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        className="relative w-full max-w-2xl bg-white border border-[#0A3562]/15 rounded-2xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col text-[#0A3562]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#0A3562]/10 bg-white">
          <div className="flex items-center gap-3">
            {type === "privacy" ? (
              <Shield className="w-5 h-5 text-[#038BA3]" />
            ) : (
              <Eye className="w-5 h-5 text-[#038BA3]" />
            )}
            <div>
              <h3 id="legal-modal-title" className="text-xl font-bold text-[#0A3562]">
                {type === "privacy" ? "Privacy & Data Notice" : "Accessibility Statement"}
              </h3>
              <p className="text-xs text-[#038BA3]">
                Mr Mohit Sethi · Consultant Orthopaedic Surgeon
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#0A3562]/60 hover:text-[#0A3562] rounded-full hover:bg-[#0A3562]/5 transition-colors focus:outline-hidden cursor-pointer"
            aria-label="Close notice"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-[#0A3562]/80 leading-relaxed">
          {type === "privacy" ? (
            <>
              <div>
                <h4 className="font-bold text-[#0A3562] text-base mb-1">
                  1. Clinical Information Governance
                </h4>
                <p>
                  This portfolio serves as an informational professional reference for Mr Mohit Sethi. We are committed to upholding the data protection principles outlined in the UK Data Protection Act 2018 and the UK General Data Protection Regulation (UK GDPR).
                </p>
              </div>

              <div>
                <h4 className="font-bold text-[#0A3562] text-base mb-1">
                  2. Web Enquiries & Health Information
                </h4>
                <p>
                  Our general contact form is intended strictly for administrative and appointment routing queries. Visitors must not submit confidential medical histories, surgical imaging, or acute emergency data through unsecured web forms. All formal patient medical records are maintained strictly within verified NHS hospital trusts and registered independent hospital electronic patient record systems (EPR).
                </p>
              </div>

              <div>
                <h4 className="font-bold text-[#0A3562] text-base mb-1">
                  3. Cookies & Tracking
                </h4>
                <p>
                  This portfolio utilizes only essential session and technical cookies necessary to deliver layout preferences and navigation. No commercial data brokerage or ad tracking is employed.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h4 className="font-bold text-[#0A3562] text-base mb-1">
                  Accessibility Commitment
                </h4>
                <p>
                  Mr Mohit Sethi is committed to ensuring that digital information is accessible to all individuals, including patients with visual, auditory, cognitive, or motor impairments, in accordance with the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-[#0A3562] text-base mb-1">
                  Implemented Standards
                </h4>
                <div className="space-y-1.5 text-xs text-[#0A3562]">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#038BA3]" />
                    <span>High contrast ratios exceeding WCAG AA minimum thresholds.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#038BA3]" />
                    <span>Full keyboard accessibility with visible focus rings for all interactive controls.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#038BA3]" />
                    <span>Support for prefers-reduced-motion media queries.</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="p-4 border-t border-[#0A3562]/10 bg-white flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-[#0A3562] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#038BA3] transition-colors cursor-pointer"
          >
            Close Notice
          </button>
        </div>
      </div>
    </div>
  );
}
