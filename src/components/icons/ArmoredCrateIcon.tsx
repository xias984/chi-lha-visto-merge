import { memo } from 'react';
import { INK, L, O, Shine, g } from './shared';

/** Cassa Blindata della Regia: intatta con il lucchetto, oppure incrinata con il coperchio socchiuso e la luce che filtra. */
export const ArmoredCrateIcon = memo(function ArmoredCrateIcon({ cracked }: { cracked: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="piece-svg" aria-hidden="true" focusable="false">
      <ellipse cx="32" cy="59" rx="28" ry="3.6" fill="#3a2447" opacity=".25" />
      {cracked && <><circle cx="32" cy="24" r="27" fill={g('glow')} /><path d="M9 27 12 17h42l2 10z" fill={g('lit')} {...O} strokeWidth="1.6" /></>}
      <rect x="6" y="24" width="52" height="33" rx="4" fill={g('navy')} {...O} />
      <g transform={cracked ? 'rotate(-9 6 24) translate(0 -5)' : undefined}>
        <path d="M4 25V15q0-6 6-6h44q6 0 6 6v10z" fill={g('steel')} {...O} />
        <path d="M17 9v16M47 9v16" {...L} strokeWidth="1.6" />
        <g fill={INK}><circle cx="10.5" cy="17" r="1.7" /><circle cx="53.5" cy="17" r="1.7" /></g>
        <Shine d="M23 13.5h12" w={2.4} />
      </g>
      <path d="M6 29h7v28h-3q-4 0-4-4zM58 29h-7v28h3q4 0 4-4z" fill={g('steel')} {...O} strokeWidth="1.8" />
      <g fill={INK}><circle cx="9.7" cy="34" r="1.4" /><circle cx="9.7" cy="51" r="1.4" /><circle cx="54.3" cy="34" r="1.4" /><circle cx="54.3" cy="51" r="1.4" /></g>
      <rect x="15" y="43.5" width="34" height="10.5" rx="2.5" fill={g('gold')} {...O} strokeWidth="1.7" />
      <text x="32" y="51.7" textAnchor="middle" fontSize="8.6" fontWeight="900" letterSpacing=".5" fill={INK}>REGIA</text>
      {cracked ? (
        <>
          <path d="m30 24 4 6-6 4 5 5-3 4M34 30l8 3 1 6M28 34l-8 1-2 5" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m30 24 4 6-6 4 5 5-3 4M34 30l8 3 1 6M28 34l-8 1-2 5" fill="none" stroke="#ffe48f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="53" cy="11" r="9" fill={g('coral')} {...O} stroke="#fff" />
          <text x="53" y="15.2" textAnchor="middle" fontSize="12" fontWeight="900" fill="#fff">1</text>
        </>
      ) : (
        <>
          <path d="M26 28v-6q0-6 6-6t6 6v6" {...L} strokeWidth="6.4" /><path d="M26 28v-6q0-6 6-6t6 6v6" fill="none" stroke="#dfe5f2" strokeWidth="2.8" />
          <rect x="22" y="26" width="20" height="15" rx="4" fill={g('gold')} {...O} /><circle cx="32" cy="32" r="2.2" fill={INK} /><path d="M32 32v4.5" {...L} strokeWidth="2.4" />
        </>
      )}
    </svg>
  );
});
