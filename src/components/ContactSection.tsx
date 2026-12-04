"use client";

import React, { useState } from "react";
import { ArrowRight, Send, CheckCircle2 } from "lucide-react";
import { MotionFade } from "@/components/MotionWrappers";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: "",
      phone: "",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="relative py-14 sm:py-18 lg:py-20 bg-[#0A3562] text-white overflow-hidden"
    >
      {/* Subtle ambient teal background glow from brand logo */}
      <div
        className="absolute top-1/2 right-1/3 -translate-y-1/2 w-[500px] h-[500px] bg-[#038BA3]/15 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Subtitle & Email Secretary Button */}
          <MotionFade className="lg:col-span-7 flex flex-col justify-center" delay={0.1}>
            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-white tracking-tight leading-[1.12] mb-4 text-balance">
              Ready to book your consultation?
            </h2>

            {/* Subtitle Paragraph */}
            <p className="text-sm sm:text-base text-white/85 leading-relaxed font-normal mb-5 max-w-md">
              Share a few details about the problem and the team will get back to you to arrange an appointment.
            </p>

            <p className="text-xs sm:text-sm text-white/75 mb-7">
              Email:{" "}
              <a
                href="mailto:contact@fast-ortho.co.uk"
                className="font-semibold text-white underline underline-offset-4 decoration-[#038BA3] hover:text-[#038BA3] transition-colors"
              >
                contact@fast-ortho.co.uk
              </a>
            </p>

            {/* Email Secretary Button */}
            <div>
              <a
                href="mailto:contact@fast-ortho.co.uk?subject=Consultation%20Enquiry%20-%20Mr%20Mohit%20Sethi"
                className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-xl border border-white/30 text-white hover:border-[#038BA3] hover:text-[#038BA3] hover:bg-white/5 active:scale-[0.99] transition-all text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <span>Email Secretary</span>
                <Send className="w-3.5 h-3.5" />
              </a>
            </div>
          </MotionFade>

          {/* Right Column: Compact White Form Card */}
          <MotionFade className="lg:col-span-5 flex justify-center lg:justify-end" delay={0.25} yOffset={28}>
            <div className="w-full max-w-[420px] bg-white rounded-3xl p-6 sm:p-7 shadow-2xl text-[#0A3562]">
              {!submitted ? (
                <>
                  <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#0A3562] mb-4">
                    Request appointment
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    {/* Full Name */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-[#0A3562]/70 mb-1">
                        Full name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John Doe"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#0A3562]/15 bg-[#F8FAFC] text-xs sm:text-sm text-[#0A3562] placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#038BA3] transition-colors"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-[#0A3562]/70 mb-1">
                        Phone number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +44 7123 456789"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#0A3562]/15 bg-[#F8FAFC] text-xs sm:text-sm text-[#0A3562] placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#038BA3] transition-colors"
                      />
                    </div>

                    {/* Message / Concern */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-[#0A3562]/70 mb-1">
                        Briefly describe your concern
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Consultation query..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#0A3562]/15 bg-[#F8FAFC] text-xs sm:text-sm text-[#0A3562] placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#038BA3] transition-colors resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-1">
                      <button
                        type="submit"
                        className="w-full py-3 px-5 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#038BA3] text-white hover:bg-[#0A3562] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                      >
                        <span>Request appointment</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-[11px] text-[#0A3562]/65 leading-relaxed pt-1">
                      Please do not use this form for emergencies. If you need urgent medical help, call 111 or 999.
                    </p>
                  </form>
                </>
              ) : (
                <div className="text-center py-8 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#038BA3]/10 text-[#038BA3] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#0A3562]">
                    Request Received
                  </h3>
                  <p className="text-xs text-[#0A3562]/75 leading-relaxed max-w-[280px] mx-auto">
                    Thank you, <span className="font-semibold text-[#0A3562]">{formData.name}</span>. Our clinic secretary will contact you shortly at <span className="font-semibold text-[#0A3562]">{formData.phone}</span>.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2 rounded-lg text-xs font-semibold bg-[#038BA3] text-white hover:bg-[#0A3562] transition-colors cursor-pointer"
                    >
                      New Request
                    </button>
                  </div>
                </div>
              )}
            </div>
          </MotionFade>

        </div>
      </div>
    </section>
  );
}
