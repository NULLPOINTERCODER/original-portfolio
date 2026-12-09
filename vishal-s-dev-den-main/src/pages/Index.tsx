import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import AchievementsSection from "@/components/AchievementsSection";
import CertificationsSection from "@/components/CertificationsSection";
import CodolioActivitySection from "@/components/CodolioActivitySection";
import GitHubSection from "@/components/GitHubSection";
import CodolioAwardsSection from "@/components/CodolioAwardsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import AnimatedBackground from "@/components/AnimatedBackground";
import PortfolioAIChatbot from "@/components/PortfolioAIChatbot";

const Index = () => {
  return (
    <main className="min-h-screen relative overflow-hidden bg-transparent">
      <AnimatedBackground />
      <div className="relative z-10 text-foreground overflow-x-hidden">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <AchievementsSection />
        <CertificationsSection />
        <CodolioActivitySection />
        <GitHubSection />
        <CodolioAwardsSection />
        <ExperienceSection />
        <ContactSection />
        <Footer />
        <PortfolioAIChatbot />
      </div>
    </main>
  );
};

export default Index;
