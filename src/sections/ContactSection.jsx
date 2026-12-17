import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
} from 'lucide-react';
import CrossfadeIcon from '../components/CrossfadeIcon';
import MagneticText from '../components/MagneticText';

const EMAIL_ADDRESS = 'benedictojaizelmae@gmail.com';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status !== 'idle') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = EMAIL_ADDRESS;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      setCopiedEmail(true);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
      }, 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setStatus('error');
      setStatusMessage('Please fill in your name, email, and message.');
      return;
    }

    const accessKey =
      import.meta.env.VITE_WEB3FORMS_KEY || 'bab0d537-2afc-40a6-ac6b-52fa7630e8fb';

    if (accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      const subject = encodeURIComponent(
        "New Portfolio Message from Jaizel's Website"
      );
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );
      window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
      setStatus('success');
      setStatusMessage(
        'Opening your email client with a pre-filled message to Jaizel.'
      );
      setFormData({ name: '', email: '', message: '' });
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: "New Portfolio Message from Jaizel's Website",
          from_name: 'Jaizel Portfolio Contact Form',
          name,
          email,
          message,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus('success');
        setStatusMessage(
          'Message sent! Thanks for reaching out — I will get back to you soon.'
        );
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setStatusMessage(
          result.message || 'Something went wrong. Please try again or email me directly.'
        );
      }
    } catch {
      setStatus('error');
      setStatusMessage(
        'Network error while sending your message. Please try again or email me directly.'
      );
    }
  };

  return (
    <section id="contact" className="scroll-mt-[72px] pt-8 pb-6 relative reveal-up">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Centered Heading + 1-Line Subtitle */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] text-white">
            <MagneticText text="Contact" radius={80} strength={11} />{' '}
            <span className="text-[#5CE65C]">
              <MagneticText text="Me" radius={80} strength={11} />
            </span>
          </h2>
          <p className="text-sm sm:text-[15px] text-[#A3A3A3] leading-relaxed">
            Interested in working together or have an internship opportunity? Send me a message.
          </p>
        </div>

        {/* Centered 2-Column Grid */}
        <div className="mt-5 max-w-[880px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* Left Column — Interactive Contact Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
            <div>
              <label htmlFor="contact-name" className="sr-only">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                className="w-full rounded-[18px] bg-[#111813] px-4 py-2.5 text-sm text-white placeholder-[#7A8A7E] border border-white/[0.08] transition-all focus:outline-none focus:border-[#5CE65C] focus:shadow-[0_0_0_3px_rgba(92,230,92,0.18)]"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="sr-only">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full rounded-[18px] bg-[#111813] px-4 py-2.5 text-sm text-white placeholder-[#7A8A7E] border border-white/[0.08] transition-all focus:outline-none focus:border-[#5CE65C] focus:shadow-[0_0_0_3px_rgba(92,230,92,0.18)]"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="sr-only">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={3}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Message"
                className="w-full rounded-[18px] bg-[#111813] px-4 py-2.5 text-sm text-white placeholder-[#7A8A7E] border border-white/[0.08] resize-none transition-all focus:outline-none focus:border-[#5CE65C] focus:shadow-[0_0_0_3px_rgba(92,230,92,0.18)]"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className={`w-full rounded-full bg-[#5CE65C] hover:bg-[#4ADE80] disabled:opacity-70 disabled:cursor-not-allowed text-[#070B08] font-bold text-sm py-3.5 px-6 inline-flex items-center justify-center gap-2 transition-all shadow-[0_0_24px_-6px_rgba(92,230,92,0.55)] cursor-pointer ${
                status === 'success' ? 'animate-confirm-pulse' : ''
              }`}
            >
              <span>
                {status === 'submitting'
                  ? 'Sending...'
                  : status === 'success'
                  ? 'Message Sent'
                  : 'Send Message'}
              </span>
              <CrossfadeIcon
                active={status === 'submitting' || status === 'success'}
                className="w-4 h-4"
                defaultIcon={<ArrowRight className="w-4 h-4" />}
                activeIcon={
                  status === 'submitting' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Check className="w-4 h-4" />
                  )
                }
              />
            </button>

            {status === 'success' && statusMessage && (
              <p
                role="status"
                className="rounded-2xl border border-[#5CE65C]/40 bg-[#5CE65C]/10 px-4 py-3 text-xs sm:text-sm text-[#5CE65C]"
              >
                {statusMessage}
              </p>
            )}

            {status === 'error' && statusMessage && (
              <p
                role="alert"
                className="rounded-2xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-xs sm:text-sm text-red-300"
              >
                {statusMessage}
              </p>
            )}
          </form>

          {/* Right Column — 3 Stacked Contact Info Cards */}
          <div className="flex flex-col gap-3">
            {/* 1. Email Card */}
            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              className="group flex items-center justify-between gap-4 rounded-[20px] bg-[#111813] px-4 py-3 border border-white/[0.08] transition-all duration-300 hover:border-[#5CE65C]/60"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-[#5CE65C]/12 border border-[#5CE65C]/25 text-[#5CE65C] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-white/50 font-medium">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-white truncate">
                    {EMAIL_ADDRESS}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${
                    copiedEmail
                      ? 'animate-confirm-pulse border-[#5CE65C]/60 bg-[#5CE65C]/15 text-[#5CE65C]'
                      : 'border-white/10 bg-white/[0.04] text-[#A3A3A3] hover:border-[#5CE65C]/50 hover:text-[#5CE65C]'
                  }`}
                >
                  <CrossfadeIcon
                    active={copiedEmail}
                    className="w-4 h-4"
                    defaultIcon={<Copy className="w-4 h-4" />}
                    activeIcon={<Check className="w-4 h-4" />}
                  />
                </button>

                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] text-white/80 flex items-center justify-center transition-all duration-300 group-hover:bg-[#5CE65C] group-hover:border-[#5CE65C] group-hover:text-[#070B08]"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </a>

            {/* 2. LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/jaizel-benedicto-28086744b"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-[20px] bg-[#111813] px-4 py-3 border border-white/[0.08] transition-all duration-300 hover:border-[#5CE65C]/60"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-[#5CE65C]/12 border border-[#5CE65C]/25 text-[#5CE65C] flex items-center justify-center shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-white/50 font-medium">
                    LinkedIn
                  </p>
                  <p className="text-sm font-semibold text-white truncate">
                    Jaizel Benedicto
                  </p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] text-white/80 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#5CE65C] group-hover:border-[#5CE65C] group-hover:text-[#070B08]"
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>

            {/* 3. Facebook Card */}
            <a
              href="https://www.facebook.com/share/19vYoFtjhk/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-[20px] bg-[#111813] px-4 py-3 border border-white/[0.08] transition-all duration-300 hover:border-[#5CE65C]/60"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-[#5CE65C]/12 border border-[#5CE65C]/25 text-[#5CE65C] flex items-center justify-center shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-white/50 font-medium">
                    Facebook
                  </p>
                  <p className="text-sm font-semibold text-white truncate">
                    Jaizel Benedicto
                  </p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] text-white/80 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#5CE65C] group-hover:border-[#5CE65C] group-hover:text-[#070B08]"
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
