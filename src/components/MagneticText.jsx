import React, { useEffect, useRef, useState } from 'react';

/**
 * Interactive magnetic typography: letters subtly push away from the cursor
 * and spring back into place when the pointer moves away.
 */
export default function MagneticText({
  text,
  className = '',
  radius = 85,
  strength = 13,
}) {
  const containerRef = useRef(null);
  const letterRefs = useRef([]);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const coarse = window.matchMedia('(pointer: coarse)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (coarse.matches || reduced.matches) {
      setEnabled(false);
      return undefined;
    }

    setEnabled(true);
    return undefined;
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const container = containerRef.current;
    if (!container) return undefined;

    let pointerX = -9999;
    let pointerY = -9999;
    let isInside = false;
    let rafId = null;

    const states = letterRefs.current.map(() => ({ x: 0, y: 0, r: 0 }));

    const update = () => {
      let needsMore = false;

      letterRefs.current.forEach((el, idx) => {
        if (!el) return;
        const state = states[idx] || (states[idx] = { x: 0, y: 0, r: 0 });

        let targetX = 0;
        let targetY = 0;
        let targetR = 0;

        if (isInside) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2 - state.x;
          const cy = rect.top + rect.height / 2 - state.y;
          const dx = cx - pointerX;
          const dy = cy - pointerY;
          const dist = Math.hypot(dx, dy);

          if (dist < radius && dist > 0.01) {
            const force = (1 - dist / radius) ** 1.6;
            targetX = (dx / dist) * force * strength;
            targetY = (dy / dist) * force * strength;
            targetR = (dx / radius) * force * 6;
          }
        }

        state.x += (targetX - state.x) * 0.22;
        state.y += (targetY - state.y) * 0.22;
        state.r += (targetR - state.r) * 0.22;

        if (
          Math.abs(state.x) > 0.05 ||
          Math.abs(state.y) > 0.05 ||
          Math.abs(targetX - state.x) > 0.05 ||
          Math.abs(targetY - state.y) > 0.05
        ) {
          needsMore = true;
        } else {
          state.x = 0;
          state.y = 0;
          state.r = 0;
        }

        el.style.transform =
          state.x === 0 && state.y === 0
            ? ''
            : `translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0) rotate(${state.r.toFixed(2)}deg)`;
      });

      if (isInside || needsMore) {
        rafId = window.requestAnimationFrame(update);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onPointerMove = (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      isInside = true;
      startLoop();
    };

    const onPointerLeave = () => {
      isInside = false;
      startLoop();
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    return () => {
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [enabled, radius, strength, text]);

  if (!enabled) {
    return <span className={className}>{text}</span>;
  }

  let charCursor = 0;
  const words = text.split(' ');

  return (
    <span
      ref={containerRef}
      className={`inline-block cursor-default ${className}`}
      aria-label={text}
    >
      {words.map((word, wIdx) => (
        <React.Fragment key={`w-${wIdx}`}>
          <span className="inline-block whitespace-nowrap" aria-hidden="true">
            {word.split('').map((char) => {
              const idx = charCursor;
              charCursor += 1;
              return (
                <span
                  key={`c-${idx}`}
                  ref={(el) => {
                    letterRefs.current[idx] = el;
                  }}
                  className="inline-block will-change-transform"
                >
                  {char}
                </span>
              );
            })}
          </span>
          {wIdx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </span>
  );
}
