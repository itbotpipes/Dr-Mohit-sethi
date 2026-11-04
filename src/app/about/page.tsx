import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, CheckCircle2, MapPin, Building2 } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageHeroBanner from "@/components/PageHeroBanner";
import { MotionFade, MotionStaggerGroup, MotionStaggerItem } from "@/components/MotionWrappers";

export const metadata: Metadata = {
  title: "About Mr Mohit Sethi | Consultant Orthopaedic Surgeon",
  description:
    "Learn about Mr Mohit Sethi, Consultant Orthopaedic Surgeon specialising in foot and ankle surgery across Woodlands Hospital Darlington and NHS North Tees.",
};

export default function AboutPage() {
  const clinicalPillars = [
    {
      number: "01",
      title: "Attentive Diagnostic Acumen",
      description:
        "Every assessment begins with attentive listening to understand your pain, mobility limitations, and lifestyle goals, complemented by meticulous biomechanical examination and weight-bearing imaging.",
      highlight: "Unhurried, thorough evaluation",
    },
    {
      number: "02",
      title: "Joint Preservation First",
      description:
        "Surgical intervention is recommended only when appropriate. Non-operative pathways—including targeted physiotherapy, custom orthotics, and guided joint injections—are thoroughly explored first.",
      highlight: "Conservative care prioritised",
    },
    {
      number: "03",
      title: "Precision Anatomic Reconstruction",
      description:
        "When surgery is indicated, modern evidence-based techniques—from corrective osteotomies to joint replacements—are tailored to achieve lasting structural alignment and early functional recovery.",
      highlight: "Evidence-based surgical precision",
    },
  ];

  const consultationStages = [
    {
      step: "Step 01",
      title: "In-Depth Consultation & History",
      description:
        "A dedicated outpatient appointment to discuss the timeline of your symptoms, daily impact, and past therapies in a calm, unhurried clinical environment.",
    },
    {
      step: "Step 02",
      title: "Diagnostic Imaging & Clinical Review",
      description:
        "Careful review of weight-bearing radiographs, MRI scans, or ultrasound imaging, explained clearly in plain English without medical jargon.",
    },
    {
      step: "Step 03",
      title: "Tailored Management Pathway",
      description:
        "Collaborative agreement on a personalized treatment plan, detailing expected recovery milestones, rehabilitation support, and long-term outcomes.",
    },
  ];

  return (
    <>
      <SiteHeader />

      <main className="flex-1 w-full bg-white overflow-hidden">
        
        {/* Top Cinematic Hero Banner (Protected) */}
        <PageHeroBanner
          pill="Biography"
          title="Mr Mohit Sethi"
          imageSrc="/images/hero/about_banner.jpg"
          imageAlt="Medical consultation and diagnostic planning desk"
        />

        {/* SECTION 01 — A commitment to precision and care */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column (~52%) */}
              <MotionFade className="lg:col-span-7 flex flex-col justify-center" delay={0.1}>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-[#0A3562] leading-[1.15] mb-4 text-balance">
                  A commitment to
                  <br />
                  precision and care.
                </h2>

                <div className="w-10 h-[2.5px] bg-[#038BA3] mb-6" aria-hidden="true" />

                <p className="text-base sm:text-lg text-[#0A3562]/80 leading-relaxed font-normal max-w-xl">
                  Consultant Orthopaedic Surgeon specialising in foot and ankle surgery, with over 15 years of experience in the UK and internationally.
                </p>
              </MotionFade>

              {/* Right Column (~48%): Anatomical Model Visual */}
              <MotionFade className="lg:col-span-5 flex justify-center lg:justify-end" delay={0.25} yOffset={32}>
                <div className="relative w-full max-w-[480px] aspect-[4/3] rounded-2xl overflow-hidden shadow-xs bg-white border border-[#0A3562]/10 transition-transform duration-700 hover:scale-[1.01]">
                  <Image
                    src="/images/editorial/foot_anatomical_model.jpg"
                    alt="Anatomical model of a human foot and ankle on consultation desk"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover object-center"
                  />
                </div>
              </MotionFade>

            </div>
          </div>
        </section>

        {/* SECTION 02 — Editorial Statement Panel ("Care begins with understanding.") */}
        <section className="pb-20 sm:pb-28 lg:pb-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <MotionFade delay={0.15}>
              <div className="bg-white rounded-2xl border border-[#0A3562]/10 p-8 sm:p-12 lg:p-14 shadow-2xs">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  
                  {/* Left Column (~45%) */}
                  <div className="lg:col-span-5 flex flex-col justify-center">
                    <h3 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-normal tracking-tight text-[#0A3562] leading-[1.18]">
                      Care begins with
                      <br />
                      understanding.
                    </h3>
                    <div className="w-8 h-[2px] bg-[#038BA3] mt-3" aria-hidden="true" />
                  </div>

                  {/* Right Column (~55%): Concise Narrative with Hairline Divider */}
                  <div className="lg:col-span-7 flex items-center lg:border-l lg:border-[#0A3562]/15 lg:pl-10">
                    <p className="text-sm sm:text-base text-[#0A3562]/80 leading-relaxed font-normal">
                      I believe in a personalised, evidence-based approach &mdash; listening carefully, explaining options clearly and creating a treatment plan around each individual&apos;s needs.
                    </p>
                  </div>

                </div>
              </div>
            </MotionFade>
          </div>
        </section>

        {/* SECTION 03 — Core Clinical Principles (Enriched Detail) */}
        <section className="pb-20 sm:pb-28 lg:pb-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <MotionFade className="max-w-2xl mb-12" delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] tracking-tight leading-[1.18]">
                Foundations of patient-focused orthopaedic practice.
              </h2>
            </MotionFade>

            <MotionStaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {clinicalPillars.map((pillar) => (
                <MotionStaggerItem
                  key={pillar.number}
                  className="p-8 rounded-2xl bg-white border border-[#0A3562]/10 shadow-2xs hover:border-[#038BA3]/30 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <span className="font-sans text-2xl font-bold text-[#038BA3] tracking-tight block">
                      {pillar.number}
                    </span>
                    <h3 className="text-lg font-bold text-[#0A3562] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-[#0A3562]/10 flex items-center gap-2 text-xs font-semibold text-[#038BA3]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{pillar.highlight}</span>
                  </div>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGroup>

          </div>
        </section>

        {/* SECTION 04 — Specialist expertise with a global perspective */}
        <section className="pb-20 sm:pb-24 lg:pb-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <MotionFade delay={0.1}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
                {/* Left: Heading (~50%) */}
                <div className="lg:col-span-6">
                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.35rem] font-normal tracking-tight text-[#0A3562] leading-[1.2] text-balance">
                    Specialist expertise
                    <br />
                    with a global perspective.
                  </h2>
                </div>

                {/* Right: Paragraph (~50%) */}
                <div className="lg:col-span-6">
                  <p className="text-sm sm:text-base text-[#0A3562]/80 leading-relaxed font-normal">
                    A Consultant Orthopaedic Surgeon based at Woodlands Hospital, Darlington and the University Hospital of North Tees and Hartlepool, I focus on the assessment and treatment of a wide range of foot and ankle conditions.
                  </p>
                </div>
              </div>
            </MotionFade>
          </div>
        </section>

        {/* SECTION 05 — Practice Locations & Hospital Affiliations (Enriched Detail) */}
        <section className="pb-20 sm:pb-28 lg:pb-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <MotionFade className="max-w-2xl mb-12" delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] tracking-tight leading-[1.18]">
                Where Mr Mohit Sethi practises.
              </h2>
            </MotionFade>

            <MotionStaggerGroup className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
              
              {/* Location 1: Woodlands Hospital */}
              <MotionStaggerItem className="p-8 sm:p-10 rounded-2xl bg-white border border-[#0A3562]/10 shadow-2xs hover:border-[#038BA3]/40 transition-all flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#038BA3]/10 text-[#038BA3] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#038BA3]/10 text-[#038BA3]">
                      Private &amp; Insured
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0A3562]">
                    Woodlands Hospital
                  </h3>
                  <p className="text-xs text-[#038BA3] font-semibold uppercase tracking-wider">
                    Darlington · Circle Health Group
                  </p>
                  <p className="text-sm text-[#0A3562]/80 leading-relaxed font-normal pt-2">
                    Consultant Orthopaedic practice offering private and medical-insured outpatient consultations, dedicated foot and ankle surgery sessions, onsite MRI and CT scanning, and specialized physiotherapy suites.
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#0A3562]/10 flex items-center justify-between text-xs text-[#0A3562]/70">
                  <span>Self-pay &amp; all major UK insurers accepted</span>
                  <Link href="/contact" className="font-bold text-[#038BA3] hover:text-[#0A3562] transition-colors">
                    Book clinic →
                  </Link>
                </div>
              </MotionStaggerItem>

              {/* Location 2: NHS Trust */}
              <MotionStaggerItem className="p-8 sm:p-10 rounded-2xl bg-white border border-[#0A3562]/10 shadow-2xs hover:border-[#0A3562]/30 transition-all flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#0A3562]/10 text-[#0A3562] flex items-center justify-center shrink-0">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0A3562]/10 text-[#0A3562]">
                      NHS Foundation Trust
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0A3562]">
                    University Hospital of North Tees
                  </h3>
                  <p className="text-xs text-[#0A3562]/70 font-semibold uppercase tracking-wider">
                    Stockton-on-Tees &amp; Hartlepool
                  </p>
                  <p className="text-sm text-[#0A3562]/80 leading-relaxed font-normal pt-2">
                    Subspecialist consultant practice managing elective adult foot and ankle reconstruction alongside complex trauma services, active clinical audit, and training the next generation of UK orthopaedic surgeons.
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#0A3562]/10 flex items-center justify-between text-xs text-[#0A3562]/70">
                  <span>Referrals via GP and NHS e-Referral Service</span>
                  <span className="font-medium text-[#0A3562]/60">NHS Referral</span>
                </div>
              </MotionStaggerItem>

            </MotionStaggerGroup>

          </div>
        </section>

        {/* SECTION 06 — The Patient Consultation Pathway (Enriched Detail) */}
        <section className="pb-20 sm:pb-28 lg:pb-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <MotionFade className="max-w-2xl mb-12" delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] tracking-tight leading-[1.18]">
                What to expect during your consultation.
              </h2>
            </MotionFade>

            <MotionStaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {consultationStages.map((stage) => (
                <MotionStaggerItem
                  key={stage.step}
                  className="p-8 rounded-2xl bg-white border border-[#0A3562]/10 shadow-2xs hover:border-[#038BA3]/30 transition-all space-y-4"
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-[#038BA3]/10 text-[#038BA3] text-[11px] font-bold uppercase tracking-wider">
                    {stage.step}
                  </span>
                  <h3 className="text-lg font-bold text-[#0A3562] leading-snug">
                    {stage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                    {stage.description}
                  </p>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGroup>

          </div>
        </section>

        {/* SECTION 07 — Selected Qualifications */}
        <section className="pb-24 sm:pb-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <MotionFade delay={0.1}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-0 pt-6 border-t border-[#0A3562]/10">
                
                {/* 2011 */}
                <div className="lg:col-span-3 lg:border-r lg:border-[#0A3562]/15 lg:pr-8">
                  <span className="font-sans text-2xl sm:text-3xl font-bold text-[#0A3562] tracking-tight block mb-2">
                    2011
                  </span>
                  <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                    Orthopaedic training
                    <br />
                    with a Gold Medal
                  </p>
                </div>

                {/* 2019 */}
                <div className="lg:col-span-3 lg:border-r lg:border-[#0A3562]/15 lg:px-8">
                  <span className="font-sans text-2xl sm:text-3xl font-bold text-[#0A3562] tracking-tight block mb-2">
                    2019
                  </span>
                  <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                    MCh Orthopaedics
                    <br />
                    Edge Hill University
                  </p>
                </div>

                {/* 2022 */}
                <div className="lg:col-span-3 lg:border-r lg:border-[#0A3562]/15 lg:px-8">
                  <span className="font-sans text-2xl sm:text-3xl font-bold text-[#0A3562] tracking-tight block mb-2">
                    2022
                  </span>
                  <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                    Advanced Foot &amp; Ankle
                    <br />
                    Fellowship (UK)
                  </p>
                </div>

                {/* Link */}
                <div className="lg:col-span-3 lg:pl-8 flex items-center pt-2 lg:pt-0">
                  <Link
                    href="/achievements"
                    className="group inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#0A3562] hover:text-[#038BA3] transition-colors"
                  >
                    <span className="leading-snug">
                      Explore the full
                      <br />
                      professional journey
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#038BA3] transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>

              </div>
            </MotionFade>
          </div>
        </section>

        {/* SECTION 08 — Consultation CTA (Protected) */}
        <MotionFade delay={0.1}>
          <section className="py-20 sm:py-28 bg-[#0A3562] text-white">
            <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 text-center">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white mb-6">
                Care tailored to your needs.
              </h2>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed font-light mb-8 max-w-xl mx-auto">
                Book a consultation to discuss your foot or ankle condition and explore suitable treatment options in a calm, unhurried setting.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-[#038BA3] text-white hover:bg-white hover:text-[#0A3562] transition-all shadow-xs"
              >
                <span>Request an Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </MotionFade>

      </main>

      <SiteFooter />
    </>
  );
}
