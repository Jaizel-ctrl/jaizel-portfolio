import React, { useEffect, useRef, useState } from 'react';
import { Award, Check, Copy, ShieldCheck, X } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    setCopied(false);
    if (!certificate) return undefined;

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
  }, [certificate, onClose]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (!certificate) return null;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(certificate.codeValue);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = certificate.codeValue;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopied(true);
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-expand w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] border border-white/10 bg-[#0D140F] shadow-[0_32px_80px_-16px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-4 bg-[#0D140F]/95 backdrop-blur-md border-b border-white/[0.08]">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-extrabold text-[#5CE65C] tracking-tight">
                {certificate.number}
              </span>
              <span className="text-white/25" aria-hidden="true">
                /
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[#5CE65C]/25 bg-[#5CE65C]/10 text-[11px] font-medium text-[#5CE65C]">
                <Award className="w-3 h-3" aria-hidden="true" />
                <span>{certificate.credentialType}</span>
              </span>
            </div>
            <h2
              id="certificate-modal-title"
              className="text-lg sm:text-2xl font-bold text-white leading-snug tracking-tight"
            >
              {certificate.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-[#5CE65C]/40 text-[#A3A3A3] hover:text-white transition-colors"
            aria-label="Close certificate preview modal"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Enlarged Certificate Image */}
          <div className="w-full rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0B110D] flex items-center justify-center p-2">
            <img
              src={certificate.imageSrc}
              alt={`${certificate.title} certificate`}
              className="max-h-[80vh] w-auto object-contain rounded-xl"
            />
          </div>

          {/* Summary */}
          <section className="space-y-2">
            <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#5CE65C]">
              Credential Summary
            </h3>
            <p className="text-sm sm:text-[15px] text-[#D4D4D4] leading-relaxed">
              {certificate.summary}
            </p>
          </section>

          {/* Formatted Verification Details */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl border border-white/[0.06] bg-[#111813] space-y-1 sm:col-span-2">
              <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#A3A3A3]">
                Issuer
              </p>
              <p className="text-sm font-medium text-white">
                {certificate.issuerDetail}
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-white/[0.06] bg-[#111813] space-y-1">
              <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#A3A3A3]">
                Credential Title
              </p>
              <p className="text-sm font-medium text-white">
                {certificate.title}
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-white/[0.06] bg-[#111813] space-y-1">
              <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#A3A3A3]">
                Recipient
              </p>
              <p className="text-sm font-medium text-white">
                {certificate.recipient}
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-white/[0.06] bg-[#111813] space-y-1">
              <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#A3A3A3]">
                {certificate.dateLabel}
              </p>
              <p className="text-sm font-medium text-white">
                {certificate.dateValue}
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-[#5CE65C]/25 bg-[#070B08] space-y-1">
              <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] font-semibold text-[#5CE65C]">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{certificate.codeLabel}</span>
              </p>
              <p className="font-mono text-xs sm:text-[13px] text-white break-all">
                {certificate.codeValue}
              </p>
            </div>
          </section>

          {/* Modal Footer Actions */}
          <div className="pt-2 border-t border-white/[0.08] flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full bg-[#5CE65C] hover:bg-[#4ADE80] text-[#070B08] font-bold text-sm px-6 py-3 transition-all shadow-[0_0_24px_-6px_rgba(92,230,92,0.55)]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Copied Credential ID</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Credential ID</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
