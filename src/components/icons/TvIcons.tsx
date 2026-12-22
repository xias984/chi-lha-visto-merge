import type { ReactNode } from 'react';
import { L, O, Shine, Star, g } from './shared';

export const tvIcons: ReactNode[] = [
  // 1 Microfono
  <g key="mic" transform="rotate(35 32 32)">
    <path d="M27 30h10l-2 27q-3 3-6 0z" fill={g('dark')} {...O} />
    <rect x="22" y="23" width="20" height="10" rx="2.5" fill={g('coral')} {...O} />
    <circle cx="32" cy="15" r="12" fill={g('teal')} {...O} />
    <path d="M23 9q9 5 18 0M21 15q11 6 22 0M24 22q8 3 16 0" {...L} strokeWidth="1.5" opacity=".5" />
    <Shine d="M25 12q2-4 6-5" />
    <path d="M27 28h10" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
  </g>,
  // 2 Cuffie
  <>
    <path d="M12 38V31q0-21 20-21t20 21v7" {...L} strokeWidth="9" />
    <path d="M12 38V31q0-21 20-21t20 21v7" fill="none" stroke="#f6b73c" strokeWidth="4.6" />
    <rect x="5" y="31" width="15" height="22" rx="6.5" fill={g('navy')} {...O} />
    <rect x="44" y="31" width="15" height="22" rx="6.5" fill={g('navy')} {...O} />
    <path d="M52 53q0 6-9 6h-6" {...L} strokeWidth="2.6" />
    <rect x="28" y="55" width="11" height="7" rx="3.5" fill={g('coral')} {...O} strokeWidth="1.9" />
    <Shine d="M10 37v9M49 37v9" />
  </>,
  // 3 Telecamera
  <>
    <path d="M28 45 17 61M34 45l11 16M31 45v15" {...L} strokeWidth="3.4" />
    <circle cx="19" cy="13" r="8" fill={g('dark')} {...O} /><circle cx="36" cy="13" r="8" fill={g('dark')} {...O} />
    <circle cx="19" cy="13" r="2.5" fill="#ffd873" /><circle cx="36" cy="13" r="2.5" fill="#ffd873" />
    <rect x="8" y="20" width="37" height="26" rx="5" fill={g('teal')} {...O} />
    <path d="M45 28l13-7v24l-13-7z" fill={g('dark')} {...O} />
    <path d="M54.5 26v14" stroke="#8fe6ff" strokeWidth="3" strokeLinecap="round" />
    <circle cx="25" cy="33" r="7.5" fill={g('cream')} {...O} strokeWidth="1.9" /><circle cx="25" cy="33" r="3.2" fill="#e2473f" />
    <circle cx="39.5" cy="25.5" r="2" fill="#ff5a4e" />
    <Shine d="M12.5 25h6" />
  </>,
  // 4 Faro
  <>
    <path d="M24 34 4 62h48L42 34z" fill={g('beam')} />
    <path d="M33 5v7" {...L} strokeWidth="5" />
    <path d="M14 22q0-11 19-11t19 11" {...L} strokeWidth="4" />
    <path d="M20 17h26l4 19H16z" fill={g('dark')} {...O} />
    <path d="M10 37l6-13M56 37l-6-13" {...L} strokeWidth="1" opacity="0" />
    <path d="M16 34 6 44l2 4 11-7zM50 34l10 10-2 4-11-7z" fill={g('navy')} {...O} strokeWidth="1.9" />
    <ellipse cx="33" cy="37" rx="17" ry="7" fill={g('gold')} {...O} />
    <ellipse cx="33" cy="37.5" rx="10" ry="3.7" fill="#fffbe0" />
    <Shine d="M23 22l-1.5 8" />
    <path d="M33 49v8M21 48l-4 7M45 48l4 7" stroke="#ffc93d" strokeWidth="3" strokeLinecap="round" />
  </>,
  // 5 Regia Mobile
  <>
    <circle cx="32" cy="32" r="31" fill={g('glow')} />
    <path d="M22 20v-5" {...L} strokeWidth="3.6" />
    <path d="M10 5q3 13 21 11Q28 2 10 5z" fill={g('steel')} {...O} strokeWidth="2" /><path d="m20 11 7-7" {...L} strokeWidth="2" /><circle cx="28" cy="3.5" r="2.2" fill="#e2473f" />
    <path d="M4 25q0-5 5-5h31v31H4z" fill={g('navy')} {...O} />
    <path d="M40 27h9q3 0 5 3l6 9v12H40z" fill={g('coral')} {...O} />
    <path d="M44 31h5l5 8H44z" fill={g('screen')} {...O} strokeWidth="1.7" />
    <path d="M4 42h36" stroke="#ffc846" strokeWidth="3.4" />
    <rect x="10" y="26" width="22" height="11" rx="2.5" fill={g('cream')} {...O} strokeWidth="1.6" />
    <path d="M14.5 29h6M17.5 29v5.5M23 29l2.3 5.5 2.3-5.5" fill="none" stroke="#e2473f" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    {[16, 48].map((x) => <g key={x}><circle cx={x} cy="51" r="7" fill={g('dark')} {...O} /><circle cx={x} cy="51" r="2.6" fill="#f2f5fb" /></g>)}
  </>,
  // 6 Satellite
  <>
    <circle cx="32" cy="32" r="32" fill={g('glow')} />
    <circle cx="13" cy="54" r="17" fill={g('green')} {...O} /><path d="M2 48q8-4 10 2t10 2 5 9" fill="none" stroke="#8fe6ff" strokeWidth="4" strokeLinecap="round" />
    <g transform="rotate(-35 36 28)">
      <path d="M23 28h26" {...L} strokeWidth="4" />
      {[3, 49].map((x) => (
        <g key={x}><rect x={x} y="19" width="20" height="18" rx="2" fill={g('screen')} {...O} /><path d={`M${x + 6.7} 19v18M${x + 13.3} 19v18M${x} 28h20`} {...L} strokeWidth="1.3" /></g>
      ))}
      <rect x="27" y="17" width="18" height="22" rx="5" fill={g('gold')} {...O} />
      <circle cx="36" cy="25" r="4" fill="#e2473f" {...O} strokeWidth="1.6" />
      <path d="M27 39q9 10 18 0z" fill={g('steel')} {...O} />
    </g>
    <g fill="none" stroke="#e2473f" strokeWidth="2.8" strokeLinecap="round"><path d="M32 46q0 5-4 7M39 47q0 8-6 11" /></g>
    <Star x={10} y={12} r={5.5} /><Star x={56} y={55} r={5} />
  </>,
];
