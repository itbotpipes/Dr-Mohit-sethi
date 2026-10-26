import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, GraduationCap, BookOpen, ShieldCheck } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageHeroBanner from "@/components/PageHeroBanner";

export const metadata: Metadata = {
  title: "Professional Achievements | Mr Mohit Sethi",
  description:
    "Explore the clinical career, surgical training, academic contributions, and professional standing of Mr Mohit Sethi, Consultant Orthopaedic Surgeon.",
};

export default function AchievementsPage() {
  const milestones = [
    {
      year: "2006",
      tag: "Medical Degree",
      title: "Undergraduate Medical Graduation (MBBS)",
      description:
        "Graduated with comprehensive undergraduate medical and surgical degrees (MBBS), establishing an unyielding foundation in applied surgical anatomy, patient care, and foundational diagnostic acumen.",
      image: "/images/journey/edge-hill.jpg",
      imageAlt: "Medical Education Facility",
    },
    {
      year: "2011",
      tag: "Residency Distinction",
      title: "Orthopaedic Specialty Training & Gold Medal",
      description:
        "Completed rigorous full-time postgraduate orthopaedic surgical residency. Honoured with the prestigious Gold Medal for outstanding clinical performance and exceptional academic standing.",
      image: "/images/credentials/colonnade.jpg",
      imageAlt: "Collegiate Medical Hall",
    },
    {
      year: "2019",
      tag: "Postgraduate Degree",
      title: "Master of Surgery (MCh Ortho), Edge Hill University",
      description:
        "Awarded Master of Surgery (MCh) in Orthopaedics in the United Kingdom, focusing on advanced biomechanical research methodologies, critical appraisal of clinical trials, and evidence-based surgical reconstruction.",
      image: "/images/journey/edge-hill.jpg",
      imageAlt: "Edge Hill University Campus, UK",
    },
    {
      year: "2022",
      tag: "Subspecialist Training",
      title: "Advanced Foot & Ankle Fellowship, United Kingdom",
      description:
        "Completed dedicated subspecialist clinical fellowship in adult foot and ankle surgery across NHS tertiary centres, mastering complex deformity correction, tendon preservation, arthroscopy, and total joint replacement.",
      image: "/images/editorial/contact_hospital.jpg",
      imageAlt: "Specialist Surgical Centre, UK",
    },
    {
      year: "2024",
      tag: "Consultant Recognition",
      title: "UK Specialist Register Recognition following FRCS",
      description:
        "Formal admission to the General Medical Council (GMC) Specialist Register in Trauma & Orthopaedic Surgery following intercollegiate FRCS qualification, marking recognition as a fully qualified specialist in the UK.",
      image: "/images/journey/uk-fellowship.jpg",
      imageAlt: "Modern Healthcare Facility",
    },
  ];

  const memberships = [
    {
      name: "Royal College of Surgeons of Edinburgh",
      role: "Collegiate Fellow (FRCS)",
      description: "Upholding surgical governance, clinical excellence, and lifelong professional standards.",
    },
    {
      name: "British Orthopaedic Association",
      role: "Full Member (BOA)",
      description: "The national representative body for trauma and orthopaedic surgeons across the United Kingdom.",
    },
    {
      name: "British Foot and Ankle Society",
      role: "Member (BOFAS)",
      description: "Dedicated subspecialty society advancing standards in reconstructive foot and ankle surgery.",
    },
    {
      name: "British Medical Association",
      role: "Member (BMA)",
      description: "Active national standing within the UK medical professional association.",
    },
  ];

  return (
    <>
      <SiteHeader />

      <main className="flex-1 w-full bg-white">
        
        {/* Top Cinematic Hero Banner */}
        <PageHeroBanner
          pill="Milestones"
          title="Achievements & Media"
          imageSrc="/images/hero/achievements_banner.jpg"
          imageAlt="State of the art surgical hospital theatre"
        />

        {/* SECTION A — Excellence & Innovation Overview */}
        <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 bg-white border-b border-[#0A3562]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <div className="max-w-3xl">
              <div className="mb-4">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#038BA3]/10 text-[#038BA3] text-[11px] font-bold tracking-wider uppercase">
                  Professional Milestones
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#0A3562] leading-[1.14] mb-5 text-balance">
                Excellence &amp; Innovation
              </h2>

              <p className="text-sm sm:text-base text-[#0A3562]/80 leading-relaxed font-normal max-w-2xl">
                A surgical journey marked by postgraduate academic distinction, a distinguished Gold Medal residency, Master of Surgery (MCh Ortho) research, and advanced subspecialist foot and ankle fellowships across the United Kingdom.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION B — Signature Professional Timeline (Spacious Vertical Progression) */}
        <section className="py-24 sm:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <div className="max-w-2xl mb-16">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3] block mb-2">
                Milestones
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] tracking-tight">
                Chronology of professional development.
              </h2>
            </div>

            {/* Alternating Editorial Milestone Flow */}
            <div className="space-y-20 lg:space-y-28 relative">
              {/* Subtle background progression line */}
              <div className="hidden lg:block absolute left-1/2 top-4 bottom-4 w-[1px] bg-[#0A3562]/10 -translate-x-1/2 pointer-events-none" />

              {milestones.map((item, index) => {
                const isEven = index % 2 === 0;

                return (
                  <div
                    key={item.year}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
                  >
                    {/* Left side on desktop */}
                    <div
                      className={`lg:col-span-6 ${
                        isEven ? "lg:text-right order-2 lg:order-1" : "order-2 lg:order-2 lg:col-start-7"
                      }`}
                    >
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#038BA3] block mb-1">
                        {item.tag}
                      </span>
                      <span className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] block mb-3">
                        {item.year}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#0A3562] leading-snug mb-3">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#0A3562]/75 leading-relaxed font-normal max-w-lg inline-block">
                        {item.description}
                      </p>
                    </div>

                    {/* Right side / image on desktop */}
                    <div
                      className={`lg:col-span-5 ${
                        isEven
                          ? "order-1 lg:order-2 lg:col-start-8"
                          : "order-1 lg:order-1 lg:col-start-2"
                      }`}
                    >
                      <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-[#0A3562]/10 shadow-xs">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 420px"
                          className="object-cover object-center"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* SECTION C — Professional Memberships */}
        <section className="py-24 sm:py-32 bg-white border-t border-[#0A3562]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <div className="max-w-xl mb-14">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3] block mb-2">
                Standing
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] tracking-tight">
                Collegiate memberships.
              </h2>
            </div>

            {/* Typography-Led 2-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 pt-6 border-t border-[#0A3562]/10">
              {memberships.map((org) => (
                <div key={org.name} className="space-y-2 border-b border-[#0A3562]/10 pb-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg sm:text-xl font-bold text-[#0A3562]">
                      {org.name}
                    </h3>
                    <span className="text-xs font-semibold text-[#038BA3] shrink-0">
                      {org.role}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                    {org.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* SECTION D — Teaching and Research */}
        <section className="py-24 sm:py-32 bg-white border-t border-[#0A3562]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left Column: Heading Statement */}
              <div className="lg:col-span-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3] block mb-3">
                  Academic Focus
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] leading-tight mb-4">
                  Sharing knowledge.
                  <br />
                  Advancing care.
                </h2>
                <p className="text-sm sm:text-base text-[#0A3562]/75 leading-relaxed font-normal">
                  Surgical education and ongoing clinical evaluation are central to modern orthopaedic practice, ensuring the next generation of surgeons maintain the highest standard of patient care.
                </p>
              </div>

              {/* Right Column: Two Concise Topics */}
              <div className="lg:col-span-7 space-y-8">
                
                {/* Topic 1 */}
                <div className="p-8 rounded-2xl bg-white border border-[#0A3562]/10 shadow-2xs space-y-3">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#038BA3]/30 flex items-center justify-center text-[#038BA3]">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0A3562]">
                    Clinical Education &amp; Surgical Mentorship
                  </h3>
                  <p className="text-sm text-[#0A3562]/80 leading-relaxed font-normal">
                    As an accredited clinical trainer, Mr Sethi actively teaches, supervises, and assesses core trainees and higher specialty surgical registrars within regional UK orthopaedic programmes.
                  </p>
                </div>

                {/* Topic 2 */}
                <div className="p-8 rounded-2xl bg-white border border-[#0A3562]/10 shadow-2xs space-y-3">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#038BA3]/30 flex items-center justify-center text-[#038BA3]">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0A3562]">
                    Research &amp; Clinical Audit Contributions
                  </h3>
                  <p className="text-sm text-[#0A3562]/80 leading-relaxed font-normal">
                    Contributor to peer-reviewed orthopaedic publications and regional clinical audits, evaluating patient-reported outcome measures (PROMs) and surgical techniques in foot and ankle care.
                  </p>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* SECTION E — Closing CTA */}
        <section className="py-20 sm:py-28 bg-[#0A3562] text-white">
          <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3] block mb-3">
              Practice Enquiries
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white mb-6">
              Connect with Mr Mohit Sethi.
            </h2>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed font-light mb-8 max-w-xl mx-auto">
              Enquire regarding outpatient consultations across Woodlands Hospital Darlington and NHS North Tees.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-[#038BA3] text-white hover:bg-white hover:text-[#0A3562] transition-all shadow-xs"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}
