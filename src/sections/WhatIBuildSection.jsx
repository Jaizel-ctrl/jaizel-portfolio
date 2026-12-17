import React, { useState } from 'react';
import { ChevronDown, Code2, Cpu, Database, Sparkles } from 'lucide-react';
import MagneticText from '../components/MagneticText';
import { WHAT_I_BUILD_ITEMS } from '../data/skillsAndServices';

const ICON_MAP = {
  code: Code2,
  database: Database,
  cpu: Cpu,
  sparkles: Sparkles,
};

export default function WhatIBuildSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="what-i-build" className="scroll-mt-[72px] pt-8 pb-10 relative reveal-up">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Centered Heading */}
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] text-white">
            <MagneticText text="What I" radius={80} strength={11} />{' '}
            <span className="text-[#5CE65C]">
              <MagneticText text="Build" radius={80} strength={11} />
            </span>
          </h2>
        </div>

        {/* Centered Single-Column Accordion */}
        <div className="mt-12 sm:mt-14 max-w-[720px] mx-auto">
          {WHAT_I_BUILD_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const Icon = ICON_MAP[item.iconName] || Code2;
            const panelId = `what-i-build-panel-${item.id}`;
            const headerId = `what-i-build-header-${item.id}`;

            return (
              <div
                key={item.id}
                className="border-b border-white/[0.12]"
              >
                <h3>
                  <button
                    id={headerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(index)}
                    className="group w-full py-6 sm:py-7 flex items-center justify-between gap-4 text-left transition-colors"
                  >
                    <span className="flex items-center gap-4 sm:gap-5 min-w-0">
                      <Icon
                        className="w-6 h-6 text-[#5CE65C] shrink-0 transition-transform duration-300 group-hover:scale-105"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                      <span className="text-[20px] sm:text-[24px] font-bold tracking-[-0.015em] text-white group-hover:text-[#5CE65C] transition-colors">
                        {item.title}
                      </span>
                    </span>

                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? 'rotate-180 text-[#5CE65C]'
                          : 'rotate-0 text-[#A3A3A3] group-hover:text-white'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {/* Smooth Height Accordion Panel */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={headerId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-7 sm:pl-11 space-y-5">
                      <p className="text-sm sm:text-[15px] text-[#A3A3A3] leading-relaxed">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-2.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center rounded-full border border-white/25 px-[14px] py-[6px] text-xs sm:text-[13px] font-medium text-white transition-all duration-200 hover:border-[#5CE65C] hover:shadow-[0_0_16px_-4px_rgba(92,230,92,0.55)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
