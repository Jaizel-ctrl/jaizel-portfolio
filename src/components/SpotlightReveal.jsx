import React from 'react';

/**
 * Hidden technical blueprint layer revealed underneath the dark background
 * by the cursor's radial flashlight mask (--spot-x, --spot-y).
 */
export default function SpotlightReveal() {
  return (
    <div
      className="spotlight-reveal-layer pointer-events-none fixed inset-0 z-[1] opacity-0 transition-opacity duration-300"
      aria-hidden="true"
    >
      {/* Fine emerald engineering grid */}
      <div className="absolute inset-0 spotlight-blueprint-grid" />

      {/* Subtle CpE / Developer schematic annotations revealed by the flashlight */}
      <div className="absolute inset-0 max-w-7xl mx-auto px-6 py-24 flex flex-col justify-between text-[10px] font-mono tracking-[0.18em] text-[#5CE65C]/45 select-none">
        <div className="flex justify-between items-start">
          <span>SYS.ARCH // JAIZEL.DEV</span>
          <span className="hidden sm:inline">14.58° N · 121.17° E // ANTIPOLO_PH</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="hidden md:inline">[01] FRONTEND · REACT · CANVAS</span>
          <span className="hidden md:inline">SIGNAL: 0x5CE65C // ACTIVE</span>
        </div>

        <div className="flex justify-between items-end">
          <span>MODE: BLUEPRINT_REVEAL</span>
          <span className="hidden sm:inline">URS_CPE // FULL_STACK_BUILD</span>
        </div>
      </div>
    </div>
  );
}
