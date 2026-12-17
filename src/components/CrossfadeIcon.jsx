import React from 'react';

/**
 * 3. Crossfade icons with blur:
 * Smoothly crossfades between `defaultIcon` and `activeIcon` using opacity, scale, and blur.
 */
export default function CrossfadeIcon({
  active = false,
  defaultIcon,
  activeIcon,
  className = 'w-4 h-4',
}) {
  return (
    <span className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <span
        className={`absolute inset-0 inline-flex items-center justify-center transition-all duration-200 ease-out ${
          active
            ? 'opacity-0 scale-75 blur-[4px]'
            : 'opacity-100 scale-100 blur-0'
        }`}
        aria-hidden="true"
      >
        {defaultIcon}
      </span>
      <span
        className={`absolute inset-0 inline-flex items-center justify-center transition-all duration-200 ease-out ${
          active
            ? 'opacity-100 scale-100 blur-0'
            : 'opacity-0 scale-75 blur-[4px]'
        }`}
        aria-hidden="true"
      >
        {activeIcon}
      </span>
    </span>
  );
}
