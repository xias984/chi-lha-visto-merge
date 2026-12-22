import type { ReactNode } from 'react';
import type { ChainId } from '../../types';
import { L, O, Shine, Steam, g } from './shared';

export const generatorIcons: Record<ChainId, ReactNode> = {
  caffe: (
    <>
      <rect x="8" y="8" width="46" height="50" rx="7" fill={g('coral')} {...O} />
      <path d="M8 21h46" {...L} />
      <rect x="15" y="26" width="32" height="24" rx="3" fill="#5a2430" {...O} strokeWidth="1.9" />
      <path d="M25 26h12v5h-3v4h-6v-4h-3z" fill={g('steel')} {...O} strokeWidth="1.7" />
      <path d="M31 35v5" stroke="#8a4a24" strokeWidth="2.6" />
      <path d="M24 40h14v4q0 5-7 5t-7-5z" fill={g('cream')} {...O} strokeWidth="1.7" />
      <rect x="5" y="50" width="52" height="9" rx="3.5" fill={g('dark')} {...O} />
      <circle cx="16" cy="14.5" r="3" fill="#7dff9d" {...O} strokeWidth="1.5" /><circle cx="25" cy="14.5" r="3" fill="#ffd05a" {...O} strokeWidth="1.5" />
      <rect x="33" y="11.5" width="16" height="6" rx="2" fill={g('screen')} {...O} strokeWidth="1.5" />
      <g transform="translate(0 -2)"><Steam x={31} y={9} /></g>
      <Shine d="M12 25v18" />
    </>
  ),
  fascicoli: (
    <>
      <path d="M17 12l4-9 13 2 2 7zM34 12l3-8 11 3-1 6z" fill={g('paper')} {...O} strokeWidth="1.8" />
      <rect x="9" y="10" width="46" height="50" rx="5" fill={g('navy')} {...O} />
      <rect x="14" y="15" width="36" height="12" rx="2.5" fill={g('steel')} {...O} strokeWidth="1.8" />
      <rect x="14" y="45" width="36" height="11" rx="2.5" fill={g('steel')} {...O} strokeWidth="1.8" />
      <path d="M14 31l5-8 11 1 2 4 13-1 3 6z" fill={g('folder')} {...O} strokeWidth="1.8" />
      <path d="M9 32h46l-3 13H12z" fill={g('gold')} {...O} />
      <rect x="25" y="36" width="14" height="5" rx="2.5" fill="#fff8e6" {...O} strokeWidth="1.7" />
      <path d="M27 21h10M27 50.5h10" {...L} strokeWidth="3" />
      <Shine d="M15.5 36l1 5" />
    </>
  ),
  centralino: (
    <>
      <path d="M9 32h46l5 21q1 6-5 6H9q-6 0-5-6z" fill={g('purple')} {...O} />
      <path d="M17 32q0-7 8-7h14q8 0 8 7" fill={g('dark')} {...O} />
      <path d="M5 21q0-14 27-14t27 14v4q0 4-4 4h-8q-4 0-4-4v-4q-11-4-22 0v4q0 4-4 4H9q-4 0-4-4z" fill={g('coral')} {...O} />
      <Shine d="M11 18q5-6 17-7" />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
        <rect key={`${r}${c}`} x={12 + c * 8} y={36 + r * 6.7} width="6" height="4.6" rx="1.4" fill={g('cream')} {...O} strokeWidth="1.3" />
      )))}
      <circle cx="42" cy="39.5" r="3.2" fill="#ff5a4e" {...O} strokeWidth="1.5" /><circle cx="51" cy="39.5" r="3.2" fill="#7dff9d" {...O} strokeWidth="1.5" />
      <rect x="38.5" y="46" width="16" height="8" rx="2" fill={g('gold')} {...O} strokeWidth="1.5" /><path d="M42 50h9" {...L} strokeWidth="1.8" />
    </>
  ),
  tv: (
    <>
      <g transform="rotate(-18 20 20)"><path d="M16 17h7l-1 18h-5z" fill={g('dark')} {...O} /><circle cx="19.5" cy="11" r="8" fill={g('coral')} {...O} /><Shine d="M15 9q1-3 4-4" /></g>
      <path d="M36 28 44 5M44 5l7 2" {...L} strokeWidth="3" /><circle cx="44" cy="5" r="3" fill="#ff5a4e" {...O} strokeWidth="1.5" />
      <path d="M22 28q0-11 10-11t10 11" {...L} strokeWidth="6.5" /><path d="M22 28q0-11 10-11t10 11" fill="none" stroke="#ffd873" strokeWidth="2.8" />
      <rect x="4" y="26" width="56" height="33" rx="8" fill={g('teal')} {...O} />
      <path d="M4 37h56" {...L} />
      <path d="M15 26v33M49 26v33" stroke="#f6b73c" strokeWidth="4.5" /><path d="M12.7 26v33M17.3 26v33M46.7 26v33M51.3 26v33" {...L} strokeWidth="1.5" />
      <rect x="23" y="33" width="18" height="17" rx="3.5" fill={g('cream')} {...O} strokeWidth="1.9" />
      <circle cx="32" cy="41.5" r="5" fill={g('screen')} {...O} strokeWidth="1.7" /><circle cx="32" cy="41.5" r="1.7" fill="#3a2447" />
      <Shine d="M8 32v-1q0-1 2-1" />
    </>
  ),
};
