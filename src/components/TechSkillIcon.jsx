import React from 'react';
import GitHubIcon from './GitHubIcon';

export default function TechSkillIcon({ icon }) {
  switch (icon) {
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path fill="#0ACF83" d="M8.5 21a3.5 3.5 0 0 0 3.5-3.5V14H8.5a3.5 3.5 0 0 0 0 7z" />
          <path fill="#A259FF" d="M5 10.5A3.5 3.5 0 0 1 8.5 7H12v7H8.5A3.5 3.5 0 0 1 5 10.5z" />
          <path fill="#F24E1E" d="M5 3.5A3.5 3.5 0 0 1 8.5 0H12v7H8.5A3.5 3.5 0 0 1 5 3.5z" />
          <path fill="#FF7262" d="M12 0h3.5a3.5 3.5 0 1 1 0 7H12V0z" />
          <path fill="#1ABCFE" d="M19 10.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0z" />
        </svg>
      );

    case 'html':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
          <path fill="#EF652A" d="M12 3.6v16.7l6-1.5L19.3 3.6H12z" />
          <path
            fill="#FFFFFF"
            d="M12 10.6H8.6l-.2-2.3H12V6H6l.6 6.8H12v-2.2zm0 5.9l-2.6-.7-.2-1.9H6.9l.3 3.7 4.8 1.3v-2.4zm0-5.9v2.2h3l-.3 3-2.7.7v2.4l4.8-1.3.7-7H12zm0-4.6v2.3h5.6l.2-2.3H12z"
          />
        </svg>
      );

    case 'css':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
          <path fill="#33A9DC" d="M12 3.6v16.7l6-1.5L19.3 3.6H12z" />
          <path
            fill="#FFFFFF"
            d="M12 10.6H8.2l.2 2.2H12v-2.2zm0-4.6H6.2l.2 2.2H12V6zm0 10.5l-2.6-.7-.2-1.9H6.9l.3 3.7 4.8 1.3v-2.4zm0-10.5v2.2h3.4l-.2 2.4H12v2.2h3l-.3 3-2.7.7v2.4l4.8-1.3L18 6h-6z"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <text
            x="12.5"
            y="17.5"
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill="#070B08"
            fontFamily="system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.3">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
          <text
            x="12.5"
            y="17.5"
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill="#FFFFFF"
            fontFamily="system-ui, sans-serif"
          >
            TS
          </text>
        </svg>
      );

    case 'responsive':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <rect
            x="2.5"
            y="4"
            width="14"
            height="11"
            rx="2"
            stroke="#5CE65C"
            strokeWidth="1.7"
          />
          <path d="M6.5 18.5h6" stroke="#5CE65C" strokeWidth="1.7" strokeLinecap="round" />
          <rect
            x="15.5"
            y="8.5"
            width="6"
            height="11"
            rx="1.5"
            fill="#0F1611"
            stroke="#5CE65C"
            strokeWidth="1.7"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path
            fill="#5FA04E"
            d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z"
          />
          <path
            fill="#0F1611"
            d="M12 5.4l5.6 3.2v6.8L12 18.6l-5.6-3.2V8.6L12 5.4z"
          />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fontSize="7"
            fontWeight="800"
            fill="#83CD29"
            fontFamily="system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case 'php':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10.5" ry="6.5" fill="#777BB4" />
          <text
            x="12"
            y="14.3"
            textAnchor="middle"
            fontSize="7.2"
            fontWeight="800"
            fontStyle="italic"
            fill="#FFFFFF"
            fontFamily="system-ui, sans-serif"
          >
            php
          </text>
        </svg>
      );

    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M12 3.5c-4.4 0-7.5 2.7-7.5 6.8 0 3.2 1.8 5.6 4.4 6.5.6.2.9.6.9 1.3v1.6c0 .8.6 1.3 1.4 1.3s1.4-.6 1.4-1.4v-2.4c1.6-.2 2.9-.8 3.9-1.7 1.7-1.4 3-3.2 3-5.2 0-4.1-3.1-6.8-7.5-6.8z"
            fill="#336791"
            stroke="#8BB9E6"
            strokeWidth="1.2"
          />
          <circle cx="9.6" cy="9.5" r="1" fill="#FFFFFF" />
          <circle cx="14.4" cy="9.5" r="1" fill="#FFFFFF" />
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#4479A1" stroke="#7CC6E8" strokeWidth="1.2" />
          <path
            d="M4.5 6.5v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5"
            stroke="#7CC6E8"
            strokeWidth="1.3"
            fill="#2B5270"
          />
          <path
            d="M4.5 11.5v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5"
            stroke="#F29111"
            strokeWidth="1.3"
            fill="#1E3A50"
          />
        </svg>
      );

    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path fill="#FFA000" d="M5.5 17.5L8.2 3.6c.2-.8 1.2-.9 1.6-.2L12.4 8 5.5 17.5z" />
          <path fill="#F57C00" d="M5.5 17.5l8.8-9.1 2-3.6c.4-.7 1.4-.6 1.6.2l2.1 12.5-7.8 4.4c-.5.3-1.1.3-1.6 0l-5.1-4.4z" />
          <path fill="#FFCA28" d="M5.5 17.5l6.9-9.5 3.6 3.4-3.8 10.5c-.5.3-1.1.3-1.6 0l-5.1-4.4z" />
        </svg>
      );

    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" stroke="#38BDF8" strokeWidth="1.7" />
          <path d="M5 6v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" stroke="#38BDF8" strokeWidth="1.7" />
          <path d="M5 12v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" stroke="#38BDF8" strokeWidth="1.7" />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2.5c-4.6 0-4.3 2-4.3 2v2.1h4.4v.7H5.9S2.8 6.9 2.8 11.6c0 4.6 2.7 4.4 2.7 4.4h1.6v-2.2s-.1-2.7 2.6-2.7h4.5s2.5 0 2.5-2.4V4.9s.4-2.4-4.8-2.4zm-2.4 1.4a.8.8 0 110 1.6.8.8 0 010-1.6z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 21.5c4.6 0 4.3-2 4.3-2v-2.1H12v-.7h6.1s3.1.4 3.1-4.3c0-4.6-2.7-4.4-2.7-4.4h-1.6v2.2s.1 2.7-2.6 2.7H9.8s-2.5 0-2.5 2.4v3.8s-.4 2.4 4.8 2.4zm2.4-1.4a.8.8 0 110-1.6.8.8 0 010 1.6z"
          />
        </svg>
      );

    case 'vbnet':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#5C2D91" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill="#FFFFFF"
            fontFamily="system-ui, sans-serif"
          >
            VB
          </text>
        </svg>
      );

    case 'solidity':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path fill="#94A3B8" d="M15.4 2L11.7 8.5H4.4L8.1 2h7.3z" />
          <path fill="#CBD5E1" d="M11.7 8.5h7.3L15.4 2l-3.7 6.5z" />
          <path fill="#64748B" d="M8.1 2L4.4 8.5l3.7 6.5 3.6-6.5L8.1 2z" />
          <path fill="#94A3B8" d="M8.6 22l3.7-6.5h7.3L15.9 22H8.6z" />
          <path fill="#CBD5E1" d="M12.3 15.5H5L8.6 22l3.7-6.5z" />
          <path fill="#64748B" d="M15.9 22l3.7-6.5-3.7-6.5-3.6 6.5 3.6 6.5z" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <rect
            x="4.2"
            y="4.2"
            width="15.6"
            height="15.6"
            rx="2.6"
            transform="rotate(45 12 12)"
            fill="#F05032"
          />
          <circle cx="9.6" cy="9.6" r="1.4" fill="#FFFFFF" />
          <circle cx="14.4" cy="11.4" r="1.4" fill="#FFFFFF" />
          <circle cx="9.6" cy="14.8" r="1.4" fill="#FFFFFF" />
          <path
            d="M7.6 7.6l2 2m0 0v5.2m0-5.2l4.8 1.8"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'github':
      return <GitHubIcon className="w-5 h-5 shrink-0 text-white" />;

    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path
            fill="#007ACC"
            d="M17.6 2.5L9.4 10.1 4.8 6.6 3 7.6v8.8l1.8 1 4.6-3.5 8.2 7.6 3.4-1.6V4.1l-3.4-1.6zm-.6 5v9l-5.3-4.5L17 7.5z"
          />
        </svg>
      );

    case 'xampp':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#FB7A24" />
          <path
            d="M7.5 7.5l9 9m0-9l-9 9"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return (
        <span
          className="w-2.5 h-2.5 rounded-full bg-[#5CE65C] shrink-0"
          aria-hidden="true"
        />
      );
  }
}
