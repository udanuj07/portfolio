import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ProblemSolving from "@/components/ProblemSolving";
import Certifications from "@/components/Certifications";
import JourneyTimeline from "@/components/JourneyTimeline";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full flex flex-col">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ProblemSolving />
        <Certifications />
        <JourneyTimeline />
        <ContactSection />
      </main>
    </>
  );
}
