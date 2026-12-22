import type { ReactNode } from 'react';
import { BOLT, L, O, Shine, Star, Steam, g } from './shared';

export const caffeIcons: ReactNode[] = [
  // 1 Cialda
  <>
    <ellipse cx="32" cy="50" rx="21" ry="5" fill="#3a2447" opacity=".15" />
    <circle cx="32" cy="33" r="21" fill={g('cream')} {...O} />
    <circle cx="32" cy="33" r="14.5" fill={g('brown')} {...O} strokeWidth="1.8" />
    <circle cx="32" cy="33" r="18" fill="none" stroke="#c9a56b" strokeWidth="1.4" strokeDasharray="2.5 3" />
    <path d="M25 27q7 4 4 12M34 25q7 5 3 15" fill="none" stroke="#4a2513" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M50 24l7-4 1 7z" fill={g('coral')} {...O} strokeWidth="1.8" />
    <Shine d="M17 26q3-8 11-10" />
  </>,
  // 2 Espresso
  <>
    <Steam x={29} y={21} />
    <ellipse cx="30" cy="51" rx="23" ry="5.5" fill={g('coral')} {...O} />
    <path d="M42 31h5q8 0 8 6t-9 7h-5" {...L} strokeWidth="6.5" />
    <path d="M42 31h5q8 0 8 6t-9 7h-5" fill="none" stroke="#fff8e6" strokeWidth="2.6" />
    <path d="M14 27h31v10q0 13-15.5 13T14 37z" fill={g('cream')} {...O} />
    <ellipse cx="29.5" cy="27" rx="15.5" ry="4.5" fill="#5b2d17" {...O} />
    <ellipse cx="28" cy="26.5" rx="8" ry="1.7" fill="#c98446" />
    <Shine d="M19 35q0 6 4 9" />
  </>,
  // 3 Cappuccino
  <>
    <ellipse cx="30" cy="53" rx="25" ry="5.5" fill={g('gold')} {...O} />
    <path d="M46 28h4q9 0 8 8t-12 8" {...L} strokeWidth="7" />
    <path d="M46 28h4q9 0 8 8t-12 8" fill="none" stroke="#3dbbb0" strokeWidth="3" />
    <path d="M8 24h42v9q0 18-21 18T8 33z" fill={g('teal')} {...O} />
    <path d="M8 24q-1-8 8-8 3-7 13-6 9-3 13 5 9 0 8 9-4 5-21 5T8 24z" fill={g('cream')} {...O} />
    <path d="M29 26q-9-5-6-9 3-2 6 1 3-3 6-1 3 4-6 9z" fill="#a95f30" />
    <Shine d="M14 33q1 8 7 12" />
  </>,
  // 4 Termos
  <>
    <ellipse cx="32" cy="58" rx="16" ry="3.5" fill="#3a2447" opacity=".15" />
    <path d="M44 27h5q6 0 6 6v9q0 6-6 6h-5" {...L} strokeWidth="7" />
    <path d="M44 27h5q6 0 6 6v9q0 6-6 6h-5" fill="none" stroke="#ffcf5c" strokeWidth="3" />
    <rect x="18" y="19" width="27" height="38" rx="6" fill={g('green')} {...O} />
    <path d="M18 27h27M18 50h27" {...L} strokeWidth="1.8" />
    <path d="M21 19v-9q0-5 5-5h11q5 0 5 5v9z" fill={g('steel')} {...O} />
    <path d="M21 13h21" {...L} strokeWidth="1.6" />
    <circle cx="31.5" cy="38.5" r="9" fill={g('cream')} {...O} strokeWidth="1.8" />
    <path d="M28 34h7l-4 4q5 0 4 4-2 3-7 1" fill="none" stroke="#247a3e" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <Shine d="M22.5 30v15M25 9v6" />
  </>,
  // 5 Tazza della Sciarelli
  <>
    <circle cx="30" cy="32" r="30" fill={g('glow')} />
    <Steam x={28} y={15} />
    <path d="M44 26h4q9 0 9 9t-9 9h-4" {...L} strokeWidth="8" />
    <path d="M44 26h4q9 0 9 9t-9 9h-4" fill="none" stroke="#ffc846" strokeWidth="3.6" />
    <path d="M10 19h36v30q0 8-8 8H18q-8 0-8-8z" fill={g('navy')} {...O} />
    <ellipse cx="28" cy="19" rx="18" ry="4.6" fill={g('gold')} {...O} />
    <ellipse cx="28" cy="19.5" rx="13.5" ry="2.6" fill="#5b2d17" />
    <path d="M10 49h36" stroke="#ffc846" strokeWidth="2.6" />
    <path d="m32 42 6 6" {...L} strokeWidth="5" />
    <circle cx="27" cy="36" r="8" fill={g('cream')} {...O} strokeWidth="2" />
    <path d="M30 33q-3-3-5-1t2 4 1 4-5-1" fill="none" stroke="#e2473f" strokeWidth="2.4" strokeLinecap="round" />
    <Shine d="M14.5 27v15" />
  </>,
  // 6 Super Ricarica Diretta
  <>
    <circle cx="32" cy="32" r="32" fill={g('glow')} />
    <path d="M38 14 43 3l7 2" {...L} strokeWidth="5.5" />
    <path d="M38 14 43 3l7 2" fill="none" stroke="#6fe0d2" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M15 18h34l-5 36q-1 5-6 5H26q-5 0-6-5z" fill={g('coral')} {...O} />
    <path d="M12 18q1-9 10-9h20q9 0 10 9z" fill={g('gold')} {...O} />
    <path d="M17.5 47h29l-1 7q-1 5-7 5h-13q-6 0-7-5z" fill={g('purple')} {...O} strokeWidth="1.8" />
    <circle cx="32" cy="33" r="11" fill={g('cream')} {...O} strokeWidth="2" />
    <path d={BOLT} transform="translate(25.5 23) scale(.85)" fill={g('gold')} {...O} strokeWidth="2" />
    <Star x={9} y={33} r={6} />
    <Star x={56} y={42} r={6} />
    <Star x={13} y={8} r={4.5} />
    <Shine d="M20.5 23l2 16" />
  </>,
  // 7 Moka d'Oro da Prima Serata
  <>
    <circle cx="32" cy="32" r="32" fill={g('glow')} />
    <Steam x={14} y={18} />
    <ellipse cx="31" cy="58" rx="21" ry="4.5" fill={g('coral')} {...O} />
    <path d="M45 16h7q7 0 6 8l-2 14" {...L} strokeWidth="8" />
    <path d="M45 16h7q7 0 6 8l-2 14" fill="none" stroke="#6a6485" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 37h26l5 20H13z" fill={g('gold')} {...O} />
    <path d="M26 37l-3 20M36 37l3 20" {...L} strokeWidth="1.5" opacity=".6" />
    <path d="M16 13h30l-4 19H20L17 21l-7-5z" fill={g('gold')} {...O} />
    <path d="M27 13l1 19M37 13l-1.5 19" {...L} strokeWidth="1.5" opacity=".6" />
    <rect x="16" y="31" width="30" height="7" rx="3" fill={g('steel')} {...O} />
    <path d="M17 13q2-6 14-6t15 6z" fill={g('gold')} {...O} />
    <circle cx="31" cy="5" r="3.6" fill={g('coral')} {...O} strokeWidth="1.9" />
    <circle cx="31" cy="47" r="6.5" fill={g('cream')} {...O} strokeWidth="1.8" />
    <Star x={31} y={47.3} r={4.4} fill="#e2473f" sw={1} />
    <Shine d="M20.5 17l2 9M18.5 43l-1.5 8" />
    <Star x={7} y={39} r={5.5} /><Star x={57} y={51} r={5} />
  </>,
  // 8 Caffè Leggendario della Sciarelli
  <>
    <circle cx="32" cy="32" r="32" fill={g('glow')} />
    <path d="M32 32 22-1h20zM32 32 61 6l5 17zM32 32 3 6l-5 17z" fill="#fff3b0" opacity=".75" />
    <path d="M10 55Q-3 41 5 24M54 55q13-14 5-31" {...L} strokeWidth="2" />
    <path d="M6 24q-6-5-2-11 6 4 2 11zM3 34q-7-2-6-9 7 1 6 9zM5 45q-8 0-8-7 8 0 8 7zM58 24q6-5 2-11-6 4-2 11zM61 34q7-2 6-9-7 1-6 9zM59 45q8 0 8-7-8 0-8 7z" fill={g('green')} {...O} strokeWidth="1.5" />
    <path d="M17 63l3-8h24l3 8z" fill={g('purple')} {...O} />
    <path d="M26 49h12l2 7H24z" fill={g('gold')} {...O} />
    <path d="M14 28q-9-2-9 6t11 9M50 28q9-2 9 6t-11 9" {...L} strokeWidth="6.5" />
    <path d="M14 28q-9-2-9 6t11 9M50 28q9-2 9 6t-11 9" fill="none" stroke="#ffc846" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M12 24h40v8q0 19-20 19T12 32z" fill={g('coral')} {...O} />
    <ellipse cx="32" cy="24" rx="20" ry="5" fill={g('gold')} {...O} />
    <ellipse cx="32" cy="24.5" rx="15.5" ry="3" fill="#5b2d17" />
    <path d="M20 19 17 5l8 5 7-9 7 9 8-5-3 14q-12 5-24 0z" fill={g('gold')} {...O} />
    <circle cx="32" cy="14" r="2.7" fill="#e2473f" {...O} strokeWidth="1.3" /><circle cx="24" cy="15" r="1.7" fill="#2aa9a4" /><circle cx="40" cy="15" r="1.7" fill="#2aa9a4" />
    <circle cx="32" cy="38.5" r="8.5" fill={g('cream')} {...O} strokeWidth="1.9" />
    <path d="M35.5 35.500q-3.5-3-5.5-1t2 4 1.5 4-5.5-1" fill="none" stroke="#e2473f" strokeWidth="2.5" strokeLinecap="round" />
    <Shine d="M16.5 31q0 7 4 11" />
  </>,
];
