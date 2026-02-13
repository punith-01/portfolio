import { Suspense } from 'react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { SkillsSection } from '../sections/SkillsSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { EducationSection } from '../sections/EducationSection';
import { AchievementsSection } from '../sections/AchievementsSection';
import { ContactSection } from '../sections/ContactSection';

export default function Home() {
  // Initialize smooth scrolling
  useSmoothScroll();

  return (
    <div className="bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* Hero Section */}
      <Suspense fallback={<div className="h-screen bg-[#0a0a0a]" />}>
        <HeroSection />
      </Suspense>

      {/* About Section */}
      <AboutSection />

      {/* Skills Section */}
      <SkillsSection />

      {/* Projects Section */}
      <ProjectsSection />

      {/* Education Section */}
      <EducationSection />

      {/* Achievements Section */}
      <AchievementsSection />

      {/* Contact Section */}
      <ContactSection />
    </div>
  );
}
