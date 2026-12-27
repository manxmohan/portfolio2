import { useEffect, useState } from 'react';
import AmbientBackdrop from './components/AmbientBackdrop';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ProjectCaseStudyModal from './components/ProjectCaseStudyModal';
import EducationSection from './components/EducationSection';
import JourneySection from './components/JourneySection';
import TerminalSection from './components/TerminalSection';
import GitHubSection from './components/GitHubSection';
import ContactFooter from './components/ContactFooter';

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setActiveProject(null);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#090506] text-[#f5efe6] selection:bg-[#9e2034] selection:text-[#f5efe6]">
      <AmbientBackdrop />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenProject={(proj) => setActiveProject(proj)}
      />
      <ProjectCaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
      <main className="relative z-10">
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={(proj) => setActiveProject(proj)} />
        <EducationSection />
        <JourneySection />
        <TerminalSection />
        <GitHubSection />
        <ContactFooter />
      </main>
    </div>
  );
}
