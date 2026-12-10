import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';

const CURRENTLY_LEARNING = [
  'JavaScript Fundamentals',
  'React.js',
  'Backend Development',
  'Database Management',
  'Debugging & Problem-Solving',
  'Full-Stack Web Apps',
];

export default function AboutSection({ onOpenResume }) {
  return (
    <section id="about" className="scroll-mt-[72px] pt-8 pb-10 relative reveal-up">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column (~60% width): Large Editorial Statement + Currently Learning Pills */}
          <div className="lg:col-span-7 space-y-8">
            <h2 className="text-[28px] sm:text-[32px] lg:text-[34px] font-semibold leading-[1.35] tracking-[-0.02em] text-white">
              About Me: Computer Engineering student at URS Antipolo who enjoys{' '}
              <span className="text-[#5CE65C]">web design and development</span>,
              passionate about building{' '}
              <span className="text-[#5CE65C]">functional applications</span>,
              continuously learning, and seeking an{' '}
              <span className="text-[#5CE65C]">internship opportunity</span>.
            </h2>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.14em] text-[#A3A3A3] font-medium">
                Currently Learning
              </p>
              <div className="flex flex-wrap gap-2.5">
                {CURRENTLY_LEARNING.map((item) => (
                  <span
                    key={item}
                    className="px-3.5 py-1.5 rounded-full border border-white/10 bg-[#0E1510]/80 text-xs sm:text-sm text-[#A3A3A3] hover:border-[#5CE65C]/40 hover:text-white transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (~35% width): Compact Action Block */}
          <div className="lg:col-span-4 lg:col-start-9 space-y-6">
            <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
              If you have an internship opportunity or project in mind, check out my work and contact me to collaborate.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  const target = document.getElementById('contact');
                  if (!target) {
                    e.preventDefault();
                    onOpenResume();
                  }
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#5CE65C] hover:bg-[#4ADE80] text-[#070B08] font-bold text-sm px-6 py-3 transition-all shadow-[0_0_24px_-6px_rgba(92,230,92,0.55)]"
              >
                <span>Contact me</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-transparent hover:border-[#5CE65C]/60 hover:text-[#5CE65C] text-white font-medium text-sm px-5 py-3 transition-colors"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Resume Overview</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
