import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageHeroBanner from "@/components/PageHeroBanner";

export const metadata: Metadata = {
  title: "About Mr Mohit Sethi | Consultant Orthopaedic Surgeon",
  description:
    "Learn about Mr Mohit Sethi, Consultant Orthopaedic Surgeon specialising in foot and ankle surgery across Woodlands Hospital Darlington and NHS North Tees.",
};

export default function AboutPage() {
  const credentials = [
    {
      year: "2011",
      title: "Orthopaedic Specialty Training & Gold Medal",
      description:
        "Completed rigorous postgraduate orthopaedic surgical residency with highest honors, awarded the Gold Medal for clinical and academic distinction.",
    },
    {
      year: "2019",
      title: "Master of Surgery (MCh Ortho)",
      description:
        "Edge Hill University, United Kingdom. Deepened academic surgical rigor, biomechanical research, and evidence-based clinical methodologies.",
    },
    {
      year: "2022",
      title: "Advanced Foot & Ankle Fellowship",
      description:
        "Completed intensive UK subspecialist fellowship in complex deformity reconstruction, tendon preservation, and adult joint replacement.",
    },
  ];

  return (
    <>
      <SiteHeader />

      <main className="flex-1 w-full bg-white">
        
        {/* Top Cinematic Hero Banner */}
        <PageHeroBanner
          pill="Biography"
          title="Mr Mohit Sethi"
          imageSrc="/images/hero/about_banner.jpg"
          imageAlt="Medical consultation and diagnostic planning desk"
        />

        {/* SECTION A — Editorial Overview */}
        <section className="relative py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              
              {/* Left Column */}
              <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center">
                <div className="mb-4">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-[#038BA3]/10 text-[#038BA3] text-[11px] font-bold tracking-wider uppercase">
                    Clinical Excellence
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#0A3562] leading-[1.14] mb-5 text-balance">
                  A commitment to precision, innovation, and patient-focused surgical care.
                </h2>

                <p className="text-sm sm:text-base text-[#0A3562]/80 leading-relaxed font-normal mb-7 max-w-xl">
                  I am a Consultant Orthopaedic Surgeon specialising in adult foot and ankle surgery across Woodlands Hospital (Darlington) and the NHS. My clinical practice is dedicated to helping patients overcome pain, restore mobility, and regain confidence in their movement.
                </p>

                <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold bg-[#038BA3] text-white hover:bg-[#0A3562] transition-all shadow-xs"
                  >
                    <span>Request a Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href="#philosophy"
                    className="text-xs sm:text-sm font-medium text-[#0A3562] hover:text-[#038BA3] underline underline-offset-4 decoration-[#038BA3]/40 transition-colors"
                  >
                    Read philosophy ↓
                  </a>
                </div>
              </div>

              {/* Right Column: Doctor Portrait (Properly framed, not cut off) */}
              <div className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[3.8/5] rounded-3xl overflow-hidden shadow-md bg-white border border-[#0A3562]/10">
                  <Image
                    src="/images/editorial/hero_surgeon.jpg"
                    alt="Mr Mohit Sethi — Consultant Orthopaedic Surgeon in clinic"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover object-top filter contrast-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A3562]/20 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION B — Personal Philosophy */}
        <section id="philosophy" className="py-24 sm:py-32 bg-white border-t border-[#0A3562]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <div className="max-w-3xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3]">
                  Clinical Philosophy
                </span>
                <div className="w-8 h-[2px] bg-[#038BA3]" aria-hidden="true" />
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-[#0A3562] leading-[1.15] mb-6 text-balance">
                Care begins with understanding.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column: Natural Editorial Image */}
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-[#0A3562]/10 shadow-xs">
                  <Image
                    src="/images/editorial/foot_walking.jpg"
                    alt="Restoring active, natural foot movement"
                    fill
                    sizes="(max-width: 768px) 100vw, 450px"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Right Column: Statement & Narrative */}
              <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
                <blockquote className="font-serif italic text-xl sm:text-2xl text-[#0A3562] leading-relaxed border-l-2 border-[#038BA3] pl-6 py-1">
                  &ldquo;My approach is centred on unhurried, personalised care—combining evidence-based medicine with a genuine focus on each individual&apos;s goals and lifestyle.&rdquo;
                </blockquote>

                <p className="text-base text-[#0A3562]/80 leading-relaxed font-normal">
                  Foot and ankle conditions significantly influence independence, occupational performance, and athletic participation. Effective management begins not with generic protocols, but with attentive listening, meticulous diagnostic evaluation, and an open discussion comparing conservative therapy with surgical options.
                </p>

                <p className="text-base text-[#0A3562]/80 leading-relaxed font-normal">
                  Whether addressing a long-standing bunion deformity, chronic sports instability, or severe joint arthritis, treatment is structured around what matters most to you.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION C — Professional Background */}
        <section className="py-24 sm:py-32 bg-white border-t border-[#0A3562]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left Column: Large Refined Statement */}
              <div className="lg:col-span-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3] block mb-4">
                  Surgical Career
                </span>
                <p className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-normal tracking-tight text-[#0A3562] leading-[1.25]">
                  Over 15 years dedicated to surgical excellence in orthopaedics across the UK and internationally.
                </p>
              </div>

              {/* Right Column: Two Concise Biography Paragraphs */}
              <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#0A3562]/80 leading-relaxed font-normal">
                <p>
                  Mr Mohit Sethi is a Consultant Orthopaedic Surgeon with dedicated subspecialist expertise in adult foot and ankle surgery. He has worked as a consultant in the United Kingdom and internationally, delivering compassionate, precision-driven surgical and non-surgical care.
                </p>
                <p>
                  His clinical practice is based at <strong className="text-[#0A3562] font-semibold">Woodlands Hospital</strong> in Darlington for private and insured patients, alongside his consultant elective and trauma commitments at the <strong className="text-[#0A3562] font-semibold">University Hospital of North Tees and Hartlepool NHS Foundation Trust</strong>.
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* SECTION D — Selected Qualifications */}
        <section className="py-24 sm:py-32 bg-white border-t border-[#0A3562]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3] block mb-2">
                  Distinctions
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] tracking-tight">
                  Selected qualifications.
                </h2>
              </div>

              <Link
                href="/achievements"
                className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#038BA3] hover:text-[#0A3562] transition-colors"
              >
                <span>Explore the full professional journey</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Minimalist Editorial Composition (Not generic cards) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-6 border-t border-[#0A3562]/10">
              {credentials.map((cred) => (
                <div key={cred.year} className="space-y-3">
                  <span className="font-serif text-2xl font-normal text-[#038BA3] block">
                    {cred.year}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#0A3562] leading-snug">
                    {cred.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                    {cred.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* SECTION E — Closing CTA */}
        <section className="py-20 sm:py-28 bg-[#0A3562] text-white">
          <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#038BA3] block mb-3">
              Consultation
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white mb-6">
              Care tailored to your needs.
            </h2>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed font-light mb-8 max-w-xl mx-auto">
              Book a consultation to discuss your foot or ankle condition and explore suitable treatment options in a calm, unhurried setting.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-[#038BA3] text-white hover:bg-white hover:text-[#0A3562] transition-all shadow-xs"
            >
              <span>Request an Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}
