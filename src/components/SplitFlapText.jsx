import React, { useEffect, useState } from 'react';

const FLAP_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+-/#';

/**
 * Mechanical airport departure-board split-flap text cycler.
 * Cycles through `words`, flipping each character slot with a staggered
 * mechanical settle animation.
 */
export default function SplitFlapText({
  words = ['Web Applications', 'Digital Solutions', 'Full-Stack Systems'],
  intervalMs = 3200,
  className = '',
}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayChars, setDisplayChars] = useState(() => words[0].split(''));
  const [flippingMask, setFlippingMask] = useState(() =>
    words[0].split('').map(() => false)
  );
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (reducedMotion || words.length <= 1) {
      setDisplayChars(words[0].split(''));
      setFlippingMask(words[0].split('').map(() => false));
      return undefined;
    }

    const cycleTimer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);

    return () => window.clearInterval(cycleTimer);
  }, [words, intervalMs, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const targetWord = words[wordIndex];
    const targetChars = targetWord.split('');
    const timers = [];

    setDisplayChars((prev) =>
      targetChars.map((ch, idx) => prev[idx] ?? (ch === ' ' ? ' ' : '·'))
    );

    targetChars.forEach((targetChar, idx) => {
      if (targetChar === ' ') {
        const spaceTimer = window.setTimeout(() => {
          setDisplayChars((prev) => {
            const next = [...prev];
            next[idx] = ' ';
            return next;
          });
          setFlippingMask((prev) => {
            const next = [...prev];
            next[idx] = false;
            return next;
          });
        }, idx * 24);
        timers.push(spaceTimer);
        return;
      }

      const startDelay = idx * 32;
      const steps = 4;

      for (let step = 0; step < steps; step += 1) {
        const t = window.setTimeout(() => {
          const isFinal = step === steps - 1;
          setDisplayChars((prev) => {
            const next = [...prev];
            next[idx] = isFinal
              ? targetChar
              : FLAP_CHARS[(idx * 7 + step * 11 + wordIndex * 5) % FLAP_CHARS.length];
            return next;
          });
          setFlippingMask((prev) => {
            const next = [...prev];
            next[idx] = !isFinal;
            return next;
          });
        }, startDelay + step * 52);

        timers.push(t);
      }
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [wordIndex, words, reducedMotion]);

  const currentWord = words[reducedMotion ? 0 : wordIndex];

  // Group characters into whole words so flex-wrap never splits a word mid-character
  const wordGroups = [];
  let currentGroup = [];
  displayChars.forEach((char, idx) => {
    if (char === ' ') {
      if (currentGroup.length > 0) {
        wordGroups.push(currentGroup);
        currentGroup = [];
      }
    } else {
      currentGroup.push({ char, idx });
    }
  });
  if (currentGroup.length > 0) {
    wordGroups.push(currentGroup);
  }

  return (
    <span
      className={`inline-flex flex-wrap justify-center items-center gap-x-2.5 sm:gap-x-3.5 gap-y-1.5 ${className}`}
      aria-label={currentWord}
    >
      {wordGroups.map((group, gIdx) => (
        <span
          key={`word-${gIdx}`}
          className="inline-flex items-center gap-[2px] sm:gap-[3px] whitespace-nowrap"
          aria-hidden="true"
        >
          {group.map(({ char, idx }) => {
            const isFlipping = flippingMask[idx];

            return (
              <span
                key={`flap-${idx}`}
                className={`split-flap-tile relative inline-flex items-center justify-center rounded-[6px] border px-[3px] sm:px-[4px] py-[2px] leading-none transition-transform duration-150 ${
                  isFlipping
                    ? 'split-flap-flipping border-[#5CE65C]/60 bg-[#132216] text-white'
                    : 'border-[#5CE65C]/25 bg-[#0D1610]/90 text-[#5CE65C]'
                }`}
              >
                {/* Subtle horizontal split-flap hinge line */}
                <span
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-black/55"
                  aria-hidden="true"
                />
                <span className="relative z-10">{char}</span>
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
