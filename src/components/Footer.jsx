import React from 'react';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Works', href: '#works' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] py-4 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        {/* Left: Brand Signature */}
        <a
          href="#home"
          className="text-lg font-extrabold tracking-tight text-white"
        >
          Jaizel<span className="text-[#5CE65C]">.</span>
        </a>

        {/* Center: Quick Section Links */}
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs sm:text-sm text-[#A3A3A3] hover:text-[#5CE65C] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Copyright */}
        <p className="text-xs text-[#7A8A7E] text-center sm:text-right">
          © 2026 Jaizel Benedicto. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
