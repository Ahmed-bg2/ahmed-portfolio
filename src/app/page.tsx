import { AboutSection } from "@/components/sections/about-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ScrollShowcaseStage } from "@/components/ui/scroll-showcase-stage";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ScrollShowcaseStage />
      <ProjectsSection />
      <ExperienceSection />
      <AboutSection />
      <SkillsSection />
      <CertificationsSection />
      <ContactSection />
    </main>
  );
}
