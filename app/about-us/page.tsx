import type { Metadata } from "next";
import Link from "next/link";
import AboutSection from "../components/about/AboutSection";
import TeamSection from "../components/home/TeamSection";
import ContactCtaSection from "../components/home/ContactCtaSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import {
  contactCtaContent,
  contactMarqueeItems,
  teamMembers,
  testimonials,
} from "../strings";
import PropertyValuesSection from "../components/home/PropertyValuesSection";

export const metadata: Metadata = {
  title: "About PPS Group of Realty",
  description:
    "Discover PPS Group of Realty's 25+ years of real estate experience, trusted property services, and customer-first approach in Noida.",
  keywords: [
    "PPS Group of Realty",
    "about real estate company Noida",
    "trusted property consultant Noida",
  ],
  openGraph: {
    title: "About PPS Group of Realty",
    description:
      "Trusted real estate guidance, verified properties, and 25+ years of experience in Noida.",
    type: "website",
  },
};

export default function AboutUsPage() {
  return (
    <main>
      <div
        className="breadcumb-wrapper"
        style={{ backgroundImage: "url('/assets/img/bg/breadcrumb-bg.jpg')" }}
      >
        <div className="container">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">About Us</h1>
            <ul className="breadcumb-menu">
              <li><Link href="/">Home</Link></li>
              <li>About Us</li>
            </ul>
          </div>
        </div>
      </div>
      <AboutSection />
      <PropertyValuesSection />
      <TeamSection members={teamMembers} />
      <TestimonialsSection testimonials={testimonials} />
      <ContactCtaSection marqueeItems={contactMarqueeItems} content={contactCtaContent} />
     
    </main>
  );
}