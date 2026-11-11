import React from "react";
import { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageHeroBanner from "@/components/PageHeroBanner";
import ContactPageContent from "@/components/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact & Appointments | Mr Mohit Sethi",
  description:
    "Request an outpatient consultation or get in touch with Mr Mohit Sethi's clinical practice across Woodlands Hospital Darlington and NHS North Tees. Comprehensive booking form and clinic map locations.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1 w-full bg-white">
        {/* Top Cinematic Hero Banner */}
        <PageHeroBanner
          pill="Appointments & Enquiries"
          title="Contact Mr Mohit Sethi"
          imageSrc="/images/hero/contact_banner.jpg"
          imageAlt="Modern orthopaedic hospital consultation suite"
        />

        {/* Comprehensive Outpatient Booking Form & Google Maps Interactive Clinic Locations */}
        <ContactPageContent />
      </main>

      <SiteFooter />
    </>
  );
}
