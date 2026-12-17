import React from 'react';
import { LayoutTemplate, Server, Wrench } from 'lucide-react';
import MagneticText from '../components/MagneticText';
import TechSkillIcon from '../components/TechSkillIcon';
import { SKILL_CATEGORIES } from '../data/skillsAndServices';

const CATEGORY_ICON_MAP = {
  layout: LayoutTemplate,
  server: Server,
  wrench: Wrench,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-[72px] pt-8 pb-10 relative reveal-up">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Centered Heading + Subtitle */}
        <div className="text-center max-w-xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] text-white">
            <MagneticText text="My" radius={80} strength={11} />{' '}
            <span className="text-[#5CE65C]">
              <MagneticText text="Skills" radius={80} strength={11} />
            </span>
          </h2>
          <p className="text-sm sm:text-[15px] text-[#A3A3A3] leading-relaxed">
            Technologies and tools I have practiced and applied across academic, personal, and hackathon projects.
          </p>
        </div>

        {/* Centered Vertical Stack of 3 Horizontal Category Cards */}
        <div className="mt-5 max-w-[760px] mx-auto space-y-3">
          {SKILL_CATEGORIES.map((category) => {
            const CategoryIcon = CATEGORY_ICON_MAP[category.iconName] || LayoutTemplate;

            return (
              <div
                key={category.id}
                className="group rounded-[20px] bg-[#0F1611] p-4 border border-white/[0.06] hover:border-[#5CE65C]/60 hover:shadow-[0_18px_40px_-18px_rgba(92,230,92,0.28)] transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  {/* Left Column (~36–38% width): Lime-Green Icon + Bold White Category Name */}
                  <div className="md:w-[36%] shrink-0 flex items-center gap-3.5">
                    <CategoryIcon
                      className="w-6 h-6 text-[#5CE65C] shrink-0"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <h3 className="text-[22px] sm:text-[24px] font-bold tracking-[-0.015em] text-white leading-tight">
                      {category.title}
                    </h3>
                  </div>

                  {/* Right Column (~64% width): Multi-Row Grid of Tech Skill Items */}
                  <ul className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-3.5">
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-center gap-2 min-w-0"
                      >
                        <TechSkillIcon icon={skill.icon} />
                        <span className="text-[14px] sm:text-[15px] font-medium text-white whitespace-nowrap">
                          {skill.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
