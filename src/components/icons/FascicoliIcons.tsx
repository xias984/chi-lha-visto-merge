import type { ReactNode } from 'react';
import { L, O, Shine, Star, g } from './shared';

export const fascicoliIcons: ReactNode[] = [
  // 1 Appunto
  <>
    <path d="M13 11l33-3 5 42-9 7-25 1z" fill={g('paper')} {...O} />
    <path d="M51 50l-10-1 1 8z" fill="#e8cf9c" {...O} strokeWidth="1.8" />
    <path d="M20 21l22-2M21 29l22-2M22 37l14-1" fill="none" stroke="#6f86cf" strokeWidth="2.6" strokeLinecap="round" />
    <g transform="rotate(38 46 38)">
      <path d="M42 16h8v28l-4 8-4-8z" fill={g('gold')} {...O} strokeWidth="1.9" />
      <path d="M42 16v-3q0-3 4-3t4 3v3z" fill="#ff8d86" {...O} strokeWidth="1.9" />
      <path d="M42 44h8l-4 8z" fill="#ffe9c7" {...O} strokeWidth="1.7" />
    </g>
  </>,
  // 2 Foto sfocata
  <>
    <g transform="rotate(-7 32 32)">
      <rect x="11" y="7" width="42" height="50" rx="3" fill={g('paper')} {...O} />
      <rect x="16" y="12" width="32" height="31" rx="1.5" fill="#8fb4cf" {...O} strokeWidth="1.8" />
      <g opacity=".45" fill="#33486e">
        <circle cx="30" cy="25" r="6.5" /><path d="M20 43q0-12 10-12t10 12z" />
      </g>
      <g opacity=".5" fill="#33486e">
        <circle cx="34" cy="25" r="6.5" /><path d="M24 43q0-12 10-12t10 12z" />
      </g>
      <path d="M17 19h8M38 17h9M17 36h5M41 33h6" stroke="#dcecf6" strokeWidth="2.2" strokeLinecap="round" opacity=".8" />
      <path d="M22 50h20" stroke="#c7a97b" strokeWidth="2.6" strokeLinecap="round" />
    </g>
    <circle cx="50" cy="14" r="8.5" fill={g('coral')} {...O} strokeWidth="2" />
    <path d="M47.5 12q0-3 2.7-3t2.5 2.6q0 1.6-2.6 3v1" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    <circle cx="50.2" cy="18.6" r="1.2" fill="#fff" />
  </>,
  // 3 Fascicolo
  <>
    <path d="M6 17q0-4 4-4h13l5 6h24q4 0 4 4v27H6z" fill="#cf8a22" {...O} />
    <path d="M13 12l35-2 3 34H13z" fill={g('paper')} {...O} strokeWidth="1.8" />
    <path d="M19 18l24-1M19 23l20-1" stroke="#8ea0d6" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M4 29q0-3 4-3h48q4 0 4 3l-4 23q-1 4-5 4H13q-4 0-5-4z" fill={g('folder')} {...O} />
    <rect x="19" y="35" width="26" height="12" rx="2.5" fill={g('cream')} {...O} strokeWidth="1.7" />
    <path d="M24 41h16" stroke="#e2473f" strokeWidth="2.6" strokeLinecap="round" />
    <Shine d="M10 31l2.5 15" />
  </>,
  // 4 Identikit
  <>
    <rect x="10" y="8" width="44" height="51" rx="4" fill={g('brown')} {...O} />
    <rect x="14.5" y="14" width="35" height="41" rx="2" fill={g('paper')} {...O} strokeWidth="1.8" />
    <rect x="23" y="4" width="18" height="10" rx="3" fill={g('steel')} {...O} strokeWidth="1.9" />
    <path d="M22 32q0-11 10-11t10 11v5q0 11-10 11T22 37z" fill="#ffd9b5" {...O} strokeWidth="1.8" />
    <path d="M21 32q-1-14 11-14t11 14l-4-6H26z" fill="#6b4a86" {...O} strokeWidth="1.7" />
    <path d="M25 32h6M34 32h6" {...L} strokeWidth="2.4" />
    <path d="M32 33l-1.5 5h3" {...L} strokeWidth="1.5" />
    <path d="M32 40q-4-2-7 2 4 2 7 0 3 2 7 0-3-4-7-2z" fill="#5a3a24" {...O} strokeWidth="1.2" />
    <path d="M44 47l7 7M51 47l-7 7" stroke="#e2473f" strokeWidth="3" strokeLinecap="round" />
  </>,
  // 5 Dossier Segreto
  <>
    <circle cx="32" cy="32" r="31" fill={g('glow')} />
    <path d="M15 9l34-3 4 44-33 5z" fill={g('paper')} {...O} strokeWidth="1.8" />
    <rect x="9" y="12" width="42" height="46" rx="4" fill={g('coral')} {...O} />
    <path d="M17 12v46" {...L} strokeWidth="1.7" />
    <rect x="22" y="18" width="24" height="10" rx="2" fill={g('cream')} {...O} strokeWidth="1.7" />
    <path d="M26 23h16" {...L} strokeWidth="2.2" />
    <path d="M9 44h42M34 28v30" fill="none" stroke="#ffd873" strokeWidth="3" />
    <circle cx="34" cy="44" r="8.5" fill={g('gold')} {...O} strokeWidth="2" />
    <rect x="30" y="43" width="8" height="6" rx="1.3" fill="#3a2447" />
    <path d="M31.5 43v-2q0-2.5 2.5-2.5t2.5 2.5v2" {...L} strokeWidth="1.7" />
    <Shine d="M12.8 18v22" />
  </>,
  // 6 Prova Regina
  <>
    <circle cx="32" cy="32" r="32" fill={g('glow')} />
    <path d="m44 45 11 12" {...L} strokeWidth="10" />
    <path d="m44.5 45.5 10 11" stroke="#e2473f" strokeWidth="5" strokeLinecap="round" />
    <circle cx="30" cy="33" r="20" fill={g('gold')} {...O} />
    <circle cx="30" cy="33" r="14.5" fill="#d8f4ff" {...O} strokeWidth="1.9" />
    <g fill="none" stroke="#5a78d0" strokeWidth="2" strokeLinecap="round">
      <path d="M24 41q-3-8 0-13 6-6 12 0 3 5 0 13" /><path d="M28 42q-2-8 0-11 2-2 4 0 2 4 0 11" /><path d="M20 35q0-10 5-12" />
    </g>
    <path d="M17 15 14 2l9 6 7-7 7 7 9-6-3 13q-13-4-26 0z" fill={g('gold')} {...O} />
    <circle cx="30" cy="9.5" r="2.3" fill="#e2473f" /><circle cx="21" cy="11" r="1.7" fill="#2aa9a4" /><circle cx="39" cy="11" r="1.7" fill="#2aa9a4" />
    <Shine d="M20 30q2-6 7-8" />
    <Star x={56} y={22} r={5.5} /><Star x={7} y={51} r={5.5} />
  </>,
  // 7 Faldone Blindato
  <>
    <circle cx="32" cy="32" r="32" fill={g('glow')} />
    <path d="M14 14l4-11 14 3 2 8zM31 14l4-12 14 4-2 10z" fill={g('paper')} {...O} strokeWidth="1.8" />
    <path d="M22 9l7 1M39 8l6 1.5" stroke="#8ea0d6" strokeWidth="2" strokeLinecap="round" />
    <path d="M13 57h7v5h-7zM44 57h7v5h-7z" fill={g('dark')} {...O} strokeWidth="1.8" />
    <rect x="5" y="12" width="54" height="46" rx="7" fill={g('navy')} {...O} />
    <rect x="11" y="18" width="42" height="34" rx="4" fill={g('steel')} {...O} strokeWidth="1.9" />
    <path d="M11 23.500V22q0-4 4-4h4l-8 9zM53 46.500V48q0 4-4 4h-4l8-9z" fill="#f6b73c" />
    <path d="M27 18l-16 17M53 35 37 52" stroke="#f6b73c" strokeWidth="3.6" />
    <rect x="11" y="18" width="42" height="34" rx="4" {...L} strokeWidth="1.9" />
    <path d="M3 24h6M3 45h6" {...L} strokeWidth="5.5" />
    <circle cx="32" cy="35" r="12" fill={g('gold')} {...O} />
    <path d="M32 21v28M18 35h28" {...L} strokeWidth="4.6" />
    <path d="M32 21.500v27M18.5 35h27" stroke="#ffe48f" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="32" cy="35" r="5.5" fill={g('coral')} {...O} strokeWidth="1.9" />
    <path d="M32 33.500v3" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    <Shine d="M8.5 31v9" />
    <Star x={57} y={9} r={5.5} /><Star x={6} y={9} r={4.5} />
  </>,
  // 8 Sentenza in Diretta
  <>
    <circle cx="32" cy="32" r="32" fill={g('glow')} />
    <path d="M15 6h34q6 0 6 6v5H45v31q0 7-7 7H11q6-1 6-7V13q0-5-2-7z" fill={g('paper')} {...O} />
    <path d="M45 17v-5q0-6 5-6t5 6v5z" fill="#e8cf9c" {...O} strokeWidth="1.8" />
    <path d="M5 48h29q-1 7 4 7H11q-6 0-6-7z" fill="#e8cf9c" {...O} strokeWidth="1.8" />
    <path d="M23 13h16M23 20h16" stroke="#5876d6" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M23 27h9M23 33h6" stroke="#8ea0d6" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M12 38l-3 13 5-3 4 4 1-13z" fill="#a9302f" {...O} strokeWidth="1.6" />
    <circle cx="14" cy="34" r="8" fill={g('coral')} {...O} strokeWidth="2" /><Star x={14} y={34.3} r={5} fill="#ffe48f" sw={1} />
    <ellipse cx="46" cy="59" rx="16" ry="4" fill={g('brown')} {...O} /><path d="M35 54h22l3 5H32z" fill={g('gold')} {...O} strokeWidth="1.9" />
    <g transform="rotate(-38 46 38)">
      <path d="M43.5 40h5v26q-2.5 2-5 0z" transform="rotate(75 46 40)" fill={g('brown')} {...O} strokeWidth="1.9" />
      <rect x="37" y="28" width="18" height="22" rx="2" fill={g('brown')} {...O} />
      <rect x="34.5" y="24" width="23" height="7" rx="3" fill={g('gold')} {...O} /><rect x="34.5" y="47" width="23" height="7" rx="3" fill={g('gold')} {...O} />
      <Shine d="M41 34v9" />
    </g>
    <Star x={58} y={26} r={5} /><Star x={6} y={13} r={5} />
  </>,
];
