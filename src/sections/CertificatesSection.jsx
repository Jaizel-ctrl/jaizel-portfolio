import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Calendar, Check, Copy } from 'lucide-react';
import CrossfadeIcon from '../components/CrossfadeIcon';
import MagneticText from '../components/MagneticText';
import { CERTIFICATES } from '../data/certificates';

export default function CertificatesSection({ onSelectCertificate }) {
  const [copiedId, setCopiedId] = useState(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyId = async (e, cert) => {
    e.stopPropagation();

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(cert.codeValue);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = cert.codeValue;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      setCopiedId(cert.id);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId((prev) => (prev === cert.id ? null : prev));
      }, 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section id="certificates" className="scroll-mt-[72px] pt-8 pb-10 relative reveal-up">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Centered Heading + 1-Line Subtitle */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] text-white">
            <MagneticText text="Certificates &" radius={80} strength={11} />{' '}
            <span className="text-[#5CE65C]">
              <MagneticText text="Achievements" radius={80} strength={11} />
            </span>
          </h2>
          <p className="text-sm sm:text-[15px] text-[#A3A3A3] leading-relaxed">
            Verified training completions and hackathon participation credentials.
          </p>
        </div>

        {/* Responsive 2-Column Centered Grid */}
        <div className="mt-5 max-w-[860px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {CERTIFICATES.map((cert) => {
            const isCopied = copiedId === cert.id;

            return (
              <article
                key={cert.id}
                onClick={() => onSelectCertificate(cert)}
                className="group relative h-full flex flex-col rounded-[22px] bg-[#111813] p-3.5 border border-white/[0.08] cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:border-[#5CE65C]/70 hover:shadow-[0_20px_44px_-16px_rgba(92,230,92,0.32)] focus-within:border-[#5CE65C]/70 focus-within:shadow-[0_20px_44px_-16px_rgba(92,230,92,0.28)]"
              >
                {/* Top Visual Credential Preview (h-44, full image) */}
                <div className="relative h-44 w-full rounded-2xl overflow-hidden border border-white/[0.06] bg-[#0B110D] flex items-center justify-center">
                  <img
                    src={cert.imageSrc}
                    alt={`${cert.title} certificate`}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />

                  {/* Hover / Focus Expand Action Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCertificate(cert);
                    }}
                    aria-label={`Inspect ${cert.title} certificate`}
                    className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#5CE65C] text-[#070B08] flex items-center justify-center shadow-[0_8px_22px_rgba(92,230,92,0.5)] opacity-0 scale-90 translate-y-1 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:scale-100 group-focus-within:translate-y-0 focus-visible:opacity-100 focus-visible:scale-100 focus-visible:translate-y-0 transition-all duration-300"
                  >
                    <ArrowUpRight className="w-5 h-5 stroke-[2.4]" aria-hidden="true" />
                  </button>
                </div>

                {/* Large Lime-Green Index Number + Issuer Pill Badge */}
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-3xl sm:text-[34px] font-extrabold tracking-tight text-[#5CE65C] leading-none">
                    {cert.number}
                  </span>

                  <span className="px-3 py-1 rounded-full border border-[#5CE65C]/25 bg-[#5CE65C]/10 text-[11px] font-semibold text-[#5CE65C] truncate">
                    {cert.issuer}
                  </span>
                </div>

                {/* Crisp White Credential Title */}
                <h3 className="mt-3 text-[18px] sm:text-[20px] font-bold text-white leading-snug tracking-[-0.015em] group-hover:text-[#5CE65C] transition-colors">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCertificate(cert);
                    }}
                    className="text-left focus-visible:outline-none"
                  >
                    {cert.title}
                  </button>
                </h3>

                {/* Metadata Row: Date + Certificate ID / Serial Number + One-Click Copy */}
                <div className="mt-auto pt-4 space-y-2.5 text-xs text-[#A3A3A3]">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#5CE65C] shrink-0" aria-hidden="true" />
                    <span className="truncate">{cert.dateValue}</span>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-[#0B110D] px-3 py-2">
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase tracking-wider text-white/45 block">
                        {cert.codeLabel}
                      </span>
                      <span className="font-mono text-[11px] text-white/85 truncate block">
                        {cert.codeValue}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleCopyId(e, cert)}
                      aria-label={`Copy ${cert.codeLabel} for ${cert.title}`}
                      className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 min-h-[34px] text-[11px] font-semibold border transition-colors ${
                        isCopied
                          ? 'animate-confirm-pulse border-[#5CE65C]/60 bg-[#5CE65C]/15 text-[#5CE65C]'
                          : 'border-white/10 bg-white/[0.04] text-[#D4D4D4] hover:border-[#5CE65C]/50 hover:text-[#5CE65C]'
                      }`}
                    >
                      <CrossfadeIcon
                        active={isCopied}
                        className="w-3.5 h-3.5"
                        defaultIcon={<Copy className="w-3 h-3" />}
                        activeIcon={<Check className="w-3 h-3" />}
                      />
                      <span>{isCopied ? 'Copied' : 'Copy ID'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
