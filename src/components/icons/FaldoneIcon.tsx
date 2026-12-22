import { memo } from 'react';
import { L, O, g } from './shared';

/** Faldone d'Archivio chiuso: scatola legata con lo spago, sigillo in ceralacca, polvere e una ragnatela. */
export const FaldoneIcon = memo(function FaldoneIcon() {
  return (
    <svg viewBox="0 0 64 64" className="piece-svg" aria-hidden="true" focusable="false">
      <ellipse cx="32" cy="58" rx="27" ry="4" fill="#3a2447" opacity=".22" />
      <path d="M15 17l3-9 12 2 3 7zM33 17l2-10 14 2-1 8z" fill={g('paper')} {...O} strokeWidth="1.8" />
      <path d="M8 24h48l-3 32H11z" fill={g('brown')} {...O} />
      <path d="M4 15h56l-2 12H6z" fill={g('folder')} {...O} />
      <path d="M17 15v12M17 27l1 29M47 15v12M47 27l-1 29" stroke="#fff3d0" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="20.5" y="44" width="23" height="9" rx="2" fill={g('cream')} {...O} strokeWidth="1.6" /><path d="M24.5 48.5h15" {...L} strokeWidth="1.7" />
      <circle cx="32" cy="31.5" r="8.5" fill={g('coral')} {...O} /><circle cx="32" cy="31.5" r="4.8" fill="none" stroke="#8f2622" strokeWidth="1.6" />
      <path d="M32 29v5M29.5 31.5h5" stroke="#ffd9cf" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M5 15q5-4 11-2 7-4 13 0 9-3 14 0 9-3 16 2-8 3-14 1-8 3-15 0-7 3-13 1-7 2-12-2z" fill="#efe6d6" stroke="#cdbfa6" strokeWidth="1" />
      <path d="M56 27 45 37M56 34q-5 0-6-7M54 42q-10-1-11-14" fill="none" stroke="#fffaf0" strokeWidth="1.2" opacity=".85" />
    </svg>
  );
});
