import React from "react";
import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import KeyFactsStrip from "@/components/KeyFactsStrip";
import DoctorIntroduction from "@/components/DoctorIntroduction";
import ExpertiseSection from "@/components/ExpertiseSection";
import CareerTimeline from "@/components/CareerTimeline";
import ProfessionalAffiliations from "@/components/ProfessionalAffiliations";
import PatientJourney from "@/components/PatientJourney";
import PatientResources from "@/components/PatientResources";
import ContactSection from "@/components/ContactSection";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      {/* 1. Header / Navigation */}
      <SiteHeader />

      {/* Main Page Content */}
      <main id="main-content" className="flex-1 w-full bg-white">
        {/* 2. Hero Section */}
        <HeroSection />

        {/* 2b. Key Facts Strip */}
        <KeyFactsStrip />

        {/* 3. About Section */}
        <DoctorIntroduction />

        {/* 4. Expertise Section */}
        <ExpertiseSection />

        {/* 5. Professional Journey */}
        <CareerTimeline />

        {/* 6. Credentials / Professional Standing */}
        <ProfessionalAffiliations />

        {/* 7. Patient Care (Dark Blue Section) */}
        <PatientJourney />

        {/* 8. Patient Information */}
        <PatientResources />

        {/* 9. Contact / Final CTA */}
        <ContactSection />
      </main>

      {/* 10. Footer */}
      <SiteFooter />
    </>
  );
}
