import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const orbRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const coarse = window.matchMedia('(pointer: coarse)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (coarse.matches || reduced.matches) return undefined;

    setEnabled(true);

    let targetX = -400;
    let targetY = -400;
    let currentX = -400;
    let currentY = -400;
    let isVisible = false;
    let rafId = null;

    const root = document.documentElement;

    const animate = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;

      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${currentX - 17}px, ${currentY - 17}px, 0)`;
        orbRef.current.style.opacity = isVisible ? '1' : '0';
      }

      root.style.setProperty('--spot-x', `${currentX}px`);
      root.style.setProperty('--spot-y', `${currentY}px`);
      root.style.setProperty('--spot-opacity', isVisible ? '1' : '0');

      rafId = window.requestAnimationFrame(animate);
    };

    const onPointerMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        currentX = e.clientX;
        currentY = e.clientY;
        isVisible = true;
      }
    };

    const onMouseLeave = () => {
      isVisible = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      root.style.removeProperty('--spot-x');
      root.style.removeProperty('--spot-y');
      root.style.removeProperty('--spot-opacity');
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return <div ref={orbRef} className="cursor-orb opacity-0" aria-hidden="true" />;
}
