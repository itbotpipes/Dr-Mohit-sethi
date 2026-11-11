"use client";

import React, { useState } from "react";
import {
  Send,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  ShieldCheck,
  Building2,
  Calendar,
  AlertCircle,
  Car,
  Navigation,
} from "lucide-react";
import { MotionFade } from "@/components/MotionWrappers";

interface ClinicLocation {
  id: "woodlands" | "northtees";
  name: string;
  tagline: string;
  badge: string;
  address: string;
  postcode: string;
  phone: string;
  email: string;
  hours: string;
  parking: string;
  transit: string;
  query: string;
  directionsUrl: string;
}

const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    id: "woodlands",
    name: "Woodlands Hospital",
    tagline: "Circle Health Group · Private & Medical Insured",
    badge: "Primary Private Practice",
    address: "Morton Park Way, Darlington, County Durham",
    postcode: "DL1 4PL",
    phone: "+44 (0)1325 341700",
    email: "contact@fast-ortho.co.uk",
    hours: "Tuesday & Thursday: 08:30 – 17:30 (Outpatient Clinics)",
    parking: "Dedicated complimentary on-site patient and visitor parking.",
    transit: "Short taxi from Darlington Railway Station (East Coast Mainline); adjacent to A66.",
    query: "Woodlands+Hospital,+Morton+Park+Way,+Darlington+DL1+4PL",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Woodlands+Hospital+Morton+Park+Way+Darlington+DL1+4PL",
  },
  {
    id: "northtees",
    name: "University Hospital of North Tees",
    tagline: "North Tees & Hartlepool NHS Foundation Trust",
    badge: "Academic NHS Trust",
    address: "Hardwick Road, Stockton-on-Tees",
    postcode: "TS19 8PE",
    phone: "+44 (0)1642 617617",
    email: "contact@fast-ortho.co.uk",
    hours: "Monday – Friday: 09:00 – 17:00 (NHS Outpatient Suite)",
    parking: "On-site visitor parking available (Pay & Display pay stations).",
    transit: "Frequent local bus services connect from Stockton town centre and railway stations.",
    query: "University+Hospital+of+North+Tees,+Hardwick+Road,+Stockton-on-Tees+TS19+8PE",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=University+Hospital+of+North+Tees+Hardwick+Road+Stockton-on-Tees+TS19+8PE",
  },
];

export default function ContactPageContent() {
  const [activeClinic, setActiveClinic] = useState<"woodlands" | "northtees">("woodlands");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    inquiryType: "",
    preferredLocation: "Woodlands Hospital (Darlington) - Private / Insured",
    insuranceType: "Self-Pay / Direct",
    preferredTime: "Flexible / First Available",
    message: "",
    consent: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate swift network dispatch
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 400);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      inquiryType: "",
      preferredLocation: "Woodlands Hospital (Darlington) - Private / Insured",
      insuranceType: "Self-Pay / Direct",
      preferredTime: "Flexible / First Available",
      message: "",
      consent: false,
    });
  };

  const currentClinic = CLINIC_LOCATIONS.find((c) => c.id === activeClinic) || CLINIC_LOCATIONS[0];

  return (
    <div className="w-full bg-white">
      
      {/* SECTION 1: Main Contact Form & Direct Practice Details */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white border-b border-[#0A3562]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column (lg:col-span-7): Comprehensive Appointment Form */}
            <MotionFade className="lg:col-span-7" delay={0.1}>
              <div className="p-7 sm:p-10 rounded-3xl border border-[#0A3562]/12 bg-white shadow-sm">
                
                {!submitted ? (
                  <>
                    <div className="mb-8">
                      <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] tracking-tight leading-tight mb-2">
                        Request a consultation.
                      </h2>
                      <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                        Please provide your contact details and clinical query. Mr Sethi&apos;s medical secretary will contact you within one business day to confirm your appointment.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      
                      {/* Name Row: First Name & Last Name */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#0A3562] mb-1.5">
                            First Name <span className="text-[#038BA3]">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Jane"
                            value={formData.firstName}
                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-[#0A3562]/15 bg-[#F8FAFC] text-xs sm:text-sm text-[#0A3562] placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#038BA3] transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#0A3562] mb-1.5">
                            Last Name <span className="text-[#038BA3]">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Doe"
                            value={formData.lastName}
                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-[#0A3562]/15 bg-[#F8FAFC] text-xs sm:text-sm text-[#0A3562] placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#038BA3] transition-colors"
                          />
                        </div>
                      </div>

                      {/* Contact Row: Email Address & Phone Number */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#0A3562] mb-1.5">
                            Email Address <span className="text-[#038BA3]">*</span>
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="jane@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-[#0A3562]/15 bg-[#F8FAFC] text-xs sm:text-sm text-[#0A3562] placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#038BA3] transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#0A3562] mb-1.5">
                            Phone Number <span className="text-[#038BA3]">*</span>
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="+44 7123 456789"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-[#0A3562]/15 bg-[#F8FAFC] text-xs sm:text-sm text-[#0A3562] placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#038BA3] transition-colors"
                          />
                        </div>
                      </div>

                      {/* Inquiry Type (Select Subject) */}
                      <div>
                        <label className="block text-xs font-bold text-[#0A3562] mb-1.5">
                          Inquiry Type / Subject <span className="text-[#038BA3]">*</span>
                        </label>
                        <select
                          required
                          value={formData.inquiryType}
                          onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#0A3562]/15 bg-[#F8FAFC] text-xs sm:text-sm text-[#0A3562] focus:outline-hidden focus:bg-white focus:border-[#038BA3] transition-colors cursor-pointer"
                        >
                          <option value="" disabled>
                            Select Subject...
                          </option>
                          <option value="General Outpatient Consultation">
                            General Outpatient Consultation
                          </option>
                          <option value="Bunion & Forefoot Deformity (Hallux Valgus)">
                            Bunion &amp; Forefoot Deformity (Hallux Valgus)
                          </option>
                          <option value="Sports Ankle Injury & Keyhole Arthroscopy">
                            Sports Ankle Injury &amp; Keyhole Arthroscopy
                          </option>
                          <option value="Big Toe Joint Arthritis & Replacement (Hallux Rigidus)">
                            Big Toe Joint Arthritis &amp; Replacement (Hallux Rigidus)
                          </option>
                          <option value="Chronic Ankle Instability & Ligament Reconstruction">
                            Chronic Ankle Instability &amp; Ligament Reconstruction
                          </option>
                          <option value="Flatfoot / Midfoot Realignment & Osteotomy">
                            Flatfoot / Midfoot Realignment &amp; Osteotomy
                          </option>
                          <option value="Second Surgical Opinion">
                            Second Surgical Opinion
                          </option>
                          <option value="Administrative or Medical Insurance Enquiry">
                            Administrative or Medical Insurance Enquiry
                          </option>
                        </select>
                      </div>

                      {/* Preferred Location & Funding / Insurance */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#0A3562] mb-1.5">
                            Preferred Clinic Location
                          </label>
                          <select
                            value={formData.preferredLocation}
                            onChange={(e) => setFormData({ ...formData, preferredLocation: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-[#0A3562]/15 bg-[#F8FAFC] text-xs sm:text-sm text-[#0A3562] focus:outline-hidden focus:bg-white focus:border-[#038BA3] transition-colors cursor-pointer"
                          >
                            <option value="Woodlands Hospital (Darlington) - Private / Insured">
                              Woodlands Hospital (Darlington) · Private &amp; Insured
                            </option>
                            <option value="University Hospital of North Tees - NHS Referral">
                              University Hospital of North Tees · NHS Referral
                            </option>
                            <option value="Flexible / First Available Clinic">
                              Flexible / First Available Clinic
                            </option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#0A3562] mb-1.5">
                            Payment / Funding Method
                          </label>
                          <select
                            value={formData.insuranceType}
                            onChange={(e) => setFormData({ ...formData, insuranceType: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-[#0A3562]/15 bg-[#F8FAFC] text-xs sm:text-sm text-[#0A3562] focus:outline-hidden focus:bg-white focus:border-[#038BA3] transition-colors cursor-pointer"
                          >
                            <option value="Self-Pay / Direct Private">
                              Self-Pay / Direct Private (No GP Referral Required)
                            </option>
                            <option value="Private Medical Insurance (Bupa, AXA, Aviva, WPA, etc.)">
                              Private Medical Insurance (Bupa, AXA, Aviva, WPA, etc.)
                            </option>
                            <option value="NHS e-Referral (via GP)">
                              NHS e-Referral (via General Practitioner)
                            </option>
                          </select>
                        </div>
                      </div>

                      {/* Preferred Time of Day */}
                      <div>
                        <label className="block text-xs font-bold text-[#0A3562] mb-1.5">
                          Preferred Appointment Timing
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {["Morning (09:00 - 12:30)", "Afternoon (13:30 - 17:00)", "Evening (Clinic)", "Flexible / First"].map((timeSlot) => (
                            <button
                              key={timeSlot}
                              type="button"
                              onClick={() => setFormData({ ...formData, preferredTime: timeSlot })}
                              className={`px-3 py-2 text-[11px] font-semibold rounded-lg border text-center transition-all cursor-pointer ${
                                formData.preferredTime === timeSlot
                                  ? "bg-[#038BA3] text-white border-[#038BA3]"
                                  : "bg-[#F8FAFC] text-[#0A3562]/80 border-[#0A3562]/15 hover:border-[#038BA3]"
                              }`}
                            >
                              {timeSlot}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Message / Clinical Concern */}
                      <div>
                        <label className="block text-xs font-bold text-[#0A3562] mb-1.5">
                          Message &amp; Symptoms Description <span className="text-[#038BA3]">*</span>
                        </label>
                        <textarea
                          rows={4}
                          required
                          placeholder="Briefly describe your symptoms, when they began, any previous treatment (e.g. insoles, injections, physiotherapy), or specific questions you wish to discuss..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#0A3562]/15 bg-[#F8FAFC] text-xs sm:text-sm text-[#0A3562] placeholder:text-gray-400 focus:outline-hidden focus:bg-white focus:border-[#038BA3] transition-colors resize-none"
                        />
                      </div>

                      {/* Consent Checkbox */}
                      <div className="flex items-start gap-3 pt-1">
                        <input
                          id="consent-check"
                          type="checkbox"
                          required
                          checked={formData.consent}
                          onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                          className="mt-1 w-4 h-4 rounded text-[#038BA3] focus:ring-[#038BA3] border-[#0A3562]/20 cursor-pointer"
                        />
                        <label htmlFor="consent-check" className="text-xs text-[#0A3562]/75 leading-relaxed cursor-pointer">
                          I consent to Mr Mohit Sethi&apos;s clinical secretarial team processing my contact details to arrange medical appointments in compliance with UK GDPR and clinical confidentiality.
                        </label>
                      </div>

                      {/* Submit Button */}
                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full py-3.5 px-6 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#038BA3] text-white hover:bg-[#0A3562] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-sm disabled:opacity-50"
                        >
                          <span>{submitting ? "Submitting Request..." : "Submit Consultation Request"}</span>
                          <Send className="w-4 h-4" />
                        </button>
                      </div>

                    </form>
                  </>
                ) : (
                  <div className="text-center py-12 px-4 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#038BA3]/10 text-[#038BA3] mx-auto flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#0A3562]">
                      Consultation Request Received
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0A3562]/80 leading-relaxed max-w-md mx-auto">
                      Thank you, <span className="font-bold text-[#0A3562]">{formData.firstName} {formData.lastName}</span>. Your enquiry for <span className="font-semibold text-[#038BA3]">{formData.inquiryType || "an outpatient consultation"}</span> has been transmitted directly to our clinical secretarial office.
                    </p>
                    <div className="p-4 rounded-xl bg-[#0A3562]/5 border border-[#0A3562]/10 text-xs text-[#0A3562]/85 max-w-sm mx-auto space-y-1.5 text-left">
                      <p><strong>Preferred Clinic:</strong> {formData.preferredLocation}</p>
                      <p><strong>Contact Telephone:</strong> {formData.phone}</p>
                      <p><strong>Contact Email:</strong> {formData.email}</p>
                      <p><strong>Next Step:</strong> We will contact you within 24 business hours to confirm your appointment time and send pre-clinic instructions.</p>
                    </div>
                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="text-xs font-bold text-[#038BA3] hover:text-[#0A3562] underline cursor-pointer"
                      >
                        Submit another enquiry
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </MotionFade>

            {/* Right Column (lg:col-span-5): Direct Clinic Contact Cards & Guidance */}
            <MotionFade className="lg:col-span-5 space-y-6" delay={0.2} yOffset={24}>
              
              {/* Direct Practice Hotline & Secretary Card */}
              <div className="p-7 sm:p-8 rounded-3xl bg-[#0A3562] text-white shadow-md relative overflow-hidden">
                <div
                  className="absolute top-0 right-0 w-48 h-48 bg-[#038BA3]/20 rounded-full blur-3xl pointer-events-none"
                  aria-hidden="true"
                />

                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white mb-2">
                  Secretary &amp; Bookings
                </h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal mb-6">
                  For immediate appointment scheduling, urgent clinical queries, or insurance authorization support:
                </p>

                <div className="space-y-4 pt-4 border-t border-white/15 text-xs sm:text-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white/10 text-[#038BA3] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-[11px] text-white/60">Clinic Switchboard (Woodlands)</p>
                      <a href="tel:+441325341700" className="font-bold text-white hover:text-[#038BA3] transition-colors">
                        +44 (0)1325 341700
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white/10 text-[#038BA3] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-[11px] text-white/60">Official Practice Email</p>
                      <a href="mailto:contact@fast-ortho.co.uk" className="font-bold text-white hover:text-[#038BA3] transition-colors">
                        contact@fast-ortho.co.uk
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white/10 text-[#038BA3] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-[11px] text-white/60">Secretarial Hours</p>
                      <p className="font-semibold text-white">Mon – Fri: 08:30 – 17:30</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/15">
                  <a
                    href="mailto:contact@fast-ortho.co.uk?subject=Consultation%20Enquiry%20-%20Mr%20Mohit%20Sethi"
                    className="w-full py-2.5 px-4 rounded-xl border border-white/30 text-white hover:bg-white hover:text-[#0A3562] transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Direct Email Enquiry</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Private Medical Insurance Accreditation Card */}
              <div className="p-6 sm:p-7 rounded-3xl border border-[#0A3562]/12 bg-white shadow-2xs space-y-3">
                <div className="flex items-center gap-2.5 text-[#038BA3]">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  <h4 className="text-sm font-bold text-[#0A3562]">
                    Insurer &amp; Self-Pay Transparency
                  </h4>
                </div>
                <p className="text-xs text-[#0A3562]/75 leading-relaxed">
                  Mr Mohit Sethi is fee-assured and recognized by all principal UK private medical insurance providers, including <strong>Bupa, AXA Health, Aviva, Vitality, and WPA</strong>.
                </p>
                <div className="pt-2 text-[11px] text-[#0A3562]/65 flex flex-wrap gap-2">
                  <span className="px-2 py-0.5 rounded bg-[#0A3562]/5 font-semibold">Self-Pay Direct Access</span>
                  <span className="px-2 py-0.5 rounded bg-[#0A3562]/5 font-semibold">No GP Referral Needed (Private)</span>
                  <span className="px-2 py-0.5 rounded bg-[#0A3562]/5 font-semibold">Fixed Price Surgery</span>
                </div>
              </div>

              {/* Urgent Advice Box */}
              <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-amber-900 text-xs leading-relaxed flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <p>
                  <strong>Urgent Trauma Notice:</strong> For acute fractures, open wounds, or immediate orthopaedic emergencies, please attend your local NHS Emergency Department (A&amp;E) or call NHS 111.
                </p>
              </div>

            </MotionFade>

          </div>

        </div>
      </section>

      {/* SECTION 2: Google Maps Interactive Location of Clinic */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          
          <MotionFade delay={0.1}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] tracking-tight">
                  Where to find the clinic.
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#0A3562]/70 max-w-md">
                Consultant outpatient clinics and elective surgeries held across state-of-the-art facilities in Darlington and Stockton-on-Tees.
              </p>
            </div>
          </MotionFade>

          {/* Location Selector Tabs */}
          <div className="flex flex-wrap gap-3 mb-6">
            {CLINIC_LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => setActiveClinic(loc.id)}
                className={`px-5 py-3 rounded-xl border text-xs sm:text-sm font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                  activeClinic === loc.id
                    ? "bg-[#0A3562] text-white border-[#0A3562] shadow-sm"
                    : "bg-white text-[#0A3562]/80 border-[#0A3562]/15 hover:border-[#038BA3]"
                }`}
              >
                <Building2 className={`w-4 h-4 ${activeClinic === loc.id ? "text-[#038BA3]" : "text-[#0A3562]/60"}`} />
                <span>{loc.name}</span>
                <span className={`text-[10px] uppercase font-semibold px-2 py-0.5 rounded ${
                  activeClinic === loc.id ? "bg-[#038BA3] text-white" : "bg-[#0A3562]/5 text-[#0A3562]/70"
                }`}>
                  {loc.id === "woodlands" ? "Private" : "NHS"}
                </span>
              </button>
            ))}
          </div>

          {/* Interactive Google Maps Frame + Location Logistics Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Map Frame (lg:col-span-8) */}
            <div className="lg:col-span-8 h-[380px] sm:h-[450px] lg:h-[500px] rounded-3xl overflow-hidden border border-[#0A3562]/15 shadow-sm relative bg-[#F8FAFC]">
              <iframe
                title={`${currentClinic.name} Google Map Location`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${currentClinic.query}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full filter contrast-[1.02]"
              />

              {/* Floating Map Overlay Pill */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-xl border border-white/60 shadow-md flex items-center gap-2 text-xs font-bold text-[#0A3562]">
                <MapPin className="w-4 h-4 text-[#038BA3]" />
                <span>{currentClinic.name} ({currentClinic.postcode})</span>
              </div>
            </div>

            {/* Location Logistics Details Card (lg:col-span-4) */}
            <div className="lg:col-span-4 p-7 rounded-3xl border border-[#0A3562]/12 bg-white shadow-sm flex flex-col justify-between">
              
              <div className="space-y-5">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#0A3562]">
                    {currentClinic.name}
                  </h3>
                  <p className="text-xs text-[#038BA3] font-semibold mt-0.5">
                    {currentClinic.tagline}
                  </p>
                </div>

                <div className="space-y-3.5 text-xs text-[#0A3562]/80 leading-relaxed border-t border-[#0A3562]/8 pt-4">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#038BA3] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#0A3562]">Postal Address</p>
                      <p>{currentClinic.address}</p>
                      <p className="font-semibold text-[#0A3562]">{currentClinic.postcode}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#038BA3] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#0A3562]">Direct Telephone</p>
                      <a href={`tel:${currentClinic.phone.replace(/[^0-9+]/g, '')}`} className="font-semibold text-[#038BA3] hover:underline">
                        {currentClinic.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Calendar className="w-4 h-4 text-[#038BA3] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#0A3562]">Clinic Days</p>
                      <p>{currentClinic.hours}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Car className="w-4 h-4 text-[#038BA3] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#0A3562]">Parking &amp; Arrival</p>
                      <p>{currentClinic.parking}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Navigation className="w-4 h-4 text-[#038BA3] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#0A3562]">Public Transit</p>
                      <p>{currentClinic.transit}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Get Directions Button */}
              <div className="pt-6 mt-6 border-t border-[#0A3562]/10">
                <a
                  href={currentClinic.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-[#0A3562] text-white hover:bg-[#038BA3] transition-colors text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}

