import { HeroSection } from "@/components/sections/hero-section";
import { ServicesPreview } from "@/components/sections/services-preview";
import { ProjectsPreview } from "@/components/sections/projects-preview";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { AboutPreview } from "@/components/sections/about-preview";
import { CTASection } from "@/components/sections/cta-section";
import { WhyUsSection } from "@/components/sections/why-us-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <WhyUsSection />
      <ProjectsPreview />
      <AboutPreview />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}