import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import ServicesSection from '@/components/ServicesSection';
import TechStackSection from '@/components/TechStackSection';
import StatisticsSection from '@/components/StatisticsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

import ThemeSwitcher from '@/components/ThemeSwitcher';

export default function Home() {
  return (
    <>
      <Navbar />
      
      <main className="flex min-h-screen flex-col bg-background">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ServicesSection />
        <TechStackSection />
        <StatisticsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer />
      <ThemeSwitcher />
    </>
  );
}
