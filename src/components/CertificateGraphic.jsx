import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';

export default function CertificateGraphic({ certificate, detailed = false }) {
  const isCisco = certificate.id === 'cisco-core-generative-ai-skills';

  return (
    <div
      className="relative isolate w-full h-full bg-[#080D09] p-3 sm:p-4 flex flex-col justify-between overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle Dark-Emerald Wave / Grid Accent */}
      <svg
        viewBox="0 0 400 250"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={`cert-grad-${certificate.number}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5CE65C" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#166534" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <path
          d="M0 36 Q130 8 245 48 T400 28"
          fill="none"
          stroke={`url(#cert-grad-${certificate.number})`}
          strokeWidth="1.2"
        />
        <path
          d="M0 54 Q145 20 265 60 T400 42"
          fill="none"
          stroke={`url(#cert-grad-${certificate.number})`}
          strokeWidth="1"
        />
        <path
          d="M0 72 Q160 32 285 72 T400 56"
          fill="none"
          stroke={`url(#cert-grad-${certificate.number})`}
          strokeWidth="0.8"
        />
      </svg>

      {/* Inner Certificate Frame */}
      <div className="relative z-[1] h-full rounded-xl border border-[#5CE65C]/25 bg-gradient-to-br from-[#0E1811] via-[#09100B] to-[#070B08] p-3 sm:p-4 flex flex-col justify-between">
        {/* Top Issuer Row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-7 h-7 rounded-lg border border-[#5CE65C]/40 bg-[#5CE65C]/10 flex items-center justify-center shrink-0">
              {isCisco ? (
                <Award className="w-3.5 h-3.5 text-[#5CE65C]" />
              ) : (
                <ShieldCheck className="w-3.5 h-3.5 text-[#5CE65C]" />
              )}
            </span>
            <div className="min-w-0">
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#5CE65C] truncate">
                {certificate.issuer}
              </p>
              <p className="text-[8px] sm:text-[9px] text-white/55 truncate">
                {certificate.credentialType}
              </p>
            </div>
          </div>

          <span
            className={`px-2 py-0.5 rounded-full border border-[#5CE65C]/30 bg-[#5CE65C]/10 text-[8px] font-semibold uppercase tracking-wider text-[#5CE65C] shrink-0 ${
              detailed ? '' : 'group-hover:opacity-0 group-focus-within:opacity-0 transition-opacity duration-200'
            }`}
          >
            Verified
          </span>
        </div>

        {/* Center Recipient & Title */}
        <div className="my-auto py-1 text-center space-y-1">
          <p className="text-[8px] sm:text-[9px] uppercase tracking-[0.18em] text-[#A3A3A3]">
            Awarded To
          </p>
          <p
            className={`font-bold tracking-tight text-white ${
              detailed ? 'text-base sm:text-xl' : 'text-sm sm:text-[15px]'
            }`}
          >
            {certificate.recipient}
          </p>
          <p
            className={`font-semibold text-[#5CE65C] leading-snug mx-auto ${
              detailed ? 'text-xs sm:text-sm max-w-md' : 'text-[10px] sm:text-[11px] max-w-[92%] line-clamp-2'
            }`}
          >
            {certificate.title}
          </p>
        </div>

        {/* Bottom Metadata & Serial */}
        <div className="pt-2 border-t border-white/[0.08] flex items-end justify-between gap-2 text-[8px] sm:text-[9px]">
          <div className="min-w-0">
            {detailed && certificate.signatoryName ? (
              <div className="text-left">
                <p className="text-white/90 font-semibold">{certificate.signatoryName}</p>
                <p className="text-white/50 text-[8px]">{certificate.signatoryRole}</p>
              </div>
            ) : (
              <div className="text-left">
                <p className="text-white/45 uppercase tracking-wider text-[7px]">
                  {certificate.dateLabel}
                </p>
                <p className="text-white/80 font-medium truncate max-w-[130px] sm:max-w-[165px]">
                  {certificate.dateValue}
                </p>
              </div>
            )}
          </div>

          <div className="text-right min-w-0">
            <p className="text-white/45 uppercase tracking-wider text-[7px]">
              {certificate.codeLabel}
            </p>
            <p className="font-mono text-[#5CE65C] font-medium truncate max-w-[130px] sm:max-w-[185px]">
              {certificate.codeValue}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
