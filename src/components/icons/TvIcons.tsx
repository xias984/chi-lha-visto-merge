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
  // 7 Regia Nazionale Rai
  <>
    <circle cx="32" cy="32" r="32" fill={g('glow')} />
    <rect x="4" y="3" width="56" height="34" rx="5" fill={g('dark')} {...O} />
    <rect x="8" y="7" width="29" height="25" rx="2.5" fill={g('screen')} {...O} strokeWidth="1.7" />
    <path d="M13 32q0-9 9.5-9t9.5 9z" fill={g('coral')} {...O} strokeWidth="1.5" /><path d="M16 20q-1-10 6.5-10T29 20l-1 4H17z" fill="#ffd05a" {...O} strokeWidth="1.5" /><circle cx="22.5" cy="18" r="4.5" fill="#ffd9b5" /><circle cx="20.8" cy="17.5" r=".8" fill="#3a2447" /><circle cx="24.2" cy="17.5" r=".8" fill="#3a2447" /><path d="M21 20q1.5 1.2 3 0" fill="none" stroke="#e2473f" strokeWidth="1" strokeLinecap="round" />
    <rect x="41" y="7" width="15" height="11" rx="2" fill={g('green')} {...O} strokeWidth="1.6" /><path d="M43 15l3.5-4 3 3 2-2 3 3" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    <rect x="41" y="21" width="15" height="11" rx="2" fill={g('gold')} {...O} strokeWidth="1.6" /><circle cx="48.5" cy="26.5" r="3" fill="#e2473f" />
    <path d="M9 36h46l8 21q1 5-4 5H5q-5 0-4-5z" fill={g('teal')} {...O} />
    {[14, 22, 30].map((x, i) => (
      <g key={x}><path d={`M${x} 41l-1.5 16`} {...L} strokeWidth="2.4" /><rect x={x - 4 - i * 0.2} y={[50, 43, 47][i]} width="6.5" height="4.5" rx="1.5" fill={g('cream')} {...O} strokeWidth="1.4" /></g>
    ))}
    {['#ff5a4e', '#ffd05a', '#7dff9d', '#ffd05a', '#7dff9d', '#ff5a4e'].map((c, i) => (
      <circle key={i} cx={39 + (i % 3) * 7.5 + (i > 2 ? 1 : 0)} cy={i > 2 ? 48.5 : 42} r="2.5" fill={c} {...O} strokeWidth="1.3" />
    ))}
    <rect x="37" y="53" width="21" height="5.5" rx="2.5" fill={g('coral')} {...O} strokeWidth="1.5" />
    <Shine d="M7 45l-2.5 8" />
    <Star x={3} y={35} r={4.5} /><Star x={61} y={35} r={4.5} />
  </>,
  // 8 Speciale Prima Serata
  <>
    <circle cx="32" cy="32" r="32" fill={g('glow')} />
    <path d="M23 9 15-1M41 9l8-10" {...L} strokeWidth="2.8" /><circle cx="15" cy="-1" r="2.6" fill={g('teal')} {...O} strokeWidth="1.4" /><circle cx="49" cy="-1" r="2.6" fill={g('teal')} {...O} strokeWidth="1.4" />
    <path d="M14 55l-4 7M50 55l4 7" {...L} strokeWidth="5" />
    <rect x="3" y="8" width="58" height="49" rx="10" fill={g('gold')} {...O} />
    <rect x="9" y="14" width="46" height="34" rx="6" fill="#22306e" {...O} strokeWidth="1.9" />
    <path d="M32 14 17 48h30z" fill={g('beam')} />
    <path d="M10 43h44v1q0 4-5 4H15q-5 0-5-4z" fill={g('brown')} {...O} strokeWidth="1.5" />
    <path d="M9 20q0-6 6-6h10q0 17-12 29-4-1-4-5zM55 20q0-6-6-6H39q0 17 12 29 4-1 4-5z" fill={g('coral')} {...O} strokeWidth="1.7" />
    <path d="M14 15q1 13-3 24M20 15q0 12-6 23M50 15q-1 13 3 24M44 15q0 12 6 23" fill="none" stroke="#a9302f" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M9 19q0-5 6-5h34q6 0 6 5-4 4-7.7 0-4 4-7.6 0-4 4-7.7 0-4 4-7.7 0-4 4-7.6 0Q13 23 9 19z" fill="#c5302b" {...O} strokeWidth="1.5" />
    <Star x={32} y={33} r={10.5} sw={2} />
    <Shine d="M29 31l2-4" w={2} />
    <circle cx="15" cy="52.5" r="2.2" fill="#ff5a4e" {...O} strokeWidth="1.3" /><path d="M22 52.500h20" stroke="#a85c10" strokeWidth="2.6" strokeLinecap="round" /><circle cx="49" cy="52.5" r="2.2" fill="#7dff9d" {...O} strokeWidth="1.3" />
    <Star x={4} y={9} r={5.5} /><Star x={60} y={9} r={5.5} />
  </>,
];
