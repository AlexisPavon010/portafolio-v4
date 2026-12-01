import { PageTransition } from "@/components/page-transition";
import { Hero } from "@/components/hero";
import {
  ArchitectureSection,
  ContactSection,
  FormationSection,
  ProfileSection,
  ProjectsSection,
  TimelineSection,
} from "@/components/home-sections";

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <ProfileSection />
      <ProjectsSection />
      <ArchitectureSection />
      <TimelineSection />
      <FormationSection />
      <ContactSection />
    </PageTransition>
  );
}
