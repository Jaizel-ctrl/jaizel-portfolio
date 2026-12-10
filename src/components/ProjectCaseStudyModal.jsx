import React, { useEffect } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Info,
  Layers,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import GitHubIcon from './GitHubIcon';
import ProjectPreview from './ProjectPreview';

export default function ProjectCaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] border border-white/10 bg-[#0D140F] shadow-[0_32px_80px_-16px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-4 bg-[#0D140F]/95 backdrop-blur-md border-b border-white/[0.08]">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-extrabold text-[#5CE65C] tracking-tight">
                {project.number}
              </span>
              <span className="text-white/25" aria-hidden="true">
                /
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-[#5CE65C]/25 bg-[#5CE65C]/10 text-[11px] font-medium text-[#5CE65C]">
                {project.categoryLabel}
              </span>
            </div>
            <h2
              id="case-study-modal-title"
              className="text-lg sm:text-2xl font-bold text-white leading-snug tracking-tight"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-[#5CE65C]/40 text-[#A3A3A3] hover:text-white transition-colors"
            aria-label="Close case study modal"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Tailored Schematic Preview or Actual Screenshot */}
          <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/[0.08] bg-[#070B08]">
            {project.imageSrc ? (
              <img
                src={project.imageSrc}
                alt={`${project.title} screenshot`}
                className="w-full h-full object-contain"
              />
            ) : (
              <ProjectPreview number={project.number} />
            )}
          </div>

          {/* Project Overview */}
          <section className="space-y-2">
            <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#5CE65C]">
              Project Overview
            </h3>
            <p className="text-sm sm:text-[15px] text-[#D4D4D4] leading-relaxed">
              {project.overview}
            </p>
          </section>

          {/* Problem / Purpose */}
          <section className="space-y-2">
            <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#5CE65C]">
              Problem / Purpose
            </h3>
            <p className="text-sm sm:text-[15px] text-[#A3A3A3] leading-relaxed">
              {project.problemPurpose}
            </p>
          </section>

          {/* Key Features */}
          <section className="space-y-3">
            <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#5CE65C]">
              Key Features
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 p-3 rounded-xl border border-white/[0.06] bg-[#111813] text-xs sm:text-sm text-[#D4D4D4] leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#5CE65C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* My Contribution (AmbagPay) */}
          {project.contribution && (
            <section className="p-4 rounded-2xl border border-[#5CE65C]/25 bg-[#5CE65C]/[0.07] flex items-center gap-3">
              <UserCheck
                className="w-4 h-4 text-[#5CE65C] shrink-0"
                aria-hidden="true"
              />
              <div className="text-xs sm:text-sm">
                <span className="font-semibold text-white">My Contribution: </span>
                <span className="text-[#D4D4D4]">{project.contribution}</span>
              </div>
            </section>
          )}

          {/* Technologies Used */}
          <section className="space-y-2.5">
            <h3 className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#5CE65C]">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Technologies Used</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-full border border-white/10 bg-[#111813] text-xs font-medium text-white/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Project Status / Availability */}
          <section className="pt-2 border-t border-white/[0.08] space-y-4">
            <div className="p-4 rounded-2xl border border-white/[0.08] bg-[#070B08] flex items-start gap-3">
              {project.githubUrl ? (
                <ShieldCheck
                  className="w-4 h-4 text-[#5CE65C] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : (
                <Info
                  className="w-4 h-4 text-[#A3A3A3] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#A3A3A3]">
                  Project Status / Availability
                </p>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  {project.statusLabel}
                </p>
              </div>
            </div>

            {project.githubUrl && (
              <div className="flex flex-wrap items-center justify-end gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#5CE65C] hover:bg-[#4ADE80] text-[#070B08] font-bold text-sm px-6 py-3 transition-all shadow-[0_0_24px_-6px_rgba(92,230,92,0.55)]"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>View GitHub Repository</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
