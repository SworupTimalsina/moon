import { HeroSection } from "@/components/sections/hero-section";
import { ServicesPreview } from "@/components/sections/services-preview";
import { CaseStudyPreview } from "@/components/sections/case-study-preview";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { AboutPreview } from "@/components/sections/about-preview";
import { CTASection } from "@/components/sections/cta-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <CaseStudyPreview />
      <TestimonialsSection />
      <AboutPreview />
      <CTASection />
    </>
  );
}