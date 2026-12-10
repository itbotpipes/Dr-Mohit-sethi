import type { Metadata, Viewport } from "next";
import { Manrope, Newsreader } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  themeColor: "#0A3562",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Mr Mohit Sethi | Consultant Orthopaedic Surgeon | Foot & Ankle Specialist",
  description:
    "Consultant foot and ankle surgeon in Darlington and Teesside. Bunions, sports injuries and big toe arthritis. NHS, self-pay and insured patients.",
  keywords: [
    "Mr Mohit Sethi",
    "Consultant Orthopaedic Surgeon",
    "Foot & Ankle Surgery",
    "Woodlands Hospital Darlington",
    "North Tees and Hartlepool NHS",
    "Bunion Correction",
    "Sports Injuries",
    "Big Toe Joint Replacement",
    "Arthritis Treatment",
  ],
  authors: [{ name: "Mr Mohit Sethi" }],
  creator: "Mr Mohit Sethi",
  publisher: "Mr Mohit Sethi",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Mr Mohit Sethi — Consultant Orthopaedic Surgeon",
    description:
      "Consultant foot and ankle surgeon in Darlington and Teesside. Bunions, sports injuries and big toe arthritis. NHS, self-pay and insured patients.",
    type: "website",
    locale: "en_GB",
    siteName: "Mr Mohit Sethi Portfolio",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${manrope.variable} ${newsreader.variable} scroll-smooth`}>
      <body className="font-sans text-[#0A3562] bg-[#FFFFFF] antialiased selection:bg-[#0A3562] selection:text-white min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
