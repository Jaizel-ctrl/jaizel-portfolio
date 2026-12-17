import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import MagneticText from '../components/MagneticText';
import SplitFlapText from '../components/SplitFlapText';

const TYPED_ROLES = [
  'Web Applications',
  'Digital Solutions',
  'Full-Stack Systems',
];

const HERO_NAME = 'Jaizel';

export default function HeroSection() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [explodeProgress, setExplodeProgress] = useState(0);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });
  const cardStackRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Exploded View: scroll separates the 3-layer hero card into labelled layers, then snaps back at top
  useEffect(() => {
    if (reducedMotion) {
      setExplodeProgress(0);
      return undefined;
    }

    let rafId = null;

    const updateScroll = () => {
      const y = window.scrollY;
      const raw = (y - 30) / 260;
      const clamped = Math.max(0, Math.min(1, raw));
      setExplodeProgress(clamped);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const handleExploreClick = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleCardPointerMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({
      rx: -ny * 14,
      ry: nx * 16,
    });
  };

  const handleCardPointerLeave = () => {
    setCardTilt({ rx: 0, ry: 0 });
  };

  const p = explodeProgress;
  const isExploded = p > 0.12;

  return (
    <section
      id="home"
      className="relative scroll-mt-[72px] pt-20 pb-10 flex flex-col items-center justify-center overflow-hidden"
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
        {/* Top Eyebrow with subtle Magnetic Type */}
        <p className="animate-fadeUp mb-2 text-sm sm:text-base font-medium text-white">
          <MagneticText text="Hi! I'm Jaizel Benedicto" radius={65} strength={8} />
        </p>

        {/* 2-Line Centered Headline: Magnetic Type + Split-Flap Departure Board */}
        <h1
          style={{ animationDelay: '90ms' }}
          className="animate-fadeUp mb-2.5 text-center mx-auto font-bold text-[26px] sm:text-[42px] lg:text-[48px] leading-tight tracking-tight text-white"
        >
          <span className="block">
            <MagneticText text="Designing & Building" radius={90} strength={13} />
          </span>
          <span className="block mt-2 min-h-[1.35em]">
            <SplitFlapText
              words={TYPED_ROLES}
              intervalMs={3200}
              className="text-[22px] sm:text-[34px] lg:text-[40px]"
            />
          </span>
        </h1>

        {/* Short Subtitle */}
        <p
          style={{ animationDelay: '180ms' }}
          className="animate-fadeUp mb-5 max-w-xl mx-auto text-sm sm:text-base text-[#A3A3A3] leading-relaxed"
        >
          I build functional, thoughtful websites and digital solutions while growing my craft in web development.
        </p>

        {/* 3-Layer Tilted Centerpiece Card (Exploded View on Scroll + Kinetic "Jaizel" Typography) */}
        <div
          ref={cardStackRef}
          className="animate-cardStackIn relative mt-8 mb-4 flex flex-col items-center justify-center"
        >
          {/* Subtle Ambient Glow Behind Hero Card */}
          <div
            className="spotlight-hero-card pointer-events-none absolute -inset-24 rounded-full"
            aria-hidden="true"
          />

          <div className="relative w-[260px] sm:w-[285px] h-[300px] sm:h-[325px] mx-auto overflow-visible">
            {/* Layer 1: Back-Left Dark Olive-Green Card (Explodes Left on Scroll) */}
            <div
              aria-hidden="true"
              className="animate-fanBack absolute inset-0 rounded-[26px] bg-[#223826]/90 border border-[#5CE65C]/20 shadow-2xl transition-transform duration-150 ease-out"
              style={
                p > 0
                  ? {
                      transform: `translate3d(${(-48 * p).toFixed(1)}px, ${(-14 * p).toFixed(1)}px, 0) rotate(${(-2 - 7 * p).toFixed(2)}deg)`,
                    }
                  : undefined
              }
            >
              {/* Exploded View Callout 01 */}
              <div
                className="hidden sm:flex items-center gap-2 absolute -left-36 top-6 transition-opacity duration-200 pointer-events-none"
                style={{ opacity: Math.min(1, p * 1.4) }}
              >
                <div className="rounded-xl border border-[#5CE65C]/35 bg-[#0B120D]/95 px-2.5 py-1.5 text-right shadow-lg backdrop-blur-md">
                  <span className="block font-mono text-[9px] tracking-widest text-[#5CE65C]">
                    01 / ARCHITECTURE
                  </span>
                  <span className="block text-[11px] font-medium text-white/85">
                    Dark Emerald Grid
                  </span>
                </div>
                <span className="w-6 h-[1px] border-t border-dashed border-[#5CE65C]/60" />
              </div>
            </div>

            {/* Layer 2: Middle Crisp White Tilted Card (Explodes Up on Scroll) */}
            <div
              aria-hidden="true"
              className="animate-fanMid absolute inset-0 rounded-[26px] bg-[#F3F6F3] shadow-xl transition-transform duration-150 ease-out"
              style={
                p > 0
                  ? {
                      transform: `translate3d(0px, ${(-30 * p).toFixed(1)}px, 0) rotate(${(-5 + 5 * p).toFixed(2)}deg)`,
                    }
                  : undefined
              }
            >
              {/* Exploded View Callout 02 (positioned bottom-left so it never overlaps the subtitle) */}
              <div
                className="hidden sm:flex items-center gap-2 absolute -left-40 bottom-14 transition-opacity duration-200 pointer-events-none"
                style={{ opacity: Math.min(1, p * 1.4) }}
              >
                <div className="rounded-xl border border-[#5CE65C]/40 bg-[#0B120D]/95 px-2.5 py-1.5 text-right shadow-lg backdrop-blur-md whitespace-nowrap">
                  <span className="block font-mono text-[9px] tracking-widest text-[#5CE65C]">
                    02 / INTERFACE
                  </span>
                  <span className="block text-[11px] font-medium text-white/90">
                    React + Tailwind
                  </span>
                </div>
                <span className="w-6 h-[1px] border-t border-dashed border-[#5CE65C]/60" />
              </div>
            </div>

            {/* Layer 3: Front Vibrant Mint-to-Lime Green Tilted Card with Kinetic "Jaizel" Typography */}
            <div
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
              className="animate-fanFront absolute inset-0 rounded-[26px] bg-gradient-to-tr from-[#46D154] via-[#76E87A] to-[#BAF7B7] shadow-2xl overflow-visible flex flex-col items-center justify-center transition-transform duration-200 ease-out select-none"
              style={{
                transform:
                  p > 0
                    ? `perspective(700px) translate3d(${(48 * p).toFixed(1)}px, ${(18 * p).toFixed(1)}px, 0) rotate(${(5 + 5 * p).toFixed(2)}deg) rotateX(${cardTilt.rx.toFixed(2)}deg) rotateY(${cardTilt.ry.toFixed(2)}deg)`
                    : cardTilt.rx !== 0 || cardTilt.ry !== 0
                    ? `perspective(700px) rotate(5deg) rotateX(${cardTilt.rx.toFixed(2)}deg) rotateY(${cardTilt.ry.toFixed(2)}deg)`
                    : undefined,
              }}
            >
              {/* Clipped inner surface for glossy shimmer sweep & gradient fade */}
              <div className="pointer-events-none absolute inset-0 rounded-[26px] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="animate-card-shimmer absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#46D154]/90 via-[#54DB60]/40 to-transparent"
                />
              </div>

              {/* Subtle Architectural Corner Dots */}
              <span
                aria-hidden="true"
                className="absolute top-4 left-4 w-2 h-2 rounded-full bg-[#070B08]/25"
              />
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#070B08]/25"
              />

              {/* Kinetic "Jaizel" Display Wordmark */}
              <div className="animate-jaizel-float relative z-10 flex flex-col items-center px-4">
                <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#070B08]/10 border border-[#070B08]/15 px-3 py-0.5 font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-[#070B08]/80">
                  Portfolio
                </span>

                <div
                  className="font-syne font-extrabold text-[44px] sm:text-[50px] leading-none tracking-[-0.03em] text-[#070B08] drop-shadow-[0_6px_18px_rgba(7,11,8,0.18)]"
                  aria-label="Jaizel"
                >
                  <MagneticText
                    text={HERO_NAME}
                    radius={65}
                    strength={9}
                    className="inline-flex"
                  />
                </div>

                {/* Animated Staggered Sub-Label */}
                <div
                  aria-hidden="true"
                  className="mt-3 flex items-center gap-1.5 text-[11px] font-mono font-semibold tracking-[0.24em] uppercase text-[#070B08]/75"
                >
                  {'BENEDICTO'.split('').map((ch, idx) => (
                    <span
                      key={`${ch}-${idx}`}
                      className="animate-jaizel-letter inline-block"
                      style={{ animationDelay: `${0.9 + idx * 0.045}s` }}
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              </div>

              {/* Exploded View Callout 03 */}
              <div
                className="hidden sm:flex items-center gap-2 absolute -right-36 top-10 z-30 transition-opacity duration-200 pointer-events-none"
                style={{ opacity: Math.min(1, p * 1.4) }}
              >
                <span className="w-6 h-[1px] border-t border-dashed border-[#5CE65C]/60" />
                <div className="rounded-xl border border-[#5CE65C]/35 bg-[#0B120D]/95 px-2.5 py-1.5 text-left shadow-lg backdrop-blur-md">
                  <span className="block font-mono text-[9px] tracking-widest text-[#5CE65C]">
                    03 / ENGINEER
                  </span>
                  <span className="block text-[11px] font-medium text-white/85">
                    Kinetic Identity
                  </span>
                </div>
              </div>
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

          {/* Subtle status caption when exploded on scroll */}
          <p
            aria-hidden="true"
            className={`mt-5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#5CE65C]/70 transition-opacity duration-300 ${
              isExploded ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Exploded Layer View · Scroll up to snap back
          </p>
        </div>
      </div>
    </section>
  );
}
