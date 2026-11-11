import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, CheckCircle2, MapPin, Building2, Stethoscope, ShieldCheck, Activity, Sparkles, Clock, Compass } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageHeroBanner from "@/components/PageHeroBanner";
import ContactSection from "@/components/ContactSection";
import { MotionFade, MotionStaggerGroup, MotionStaggerItem } from "@/components/MotionWrappers";

export const metadata: Metadata = {
  title: "About Mr Mohit Sethi | Consultant Orthopaedic Surgeon",
  description:
    "Learn about Mr Mohit Sethi, Consultant Orthopaedic Surgeon specialising in foot and ankle surgery across Woodlands Hospital Darlington and NHS North Tees.",
};

export default function AboutPage() {
  const clinicalSpecialties = [
    {
      title: "Bunion & Forefoot Reconstruction",
      badge: "Deformity Correction",
      description: "Modern corrective osteotomies (scarf & akin) and joint-sparing correction for hallux valgus, claw toes, and metatarsalgia, restoring painless footwear comfort.",
      procedures: ["Minimally Invasive Scarf Osteotomy", "Akin Phalangeal Realignment", "Lesser Toe Deformity Correction"],
    },
    {
      title: "Sports Injuries & Keyhole Arthroscopy",
      badge: "Minimally Invasive",
      description: "Arthroscopic diagnosis and treatment of cartilage lesions, bony impingement, and anatomical lateral ligament repair (Broström-Gould) for chronic instability.",
      procedures: ["Ankle Arthroscopy & Debridement", "Lateral Ligament Stabilization", "Achilles Tendon Repair"],
    },
    {
      title: "Big Toe Joint Arthritis & Arthroplasty",
      badge: "Joint Preservation",
      description: "Preserving natural motion with first MTP joint replacement for hallux rigidus, alongside targeted joint fusion for advanced wear.",
      procedures: ["First MTP Joint Replacement", "Joint-Sparing Cheilectomy", "Selective Fusion (Arthrodesis)"],
    },
  ];

  const consultationStages = [
    {
      step: "01",
      title: "Attentive Clinical Consultation",
      duration: "30-45 Mins",
      description:
        "An unhurried outpatient appointment examining your symptom timeline, functional restrictions, and personal physical goals.",
      keyPoint: "Biomechanical & gait evaluation",
    },
    {
      step: "02",
      title: "High-Resolution Diagnostic Review",
      duration: "Same-Day / Dedicated",
      description:
        "Direct review of weight-bearing radiographs, MRI scans, or ultrasound studies, explained thoroughly in clear, jargon-free language.",
      keyPoint: "Plain English diagnostic review",
    },
    {
      step: "03",
      title: "Collaborative Treatment Blueprint",
      duration: "Clear Action Plan",
      description:
        "Agreement on a clear management pathway—prioritising conservative treatment first, with surgical options planned when appropriate.",
      keyPoint: "Transparent rehabilitation pathway",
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

        {/* SECTION 01 — The Surgeon & Practice (Major Asymmetric Editorial Showcase) */}
        <section className="py-16 sm:py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column (~58%): Confident Editorial Narrative */}
              <MotionFade className="lg:col-span-7 flex flex-col justify-center" delay={0.1}>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal tracking-tight text-[#0A3562] leading-[1.14] mb-5 text-balance">
                  Precision craft in
                  <br />
                  foot &amp; ankle reconstruction.
                </h2>

                <div className="w-12 h-[2.5px] bg-[#038BA3] mb-6" aria-hidden="true" />

                <div className="space-y-4 text-base sm:text-lg text-[#0A3562]/80 leading-relaxed font-normal max-w-xl">
                  <p>
                    Mr Mohit Sethi is a Consultant Orthopaedic Surgeon specialising exclusively in adult foot and ankle surgery, bringing over 15 years of dedicated surgical training and consultant practice across the UK and internationally.
                  </p>
                  <p className="text-sm sm:text-base text-[#0A3562]/75">
                    Based across Woodlands Hospital in Darlington and the University Hospital of North Tees, his practice blends cutting-edge reconstructive techniques with an unhurried, patient-centred approach.
                  </p>
                </div>

                {/* Micro Credibility Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 mt-8 border-t border-[#0A3562]/10">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#038BA3]/10 text-[#038BA3] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0A3562]">GMC Registered</p>
                      <p className="text-[11px] text-[#0A3562]/65">Specialist Register</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#038BA3]/10 text-[#038BA3] flex items-center justify-center shrink-0">
                      <Stethoscope className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0A3562]">FRCS (Tr &amp; Orth)</p>
                      <p className="text-[11px] text-[#0A3562]/65">Royal College Fellow</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#038BA3]/10 text-[#038BA3] flex items-center justify-center shrink-0">
                      <Activity className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0A3562]">BOFAS Member</p>
                      <p className="text-[11px] text-[#0A3562]/65">Subspecialist Society</p>
                    </div>
                  </div>
                </div>
              </MotionFade>

              {/* Right Column (~42%): Curved Editorial Frame (matching homepage curve vibe) */}
              <MotionFade className="lg:col-span-5 flex justify-center lg:justify-end" delay={0.25} yOffset={32}>
                <div className="relative w-full max-w-[420px]">
                  
                  {/* Outer subtle decorative arc line in logo teal */}
                  <div
                    className="absolute -inset-2.5 rounded-l-[140px] rounded-r-3xl border border-[#038BA3]/40 pointer-events-none hidden sm:block"
                    aria-hidden="true"
                  />

                  {/* Arched image mask */}
                  <div className="relative aspect-[3.8/4.8] w-full rounded-l-[120px] rounded-r-2xl overflow-hidden shadow-xl bg-[#0A3562] group">
                    <Image
                      src="/images/editorial/about_surgeon.jpg"
                      alt="Mr Mohit Sethi in clinical consultation"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover object-center filter contrast-[1.03] transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A3562]/50 via-transparent to-transparent pointer-events-none" />

                    {/* Bottom floating badge */}
                    <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md px-5 py-3.5 rounded-xl border border-white/40 shadow-lg flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-[#0A3562]">Mr Mohit Sethi</p>
                        <p className="text-[11px] text-[#038BA3] font-medium">Consultant Orthopaedic Surgeon</p>
                      </div>
                      <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#038BA3]/10 text-[#038BA3]">
                        NHS &amp; Private
                      </span>
                    </div>
                  </div>

                </div>
              </MotionFade>

            </div>
          </div>
        </section>

        {/* SECTION 02 — Editorial Manifesto & Comparative Phase Grid (Major Upgrade) */}
        <section className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#0A3562]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <MotionFade className="max-w-3xl mb-14" delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal tracking-tight text-[#0A3562] leading-[1.16] mb-4 text-balance">
                Care begins with understanding.
              </h2>
              <blockquote className="font-serif italic text-xl sm:text-2xl text-[#038BA3] leading-snug">
                &ldquo;Surgery is never the starting point. It is the definitive solution when non-operative care has been thoroughly explored.&rdquo;
              </blockquote>
            </MotionFade>

            {/* Split Comparative Phase Grid: Conservative vs Reconstructive */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
              
              {/* Phase 1: Conservative & Non-Surgical Care */}
              <MotionFade className="p-8 sm:p-10 rounded-2xl border border-[#0A3562]/10 bg-white shadow-2xs flex flex-col justify-between" delay={0.15}>
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#038BA3] px-3 py-1 rounded-md bg-[#038BA3]/10">
                      Phase 01 · Conservative First
                    </span>
                    <Compass className="w-5 h-5 text-[#038BA3]" />
                  </div>

                  <h3 className="text-xl font-bold text-[#0A3562] mb-3">
                    Joint Preservation &amp; Non-Operative Care
                  </h3>
                  <p className="text-sm text-[#0A3562]/75 leading-relaxed font-normal mb-6">
                    A majority of foot and ankle ailments improve through structured, conservative interventions. We ensure all non-surgical possibilities are exhausted first.
                  </p>

                  <ul className="space-y-3 pt-4 border-t border-[#0A3562]/10 text-xs sm:text-sm text-[#0A3562]/85">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#038BA3] shrink-0 mt-0.5" />
                      <span><strong>Targeted Physiotherapy:</strong> Strengthening tendon dynamics &amp; restoring proprioception.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#038BA3] shrink-0 mt-0.5" />
                      <span><strong>Custom Orthotics:</strong> Restoring arch alignment &amp; offloading painful joint pressures.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#038BA3] shrink-0 mt-0.5" />
                      <span><strong>Guided Injections:</strong> Ultrasound-guided corticosteroid or hyaluronic joint therapies.</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-[#0A3562]/8 text-xs text-[#038BA3] font-semibold">
                  Always explored prior to surgical recommendation
                </div>
              </MotionFade>

              {/* Phase 2: Precision Surgical Reconstruction */}
              <MotionFade className="p-8 sm:p-10 rounded-2xl border border-[#0A3562]/10 bg-white shadow-2xs flex flex-col justify-between" delay={0.25}>
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0A3562] px-3 py-1 rounded-md bg-[#0A3562]/10">
                      Phase 02 · Definitive Reconstruction
                    </span>
                    <Sparkles className="w-5 h-5 text-[#0A3562]" />
                  </div>

                  <h3 className="text-xl font-bold text-[#0A3562] mb-3">
                    Precision Anatomic Reconstructive Surgery
                  </h3>
                  <p className="text-sm text-[#0A3562]/75 leading-relaxed font-normal mb-6">
                    When structural joint deformity, instability, or arthritis requires intervention, surgical techniques are executed with millimeter precision.
                  </p>

                  <ul className="space-y-3 pt-4 border-t border-[#0A3562]/10 text-xs sm:text-sm text-[#0A3562]/85">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#038BA3] shrink-0 mt-0.5" />
                      <span><strong>Minimally Invasive Osteotomy:</strong> Stable correction of bunions with early weight-bearing.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#038BA3] shrink-0 mt-0.5" />
                      <span><strong>Motion-Preserving Arthroplasty:</strong> First MTP joint replacement for hallux rigidus.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#038BA3] shrink-0 mt-0.5" />
                      <span><strong>Keyhole Arthroscopy:</strong> Ankle impingement release &amp; anatomical ligament repair.</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-[#0A3562]/8 text-xs text-[#0A3562] font-semibold">
                  Evidence-based, proven surgical protocols
                </div>
              </MotionFade>

            </div>

          </div>
        </section>

        {/* SECTION 03 — Anatomic Diagnostic Precision Showcase (Calibrated to fit within a single screen) */}
        <section className="py-10 sm:py-12 lg:py-14 bg-white border-t border-[#0A3562]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Anatomical Model Frame with Clinical Hotspot Badges (~40%) */}
              <MotionFade className="lg:col-span-5 flex flex-col items-center" delay={0.1}>
                <div className="relative w-full max-w-[380px] aspect-[4/2.8] rounded-2xl overflow-hidden shadow-2xs bg-white border border-[#0A3562]/12 p-2">
                  <div className="relative w-full h-full rounded-xl overflow-hidden">
                    <Image
                      src="/images/editorial/foot_anatomical_model.jpg"
                      alt="Precision anatomical foot and ankle skeletal model"
                      fill
                      sizes="(max-width: 1024px) 100vw, 380px"
                      className="object-cover object-center filter contrast-[1.02]"
                    />
                  </div>
                </div>

                {/* Hotspot indicators below visual */}
                <div className="w-full max-w-[380px] mt-2.5 p-3 rounded-xl border border-[#0A3562]/10 bg-white text-xs text-[#0A3562]/80">
                  <p className="font-bold text-[#0A3562] flex items-center gap-2 text-xs">
                    <span className="w-2 h-2 rounded-full bg-[#038BA3] animate-pulse shrink-0" />
                    Subspecialist Foot &amp; Ankle Biomechanics
                  </p>
                  <p className="text-[11px] text-[#0A3562]/65 leading-tight mt-1">
                    Treating the full mechanical continuum: Forefoot, Midfoot, Hindfoot, and Ankle Joint.
                  </p>
                </div>
              </MotionFade>

              {/* Right Column: 3 Rich Subspecialist Domains (~60%) */}
              <div className="lg:col-span-7">
                <MotionFade delay={0.15}>
                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.2rem] font-normal tracking-tight text-[#0A3562] leading-tight mb-1.5 text-balance">
                    Specialist expertise with a global perspective.
                  </h2>
                  <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal mb-4">
                    Focused exclusively on adult elective reconstructive foot and ankle surgery, backed by extensive UK surgical fellowship training.
                  </p>
                </MotionFade>

                <MotionStaggerGroup className="space-y-2.5">
                  {clinicalSpecialties.map((spec) => (
                    <MotionStaggerItem
                      key={spec.title}
                      className="p-3.5 sm:p-4 rounded-xl border border-[#0A3562]/10 bg-white hover:border-[#038BA3]/30 transition-all flex flex-col justify-between shadow-2xs"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="text-sm sm:text-base font-bold text-[#0A3562]">
                          {spec.title}
                        </h3>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#038BA3] px-2 py-0.5 rounded bg-[#038BA3]/10 shrink-0">
                          {spec.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#0A3562]/75 leading-relaxed font-normal mb-2">
                        {spec.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#0A3562]/8">
                        {spec.procedures.map((proc) => (
                          <span
                            key={proc}
                            className="text-[10px] font-medium px-2 py-0.5 rounded bg-[#0A3562]/5 text-[#0A3562]"
                          >
                            {proc}
                          </span>
                        ))}
                      </div>
                    </MotionStaggerItem>
                  ))}
                </MotionStaggerGroup>
              </div>

            </div>

          </div>
        </section>

        {/* SECTION 04 — Dual Campus Practice Feature (Woodlands & North Tees) */}
        <section className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#0A3562]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <MotionFade className="max-w-2xl mb-12" delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] tracking-tight leading-[1.18]">
                Where Mr Mohit Sethi practises.
              </h2>
              <p className="text-sm sm:text-base text-[#0A3562]/75 leading-relaxed font-normal mt-2">
                Providing consultant orthopaedic care across dedicated private hospital suites and academic NHS foundation trusts.
              </p>
            </MotionFade>

            <MotionStaggerGroup className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
              
              {/* Location 1: Woodlands Hospital */}
              <MotionStaggerItem className="p-8 sm:p-10 rounded-2xl bg-white border border-[#0A3562]/12 shadow-sm hover:border-[#038BA3]/40 transition-all flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#038BA3]/10 text-[#038BA3] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#038BA3]/10 text-[#038BA3]">
                      Private &amp; Medical Insured
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#0A3562]">
                    Woodlands Hospital
                  </h3>
                  <p className="text-xs text-[#038BA3] font-semibold uppercase tracking-wider">
                    Darlington · Circle Health Group
                  </p>
                  <p className="text-sm text-[#0A3562]/80 leading-relaxed font-normal pt-2">
                    Consultant practice providing private and medical-insured outpatient consultations, dedicated foot and ankle elective surgery, rapid on-site MRI and CT imaging, and tailored physiotherapy rehabilitation.
                  </p>
                  <div className="pt-2 text-xs text-[#0A3562]/70 space-y-1">
                    <p>• Dedicated ultra-clean laminar airflow theatres</p>
                    <p>• Direct self-pay consultations (no GP referral strictly required)</p>
                    <p>• Recognized by all major UK private insurers (Bupa, AXA, Aviva, WPA)</p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#0A3562]/10 flex items-center justify-between text-xs text-[#0A3562]/70">
                  <span className="font-medium text-[#0A3562]/60">Morton Park Way, Darlington, DL1 4PL</span>
                  <Link href="/contact" className="font-bold text-[#038BA3] hover:text-[#0A3562] transition-colors">
                    Book clinic →
                  </Link>
                </div>
              </MotionStaggerItem>

              {/* Location 2: NHS Trust */}
              <MotionStaggerItem className="p-8 sm:p-10 rounded-2xl bg-white border border-[#0A3562]/12 shadow-sm hover:border-[#0A3562]/30 transition-all flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#0A3562]/10 text-[#0A3562] flex items-center justify-center shrink-0">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0A3562]/10 text-[#0A3562]">
                      NHS Foundation Trust
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#0A3562]">
                    University Hospital of North Tees
                  </h3>
                  <p className="text-xs text-[#0A3562]/70 font-semibold uppercase tracking-wider">
                    Stockton-on-Tees &amp; Hartlepool
                  </p>
                  <p className="text-sm text-[#0A3562]/80 leading-relaxed font-normal pt-2">
                    Subspecialist consultant practice managing elective adult foot and ankle reconstruction, complex trauma services, active clinical audit, and training the next generation of UK orthopaedic surgeons.
                  </p>
                  <div className="pt-2 text-xs text-[#0A3562]/70 space-y-1">
                    <p>• Complex foot and ankle reconstruction tertiary referrals</p>
                    <p>• Orthopaedic trauma &amp; specialist post-injury management</p>
                    <p>• NHS surgical registrar &amp; medical student training unit</p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#0A3562]/10 flex items-center justify-between text-xs text-[#0A3562]/70">
                  <span className="font-medium text-[#0A3562]/60">Referrals via NHS e-RS / GP Referral</span>
                  <span className="font-bold text-[#0A3562]">NHS Referral</span>
                </div>
              </MotionStaggerItem>

            </MotionStaggerGroup>

          </div>
        </section>

        {/* SECTION 05 — The Patient Consultation Journey (Major Step Process) */}
        <section className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#0A3562]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <MotionFade className="max-w-2xl mb-12" delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] tracking-tight leading-[1.18]">
                What to expect during your consultation.
              </h2>
              <p className="text-sm sm:text-base text-[#0A3562]/75 leading-relaxed font-normal mt-2">
                A structured, unhurried pathway designed to give you clarity and confidence from day one.
              </p>
            </MotionFade>

            <MotionStaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {consultationStages.map((stage) => (
                <MotionStaggerItem
                  key={stage.step}
                  className="p-8 rounded-2xl bg-white border border-[#0A3562]/10 shadow-2xs hover:border-[#038BA3]/30 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-3xl font-bold text-[#038BA3]">
                        {stage.step}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0A3562]/65 bg-[#0A3562]/5 px-2.5 py-1 rounded-md">
                        <Clock className="w-3.5 h-3.5 text-[#038BA3]" />
                        {stage.duration}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#0A3562] leading-snug">
                      {stage.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                      {stage.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-[#0A3562]/10 flex items-center gap-2 text-xs font-semibold text-[#038BA3]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{stage.keyPoint}</span>
                  </div>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGroup>

          </div>
        </section>

        {/* SECTION 06 — Selected Qualifications & Accreditations Matrix */}
        <section className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#0A3562]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <MotionFade delay={0.1}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] tracking-tight">
                    Surgical qualifications &amp; honours.
                  </h2>
                </div>
                <Link
                  href="/achievements"
                  className="group inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#038BA3] hover:text-[#0A3562] transition-colors"
                >
                  <span>View full career timeline &amp; memberships</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* 2011 */}
                <div className="p-6 rounded-2xl border border-[#0A3562]/12 bg-white shadow-2xs hover:border-[#038BA3]/40 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-sans text-2xl sm:text-3xl font-bold text-[#0A3562] tracking-tight leading-none">
                        2011
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#038BA3] px-2.5 py-0.5 rounded-md bg-[#038BA3]/10">
                        Gold Medal
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#0A3562] leading-snug">
                      Orthopaedic Residency
                    </h3>
                  </div>
                  <p className="text-xs text-[#0A3562]/70 leading-relaxed font-normal mt-3 pt-3 border-t border-[#0A3562]/8">
                    Conferred for highest academic and surgical residency excellence.
                  </p>
                </div>

                {/* 2019 */}
                <div className="p-6 rounded-2xl border border-[#0A3562]/12 bg-white shadow-2xs hover:border-[#038BA3]/40 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-sans text-2xl sm:text-3xl font-bold text-[#0A3562] tracking-tight leading-none">
                        2019
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0A3562] px-2.5 py-0.5 rounded-md bg-[#0A3562]/10">
                        Master of Surgery
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#0A3562] leading-snug">
                      MCh Orthopaedics (UK)
                    </h3>
                  </div>
                  <p className="text-xs text-[#0A3562]/70 leading-relaxed font-normal mt-3 pt-3 border-t border-[#0A3562]/8">
                    Edge Hill University, UK · Advanced evidence-based surgical practice.
                  </p>
                </div>

                {/* 2022 */}
                <div className="p-6 rounded-2xl border border-[#0A3562]/12 bg-white shadow-2xs hover:border-[#038BA3]/40 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-sans text-2xl sm:text-3xl font-bold text-[#0A3562] tracking-tight leading-none">
                        2022
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#038BA3] px-2.5 py-0.5 rounded-md bg-[#038BA3]/10">
                        Fellowship
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#0A3562] leading-snug">
                      Foot &amp; Ankle Subspecialist
                    </h3>
                  </div>
                  <p className="text-xs text-[#0A3562]/70 leading-relaxed font-normal mt-3 pt-3 border-t border-[#0A3562]/8">
                    UK Subspecialist surgical fellowship in joint preservation &amp; reconstruction.
                  </p>
                </div>

                {/* 2024 / Full Details */}
                <div className="p-6 rounded-2xl border border-[#038BA3]/30 bg-[#038BA3]/5 shadow-2xs hover:border-[#038BA3]/50 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-sans text-2xl sm:text-3xl font-bold text-[#0A3562] tracking-tight leading-none">
                        2024
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-white px-2.5 py-0.5 rounded-md bg-[#038BA3]">
                        GMC Specialist
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#0A3562] leading-snug">
                      FRCS (Tr &amp; Orth) Specialist Register
                    </h3>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[#038BA3]/15 flex items-center justify-between text-xs font-bold text-[#038BA3]">
                    <span>Explore full career</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>

              </div>
            </MotionFade>
          </div>
        </section>

        {/* SECTION 07 — Final Consultation CTA (Same as Home Page) */}
        <ContactSection />

      </main>

      <SiteFooter />
    </>
  );
}
