"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  MapPin,
  Phone,
  ChevronDown,
  ArrowRight,
  ExternalLink,
  Building2,
  Calendar,
  Car,
  Navigation,
  Send,
} from "lucide-react";
import { MotionFade } from "@/components/MotionWrappers";
import { BLOG_ARTICLES } from "@/data/blogsData";

interface ClinicLocation {
  id: "woodlands" | "northtees";
  name: string;
  tagline: string;
  badge: string;
  address: string;
  postcode: string;
  phone: string;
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
    hours: "Tuesday & Thursday: 08:30 – 17:30 (Outpatient Clinics)",
    parking: "Dedicated complimentary on-site patient and visitor parking.",
    transit: "Short taxi ride from Darlington Railway Station (East Coast Mainline); immediate access from A66.",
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
    hours: "Monday – Friday: 09:00 – 17:00 (NHS Outpatient Suite)",
    parking: "On-site visitor parking available (Pay & Display pay stations).",
    transit: "Frequent local bus services connect from Stockton town centre and railway stations.",
    query: "University+Hospital+of+North+Tees,+Hardwick+Road,+Stockton-on-Tees+TS19+8PE",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=University+Hospital+of+North+Tees+Hardwick+Road+Stockton-on-Tees+TS19+8PE",
  },
];

const BOOKING_FAQS = [
  {
    id: "faq-1",
    question: "Do I need a GP referral to book a consultation?",
    answer:
      "For self-paying private patients, a GP referral is not strictly required—you can book directly into Mr Sethi's outpatient clinic at Woodlands Hospital. However, if you are using private medical insurance (e.g. Bupa, AXA Health, Aviva), your insurer typically requires a GP referral to activate your claim and provide pre-authorisation.",
  },
  {
    id: "faq-2",
    question: "How do I book using private medical insurance?",
    answer:
      "Contact your private health insurer to obtain a pre-authorisation code for an initial consultation with Mr Mohit Sethi (GMC Specialist Register). Then, provide your membership number and authorisation code to our clinic secretary or enter them during your booking enquiry.",
  },
  {
    id: "faq-3",
    question: "What are the outpatient consultation fees for self-paying patients?",
    answer:
      "Self-pay consultation fees are transparent and follow standard fee-assured specialist tariff guidelines. An initial outpatient consultation is £200–£250, and follow-up consultations are typically £130–£160. Any required on-site imaging (e.g. weight-bearing X-rays or MRI scans) is billed separately by Woodlands Hospital.",
  },
  {
    id: "faq-4",
    question: "What should I bring to my appointment?",
    answer:
      "Please bring any relevant prior imaging reports (X-rays, ultrasound or MRI discs), a current list of prescribed medications, your private insurance authorisation details (if applicable), and your everyday footwear or sports shoes so Mr Sethi can evaluate wear patterns and biomechanics.",
  },
  {
    id: "faq-5",
    question: "How quickly can I be seen in clinic?",
    answer:
      "Private outpatient appointments at Woodlands Hospital Darlington are usually available within 7 to 10 days. For urgent fractures or post-injury assessments, our secretary can often accommodate fast-track priority reviews.",
  },
];

export default function BookAppointmentContent() {
  const [activeClinic, setActiveClinic] = useState<"woodlands" | "northtees">("woodlands");
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1");

  const currentClinic = CLINIC_LOCATIONS.find((c) => c.id === activeClinic) || CLINIC_LOCATIONS[0];
  const latestArticles = BLOG_ARTICLES.slice(0, 3);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full bg-white">
      
      {/* SECTION 1: Online Booking Placeholder (Carebit System Embed Placeholder) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-b border-[#0A3562]/10">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12">
          
          <MotionFade delay={0.1}>
            {/* The Booking Embed Container */}
            <div className="w-full max-w-2xl mx-auto rounded-3xl overflow-hidden shadow-xl border border-[#0A3562]/15 bg-white">
              
              {/* Blue Header Bar (matching screenshot) */}
              <div className="bg-[#1E4D90] px-6 sm:px-8 py-7 sm:py-8 text-center text-white">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-1">
                  Book Your Appointment
                </h2>
                <p className="text-xs sm:text-sm text-white/85 font-normal">
                  Select a service and preferred time below
                </p>
              </div>

              {/* White Container Body with Dashed Placeholder */}
              <div className="p-6 sm:p-10 bg-white">
                <div className="w-full rounded-2xl border-2 border-dashed border-gray-200/90 bg-[#FBFCFD] p-10 sm:p-14 text-center flex flex-col items-center justify-center">
                  
                  {/* Clock Icon in Soft Circle */}
                  <div className="w-14 h-14 rounded-full bg-gray-100/90 text-gray-400 flex items-center justify-center mb-5">
                    <Clock className="w-7 h-7 stroke-[1.6]" />
                  </div>

                  {/* Heading & Subtitle */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#0A3562] mb-2">
                    Booking System Unavailable
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                    Please configure the Carebit embed URL to enable online booking.
                  </p>

                  {/* Direct Secretarial Assistance Fallback */}
                  <div className="mt-8 pt-6 border-t border-gray-200/80 w-full max-w-md">
                    <p className="text-xs text-[#0A3562]/75 mb-4">
                      In the interim, please contact our secretarial team directly or complete our consultation enquiry form:
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                      <Link
                        href="/contact"
                        className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#038BA3] text-white hover:bg-[#0A3562] transition-colors text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                      >
                        <span>Use Consultation Form</span>
                        <Send className="w-3.5 h-3.5" />
                      </Link>

                      <a
                        href="tel:+441325341700"
                        className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-[#0A3562]/20 text-[#0A3562] hover:border-[#038BA3] hover:text-[#038BA3] transition-colors text-xs font-bold flex items-center justify-center gap-2"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call +44 1325 341700</span>
                      </a>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </MotionFade>

        </div>
      </section>

      {/* SECTION 2: Clinic Locations & Map ("Location Thing") */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white border-b border-[#0A3562]/10">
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
            <div className="lg:col-span-8 h-[380px] sm:h-[450px] lg:h-[480px] rounded-3xl overflow-hidden border border-[#0A3562]/15 shadow-sm relative bg-[#F8FAFC]">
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
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#0A3562]">
                    {currentClinic.name}
                  </h3>
                  <p className="text-xs text-[#038BA3] font-semibold mt-0.5">
                    {currentClinic.tagline}
                  </p>
                </div>

                <div className="space-y-3 text-xs text-[#0A3562]/80 leading-relaxed border-t border-[#0A3562]/8 pt-4">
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
                      <p className="font-bold text-[#0A3562]">Telephone</p>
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
                      <p className="font-bold text-[#0A3562]">Parking</p>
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
              <div className="pt-5 mt-5 border-t border-[#0A3562]/10">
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

      {/* SECTION 3: Booking & Consultation FAQs */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white border-b border-[#0A3562]/10">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12">
          
          <MotionFade delay={0.1}>
            <div className="text-center mb-10 sm:mb-12">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] tracking-tight leading-tight mb-2">
                Booking FAQs.
              </h2>
              <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal max-w-xl mx-auto">
                Essential information on insurance approvals, self-pay consultations, and preparing for your initial appointment.
              </p>
            </div>
          </MotionFade>

          {/* Accordion List */}
          <div className="space-y-3.5">
            {BOOKING_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-[#0A3562]/12 bg-white overflow-hidden transition-all duration-200"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F8FAFC]/80 transition-colors"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#0A3562] leading-snug">
                      {faq.question}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen ? "bg-[#038BA3] text-white rotate-180" : "bg-[#0A3562]/5 text-[#0A3562]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#0A3562]/80 leading-relaxed border-t border-[#0A3562]/8">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/faqs"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#038BA3] hover:text-[#0A3562] transition-colors"
            >
              <span>Explore full clinical FAQs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </section>

      {/* SECTION 4: Latest Insights Section */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          
          <MotionFade delay={0.1}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] tracking-tight">
                  Latest clinical insights.
                </h2>
                <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal mt-1">
                  Evidence-based articles and surgical explanations by Mr Mohit Sethi.
                </p>
              </div>

              <Link
                href="/blogs"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#038BA3] hover:text-[#0A3562] transition-colors shrink-0"
              >
                <span>View all insights</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </MotionFade>

          {/* 3 Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestArticles.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col justify-between p-6 rounded-2xl border border-[#0A3562]/10 bg-white hover:border-[#038BA3]/40 transition-all shadow-2xs"
              >
                <div>
                  <Link href={`/blogs/${article.slug}`} className="block relative aspect-[16/10] w-full rounded-xl overflow-hidden mb-4 bg-gray-100">
                    <Image
                      src={article.heroImage}
                      alt={article.heroImageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex items-center gap-2 text-[11px] text-[#0A3562]/60 font-medium mb-2">
                    <span className="font-bold text-[#038BA3] uppercase tracking-wider">
                      {article.category}
                    </span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <Link href={`/blogs/${article.slug}`}>
                    <h3 className="font-serif text-lg font-bold text-[#0A3562] leading-snug group-hover:text-[#038BA3] transition-colors mb-2 line-clamp-2">
                      {article.title}
                    </h3>
                  </Link>

                  <p className="text-xs text-[#0A3562]/75 leading-relaxed font-normal line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#0A3562]/8">
                  <Link
                    href={`/blogs/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#038BA3] group-hover:text-[#0A3562] transition-colors"
                  >
                    <span>Read Insight</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
