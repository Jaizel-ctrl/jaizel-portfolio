import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../data/projects';
import GitHubIcon from '../components/GitHubIcon';
import MagneticText from '../components/MagneticText';
import ProjectPreview from '../components/ProjectPreview';

function getVisibleCount() {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

export default function WorksSection({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [visibleCount, setVisibleCount] = useState(getVisibleCount);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [rubberOffset, setRubberOffset] = useState(0);
  const touchStartX = useRef(null);
  const rubberTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (rubberTimerRef.current) window.clearTimeout(rubberTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onResize = () => {
      setVisibleCount(getVisibleCount());
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.filterCategory === activeFilter);
  }, [activeFilter]);

  const maxIndex = Math.max(0, filteredProjects.length - visibleCount);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setCurrentIndex(0);
  };

  const triggerRubberBand = (direction) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setRubberOffset(direction === 'left' ? 18 : -18);
    if (rubberTimerRef.current) window.clearTimeout(rubberTimerRef.current);
    rubberTimerRef.current = window.setTimeout(() => {
      setRubberOffset(0);
    }, 180);
  };

  const handlePrev = () => {
    if (currentIndex === 0) {
      triggerRubberBand('left');
      return;
    }
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    if (currentIndex >= maxIndex) {
      triggerRubberBand('right');
      return;
    }
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || maxIndex === 0) return;
    const deltaX = touchStartX.current - e.changedTouches[0].clientX;
    if (deltaX > 45) {
      handleNext();
    } else if (deltaX < -45) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  const handleTrackKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      handleNext();
    }
  };

  const totalStops = maxIndex + 1;
  const isCenteredSparse = filteredProjects.length < visibleCount;

  return (
    <section id="works" className="scroll-mt-[72px] pt-8 pb-10 relative reveal-up">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Centered Heading + Category Filter Pills */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-5">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] text-white">
            <MagneticText text="View My Work" radius={80} strength={11} />
          </h2>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full border border-white/[0.08] bg-[#0D140F]/90"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(filter)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#5CE65C] text-[#070B08] shadow-[0_0_20px_-4px_rgba(92,230,92,0.55)]'
                      : 'text-[#A3A3A3] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Carousel Viewport */}
        <div
          className="relative mt-8 sm:mt-10"
          onKeyDown={handleTrackKeyDown}
          aria-roledescription="carousel"
          aria-label="Featured projects"
        >
          {/* Side Desktop Arrows (only on 2xl+ viewports with outer gutter room) */}
          {maxIndex > 0 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                aria-label="Previous projects"
                className="hidden 2xl:flex items-center justify-center absolute -left-14 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/10 bg-[#111813]/95 text-white hover:border-[#5CE65C] hover:text-[#5CE65C] disabled:opacity-30 disabled:pointer-events-none transition-all shadow-lg"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={currentIndex >= maxIndex}
                aria-label="Next projects"
                className="hidden 2xl:flex items-center justify-center absolute -right-14 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/10 bg-[#111813]/95 text-white hover:border-[#5CE65C] hover:text-[#5CE65C] disabled:opacity-30 disabled:pointer-events-none transition-all shadow-lg"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </>
          )}

          <div
            className="-mx-3 overflow-hidden pt-2 pb-1"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className={`flex items-stretch transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isCenteredSparse ? 'justify-center' : ''
              }`}
              style={{
                transform: isCenteredSparse
                  ? `translateX(${rubberOffset}px)`
                  : `translateX(calc(-${(currentIndex * 100) / visibleCount}% + ${rubberOffset}px))`,
              }}
            >
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="px-3 shrink-0"
                  style={{ width: `${100 / visibleCount}%` }}
                >
                  <article
                    onClick={() => onSelectProject(project)}
                    className="group relative h-full flex flex-col rounded-[22px] bg-[#111813] p-3.5 border border-white/[0.06] cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:border-[#5CE65C]/70 hover:shadow-[0_20px_44px_-16px_rgba(92,230,92,0.32)] focus-within:border-[#5CE65C]/70 focus-within:shadow-[0_20px_44px_-16px_rgba(92,230,92,0.28)]"
                  >
                    {/* Top Visual Preview Box (h-36, rounded-2xl) */}
                    <div className="relative h-36 w-full rounded-2xl overflow-hidden border border-white/[0.06] bg-[#080D09]">
                      {project.imageSrc ? (
                        <img
                          src={project.imageSrc}
                          alt={`${project.title} screenshot`}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                      ) : (
                        <ProjectPreview number={project.number} />
                      )}

                      {/* Hover / Focus Action Badge */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject(project);
                        }}
                        aria-label={`Open case study for ${project.title}`}
                        className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#5CE65C] text-[#070B08] flex items-center justify-center shadow-[0_8px_22px_rgba(92,230,92,0.5)] opacity-0 scale-90 translate-y-1 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:scale-100 group-focus-within:translate-y-0 focus-visible:opacity-100 focus-visible:scale-100 focus-visible:translate-y-0 transition-all duration-300"
                      >
                        <ArrowUpRight className="w-5 h-5 stroke-[2.4]" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Large Lime-Green Index Number (+ Optional Subtle GitHub Link for AmbagPay) */}
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <span className="text-3xl sm:text-[34px] font-extrabold tracking-tight text-[#5CE65C] leading-none">
                        {project.number}
                      </span>

                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-medium text-[#A3A3A3]/80 uppercase tracking-wider">
                          {project.filterCategory}
                        </span>
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`View ${project.title} GitHub repository`}
                            title="View GitHub Repository"
                            className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-white/10 bg-[#0B110D] text-[#A3A3A3] hover:text-[#5CE65C] hover:border-[#5CE65C]/60 transition-colors"
                          >
                            <GitHubIcon className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Crisp White Project Title */}
                    <h3 className="mt-3 text-[18px] sm:text-[20px] font-bold text-white leading-snug tracking-[-0.015em] group-hover:text-[#5CE65C] transition-colors">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject(project);
                        }}
                        className="text-left focus-visible:outline-none"
                      >
                        {project.title}
                      </button>
                    </h3>

                    {/* Concise 2-Line Description */}
                    <p className="mt-2 text-sm text-[#A3A3A3] leading-relaxed line-clamp-2">
                      {project.shortDescription}
                    </p>

                    {/* Subtle Tech Stack Pills */}
                    <div className="mt-auto pt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full border border-white/[0.08] bg-[#0B110D] text-[11px] font-medium text-[#A3A3A3]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Centered Arrows + Pagination Indicator Dots Below */}
          {maxIndex > 0 && (
            <div className="mt-4 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-disabled={currentIndex === 0}
                aria-label="Previous projects"
                className={`w-10 h-10 rounded-full border border-white/10 bg-[#111813] text-white flex items-center justify-center transition-colors ${
                  currentIndex === 0
                    ? 'opacity-40 hover:border-white/25'
                    : 'hover:border-[#5CE65C] hover:text-[#5CE65C]'
                }`}
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Carousel pages">
                {Array.from({ length: totalStops }).map((_, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show projects starting at slide ${idx + 1}`}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-7 bg-[#5CE65C] shadow-[0_0_12px_rgba(92,230,92,0.7)]'
                          : 'w-2.5 bg-white/20 hover:bg-white/40'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-disabled={currentIndex >= maxIndex}
                aria-label="Next projects"
                className={`w-10 h-10 rounded-full border border-white/10 bg-[#111813] text-white flex items-center justify-center transition-colors ${
                  currentIndex >= maxIndex
                    ? 'opacity-40 hover:border-white/25'
                    : 'hover:border-[#5CE65C] hover:text-[#5CE65C]'
                }`}
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
