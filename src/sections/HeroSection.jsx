import React, { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';

const TYPED_ROLES = [
  'Web Applications',
  'Digital Solutions',
  'Full-Stack Systems',
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(TYPED_ROLES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const current = TYPED_ROLES[roleIndex];
    let delay = isDeleting ? 48 : 88;

    if (!isDeleting && charIndex === current.length) {
      delay = 1900;
    } else if (isDeleting && charIndex === 0) {
      delay = 360;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < current.length) {
          setCharIndex((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else if (charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else {
        setIsDeleting(false);
        setRoleIndex((r) => (r + 1) % TYPED_ROLES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex, reducedMotion]);

  const displayedRole = reducedMotion
    ? TYPED_ROLES[0]
    : TYPED_ROLES[roleIndex].slice(0, charIndex);

  const handleExploreClick = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative scroll-mt-[72px] pt-20 pb-8 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Ambient Blurred Green Glow Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 top-10 left-1/4 w-[420px] h-[420px] bg-[#38A845]/20 blur-[120px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 top-24 -right-24 w-[360px] h-[360px] bg-[#38A845]/20 blur-[120px] rounded-full"
      />

      <div className="relative z-10 w-full max-w-3xl mx-auto px-4 text-center flex flex-col items-center">
        {/* Top Eyebrow */}
        <p className="animate-fadeUp mb-2 text-sm sm:text-base font-medium text-white">
          Hi! I&apos;m Jaizel Benedicto
        </p>

        {/* 2-Line Centered Headline */}
        <h1
          style={{ animationDelay: '90ms' }}
          className="animate-fadeUp mb-2.5 text-center mx-auto font-bold text-[26px] sm:text-5xl lg:text-[54px] leading-tight tracking-tight text-white"
        >
          <span className="block">Designing &amp; Building</span>
          <span className="block mt-1 text-[#5CE65C] min-h-[1.25em] sm:whitespace-nowrap">
            <span>{displayedRole}</span>
            <span
              className="inline-block ml-0.5 font-normal text-[#5CE65C] animate-blinkCursor"
              aria-hidden="true"
            >
              |
            </span>
          </span>
        </h1>

        {/* Short Subtitle */}
        <p
          style={{ animationDelay: '180ms' }}
          className="animate-fadeUp mb-5 max-w-xl mx-auto text-sm sm:text-base text-[#A3A3A3] leading-relaxed"
        >
          I build functional, thoughtful websites and digital solutions while growing my craft in web development.
        </p>

        {/* 3-Layer Tilted Centerpiece Card */}
        <div className="animate-cardStackIn relative mt-6 flex items-center justify-center">
          {/* Subtle Ambient Glow Behind Hero Card */}
          <div
            className="spotlight-hero-card pointer-events-none absolute -inset-24 rounded-full"
            aria-hidden="true"
          />

          <div className="relative w-[260px] sm:w-[285px] h-[300px] sm:h-[325px] mx-auto overflow-visible">
            {/* Layer 1: Back-Left Dark Olive-Green Card */}
            <div
              aria-hidden="true"
              className="animate-fanBack absolute inset-0 rounded-[26px] bg-[#223826]/85 shadow-2xl"
            />

            {/* Layer 2: Middle Crisp White Tilted Card */}
            <div
              aria-hidden="true"
              className="animate-fanMid absolute inset-0 rounded-[26px] bg-[#F3F6F3] shadow-xl"
            />

            {/* Layer 3: Front Vibrant Mint-to-Lime Green Tilted Card (overflow-visible) */}
            <div className="animate-fanFront absolute inset-0 rounded-[26px] bg-gradient-to-tr from-[#46D154] via-[#76E87A] to-[#BAF7B7] shadow-2xl overflow-visible flex flex-col justify-end">
              {/* Pop-Out Cutout Portrait */}
              <img
                src="/jaizel.png"
                alt="Jaizel Benedicto"
                className="animate-portraitSlideUp w-[92%] max-w-[265px] h-auto object-contain mx-auto -mt-10 relative z-10"
              />

              {/* Smooth Bottom Lime-Green Gradient Fade Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 rounded-b-[26px] bg-gradient-to-t from-[#54DB60] via-[#54DB60]/90 to-transparent z-20"
              />
            </div>

            {/* Rotating Circular Scroll Badge */}
            <button
              type="button"
              onClick={handleExploreClick}
              aria-label="Let's explore more — scroll down to About Me section"
              className="animate-badgePopIn group absolute -bottom-4 -right-4 z-30 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#182B1B]/75 backdrop-blur-md border border-white/15 shadow-[0_14px_35px_rgba(0,0,0,0.7)] flex items-center justify-center hover:scale-105 transition-transform"
            >
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full animate-[spin_14s_linear_infinite]"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="explore-more-ring"
                    d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                  />
                </defs>
                <text
                  fill="#FFFFFF"
                  fontSize="8.2"
                  fontWeight="600"
                  letterSpacing="1.5"
                  className="uppercase"
                >
                  <textPath href="#explore-more-ring" startOffset="0%" textLength="256">
                    • LET&apos;S EXPLORE MORE • LET&apos;S EXPLORE MORE
                  </textPath>
                </text>
              </svg>

              <span className="absolute w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#070B08] flex items-center justify-center group-hover:bg-[#5CE65C] transition-colors">
                <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
