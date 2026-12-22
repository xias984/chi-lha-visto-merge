import type { ReactNode } from 'react';
import type { ClueIcon } from '../../data/story';
import { BOLT, INK, L, O, Shine, Star, g } from './shared';

function Svg({ children, vb = '0 0 32 32' }: { children: ReactNode; vb?: string }) {
  return <svg viewBox={vb} className="ui-svg" aria-hidden="true" focusable="false">{children}</svg>;
}

export const CoinIcon = () => (
  <Svg>
    <circle cx="16" cy="16" r="13" fill={g('gold')} {...O} /><circle cx="16" cy="16" r="9" fill="#ffd45e" stroke="#c97a16" strokeWidth="1.5" />
    <rect x="10.5" y="12" width="11" height="8" rx="2" fill="#a85c10" /><path d="m13 9.5 3 2.5 3-2.5" fill="none" stroke="#a85c10" strokeWidth="1.7" strokeLinecap="round" />
    <Shine d="M7.5 13q1.5-4 5-5.5" w={2} />
  </Svg>
);
export const ClueStarIcon = () => (
  <Svg><Star x={16} y={17} r={14} fill={g('teal')} sw={2.2} /><circle cx="16" cy="16.5" r="4" fill="#eafffb" stroke={INK} strokeWidth="1.6" /><path d="m19 19.5 3 3" stroke={INK} strokeWidth="2.4" strokeLinecap="round" /></Svg>
);
export const EnergyIcon = () => (
  <Svg><path d={BOLT} transform="translate(6.5 2) scale(1.25 1.18)" fill={g('gold')} {...O} strokeWidth="1.9" /></Svg>
);
export const ChestIcon = () => (
  <Svg vb="0 0 64 64">
    <path d="M8 30q0-19 24-19t24 19z" fill={g('orange')} {...O} /><rect x="6" y="29" width="52" height="27" rx="5" fill={g('brown')} {...O} />
    <path d="M17 14v42M47 14v42" stroke="#ffd05a" strokeWidth="5" /><path d="M6 31h52" {...L} strokeWidth="3" />
    <circle cx="32" cy="35" r="10" fill={g('navy')} {...O} /><path d={BOLT} transform="translate(25.8 26) scale(.8 .76)" fill={g('gold')} {...O} strokeWidth="1.5" />
  </Svg>
);
export const EnvelopeIcon = () => (
  <Svg vb="0 0 64 64">
    <rect x="5" y="15" width="54" height="38" rx="5" fill={g('cream')} {...O} /><path d="M7 51 26 33M57 51 38 33" {...L} strokeWidth="1.8" />
    <path d="M6 17q26 40 52 0-1-2-4-2H10q-3 0-4 2z" fill={g('gold')} {...O} /><circle cx="32" cy="36" r="9" fill={g('coral')} {...O} /><Star x={32} y={36.5} r={5.5} fill="#ffe48f" sw={1} />
    <Shine d="M13 20h9" w={2.4} />
  </Svg>
);
export const FlashTvIcon = () => (
  <Svg vb="0 0 64 64">
    <path d="m22 6 10 12L42 6" {...L} strokeWidth="3" /><circle cx="22" cy="6" r="3" fill={g('coral')} {...O} strokeWidth="1.5" /><circle cx="42" cy="6" r="3" fill={g('coral')} {...O} strokeWidth="1.5" />
    <rect x="9" y="17" width="46" height="36" rx="9" fill={g('orange')} {...O} /><rect x="14" y="22" width="36" height="26" rx="6" fill={g('screen')} {...O} strokeWidth="1.8" />
    <path d={BOLT} transform="translate(24 24) scale(1.06 1.04)" fill={g('gold')} {...O} strokeWidth="1.8" /><Shine d="M18 30q0-4 4-4" />
  </Svg>
);
export const GearIcon = () => (
  <Svg>
    <g fill={g('steel')} {...O} strokeWidth="1.9">
      <path d="M13 3h6l1 4 3 1.5 4-1.5 3 5-3 3v3l3 3-3 5-4-1.5L20 26l-1 4h-6l-1-4-3-1.5L5 26l-3-5 3-3v-3l-3-3 3-5 4 1.5L12 7z" /><circle cx="16" cy="16.5" r="4.5" fill="#4461bd" />
    </g>
  </Svg>
);
export const BookIcon = () => (
  <Svg><path d="M16 8q-5-4-12-3v20q7-1 12 3 5-4 12-3V5q-7-1-12 3z" fill={g('cream')} {...O} /><path d="M16 8v20" {...L} /><path d="M8 11h4M8 16h4M20 11h4M20 16h4" stroke="#e2473f" strokeWidth="2" strokeLinecap="round" /></Svg>
);
/** Cassettiera dell'Archivio */
export const ArchiveIcon = () => (
  <Svg><path d="M9 9 11 3h11l2 6z" fill={g('paper')} {...O} strokeWidth="1.8" /><rect x="4" y="8" width="24" height="21" rx="4" fill={g('folder')} {...O} /><path d="M4 18.5h24" {...L} /><path d="M12.5 13.5h7M12.5 24h7" {...L} strokeWidth="3" /></Svg>
);
/** Clessidra: generatore a riposo */
export const RestIcon = () => (
  <Svg><path d="M8 5q0 7 6 11-6 4-6 11h16q0-7-6-11 6-4 6-11z" fill="#d8f4ff" {...O} /><path d="M11 9h10q-1.5 3.5-5 6-3.5-2.5-5-6zM11 26q1-4 5-5.5 4 1.5 5 5.5z" fill="#f0982a" /><path d="M6 4.5h20M6 27.5h20" {...L} strokeWidth="3.6" /></Svg>
);
export const LockIcon = () => (
  <Svg><path d="M10 15v-4q0-6 6-6t6 6v4" {...L} strokeWidth="4" /><rect x="6" y="14" width="20" height="14" rx="4" fill={g('gold')} {...O} /><circle cx="16" cy="20" r="2" fill={INK} /><path d="M16 20v4" {...L} /></Svg>
);
export const CheckIcon = () => (
  <Svg><circle cx="16" cy="16" r="13" fill={g('green')} {...O} /><path d="m9.5 16.5 4.5 4.5 8.5-9.5" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></Svg>
);
export const ArrowIcon = () => (
  <Svg vb="0 0 16 16"><path d="M2 8h10M8 3.5 12.5 8 8 12.5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></Svg>
);
export const InfoIcon = () => (
  <Svg vb="0 0 16 16"><circle cx="8" cy="8" r="7" fill="currentColor" stroke="#fff" strokeWidth="1.6" /><path d="M8 7.6v3.6" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" /><circle cx="8" cy="4.7" r="1.25" fill="#fff" /></Svg>
);
export const PhoneIcon = () => (
  <Svg vb="0 0 64 64"><path d="M14 12q5-5 9 0l5 7q2 4-2 7l-3 2q3 8 11 12l3-3q3-3 7-1l7 5q5 4 0 9-6 7-16 4Q15 47 10 27q-2-9 4-15z" fill={g('coral')} {...O} /><g fill="none" stroke="#ffd873" strokeWidth="4" strokeLinecap="round"><path d="M38 20q6 2 7 8" /><path d="M39 10q14 2 16 17" /></g></Svg>
);
export const TabRedazione = () => (
  <Svg><rect x="3" y="4" width="11" height="11" rx="3" fill={g('coral')} {...O} /><rect x="18" y="4" width="11" height="11" rx="3" fill={g('gold')} {...O} /><rect x="3" y="18" width="11" height="11" rx="3" fill={g('teal')} {...O} /><rect x="18" y="18" width="11" height="11" rx="3" fill={g('purple')} {...O} /></Svg>
);
export const TabStudio = () => (
  <Svg><path d="m10 3 6 6 6-6" {...L} /><rect x="3" y="9" width="26" height="19" rx="5" fill={g('orange')} {...O} /><rect x="7" y="13" width="14" height="11" rx="2.5" fill={g('screen')} {...O} strokeWidth="1.6" /><circle cx="25" cy="15.5" r="1.6" fill={INK} /><circle cx="25" cy="21" r="1.6" fill={INK} /></Svg>
);
/** Televisore con il tasto Play: rivedi la sigla */
export const TvPlayIcon = () => (
  <Svg><path d="m10 3 6 6 6-6" {...L} /><rect x="3" y="9" width="26" height="19" rx="5" fill={g('coral')} {...O} /><rect x="7" y="12.5" width="18" height="12" rx="3" fill={g('cream')} {...O} strokeWidth="1.6" /><path d="M13.5 15v7l6-3.5z" fill={INK} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" /></Svg>
);
export const SoundIcon = ({ on }: { on: boolean }) => (
  <Svg>
    <path d="M4 12h5l8-7v22l-8-7H4z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d={on ? 'M21 11.5q4 4.5 0 9M24.5 7.5q7.5 8.5 0 17' : 'm21.5 12 7.5 8M29 12l-7.5 8'} fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
  </Svg>
);
export const MusicIcon = () => (
  <Svg><path d="M11.5 23V7.5L26 4.5V20" {...L} strokeWidth="3" /><path d="M11.5 12.5 26 9.5" {...L} strokeWidth="3" /><ellipse cx="8" cy="24" rx="4.8" ry="3.9" fill={g('coral')} {...O} /><ellipse cx="22.5" cy="21" rx="4.8" ry="3.9" fill={g('coral')} {...O} /></Svg>
);
export const TabIndagine = () => (
  <Svg><path d="m20 20 8 8" {...L} strokeWidth="6.5" /><path d="m21 21 6.5 6.5" stroke="#f6b73c" strokeWidth="2.8" strokeLinecap="round" /><circle cx="13.5" cy="13.5" r="10" fill="#d8f4ff" {...O} /><path d="M10.5 11.5q0-3 3-3t3 2.8q0 1.7-3 3.2v1" fill="none" stroke="#e2473f" strokeWidth="2.4" strokeLinecap="round" /><circle cx="13.5" cy="18.6" r="1.4" fill="#e2473f" /></Svg>
);

/* ---------- Indizi della bacheca (64x64) ---------- */
export const clueArt: Record<ClueIcon, ReactNode> = {
  macchia: (
    <>
      <rect x="6" y="40" width="52" height="12" rx="2" fill={g('brown')} {...O} />
      <path d="M10 40q20-7 44 0" fill="#d29a62" stroke="none" />
      <ellipse cx="32" cy="29" rx="20" ry="14" fill="none" stroke="#7a431f" strokeWidth="5" /><ellipse cx="33" cy="30" rx="15" ry="9.5" fill="none" stroke="#a96a38" strokeWidth="1.8" />
      <circle cx="56" cy="16" r="3" fill="#7a431f" /><circle cx="8" cy="13" r="2" fill="#7a431f" />
    </>
  ),
  foto: (
    <>
      <rect width="64" height="64" fill="#7fa0bf" /><path d="M0 50h64v14H0z" fill="#5d7793" />
      <path d="M18 56q0-24 14-24t14 24z" fill="#34466b" /><circle cx="32" cy="22" r="11" fill="#e8c9a8" />
      <path d="M20 20q12-6 24 0-1 8-7 7-3 0-5-3-2 3-5 3-6 1-7-7z" fill="#3a2447" /><circle cx="27" cy="21.5" r="2" fill="#fff" /><circle cx="37" cy="21.5" r="2" fill="#fff" />
      <rect x="40" y="36" width="19" height="14" rx="3" fill="#e2473f" {...O} strokeWidth="1.8" />
      <ellipse cx="25" cy="58" rx="7" ry="3.5" fill="#ff9fb0" /><ellipse cx="40" cy="58" rx="7" ry="3.5" fill="#ff9fb0" />
    </>
  ),
  scontrino: (
    <>
      <path d="M15 4h34v54l-6-4-5 4-6-4-6 4-5-4-6 4z" fill={g('paper')} {...O} />
      <path d="M21 14q11-6 22 0-1 7-6 6-3 0-5-3-2 3-5 3-5 1-6-6z" fill={g('purple')} {...O} strokeWidth="1.7" />
      <path d="M21 29h13M40 29h4M21 36h11M40 36h4M21 44h23" stroke="#8b7a94" strokeWidth="2.3" strokeLinecap="round" />
    </>
  ),
  nastro: (
    <>
      <rect x="4" y="14" width="56" height="37" rx="5" fill={g('dark')} {...O} /><rect x="11" y="19" width="42" height="9" rx="2" fill={g('cream')} {...O} strokeWidth="1.6" />
      <path d="M16 23.5h21" stroke="#e2473f" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="15" y="32" width="34" height="13" rx="6.5" fill="#d8f4ff" {...O} strokeWidth="1.7" /><circle cx="23" cy="38.5" r="4" fill={INK} /><circle cx="41" cy="38.5" r="4" fill={INK} />
      <path d="M46 4h12L48 12h11" fill="none" stroke="#5876d6" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
    </>
  ),
  vocale: (
    <>
      <path d="M10 11h44q6 0 6 7v20q0 7-6 7H28L15 57l1-12h-6q-6 0-6-7V18q0-7 6-7z" fill={g('teal')} {...O} />
      <path d="M12 26v6M18 21v16M24 25v8" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M31 35q3-2 3-9 0-7 8-7t8 7q0 7 3 9z" fill={g('gold')} {...O} strokeWidth="1.9" /><circle cx="42" cy="38" r="2.6" fill={INK} />
    </>
  ),
  chiave: (
    <>
      <path d="M28 32h31v9h-6v-5h-5v7h-6v-7H28z" fill={g('gold')} {...O} /><circle cx="19" cy="34" r="14" fill={g('gold')} {...O} /><circle cx="19" cy="34" r="6" fill={g('cream')} {...O} />
      <path d="M17 22 28 7" {...L} strokeWidth="1.8" /><rect x="26" y="3" width="17" height="14" rx="3" fill={g('coral')} {...O} strokeWidth="1.9" />
      <path d="M32 6.5h5l-2.5 3q3 0 2.5 2.5-2 2-5 1" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  campanello: (
    <>
      <circle cx="32" cy="32" r="32" fill={g('glow')} /><path d="M32 8V3" {...L} strokeWidth="5" />
      <circle cx="32" cy="51" r="5.5" fill={g('coral')} {...O} /><path d="M9 48q8-5 8-19 0-21 15-21t15 21q0 14 8 19z" fill={g('gold')} {...O} />
      <Shine d="M23 20q2-6 6-7" w={3.5} /><Star x={9} y={16} r={5.5} /><Star x={56} y={20} r={5.5} />
    </>
  ),
};
