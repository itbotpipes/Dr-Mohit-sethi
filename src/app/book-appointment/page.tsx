import React from "react";
import { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageHeroBanner from "@/components/PageHeroBanner";
import BookAppointmentContent from "@/components/BookAppointmentContent";

export const metadata: Metadata = {
  title: "Book an Appointment | Mr Mohit Sethi",
  description:
    "Schedule your outpatient orthopaedic consultation with Mr Mohit Sethi at Woodlands Hospital Darlington or University Hospital of North Tees. Direct online booking, clinic directions, and consultation FAQs.",
};

export default function BookAppointmentPage() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1 w-full bg-white">
        {/* Top Cinematic Hero Banner */}
        <PageHeroBanner
          pill="Consultations"
          title="Book an Appointment"
          imageSrc="/images/hero/contact_banner.jpg"
          imageAlt="Modern orthopaedic hospital consultation suite"
        />

        {/* Booking Placeholder, Clinic Location & Map, FAQs, and Latest Insights */}
        <BookAppointmentContent />
      </main>

      <SiteFooter />
    </>
  );
}

