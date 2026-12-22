import { memo, type ReactNode } from 'react';
import type { BoosterId } from '../../types';
import { BOLT, INK, L, O, Shine, Star, g } from './shared';

const ART: Record<BoosterId, ReactNode> = {
  /* Tagliacarte dorato che solleva il coperchio di un faldone */
  opener: (
    <>
      <path d="M8 32h38l-3 25H11z" fill={g('brown')} {...O} />
      <path d="M12 33 15 24h24l3 9z" fill={g('lit')} {...O} strokeWidth="1.7" />
      <path d="M4 25 41 12l3 9L7 34z" fill={g('folder')} {...O} />
      <circle cx="27" cy="45" r="6" fill={g('coral')} {...O} strokeWidth="1.8" /><path d="M27 42.5v5M24.5 45h5" stroke="#ffd9cf" strokeWidth="1.7" strokeLinecap="round" />
      <path d="m36 33 14-19 6 4-14 19-7 3z" fill={g('steel')} {...O} />
      <path d="m48 16 6-9q3-4 6-1.5t1 6.5l-6 8z" fill={g('gold')} {...O} />
      <Shine d="m41 32 8-11" w={2} />
    </>
  ),
  /* Orologio da studio in pausa, con il fulmine dell'energia */
  cooldown: (
    <>
      <path d="M22 6h16M30 6v7" {...L} strokeWidth="4.4" />
      <circle cx="30" cy="34" r="22" fill={g('teal')} {...O} /><circle cx="30" cy="34" r="16" fill={g('cream')} {...O} strokeWidth="1.8" />
      <rect x="22.5" y="26" width="5.5" height="16" rx="2" fill={g('coral')} {...O} strokeWidth="1.7" /><rect x="32" y="26" width="5.5" height="16" rx="2" fill={g('coral')} {...O} strokeWidth="1.7" />
      <path d={BOLT} transform="translate(40 34) scale(1.35 1.15)" fill={g('gold')} {...O} strokeWidth="1.8" />
      <Shine d="M12 30q2-9 9-12" />
    </>
  ),
  /* Busta riservata con la stella e la freccia verso l'alto */
  upgrade: (
    <>
      <rect x="4" y="22" width="42" height="34" rx="5" fill={g('cream')} {...O} /><path d="M6 54 20 40M44 54 30 40" {...L} strokeWidth="1.7" />
      <path d="M5 25q20 32 40 0-1-3-5-3H10q-4 0-5 3z" fill={g('purple')} {...O} /><Star x={25} y={39} r={8.5} />
      <path d="m49 5 12 14h-7v17H44V19h-7z" fill={g('green')} {...O} /><path d="M49 22v7M45.5 25.5h7" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
    </>
  ),
};

export const BoosterIcon = memo(function BoosterIcon({ kind }: { kind: BoosterId }) {
  return <svg viewBox="0 0 64 64" className="ui-svg" aria-hidden="true" focusable="false">{ART[kind]}</svg>;
});

/** Cassetta degli Aiuti dalla Regia */
export const BoostersIcon = () => (
  <svg viewBox="0 0 32 32" className="ui-svg" aria-hidden="true" focusable="false">
    <path d="M11 10V7q0-3 3-3h4q3 0 3 3v3" {...L} strokeWidth="2.6" /><rect x="3" y="9.5" width="26" height="18.5" rx="4" fill={g('teal')} {...O} />
    <path d="M3 17h26" stroke={INK} strokeWidth="1.8" /><Star x={16} y={18.5} r={7} sw={1.5} />
  </svg>
);
