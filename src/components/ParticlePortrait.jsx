import React, { useEffect, useRef, useState } from 'react';

/**
 * Renders an image as thousands of 3D-projected points on a <canvas>
 * that tilt toward the cursor and ripple away on hover, then spring back.
 */
export default function ParticlePortrait({
  src = '/jaizel.png',
  alt = 'Jaizel Benedicto',
  active = true,
  className = '',
}) {
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!active) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    let cancelled = false;
    let rafId = null;
    let particles = [];
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: 0,
      y: 0,
      nx: 0, // normalized -1..1
      ny: 0,
      active: false,
    };

    let currentTiltX = 0;
    let currentTiltY = 0;

    const buildParticles = (img) => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(220, Math.round(rect.width));
      height = Math.max(260, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Draw image into offscreen canvas matching portrait aspect
      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const offCtx = off.getContext('2d');

      const imgAspect = img.naturalWidth / img.naturalHeight;
      let drawW = width * 0.94;
      let drawH = drawW / imgAspect;
      if (drawH > height * 1.05) {
        drawH = height * 1.05;
        drawW = drawH * imgAspect;
      }
      const offsetX = (width - drawW) / 2;
      const offsetY = height - drawH + 8;

      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
      const data = offCtx.getImageData(0, 0, width, height).data;

      const step = width < 260 ? 4 : 3;
      const nextParticles = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const i = (y * width + x) * 4;
          const a = data[i + 3];
          if (a < 45) continue;

          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          // Subtle 3D depth based on luminance
          const oz = (lum - 0.5) * 34;

          nextParticles.push({
            ox: x - width / 2,
            oy: y - height / 2,
            oz,
            x: x - width / 2 + (Math.random() - 0.5) * 26,
            y: y - height / 2 + (Math.random() - 0.5) * 26,
            z: oz + (Math.random() - 0.5) * 30,
            vx: 0,
            vy: 0,
            vz: 0,
            size: lum > 0.65 ? 1.65 : 1.35,
            color: `rgba(${r}, ${Math.min(255, g + 12)}, ${b}, ${(a / 255).toFixed(2)})`,
          });
        }
      }

      particles = nextParticles;
      setReady(true);
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!cancelled) buildParticles(img);
    };
    img.src = src;

    const render = () => {
      if (cancelled) return;
      ctx.clearRect(0, 0, width, height);

      const targetTiltY = pointer.active ? pointer.nx * 0.28 : 0;
      const targetTiltX = pointer.active ? -pointer.ny * 0.22 : 0;
      currentTiltY += (targetTiltY - currentTiltY) * 0.1;
      currentTiltX += (targetTiltX - currentTiltX) * 0.1;

      const cosY = Math.cos(currentTiltY);
      const sinY = Math.sin(currentTiltY);
      const cosX = Math.cos(currentTiltX);
      const sinX = Math.sin(currentTiltX);
      const fov = 340;

      const pxLocal = pointer.x - width / 2;
      const pyLocal = pointer.y - height / 2;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        // Spring back to 3D home
        p.vx += (p.ox - p.x) * 0.1;
        p.vy += (p.oy - p.y) * 0.1;
        p.vz += (p.oz - p.z) * 0.1;

        // Cursor repulsion in 3D
        if (pointer.active) {
          const dx = p.x - pxLocal;
          const dy = p.y - pyLocal;
          const distSq = dx * dx + dy * dy;
          const radius = 56;
          if (distSq < radius * radius && distSq > 0.1) {
            const dist = Math.sqrt(distSq);
            const force = ((radius - dist) / radius) * 4.2;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
            p.vz += force * 1.4;
          }
        }

        p.vx *= 0.82;
        p.vy *= 0.82;
        p.vz *= 0.82;

        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        // 3D rotation around Y then X
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const scale = fov / (fov + z2);
        const sx = width / 2 + x1 * scale;
        const sy = height / 2 + y2 * scale;
        const r = Math.max(0.8, p.size * scale);

        ctx.fillStyle = p.color;
        ctx.fillRect(sx - r / 2, sy - r / 2, r, r);
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.nx = ((pointer.x / rect.width) - 0.5) * 2;
      pointer.ny = ((pointer.y / rect.height) - 0.5) * 2;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerleave', onPointerLeave);

    return () => {
      cancelled = true;
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [src, active]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt}
      className={`transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  );
}
