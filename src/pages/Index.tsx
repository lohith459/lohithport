import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import CubeLinesBackground from "@/components/CubeLinesBackground";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      {/* Lightweight animated background */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <CubeLinesBackground />
        <div className="absolute inset-0 bg-background/68" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </div>
    </div>
  );
};

export default Index;
