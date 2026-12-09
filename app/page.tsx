import type { Metadata } from "next";
import AboutSection from "./components/home/AboutSection";
import Banner from "./components/home/Banner";
import ContactCtaSection from "./components/home/ContactCtaSection";
import ListingPropertiesSection from "./components/home/ListingPropertiesSection";
import PropertyValuesSection from "./components/home/PropertyValuesSection";
import WhyChooseUsSection from "./components/home/WhyChooseUsSection";
import CategoriesSection from "./components/home/CategoriesSection";
import ExploreCitesSection from "./components/home/ExploreCitesSection";
import TeamSection from "./components/home/TeamSection";
import HomeBlogSection from "./components/home/HomeBlogSection";
import TestimonialsSection from "./components/home/TestimonialsSection";
import {
  categories,
  contactCtaContent,
  contactMarqueeItems,
  blogArticles,
  exploreProperty,
  homeHeroSlides,
  properties,
  propertyFilters,
  testimonials,
  teamMembers,
  whyChooseUsItems,
} from "./strings";

export const metadata: Metadata = {
  title: "Home",
  description: "Find a place for what comes next with PPS Group of Reality.",
};

export default function Home() {
  return (
    <main>
      <Banner
        sliderId="homeHeroSlider"
        slides={homeHeroSlides}
        actionLabel="Explore our services"
        actionHref="/services"
      />
      <CategoriesSection categories={categories} />
      <AboutSection />
      <WhyChooseUsSection items={whyChooseUsItems} />
      <ListingPropertiesSection filters={propertyFilters} properties={properties} />
     
      <PropertyValuesSection />
      <TeamSection members={teamMembers} />
       <ExploreCitesSection property={exploreProperty} />
      <TestimonialsSection testimonials={testimonials} />
      <ContactCtaSection marqueeItems={contactMarqueeItems} content={contactCtaContent} />
      <HomeBlogSection articles={blogArticles} />
    </main>
  );
}
