import { Hero } from "@/components/Hero";
import { HighlightsSection } from "@/components/HighlightsSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HighlightsSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <ContactSection />
    </>
  );
}
