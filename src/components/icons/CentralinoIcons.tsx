import type { ReactNode } from 'react';
import { L, O, Shine, Star, g } from './shared';

const HANDSET = 'M14 12q5-5 9 0l5 7q2 4-2 7l-3 2q3 8 11 12l3-3q3-3 7-1l7 5q5 4 0 9-6 7-16 4Q15 47 10 27q-2-9 4-15z';

export const centralinoIcons: ReactNode[] = [
  // 1 Post-it
  <>
    <path d="M22 9l33 5-5 34-33-5z" fill={g('coral')} {...O} />
    <path d="M9 13h38v29q-3 11-14 12H9z" fill={g('gold')} {...O} />
    <path d="M47 42q-12-1-14 12 11-1 14-12z" fill="#fff0b8" {...O} strokeWidth="1.9" />
    <path d="M16 24h23M16 32h20M16 40h11" stroke="#a9651b" strokeWidth="2.7" strokeLinecap="round" />
    <circle cx="28" cy="13" r="5" fill={g('teal')} {...O} strokeWidth="1.9" />
  </>,
  // 2 Telefonata
  <>
    <path d={HANDSET} fill={g('coral')} {...O} />
    <Shine d="M15 18q-2 8 3 17" />
    <g fill="none" stroke="#2aa9a4" strokeWidth="3.4" strokeLinecap="round">
      <path d="M36 22q5 1 6 7" /><path d="M37 13q12 2 14 15" /><path d="M38 5q18 2 21 21" />
    </g>
  </>,
  // 3 Messaggio Vocale
  <>
    <path d="M11 11h42q7 0 7 7v21q0 7-7 7H28L16 57l1-11h-6q-7 0-7-7V18q0-7 7-7z" fill={g('teal')} {...O} />
    <circle cx="17" cy="28.5" r="8" fill={g('cream')} {...O} strokeWidth="1.9" />
    <path d="M15 24.5l6.5 4-6.5 4z" fill="#e2473f" />
    <path d="M30 25v7M35 20v17M40 24v9M45 18v21M50 25v7" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    <Shine d="M12 15.5h12" o={0.6} />
  </>,
  // 4 Testimonianza
  <>
    <path d="M4 59q0-19 17-19t17 19z" fill={g('purple')} {...O} />
    <circle cx="21" cy="29" r="12" fill="#ffd3ad" {...O} />
    <path d="M9 27q0-13 12-13t12 13q-6 0-9-5-5 5-15 5z" fill="#7a4a2b" {...O} strokeWidth="1.9" />
    <circle cx="17" cy="30" r="1.7" fill="#3a2447" /><circle cx="25" cy="30" r="1.7" fill="#3a2447" />
    <ellipse cx="21" cy="35.5" rx="2.6" ry="2.1" fill="#b0413c" />
    <path d="M39 5h16q6 0 6 6v12q0 6-6 6H46l-8 7 1-8q-5-1-5-5V11q0-6 5-6z" fill={g('cream')} {...O} />
    <ellipse cx="47.5" cy="17" rx="8.5" ry="5.5" fill="#fff" {...O} strokeWidth="1.9" />
    <circle cx="47.5" cy="17" r="3.2" fill="#2aa9a4" /><circle cx="47.5" cy="17" r="1.4" fill="#3a2447" />
  </>,
  // 5 Intercettazione
  <>
    <circle cx="32" cy="32" r="31" fill={g('glow')} />
    <rect x="5" y="12" width="54" height="42" rx="6" fill={g('navy')} {...O} />
    {[19, 45].map((x) => (
      <g key={x}>
        <circle cx={x} cy="27" r="10.5" fill={g('steel')} {...O} strokeWidth="2" />
        <path d={`M${x} 18.5v5M${x - 7.5} 31l4.5-2.5M${x + 7.5} 31l-4.5-2.5`} {...L} strokeWidth="2.8" />
        <circle cx={x} cy="27" r="3" fill={g('gold')} {...O} strokeWidth="1.6" />
      </g>
    ))}
    <path d="M22 37q10 5 20 0" fill="none" stroke="#7a4a2b" strokeWidth="2.2" />
    <rect x="11" y="42" width="24" height="8" rx="2" fill="#10271f" {...O} strokeWidth="1.6" />
    <path d="M13 46h3l2-3 3 6 3-5 2 2h6" fill="none" stroke="#7dff9d" strokeWidth="1.7" strokeLinejoin="round" />
    <circle cx="42" cy="46" r="3" fill="#ff5a4e" {...O} strokeWidth="1.5" /><circle cx="51" cy="46" r="3" fill="#ffd05a" {...O} strokeWidth="1.5" />
    <Shine d="M10 17h9" />
  </>,
  // 6 Svolta in Diretta
  <>
    <circle cx="32" cy="32" r="32" fill={g('glow')} />
    <path d="m32 1 6 10 11-6 0 12 13 1-7 10 8 9-12 4 2 12-12-2-9 11-8-11-12 3 1-13-12-3 8-10-7-10 12-2 0-12 11 6z" fill={g('coral')} {...O} />
    <path d="m24 13 7 6 8-7" {...L} strokeWidth="2.4" />
    <rect x="13" y="19" width="38" height="28" rx="6" fill={g('gold')} {...O} />
    <rect x="17.5" y="23.5" width="29" height="19" rx="3.5" fill={g('screen')} {...O} strokeWidth="1.8" />
    <path d="M32 26.5v8" stroke="#fff" strokeWidth="4.6" strokeLinecap="round" /><circle cx="32" cy="39.3" r="2.5" fill="#fff" />
    <Shine d="M20.5 27.5h4" />
    <Star x={9} y={55} r={5} /><Star x={56} y={54} r={5} />
  </>,
  // 7 Linea Diretta Nazionale
  <>
    <circle cx="32" cy="32" r="32" fill={g('glow')} />
    <g fill="none" strokeWidth="3.2" strokeLinecap="round">
      <path d="M8 17Q32-9 56 17" stroke="#4b9c45" /><path d="M14 18Q32-1 50 18" stroke="#fff" /><path d="M20 19Q32 7 44 19" stroke="#e2473f" />
    </g>
    <path d="M17 31h30l10 22q2 8-6 8H13q-8 0-6-8z" fill={g('coral')} {...O} />
    <path d="M22 32v-6h6v5h8v-5h6v6" fill={g('dark')} {...O} />
    <path d="M4 27q0-12 28-12t28 12v3q0 4-4 4h-9q-4 0-4-4v-3q-11-4-22 0v3q0 4-4 4H8q-4 0-4-4z" fill={g('gold')} {...O} />
    <circle cx="32" cy="46" r="12" fill={g('cream')} {...O} />
    {[0, 45, 90, 135, 180, 225, 270].map((a) => <circle key={a} cx="32" cy="38" r="1.9" fill="#3a2447" transform={`rotate(${a - 135} 32 46)`} />)}
    <circle cx="32" cy="46" r="4.5" fill={g('teal')} {...O} strokeWidth="1.7" />
    <Shine d="M10 24q4-4 13-5" /><Shine d="M15 41l-3.5 9" />
    <Star x={6} y={46} r={5} /><Star x={58} y={44} r={5} />
  </>,
  // 8 Appello a Reti Unificate
  <>
    <circle cx="32" cy="32" r="32" fill={g('glow')} />
    <path d="M22 6 17-1M42 6l5-7" {...L} strokeWidth="2.6" /><circle cx="17" cy="-1" r="2.3" fill="#e2473f" {...O} strokeWidth="1.3" /><circle cx="47" cy="-1" r="2.3" fill="#e2473f" {...O} strokeWidth="1.3" />
    <rect x="2" y="4" width="60" height="42" rx="6" fill={g('purple')} {...O} />
    {['teal', 'gold', 'screen', 'green', 'orange', 'coral'].map((c, i) => (
      <g key={c} transform={`translate(${6 + (i % 3) * 18} ${8 + Math.floor(i / 3) * 18})`}>
        <rect width="16" height="16" rx="3" fill={g(c)} {...O} strokeWidth="1.7" />
        <path d="M3.5 14.500q0-5.5 4.5-5.500t4.5 5.500z" fill="#22306e" /><circle cx="8" cy="6.5" r="3.2" fill="#ffd9b5" stroke="#3a2447" strokeWidth="1" />
      </g>
    ))}
    <g transform="rotate(-14 32 46)">
      <path d="M24 49l3 13h7l-2-13z" fill={g('dark')} {...O} strokeWidth="1.9" />
      <path d="M17 39h9l21-10v32L26 51h-9q-4 0-4-6t4-6z" fill={g('coral')} {...O} />
      <path d="M26 39v12" {...L} strokeWidth="1.8" />
      <ellipse cx="47" cy="45" rx="5.5" ry="16.5" fill={g('gold')} {...O} /><ellipse cx="47.5" cy="45" rx="2.4" ry="9" fill="#7a2a24" />
      <Shine d="M30 41.500l9-4" />
    </g>
    <path d="M58 36l5-3M60 44h5M58 52l5 3" stroke="#e2473f" strokeWidth="3" strokeLinecap="round" />
    <Star x={7} y={55} r={5.5} />
  </>,
];
