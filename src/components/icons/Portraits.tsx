import type { ReactNode } from 'react';
import type { CharId, Mood } from '../../types';
import { INK, L, O, Shine, g } from './shared';

const SKIN = '#ffd6b3';

interface FaceProps {
  mood: Mood;
  cy?: number;
  brow: string;
  lips?: string;
  lashes?: boolean;
  /** I baffi sostituiscono parte della bocca */
  mouthDy?: number;
  iris?: string;
}

function Face({ mood, cy = 54, brow, lips = '#c4453f', lashes, mouthDy = 0, iris = '#5a3a2a' }: FaceProps) {
  const my = cy + 16 + mouthDy;
  const lift = mood === 'surprised' ? -4 : 0;
  const ry = mood === 'surprised' ? 5.5 : mood === 'suspicious' ? 3 : 4.5;
  return (
    <g>
      <ellipse cx="46" cy={cy + 10} rx="4.5" ry="3" fill="#ff9d8c" opacity=".55" />
      <ellipse cx="74" cy={cy + 10} rx="4.5" ry="3" fill="#ff9d8c" opacity=".55" />
      <g className="blink">
        {[50, 70].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={cy} rx="4.8" ry={ry} fill="#fff" stroke={INK} strokeWidth="1.5" />
            <circle cx={x + (mood === 'suspicious' ? 1.5 : 0)} cy={cy + 0.4} r="2.7" fill={iris} />
            <circle cx={x + 0.9} cy={cy - 0.9} r="1" fill="#fff" />
          </g>
        ))}
        {lashes && <path d={`M44.5 ${cy - 2}l-3-2M75.5 ${cy - 2}l3-2M45 ${cy - 2.5}q5-4.5 10 0M65 ${cy - 2.5}q5-4.5 10 0`} {...L} strokeWidth="1.9" />}
      </g>
      <path
        d={mood === 'suspicious'
          ? `M44 ${cy - 8}l12 3M64 ${cy - 9}q6-5 12-1`
          : `M44 ${cy - 8 + lift}q6-4 12-1M64 ${cy - 9 + lift}q6-3 12 1`}
        fill="none" stroke={brow} strokeWidth="3" strokeLinecap="round"
      />
      <path d={`M60 ${cy + 3}q-3 6 1 6.5`} fill="none" stroke="#c98462" strokeWidth="2" strokeLinecap="round" />
      {mood === 'happy' && <><path d={`M50 ${my - 2}q10 3 20 0-2 11-10 11t-10-11z`} fill="#8a2a35" {...O} strokeWidth="1.9" /><path d={`M52 ${my - 1}q8 2 16 0l-1 3H53z`} fill="#fff" /></>}
      {mood === 'surprised' && <ellipse cx="60" cy={my + 2} rx="4.5" ry="5.5" fill="#8a2a35" stroke={INK} strokeWidth="1.9" />}
      {mood === 'neutral' && <path d={`M52 ${my}q8 7 16 0`} fill="none" stroke={lips} strokeWidth="3.2" strokeLinecap="round" />}
      {mood === 'suspicious' && <path d={`M53 ${my + 3}q6-4 14-1`} fill="none" stroke={lips} strokeWidth="3.2" strokeLinecap="round" />}
    </g>
  );
}

const Neck = ({ skin = SKIN }: { skin?: string }) => <path d="M51 70h18v18q-9 8-18 0z" fill={skin} {...O} />;
const Head = ({ skin = SKIN }: { skin?: string }) => <path d="M36 48q0-24 24-24t24 24v8q0 26-24 26T36 56z" fill={skin} {...O} />;

/** Figura senza sfondo, riutilizzata anche nella scena dello Studio */
export function FedericaArt({ mood = 'neutral' }: { mood?: Mood }) {
  return (
    <>
      <path d="M60 14q-33-1-34 32-1 20-3 32 12 7 24 3h27q12 4 23-3-3-12-3-32-1-33-34-32z" fill="#eeb543" {...O} />
      <path d="M14 124q0-34 30-39l16 9 16-9q30 5 30 39z" fill={g('navy')} {...O} />
      <Neck />
      <path d="M46 84l14 24 14-24-5-3q-9 9-18 0z" fill="#fffaf0" {...O} strokeWidth="1.9" />
      <path d="M45 84 34 95l10 5-3 5 19 19zM75 84l11 11-10 5 3 5-19 19z" fill="#34479a" {...O} strokeWidth="1.9" />
      <circle cx="60" cy="98" r="3" fill={g('gold')} stroke={INK} strokeWidth="1.3" />
      <Head />
      <Face mood={mood} brow="#b5802b" lashes lips="#d8433f" iris="#3f7f8f" />
      <path d="M62 15q-34-1-33 32 0 16-3 27 9 4 14-2-4-14-2-24 19-3 29-20 6 15 16 20 2 11-2 24 6 6 13 2-3-12-3-27 0-31-29-32z" fill="#ffd56b" {...O} />
      <path d="M36 37q4-13 18-16M67 28q6 11 15 16M32 60q0 6-1 10M88 60q0 6 1 10" fill="none" stroke="#fff0b5" strokeWidth="3" strokeLinecap="round" />
      <circle cx="39" cy="68" r="2.5" fill="#fff" stroke={INK} strokeWidth="1.2" /><circle cx="81" cy="68" r="2.5" fill="#fff" stroke={INK} strokeWidth="1.2" />
    </>
  );
}

function Federica({ mood }: { mood: Mood }) {
  return (
    <>
      <FedericaArt mood={mood} />
      <path d="M0 108h120v14H0z" fill={g('brown')} {...O} />
      <path d="M22 110V96" {...L} strokeWidth="3.5" /><rect x="16" y="78" width="12" height="20" rx="6" fill={g('dark')} {...O} /><path d="M18 85h8M18 90h8" stroke="#c5c0dd" strokeWidth="1.3" />
      <path d="M102 94h3q7 0 7 6t-8 6" {...L} strokeWidth="3" /><path d="M86 90h17v15q0 5-5 5h-7q-5 0-5-5z" fill={g('coral')} {...O} /><path d="M90 95v7" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".7" />
    </>
  );
}

/** L'inviato, usato anche nella scena di Piazza di Sera */
export function Marco({ mood }: { mood: Mood }) {
  return (
    <>
      <path d="M10 124q0-32 32-38h36q32 6 32 38z" fill="#e0b56c" {...O} />
      <Neck skin="#f6c39a" />
      <path d="M51 86l9 12 9-12v20l-9 8-9-8z" fill="#5b8fd6" {...O} strokeWidth="1.9" />
      <path d="M46 79 28 92l16 18 14-10zM74 79l18 13-16 18-14-10z" fill="#f3cd86" {...O} />
      <circle cx="48" cy="117" r="2.5" fill={INK} /><circle cx="71" cy="117" r="2.5" fill={INK} />
      <path d="M36 46q-5 14 1 20l4-1V44zM84 46q5 14-1 20l-4-1V44z" fill="#6e4023" {...O} />
      <Head skin="#f6c39a" />
      <Face mood={mood} brow="#5a3218" lips="#a94b3c" />
      <path d="M44 74q16 10 32 0" fill="none" stroke="#b98360" strokeWidth="2" strokeDasharray="1 3.5" strokeLinecap="round" />
      <path d="M33 42q-1-27 27-27t27 27q-27-9-54 0z" fill={g('teal')} {...O} />
      <path d="M32 41q26-11 54-1 12 3 16 9-16 1-30-3-22-5-40-1z" fill="#14736d" {...O} />
      <circle cx="60" cy="15" r="3" fill="#14736d" {...O} strokeWidth="1.6" /><Shine d="M42 30q4-7 12-9" w={3} />
      <path d="M31 53q-5 8 0 10 5-2 0-10zM92 60q-4 7 0 9 4-2 0-9z" fill="#8fe6ff" stroke="#2a7fd0" strokeWidth="1.5" />
      <g transform="rotate(-14 96 100)"><path d="M91 92h10l-1 32h-8z" fill={g('dark')} {...O} /><rect x="86" y="88" width="20" height="10" rx="2.5" fill={g('gold')} {...O} /><circle cx="96" cy="79" r="11" fill={g('coral')} {...O} /><Shine d="M90 76q1-3 5-4" /></g>
      <circle cx="96" cy="112" r="8" fill="#f6c39a" {...O} />
    </>
  );
}

function Paola({ mood }: { mood: Mood }) {
  return (
    <>
      <path d="M60 14q-36 0-36 38 0 28-7 42 18 10 43 8 25 2 43-8-7-14-7-42 0-38-36-38z" fill="#6d2f45" {...O} />
      <path d="M14 124q0-32 32-37h28q32 5 32 37z" fill={g('teal')} {...O} />
      <Neck skin="#f1bd95" />
      <path d="M45 86q15 16 30 0l3 5q-18 20-36 0z" fill="#fff4d6" {...O} strokeWidth="1.9" />
      <Head skin="#f1bd95" />
      <Face mood={mood} brow="#5a2438" lashes lips="#d1456a" />
      <g fill="#fff" fillOpacity=".18" stroke="#ff7a3c" strokeWidth="3.4"><circle cx="49" cy="54" r="9.5" /><circle cx="71" cy="54" r="9.5" /><path d="M58.5 53q1.5-1.5 3 0M39.5 52l-4-2M80.5 52l4-2" fill="none" /></g>
      <path d="M34 50q-3-30 26-30t26 30q-10-6-14-17-14 13-38 17z" fill="#8f4059" {...O} />
      <path d="M43 34q6-7 14-8" fill="none" stroke="#c97b92" strokeWidth="3" strokeLinecap="round" />
      <path d="M31 54V46q0-32 29-32t29 32v8" {...L} strokeWidth="7" /><path d="M31 54V46q0-32 29-32t29 32v8" fill="none" stroke="#ffc846" strokeWidth="3.2" />
      <rect x="24" y="48" width="13" height="20" rx="6" fill={g('purple')} {...O} /><rect x="83" y="48" width="13" height="20" rx="6" fill={g('purple')} {...O} />
      <path d="M30 68q2 12 18 11" {...L} strokeWidth="2.6" /><rect x="44" y="75" width="9" height="6" rx="3" fill={INK} />
      <g transform="rotate(-10 26 104)"><rect x="16" y="94" width="20" height="19" fill="#ffe066" {...O} strokeWidth="1.8" /><path d="M20 101h12M20 106h8" stroke="#b27a1e" strokeWidth="2" /></g>
      <g transform="rotate(9 92 100)"><rect x="82" y="92" width="19" height="18" fill="#ff9fb8" {...O} strokeWidth="1.8" /><path d="M86 99h11M86 104h7" stroke="#a63a5a" strokeWidth="2" /></g>
      <g transform="rotate(14 78 21)"><rect x="70" y="14" width="15" height="14" fill="#a5e89a" {...O} strokeWidth="1.7" /><path d="M73 19h9M73 23h5" stroke="#3b8038" strokeWidth="1.7" /></g>
    </>
  );
}

function Beppe({ mood }: { mood: Mood }) {
  return (
    <>
      <path d="M8 124q0-34 34-39h36q34 5 34 39z" fill={g('coral')} {...O} />
      <path d="M34 90q26 24 52 0l-6-9H40z" fill="#c93b37" {...O} />
      <Neck skin="#f4bb8f" />
      <path d="M47 100v16M73 100v16" stroke="#fff4d6" strokeWidth="3" strokeLinecap="round" />
      <path d="M33 50q0-24 27-24t27 24v8q0 28-27 28T33 58z" fill="#f4bb8f" {...O} />
      <path d="M34 56q1 32 26 32t26-32q-3 10-9 10-4-4-17-4t-17 4q-6 0-9-10z" fill="#5d4038" {...O} />
      <ellipse cx="60" cy="74" rx="11" ry="7" fill="#f4bb8f" />
      <Face mood={mood} cy={53} brow="#44291f" lips="#a5433a" mouthDy={2} />
      <path d="M32 43q-2-28 28-28t28 28z" fill={g('navy')} {...O} />
      <path d="M32 43h56l2 6q-30-7-60 0z" fill="#1c2759" {...O} />
      <rect x="47" y="23" width="26" height="13" rx="3" fill={g('cream')} {...O} strokeWidth="1.8" /><path d="m57 26 7 3.5-7 3.5z" fill="#e2473f" />
      <path d="M30 56V44q0-34 30-34t30 34v12" {...L} strokeWidth="7" /><path d="M30 56V44q0-34 30-34t30 34v12" fill="none" stroke="#c9d0e4" strokeWidth="3.2" />
      <rect x="22" y="47" width="14" height="22" rx="6.5" fill={g('dark')} {...O} /><rect x="84" y="47" width="14" height="22" rx="6.5" fill={g('dark')} {...O} />
      <g transform="rotate(-9 90 104)"><rect x="72" y="95" width="38" height="25" rx="3" fill={g('dark')} {...O} /><path d="M72 95l2-9 36 0v9z" fill="#fff" {...O} /><path d="M80 86l-4 9M90 86l-4 9M100 86l-4 9M109 87l-3 8" stroke={INK} strokeWidth="4" /><path d="M78 103h25M78 110h16" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /></g>
    </>
  );
}

function Gino({ mood }: { mood: Mood }) {
  return (
    <>
      <path d="M12 124q0-32 32-38h32q32 6 32 38z" fill={g('brown')} {...O} />
      <Neck skin="#fbc8a4" />
      <path d="M46 84l14 26 14-26-5-3q-9 9-18 0z" fill="#fffaf0" {...O} strokeWidth="1.9" />
      <path d="M60 93l-13-6v14zM60 93l13-6v14z" fill={g('coral')} {...O} strokeWidth="1.9" /><circle cx="60" cy="94" r="3.5" fill="#e2473f" {...O} strokeWidth="1.6" />
      <path d="M35 46q-7 8-2 18 4 1 6-1V44zM85 46q7 8 2 18-4 1-6-1V44z" fill="#e4e4ec" {...O} />
      <Head skin="#fbc8a4" />
      <Face mood={mood} cy={51} brow="#d5d5e0" lips="#b8514a" mouthDy={7} iris="#4b6b3a" />
      <ellipse cx="60" cy="59" rx="6" ry="5" fill="#f79f86" {...O} strokeWidth="1.7" />
      <path d="M60 65q-9-4-16 3-6 5-12 0 1 12 14 10 9-1 14-7 5 6 14 7 13 2 14-10-6 5-12 0-7-7-16-3z" fill="#f4f4f9" {...O} />
      <path d="M28 40q32-13 64 0 5 3-1 5-31-10-62 0-6-2-1-5z" fill="#7b5427" {...O} />
      <path d="M37 37q-3-25 23-25t23 25q-23-8-46 0z" fill="#ad7a3c" {...O} /><path d="M37 37q23-8 46 0l0-6q-23-8-46 0z" fill="#e2473f" {...O} strokeWidth="1.7" />
      <Shine d="M44 24q3-6 9-7" w={3} />
      <path d="m96 102 8 20" {...L} strokeWidth="8" /><path d="m96 102 8 20" stroke="#f6b73c" strokeWidth="3.5" /><circle cx="91" cy="88" r="15" fill="#d8f4ff" fillOpacity=".8" stroke={INK} strokeWidth="7" /><circle cx="91" cy="88" r="15" fill="none" stroke="#f6b73c" strokeWidth="3" /><Shine d="M82 86q1-6 7-7" w={3} />
      <circle cx="99" cy="112" r="7.5" fill="#fbc8a4" {...O} />
    </>
  );
}

function Mask() {
  return (
    <>
      <path d="M12 124q0-34 34-40h28q34 6 34 40z" fill={g('dark')} {...O} /><path d="M34 90q26 18 52 0l6 10q-32 20-64 0z" fill="#7a47ab" {...O} />
      <Head skin="#fbc8a4" /><path d="M33 46q-2-30 27-30t27 30q-27-10-54 0z" fill="#33274d" {...O} /><path d="M26 44q34-14 68 0 3 4-4 4-30-9-60 0-7 0-4-4z" fill="#4b3a6d" {...O} />
      <path d="M32 50q14-6 28 2 14-8 28-2 0 18-14 17-9-1-14-9-5 8-14 9-14 1-14-17z" fill={g('gold')} {...O} />
      <ellipse cx="47" cy="57" rx="6" ry="4" fill="#fff" {...O} strokeWidth="1.7" /><ellipse cx="73" cy="57" rx="6" ry="4" fill="#fff" {...O} strokeWidth="1.7" /><circle cx="48" cy="57" r="2.3" fill={INK} /><circle cx="74" cy="57" r="2.3" fill={INK} />
      <path d="M60 51q-5-12 0-22 5 10 0 22z" fill="#ff8d78" {...O} strokeWidth="1.6" /><path d="M52 73q8 6 16 0" {...L} strokeWidth="2.8" />
    </>
  );
}

const BG: Record<CharId | 'maschera', [string, string]> = {
  federica: ['#ffb7a1', '#e8695c'], marco: ['#a7ecdf', '#3ca79f'], paola: ['#e3c5f7', '#9a62c4'],
  beppe: ['#b9d0ff', '#4e74d3'], gino: ['#ffe3a1', '#e6a137'], maschera: ['#8b7bb5', '#2e2350'],
};
const ART: Record<CharId | 'maschera', (p: { mood: Mood }) => ReactNode> = {
  federica: Federica, marco: Marco, paola: Paola, beppe: Beppe, gino: Gino, maschera: Mask,
};

export function Portrait({ who, mood = 'neutral' }: { who: CharId | 'maschera'; mood?: Mood }) {
  const Art = ART[who];
  const [a, b] = BG[who];
  return (
    <span className="portrait" style={{ background: `radial-gradient(circle at 50% 30%, ${a}, ${b})` }}>
      <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false"><Art mood={mood} /></svg>
    </span>
  );
}
