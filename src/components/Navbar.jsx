import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import CrossfadeIcon from './CrossfadeIcon';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'works', label: 'Works' },
  { id: 'skills', label: 'Skills' },
  { id: 'certificates', label: 'Certificates' },
];

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (e, id) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#070B08]/75 backdrop-blur-md border-b border-white/[0.04]">
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4"
      >
        {/* Left: Brand */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-semibold text-xl tracking-tight text-white hover:text-[#5CE65C] transition-colors"
        >
          Jaizel
        </a>

        {/* Center Navigation Links */}
        <ul className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#A3A3A3] hover:text-[#5CE65C]'
                  }`}
                >
                  {isActive && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#5CE65C] shadow-[0_0_8px_#5CE65C]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA Pill + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              const target = document.getElementById('contact') || document.getElementById('about');
              if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="hidden md:inline-flex items-center justify-center rounded-full bg-[#5CE65C] hover:bg-[#4ADE80] text-[#070B08] font-bold text-sm px-6 py-2.5 transition-all shadow-[0_0_24px_-6px_rgba(92,230,92,0.55)]"
          >
            Contact me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-white/10 bg-[#0D140F] text-white hover:border-[#5CE65C]/50 transition-colors"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            <CrossfadeIcon
              active={mobileOpen}
              className="w-5 h-5"
              defaultIcon={<Menu className="w-5 h-5" />}
              activeIcon={<X className="w-5 h-5" />}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden mx-4 mb-4 p-4 rounded-2xl border border-white/10 bg-[#0D140F]/95 backdrop-blur-xl animate-fadeIn shadow-2xl"
        >
          <ul className="space-y-1 mb-4">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#5CE65C]/10 text-white'
                        : 'text-[#A3A3A3] hover:text-[#5CE65C] hover:bg-white/5'
                    }`}
                  >
                    {isActive && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#5CE65C] shadow-[0_0_8px_#5CE65C]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contact"
            onClick={(e) => {
              setMobileOpen(false);
              const target = document.getElementById('contact') || document.getElementById('about');
              if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="block w-full text-center rounded-full bg-[#5CE65C] hover:bg-[#4ADE80] text-[#070B08] font-bold text-sm px-6 py-3 transition-colors"
          >
            Contact me
          </a>
        </div>
      )}
    </header>
  );
}
