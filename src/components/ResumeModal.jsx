import React, { useEffect } from 'react';
import { ArrowUpRight, Download, FileText, X } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-overview-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-expand w-full max-w-4xl rounded-3xl border border-white/10 bg-[#111813] p-4 sm:p-6 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-[#5CE65C]/12 border border-[#5CE65C]/25 text-[#5CE65C] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" aria-hidden="true" />
            </span>
            <h2
              id="resume-overview-title"
              className="text-base sm:text-lg font-bold text-white truncate"
            >
              Jaizel Benedicto — Resume
            </h2>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#5CE65C]/50 hover:text-[#5CE65C] px-3.5 py-2 text-xs font-semibold text-white transition-colors"
            >
              <span>Open in New Tab</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <a
              href="/resume.pdf"
              download="Jaizel-Benedicto-Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#5CE65C] hover:bg-[#4ADE80] text-[#070B08] px-4 py-2 text-xs font-bold transition-colors shadow-[0_0_20px_-6px_rgba(92,230,92,0.55)]"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-[#5CE65C]/40 text-[#A3A3A3] hover:text-white transition-colors"
              aria-label="Close resume preview"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Preview */}
        <iframe
          src="/resume.pdf#view=FitH"
          title="Jaizel Benedicto Resume"
          className="w-full h-[72vh] rounded-xl bg-white"
        />

        {/* Mobile / Browser Fallback Link */}
        <p className="text-center text-xs text-[#A3A3A3]">
          Having trouble viewing the preview?{' '}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-[#5CE65C] hover:underline font-medium"
          >
            Open PDF directly
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </p>
      </div>
    </div>
  );
}
