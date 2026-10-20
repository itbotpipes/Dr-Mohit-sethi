"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, MapPin, X, CheckCircle2 } from "lucide-react";

export default function ContactSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    hospital: "Woodlands Hospital, Darlington",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 lg:py-36 bg-white border-t border-[#0A3562]/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Eyebrow Label */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3]">
            Contact
          </span>
          <div className="w-8 h-[2px] bg-[#038BA3]" aria-hidden="true" />
        </div>

        {/* 3-Column Layout Matching Reference Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Subtitle & Primary Pill CTA */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-[#0A3562] leading-[1.15] mb-5 text-balance">
              Let&apos;s take
              <br />
              the next step.
            </h2>

            <p className="text-base text-[#0A3562]/80 leading-relaxed font-normal mb-8 max-w-sm">
              Book a consultation to discuss your condition and explore the most suitable treatment options for you.
            </p>

            <div>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-xs sm:text-sm font-semibold bg-[#038BA3] text-white hover:bg-[#0A3562] active:scale-[0.99] transition-all shadow-xs cursor-pointer"
              >
                <span>Request an Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Middle Column: Two Hospital Location Pins */}
          <div className="lg:col-span-3 flex flex-col justify-center space-y-6 lg:border-l lg:border-[#0A3562]/10 lg:pl-8">
            {/* Hospital 1 */}
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-full bg-white border border-[#038BA3]/30 flex items-center justify-center shrink-0 text-[#038BA3] shadow-2xs">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0A3562] leading-snug">
                  Woodlands Hospital
                </p>
                <p className="text-xs text-[#038BA3] font-medium mt-0.5">
                  Darlington
                </p>
              </div>
            </div>

            {/* Hospital 2 */}
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-full bg-white border border-[#038BA3]/30 flex items-center justify-center shrink-0 text-[#038BA3] shadow-2xs">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0A3562] leading-snug">
                  University Hospital of
                </p>
                <p className="text-sm font-bold text-[#0A3562] leading-snug">
                  North Tees and Hartlepool
                </p>
                <p className="text-xs text-[#038BA3] font-medium mt-0.5">
                  NHS Foundation Trust
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Photograph */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px] aspect-[4/3] rounded-2xl overflow-hidden shadow-xs bg-white border border-[#0A3562]/10">
              <Image
                src="/images/editorial/contact_hospital.jpg"
                alt="Woodlands Hospital and healthcare facility exterior"
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover object-center filter contrast-[1.02]"
              />
            </div>
          </div>

        </div>
      </div>

      {/* Appointment Consultation Inquiry Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A3562]/60 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg bg-white rounded-2xl p-7 sm:p-9 shadow-2xl border border-[#0A3562]/10 text-[#0A3562]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-[#0A3562]/60 hover:text-[#0A3562] hover:bg-[#0A3562]/5 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <>
                <div className="mb-6">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#038BA3]">
                    Consultation Request
                  </span>
                  <h3 className="font-serif text-2xl font-normal text-[#0A3562] mt-1">
                    Book an Appointment
                  </h3>
                  <p className="text-xs text-[#0A3562]/70 mt-1">
                    Direct practice enquiry with Mr Mohit Sethi&apos;s administrative team.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0A3562] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Eleanor Vance"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#0A3562]/15 bg-white text-sm text-[#0A3562] focus:outline-hidden focus:border-[#038BA3]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0A3562] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. eleanor@example.co.uk"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#0A3562]/15 bg-white text-sm text-[#0A3562] focus:outline-hidden focus:border-[#038BA3]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0A3562] mb-1">
                      Preferred Clinic Location
                    </label>
                    <select
                      value={formData.hospital}
                      onChange={(e) =>
                        setFormData({ ...formData, hospital: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#0A3562]/15 bg-white text-sm text-[#0A3562] focus:outline-hidden focus:border-[#038BA3]"
                    >
                      <option value="Woodlands Hospital, Darlington">
                        Woodlands Hospital, Darlington (Private/Self-Pay/Insured)
                      </option>
                      <option value="University Hospital of North Tees">
                        University Hospital of North Tees (NHS Referral)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0A3562] mb-1">
                      Brief Message or Condition (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Foot and ankle discomfort, bunion review, athletic injury..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#0A3562]/15 bg-white text-sm text-[#0A3562] focus:outline-hidden focus:border-[#038BA3]"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#038BA3] text-white hover:bg-[#0A3562] transition-all shadow-xs"
                    >
                      Submit Consultation Request
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="text-center py-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-white border border-[#038BA3] text-[#038BA3] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-normal text-[#0A3562]">
                  Thank You
                </h3>
                <p className="text-xs text-[#0A3562]/80 leading-relaxed max-w-xs mx-auto">
                  Your request has been received. The clinic coordinator will contact you promptly regarding available outpatient consultation times.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setModalOpen(false);
                  }}
                  className="mt-4 px-6 py-2 rounded-full text-xs font-semibold bg-[#0A3562] text-white hover:bg-[#038BA3]"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
