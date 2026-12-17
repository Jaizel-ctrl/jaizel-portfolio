import React, { useEffect, useState } from 'react';
import CertificateModal from './components/CertificateModal';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ProjectCaseStudyModal from './components/ProjectCaseStudyModal';
import ResumeModal from './components/ResumeModal';
import SpotlightReveal from './components/SpotlightReveal';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import WorksSection from './sections/WorksSection';
import WhatIBuildSection from './sections/WhatIBuildSection';
import SkillsSection from './sections/SkillsSection';
import CertificatesSection from './sections/CertificatesSection';
import ContactSection from './sections/ContactSection';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      const aboutEl = document.getElementById('about');
      const worksEl = document.getElementById('works');
      const skillsEl = document.getElementById('skills');
      const certificatesEl = document.getElementById('certificates');
      const triggerY = window.scrollY + window.innerHeight * 0.45;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

      if (certificatesEl && (triggerY >= certificatesEl.offsetTop || nearBottom)) {
        setActiveSection('certificates');
      } else if (skillsEl && triggerY >= skillsEl.offsetTop) {
        setActiveSection('skills');
      } else if (worksEl && triggerY >= worksEl.offsetTop) {
        setActiveSection('works');
      } else if (aboutEl && triggerY >= aboutEl.offsetTop) {
        setActiveSection('about');
      } else {
        setActiveSection('home');
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal-up');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#070B08] text-white relative overflow-x-hidden">
      {/* Soft Radial Emerald-Green Ambient Spotlights */}
      <div
        className="spotlight-top-left pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      />
      <div
        className="spotlight-center-right pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      />

      {/* Glowing Custom Cursor Follower & Spotlight Reveal Blueprint Layer */}
      <SpotlightReveal />
      <CustomCursor />

      {/* Top Navigation Bar */}
      <Navbar activeSection={activeSection} />

      {/* Main Content: Stage the focus when any modal is open */}
      <div className={`stage-focus-target ${resumeOpen || selectedProject || selectedCertificate ? 'stage-focus-dimmed' : ''}`}>
        <main className="relative z-10">
          <HeroSection />
          <AboutSection onOpenResume={() => setResumeOpen(true)} />
          <WorksSection onSelectProject={setSelectedProject} />
          <WhatIBuildSection />
          <SkillsSection />
          <CertificatesSection onSelectCertificate={setSelectedCertificate} />
          <ContactSection />
        </main>

        {/* Minimalist Footer */}
        <Footer />
      </div>

      {/* Honest Resume Overview Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Project Case Study Modal */}
      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Certificate Verification / Lightbox Modal */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </div>
  );
}
