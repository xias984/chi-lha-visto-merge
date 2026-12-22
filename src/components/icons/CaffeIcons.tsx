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
];
