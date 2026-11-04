import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, GraduationCap, FileText, ShieldCheck, Stethoscope } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageHeroBanner from "@/components/PageHeroBanner";
import { MotionFade, MotionStaggerGroup, MotionStaggerItem } from "@/components/MotionWrappers";

export const metadata: Metadata = {
  title: "Professional Achievements | Mr Mohit Sethi",
  description:
    "Explore the clinical career, surgical training, academic contributions, and professional standing of Mr Mohit Sethi, Consultant Orthopaedic Surgeon.",
};

export default function AchievementsPage() {
  const credibilityStats = [
    {
      metric: "15+",
      label: "Years in Orthopaedics",
      detail: "UK & international consultant practice",
    },
    {
      metric: "Gold Medal",
      label: "Postgraduate Distinction",
      detail: "Conferred for surgical residency excellence",
    },
    {
      metric: "MCh Orth",
      label: "Master of Surgery",
      detail: "Edge Hill University, United Kingdom",
    },
    {
      metric: "FRCS",
      label: "Specialist Register",
      detail: "GMC Trauma & Orthopaedic Surgery",
    },
  ];

  const milestones = [
    {
      year: "2006",
      title: "Medical Graduation",
      description: "Completed medical graduation in India.",
    },
    {
      year: "2011",
      title: "Orthopaedic Training",
      description:
        "Completed orthopaedic training and received a Gold Medal for exceptional academic and clinical performance.",
    },
    {
      year: "2019",
      title: "MCh Orthopaedics",
      description:
        "Awarded MCh in Orthopaedics (UK) from Edge Hill University, with a focus on advanced surgical practice.",
    },
    {
      year: "2022",
      title: "Foot & Ankle Fellowship",
      description:
        "Advanced fellowship training in Foot & Ankle Surgery in the UK, refining expertise in complex foot and ankle conditions.",
    },
    {
      year: "2024",
      title: "Specialist Recognition",
      description: "Listed on the GMC Specialist Register following FRCS.",
    },
  ];

  const fellowshipAreas = [
    {
      title: "Complex Deformity Reconstruction",
      description:
        "Comprehensive training in modern corrective osteotomies, structural bunion correction, pes planus (flatfoot) reconstruction, and joint-sparing deformity realignment.",
      tags: ["Hallux Valgus", "Flatfoot Deformities", "Realignment"],
    },
    {
      title: "Joint Preservation & Arthroplasty",
      description:
        "Dedicated mastery of cartilage preservation techniques, first metatarsophalangeal (MTP) joint replacement for hallux rigidus, and midfoot & hindfoot fusion procedures.",
      tags: ["Big Toe Joint Replacement", "Arthritis", "Joint Fusion"],
    },
    {
      title: "Sports Ligament & Ankle Arthroscopy",
      description:
        "Advanced keyhole arthroscopic evaluation of ankle impingement, lateral ligament stabilization (Broström-Gould), and Achilles tendon repair and rehabilitation.",
      tags: ["Ankle Arthroscopy", "Ligament Tears", "Achilles Repair"],
    },
  ];

  const governanceStandards = [
    {
      title: "Patient-Reported Outcomes (PROMs)",
      description:
        "Systematic clinical audit and functional outcome tracking, verifying patient satisfaction, mobility restoration, and lasting pain relief.",
    },
    {
      title: "GMC Revalidation & Royal College CPD",
      description:
        "Adherence to continuous medical education, annual appraisals, and evidence-based surgical guidelines set by the Royal Colleges.",
    },
    {
      title: "Multidisciplinary Care Integration",
      description:
        "Collaborative partnerships with specialist musculoskeletal radiologists, expert physiotherapists, and custom orthotists.",
    },
  ];

  const memberships = [
    {
      role: "Fellow",
      name: "Royal College of Surgeons of Edinburgh",
      detail: "FRCS (Trauma & Orthopaedics)",
    },
    {
      role: "Member",
      name: "British Orthopaedic Association",
      detail: "Advancing UK orthopaedic surgery",
    },
    {
      role: "Specialist Member",
      name: "British Foot & Ankle Society",
      detail: "National subspecialist society (BOFAS)",
    },
    {
      role: "Member",
      name: "British Medical Association",
      detail: "Professional surgical standing (BMA)",
    },
  ];

  return (
    <>
      <SiteHeader />

      <main className="flex-1 w-full bg-white overflow-hidden">
        
        {/* Top Cinematic Hero Banner (Protected) */}
        <PageHeroBanner
          pill="Milestones"
          title="Achievements & Media"
          imageSrc="/images/hero/achievements_banner.jpg"
          imageAlt="State of the art surgical hospital theatre"
        />

        {/* SECTION 01 — Credibility Metrics Bar (Enriched) */}
        <section className="py-12 sm:py-16 bg-white border-b border-[#0A3562]/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <MotionStaggerGroup className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
              {credibilityStats.map((item, index) => (
                <MotionStaggerItem
                  key={item.label}
                  className={`flex flex-col justify-center ${
                    index !== 0 ? "lg:border-l lg:border-[#0A3562]/15 lg:pl-8" : ""
                  } ${index !== credibilityStats.length - 1 ? "lg:pr-8" : ""}`}
                >
                  <span className="font-sans text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#0A3562] tracking-tight leading-tight mb-2">
                    {item.metric}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-[#0A3562] leading-snug">
                    {item.label}
                  </p>
                  <p className="text-xs text-[#0A3562]/65 leading-relaxed mt-1">
                    {item.detail}
                  </p>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGroup>
          </div>
        </section>

        {/* SECTION 02 — Excellence & Innovation (The Curated Timeline + Colonnade Image) */}
        <section className="py-10 sm:py-12 lg:py-14 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <MotionFade delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-normal tracking-tight text-[#0A3562] leading-[1.15] mb-2.5">
                Excellence &amp; Innovation.
              </h2>

              <p className="text-sm sm:text-base text-[#0A3562]/75 leading-relaxed font-normal max-w-2xl mb-8 lg:mb-10">
                A surgical journey marked by postgraduate academic distinction, advanced training and a continued commitment to better outcomes.
              </p>
            </MotionFade>

            {/* Grid Layout: Timeline Left (approx 65%), Architectural Image Right (approx 35%) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              
              {/* Left Column: Curated Vertical Timeline */}
              <div className="lg:col-span-8">
                <div className="relative pl-6 sm:pl-8 border-l border-[#0A3562]/20 space-y-5 sm:space-y-6">
                  {milestones.map((item, idx) => (
                    <MotionFade
                      key={item.year}
                      delay={0.1 + idx * 0.06}
                      className="relative flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-6"
                    >
                      {/* Timeline Circular Marker */}
                      <div
                        className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3 h-3 rounded-full border-2 border-[#0A3562]/40 bg-white transition-colors duration-300 hover:border-[#038BA3]"
                        aria-hidden="true"
                      />

                      {/* Year */}
                      <span className="font-sans text-2xl sm:text-[1.65rem] font-bold text-[#0A3562] tracking-tight w-20 sm:w-24 shrink-0 leading-none">
                        {item.year}
                      </span>

                      {/* Content */}
                      <div className="flex-1 space-y-0.5">
                        <h3 className="text-base font-bold text-[#0A3562] leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                          {item.description}
                        </p>
                      </div>
                    </MotionFade>
                  ))}
                </div>
              </div>

              {/* Right Column: Architectural Supporting Image */}
              <MotionFade className="lg:col-span-4 flex justify-center lg:justify-end" delay={0.25} yOffset={24}>
                <div className="relative w-full max-w-[320px] sm:max-w-[360px] aspect-[3.2/4.1] rounded-2xl overflow-hidden shadow-xs bg-white border border-[#0A3562]/10 transition-transform duration-700 hover:scale-[1.01]">
                  <Image
                    src="/images/credentials/colonnade.jpg"
                    alt="Classical academic medical colonnade"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover object-center filter contrast-[1.02]"
                  />
                </div>
              </MotionFade>

            </div>

          </div>
        </section>

        {/* SECTION 03 — Subspecialist Fellowship Mastery (Enriched Detail) */}
        <section className="pb-20 sm:pb-28 lg:pb-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <MotionFade className="max-w-2xl mb-12" delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] tracking-tight leading-[1.18]">
                Advanced subspecialist surgical expertise.
              </h2>
            </MotionFade>

            <MotionStaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {fellowshipAreas.map((area) => (
                <MotionStaggerItem
                  key={area.title}
                  className="p-8 rounded-2xl bg-white border border-[#0A3562]/10 shadow-2xs hover:border-[#038BA3]/30 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-full bg-[#038BA3]/10 text-[#038BA3] flex items-center justify-center">
                      <Stethoscope className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0A3562] leading-snug">
                      {area.title}
                    </h3>
                    <p className="text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                      {area.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#0A3562]/10 flex flex-wrap gap-2">
                    {area.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white border border-[#0A3562]/10 text-[#0A3562]/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGroup>

          </div>
        </section>

        {/* SECTION 04 — Professional Memberships (Horizontal Credential Ribbon) */}
        <section className="py-14 sm:py-16 border-t border-[#0A3562]/10 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <MotionFade delay={0.1}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#0A3562]/10">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#0A3562] tracking-tight">
                    Professional memberships.
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#0A3562]/70 max-w-md">
                  Active fellow and specialist member of leading British surgical collegiate bodies.
                </p>
              </div>

              {/* 4 Clean Membership Credential Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-6">
                {memberships.map((item) => (
                  <div
                    key={item.name}
                    className="p-5 rounded-xl border border-[#0A3562]/10 bg-white hover:border-[#038BA3]/30 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-bold tracking-wider text-[#038BA3] uppercase block mb-1">
                        {item.role}
                      </span>
                      <h4 className="text-sm font-bold text-[#0A3562] leading-snug">
                        {item.name}
                      </h4>
                    </div>
                    <p className="text-xs text-[#0A3562]/65 mt-3 pt-3 border-t border-[#0A3562]/8">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </MotionFade>
          </div>
        </section>

        {/* SECTION 05 — Sharing Knowledge, Advancing Care (Editorial Feature Showcase) */}
        <section className="py-16 sm:py-22 border-t border-[#0A3562]/10 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              
              {/* Left Column: Narrative Context */}
              <MotionFade className="lg:col-span-5" delay={0.1}>
                <h3 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#0A3562] leading-[1.18] mb-4">
                  Sharing knowledge.
                  <br />
                  Advancing care.
                </h3>
                <p className="text-sm sm:text-base text-[#0A3562]/75 leading-relaxed font-normal">
                  Dedicated to elevating surgical standards through active clinical tutoring, surgical mentoring, and contributing to ongoing orthopaedic research.
                </p>
              </MotionFade>

              {/* Right Column: 2 Visual Feature Cards */}
              <MotionStaggerGroup className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Topic 1 */}
                <MotionStaggerItem className="p-7 rounded-2xl border border-[#0A3562]/10 bg-white shadow-2xs hover:border-[#038BA3]/40 transition-all flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-xl bg-[#038BA3]/10 text-[#038BA3] flex items-center justify-center">
                      <GraduationCap className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h4 className="text-base font-bold text-[#0A3562] leading-snug">
                      Clinical Education
                    </h4>
                    <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                      Accredited trainer involved in teaching and supervising junior doctors and surgical trainees across the NHS.
                    </p>
                  </div>
                  <div className="pt-4 mt-6 border-t border-[#0A3562]/8 flex items-center gap-2 text-xs font-semibold text-[#038BA3]">
                    <span>Accredited Surgical Trainer</span>
                  </div>
                </MotionStaggerItem>

                {/* Topic 2 */}
                <MotionStaggerItem className="p-7 rounded-2xl border border-[#0A3562]/10 bg-white shadow-2xs hover:border-[#038BA3]/40 transition-all flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-xl bg-[#038BA3]/10 text-[#038BA3] flex items-center justify-center">
                      <FileText className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h4 className="text-base font-bold text-[#0A3562] leading-snug">
                      Research &amp; Publications
                    </h4>
                    <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                      Active contributor to multiple peer-reviewed orthopaedic research publications and registry audits.
                    </p>
                  </div>
                  <div className="pt-4 mt-6 border-t border-[#0A3562]/8 flex items-center gap-2 text-xs font-semibold text-[#038BA3]">
                    <span>Peer-Reviewed Contributor</span>
                  </div>
                </MotionStaggerItem>

              </MotionStaggerGroup>

            </div>
          </div>
        </section>

        {/* SECTION 06 — Clinical Quality & Surgical Governance (Enriched Detail) */}
        <section className="pb-20 sm:pb-28 lg:pb-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            
            <MotionFade className="max-w-2xl mb-12" delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0A3562] tracking-tight leading-[1.18]">
                Rigorous clinical governance and patient safety.
              </h2>
            </MotionFade>

            <MotionStaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {governanceStandards.map((item) => (
                <MotionStaggerItem
                  key={item.title}
                  className="p-8 rounded-2xl bg-white border border-[#0A3562]/10 shadow-2xs hover:border-[#038BA3]/30 transition-all space-y-3"
                >
                  <div className="w-9 h-9 rounded-full bg-[#038BA3]/10 text-[#038BA3] flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-[#0A3562] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#0A3562]/75 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGroup>

          </div>
        </section>

        {/* SECTION 07 — Closing CTA (Protected) */}
        <MotionFade delay={0.1}>
          <section className="py-20 sm:py-28 bg-[#0A3562] text-white">
            <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 text-center">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white mb-6">
                Connect with Mr Mohit Sethi.
              </h2>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed font-light mb-8 max-w-xl mx-auto">
                Enquire regarding outpatient consultations across Woodlands Hospital Darlington and NHS North Tees.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold bg-[#038BA3] text-white hover:bg-white hover:text-[#0A3562] transition-all shadow-xs"
              >
                <span>Request a Consultation</span>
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
