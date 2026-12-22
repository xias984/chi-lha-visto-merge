import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';
import type { StudioId } from '../../types';
import { STUDIO } from '../../data/studio';
import { INK, L, O, Shine, Star, Steam, g } from './shared';
import { FedericaArt } from './Portraits';

/** Vapore che sale e svanisce, più lento di quello della macchina del caffè */
const Vapor = ({ x, y }: { x: number; y: number }) => (
  <g className="vapor" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" pointerEvents="none">
    <path d={`M${x - 3} ${y}q-3-3 0-6t0-5`} /><path d={`M${x + 3} ${y}q-3-3 0-6t0-5`} /><path d={`M${x} ${y - 2}q3-3 0-6t0-5`} />
  </g>
);

/** Linea di segnale che scorre dentro un monitor */
const Wave = ({ x, y, w, h, color = '#7dff9d' }: { x: number; y: number; w: number; h: number; color?: string }) => (
  <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${w} 14`} preserveAspectRatio="none" overflow="hidden" pointerEvents="none">
    <path className="wave" d={`M0 7${'h4l2-4 3 9 3-11 3 8 2-2h7'.repeat(Math.ceil(w / 24) + 1)}`} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

type Art = (stage: number) => ReactNode;

/* Scena 360x300. Ogni elemento disegna lo stadio 0 (arrangiato) fino al 3 (di lusso). */

const Schermo: Art = (s) => {
  if (s === 0) return (
    <>
      <path d="M118 48q62 10 124 0" {...L} strokeWidth="1.8" />
      <path d="M126 50q54 8 108 0l-3 62q-14 6-26 0-13 7-26 1-14 6-26-1-12 5-24 0z" fill="#e9e3ee" {...O} />
      <path d="M150 56v46M182 58v48M212 56v44" stroke="#c9bfd6" strokeWidth="2" />
      <path d="M138 47v9M222 47v9" stroke="#e2473f" strokeWidth="5" strokeLinecap="round" />
      <path d="M170 77q0-9 10-9t10 8q0 6-10 10v4" fill="none" stroke="#a596b8" strokeWidth="4" strokeLinecap="round" /><circle cx="180" cy="99" r="2.6" fill="#a596b8" />
    </>
  );
  if (s === 1) return (
    <>
      <path d="m166 34 14 16 16-18" {...L} />
      <rect x="138" y="48" width="84" height="66" rx="11" fill={g('orange')} {...O} />
      <rect x="146" y="56" width="54" height="48" rx="10" fill={g('screen')} {...O} />
      <circle cx="211" cy="66" r="5" fill={g('cream')} {...O} strokeWidth="1.6" /><circle cx="211" cy="81" r="5" fill={g('cream')} {...O} strokeWidth="1.6" /><path d="M207 93h8M207 98h8" {...L} strokeWidth="1.6" />
      <text x="173" y="78" className="tv-text" fontSize="9.5">CHI L'HA</text><text x="173" y="91" className="tv-text" fontSize="9.5">VISTO?</text>
      <Shine d="M152 68q1-6 7-7" />
    </>
  );
  const wide = s >= 3;
  return (
    <>
      {wide && <rect x="100" y="34" width="160" height="88" rx="12" fill="#ffd873" opacity=".35" className="pulse" />}
      <rect x="106" y="40" width="148" height="76" rx="8" fill={wide ? g('gold') : g('dark')} {...O} />
      <rect x="112" y="46" width="136" height="64" rx="4" fill={g('screen')} {...O} strokeWidth="1.8" />
      <circle cx="222" cy="78" r="25" fill="#fff" opacity=".16" /><circle cx="222" cy="78" r="15" fill="#fff" opacity=".18" />
      <text x="172" y="76" className="tv-text" fontSize="17">CHI L'HA</text><text x="172" y="95" className="tv-text" fontSize="17">VISTO?</text>
      {wide && <path d="M157.3 46v64M202.6 46v64M112 78h136" stroke="#174f8c" strokeWidth="1.2" opacity=".5" />}
      <rect x="116" y="50" width="38" height="10" rx="3" fill="#e2473f" /><circle cx="121.5" cy="55" r="2" fill="#fff" className="blink-live" /><text x="138.5" y="57.3" className="tv-text" fontSize="5.4">DIRETTA</text>
      {wide && <><rect x="112" y="101" width="136" height="9" fill="#e2473f" /><text x="180" y="108" className="tv-text" fontSize="5.6">ULTIM'ORA: IL SIGNOR GINO HA RICHIAMATO</text></>}
    </>
  );
};

const Bacheca: Art = (s) => {
  const note = (x: number, y: number, fill: string, r = 0) => <rect x={x} y={y} width="13" height="13" fill={fill} {...O} strokeWidth="1.4" transform={`rotate(${r} ${x} ${y})`} />;
  if (s === 0) return <>{note(34, 78, '#ffe066', -7)}{note(55, 92, '#ff9fb8', 6)}<path d="M37 84h6M59 99h6" stroke="#9a6a1e" strokeWidth="1.5" /></>;
  return (
    <>
      <rect x="12" y="56" width="80" height="66" rx="5" fill={g('brown')} {...O} />
      <rect x="17" y="61" width="70" height="56" rx="2" fill="#dca667" {...O} strokeWidth="1.7" />
      <path d="M23 70h1M44 66h1M79 90h1M30 108h1M62 112h1M50 88h1" stroke="#a87238" strokeWidth="2.4" strokeLinecap="round" />
      {note(23, 66, '#ffe066', -4)}{note(68, 99, '#a5e89a', 5)}
      {s >= 2 && (
        <>
          {[[44, 65], [70, 67], [22, 93], [45, 94]].map(([x, y]) => (
            <g key={`${x}${y}`}><rect x={x} y={y} width="14" height="17" fill="#fffdf5" {...O} strokeWidth="1.4" /><rect x={x + 2} y={y + 2} width="10" height="9" fill="#8fb4cf" /><circle cx={x + 7} cy={y + 6} r="2.2" fill="#34466b" /><path d={`M${x + 3} ${y + 11}q4-5 8 0z`} fill="#34466b" /></g>
          ))}
          <path d="M29 67 51 66 77 68 52 95 29 94 51 66M52 95l22 5" fill="none" stroke="#e2342c" strokeWidth="1.8" strokeLinejoin="round" />
          {[[29, 67], [51, 66], [77, 68], [52, 95], [29, 94], [74, 100]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="#ff6a5c" stroke={INK} strokeWidth=".9" />)}
        </>
      )}
      {s >= 3 && <><path d="M12 56q10 9 20 0 10 9 20 0 10 9 20 0 10 9 20 0" {...L} strokeWidth="1.5" />{[22, 42, 62, 82].map((x, i) => <circle key={x} cx={x} cy="61.5" r="3.4" fill={['#ffd05a', '#7dff9d', '#ff8d78', '#8fe6ff'][i]} stroke={INK} strokeWidth="1.2" className="pulse" />)}<rect x="28" y="45" width="48" height="11" rx="4" fill={g('coral')} {...O} strokeWidth="1.7" /><text x="52" y="53.5" className="tv-text" fontSize="7.5">INDIZI</text></>}
    </>
  );
};

const Centralino: Art = (s) => {
  const phone = (x: number, y: number, fill: string) => (
    <g transform={`translate(${x} ${y})`}><path d="M2 12q0-5 5-5h10q5 0 5 5v6H2z" fill={fill} {...O} strokeWidth="1.7" /><path d="M0 5q0-5 12-5t12 5v3h-6V6q-6-2-12 0v2H0z" fill={fill} {...O} strokeWidth="1.7" /><circle cx="12" cy="12.5" r="2.8" fill="#fff6e3" stroke={INK} strokeWidth="1.2" /></g>
  );
  if (s === 0) return <><ellipse cx="54" cy="222" rx="22" ry="4" fill="#0b1433" opacity=".3" />{phone(42, 202, '#b9b2c6')}<path d="M42 216q-14 8-26 0" {...L} strokeWidth="1.8" /></>;
  return (
    <>
      <ellipse cx="55" cy="232" rx="48" ry="6" fill="#0b1433" opacity=".3" />
      {s >= 3 && <><path d="M12 148h86v36H12z" fill={g('dark')} {...O} />{[0, 1, 2].map((i) => <g key={i}><rect x={17 + i * 27} y="153" width="22" height="17" rx="2.5" fill={g('screen')} {...O} strokeWidth="1.5" /><Wave x={18.5 + i * 27} y={155} w={19} h={13} color="#fff" /></g>)}{[22, 34, 46, 58, 70, 82].map((x, i) => <circle key={x} cx={x} cy="177" r="2.5" fill={i % 2 ? '#7dff9d' : '#ff6a5c'} className={i % 2 ? 'blink-live' : 'pulse'} />)}</>}
      <path d="M16 194v36M94 194v36" {...L} strokeWidth="5" />
      <path d="M12 192h86v28q0 4-4 4H16q-4 0-4-4z" fill={s >= 2 ? g('purple') : g('brown')} {...O} />
      <path d="M8 185h94v9H8z" fill={s >= 2 ? g('gold') : g('folder')} {...O} />
      {s === 1 && <>{phone(42, 167, '#f0685a')}<rect x="76" y="176" width="12" height="9" fill="#ffe066" {...O} strokeWidth="1.4" /></>}
      {s >= 2 && <>{phone(14, 167, '#f0685a')}{phone(43, 167, '#ffc846')}{phone(72, 167, '#3dbbb0')}<text x="55" y="212" className="tv-text" fontSize="9">CENTRALINO</text></>}
    </>
  );
};

const Luci: Art = (s) => {
  const lamp = (x: number, c: string, rot: number) => (
    <g key={x} transform={`rotate(${rot} ${x} 12)`}>
      <path d={`M${x - 8} 28 ${x - 34} 170h68L${x + 8} 28z`} fill={g('beam')} className="beam" />
      <path d={`M${x} 9v6`} {...L} strokeWidth="3" /><path d={`M${x - 7} 14h14l3 13h-20z`} fill={g(c)} {...O} strokeWidth="1.8" /><ellipse cx={x} cy="27.5" rx="10" ry="3" fill="#fff6c4" {...O} strokeWidth="1.5" />
    </g>
  );
  if (s === 0) return <><path d="M180 0v14" {...L} strokeWidth="1.8" /><circle cx="180" cy="22" r="17" fill={g('glow')} opacity=".7" /><path d="M176 13h8v5h-8z" fill={g('steel')} {...O} strokeWidth="1.5" /><circle cx="180" cy="23" r="6" fill="#ffe48f" {...O} strokeWidth="1.6" /></>;
  return (
    <>
      <path d="M0 5h360M0 12h360" {...L} strokeWidth="2.2" /><path d={Array.from({ length: 18 }, (_, i) => `M${i * 20} 12l10-7 10 7`).join('')} {...L} strokeWidth="1.4" />
      {lamp(70, 'navy', -8)}{lamp(290, 'navy', 8)}
      {s >= 3 && <>{lamp(125, 'coral', -5)}{lamp(180, 'gold', 0)}{lamp(235, 'coral', 5)}</>}
    </>
  );
};

/** Telecamera in primo piano: fa parte dell'elemento "luci" ma sta davanti a tutto. */
const Camera = ({ stage }: { stage: number }) => (
  <>
    <path d="M252 254l-14 40M262 254l14 40M257 254v36" {...L} strokeWidth="4" />
    <rect x="236" y="226" width="42" height="29" rx="5" fill={stage >= 3 ? g('coral') : g('dark')} {...O} /><path d="M236 233l-14-6v22l14-6z" fill={g('dark')} {...O} /><path d="M225.5 233v11" stroke="#8fe6ff" strokeWidth="3" strokeLinecap="round" />
    <rect x="252" y="215" width="22" height="11" rx="3" fill={g('steel')} {...O} strokeWidth="1.7" /><circle cx="270" cy="234" r="2.6" fill="#ff3b30" className="blink-live" /><text x="255" y="247" className="tv-text" fontSize="11">2</text>
  </>
);

const Caffe: Art = (s) => {
  if (s === 0) return <><ellipse cx="308" cy="222" rx="20" ry="4" fill="#0b1433" opacity=".3" /><path d="M296 212h24v9h-24z" fill="#8d86a0" {...O} strokeWidth="1.7" /><path d="M300 211q3-6 8-1 5-5 8 1" fill="#ffb03d" stroke="#e2473f" strokeWidth="1.6" /><path d="M299 193h18l2 14h-22z" fill="#b9b2c6" {...O} strokeWidth="1.7" /><path d="M317 197q8 0 5 9" {...L} strokeWidth="2" /></>;
  return (
    <>
      <ellipse cx="306" cy="232" rx="48" ry="6" fill="#0b1433" opacity=".3" />
      {s >= 3 && <><path d="M264 138v54M348 138v54" {...L} strokeWidth="4" /><path d="M258 128h96l4 16q-6 7-12 0-6 7-12 0-6 7-13 0-6 7-13 0-6 7-13 0-6 7-13 0-6 7-12 0-6 7-13 0-6 5-12 0z" fill={g('coral')} {...O} /><path d="M272 128l-3 17M296 128l-1 17M320 128l1 17M343 128l3 17" stroke="#fff4d6" strokeWidth="6" /><rect x="280" y="113" width="52" height="16" rx="6" fill={g('navy')} {...O} strokeWidth="1.8" /><text x="306" y="124.5" className="tv-text neon" fontSize="9.5">BAR 3</text></>}
      <rect x="264" y="190" width="84" height="38" rx="4" fill={s >= 2 ? g('teal') : g('brown')} {...O} /><path d="M306 192v36" {...L} strokeWidth="1.7" /><circle cx="300" cy="209" r="2" fill="#ffd873" /><circle cx="312" cy="209" r="2" fill="#ffd873" />
      <rect x="259" y="184" width="94" height="9" rx="3" fill={s >= 2 ? g('gold') : g('folder')} {...O} />
      {s === 1 && <><path d="M296 160h18l-3 11 5 13h-22l5-13z" fill={g('steel')} {...O} strokeWidth="1.9" /><path d="M316 163q9 1 6 13" {...L} strokeWidth="3" /><path d="M299 160q6-7 12 0" fill={g('steel')} {...O} strokeWidth="1.7" /><Steam x={305} y={152} /></>}
      {s >= 2 && <><rect x="268" y="156" width="46" height="28" rx="4" fill={g('coral')} {...O} /><rect x="274" y="166" width="34" height="13" rx="2" fill="#4c1f2c" /><path d="M283 166v5M299 166v5" stroke="#dfe4f0" strokeWidth="4" /><path d="M279 174h8v5h-8zM295 174h8v5h-8z" fill="#fff" /><circle cx="275" cy="161" r="2" fill="#7dff9d" /><Steam x={291} y={153} /><path d="M322 176h12v8h-12zM322 168h12v8h-12z" fill={g('cream')} {...O} strokeWidth="1.5" /><path d="M338 184q-1-8 5-8t6 8z" fill="#e59a3c" {...O} strokeWidth="1.5" /></>}
    </>
  );
};

const Satellite: Art = (s) => {
  if (s === 0) return <><path d="M306 116V74" {...L} strokeWidth="2.6" /><path d="M284 74h44M290 84h32M296 94h20M284 74q-6 0-6-7M328 74q6 0 6-7" {...L} strokeWidth="2" stroke="#b9b2c6" /></>;
  return (
    <>
      {s >= 2 && <><path d="M327 52l-8-12" {...L} strokeWidth="4" /><path d="M298 18q4 30 36 25Q329 14 298 18z" fill={g('steel')} {...O} /><path d="m315 31 14-14" {...L} strokeWidth="2" /><circle cx="330" cy="16" r="3" fill="#ff5a4e" className="blink-live" stroke={INK} strokeWidth="1.2" /></>}
      <rect x="268" y="50" width="78" height="58" rx="6" fill={s >= 3 ? g('gold') : g('dark')} {...O} />
      <rect x="273" y="55" width="68" height="43" rx="3" fill={s >= 3 ? '#1c3f8f' : '#9fc7d9'} {...O} strokeWidth="1.6" />
      {s < 3 ? (
        <><path d="M273 88h68v7q0 3-3 3h-62q-3 0-3-3z" fill="#6fa36a" /><path d="M280 60l-3 7M291 58l-3 7M329 60l-3 7M337 69l-3 7M282 74l-3 7" stroke="#e8f8ff" strokeWidth="1.8" strokeLinecap="round" /><path d="M295 98q0-15 12-15t12 15z" fill="#e0b56c" {...O} strokeWidth="1.5" /><circle cx="307" cy="77" r="7.5" fill="#f6c39a" {...O} strokeWidth="1.5" /><path d="M299 76q0-9 8-9t8 7l5 2z" fill="#2aa9a4" {...O} strokeWidth="1.5" /></>
      ) : (
        <><circle cx="307" cy="76.5" r="17" fill="#59c4f2" {...O} strokeWidth="1.6" /><path d="M295 69q7-7 12-1t-4 9-9 3zM312 79q8-4 9 2t-8 9z" fill="#7bcf6c" /><path d="M284 86q25-30 46-17" fill="none" stroke="#ffd873" strokeWidth="1.8" strokeDasharray="3 3" /><circle cx="284" cy="86" r="3" fill="#ff5a4e" /><circle cx="330" cy="69" r="3" fill="#ff5a4e" /><Star x={334} y={91} r={4} sw={1} /></>
      )}
      <text x="307" y="105.5" className="tv-text" fontSize="6.5">{s >= 3 ? 'MONDOVISIONE' : 'ESTERNI'}</text>
    </>
  );
};

const Scrivania: Art = (s) => {
  if (s === 0) return <><ellipse cx="180" cy="248" rx="54" ry="6" fill="#0b1433" opacity=".3" /><path d="M140 206l80 40M220 206l-80 40" {...L} strokeWidth="4" /><path d="M128 198h104v9H128z" fill="#a9c7b8" {...O} /><path d="M204 188h9v10h-9z" fill="#fff" {...O} strokeWidth="1.6" /></>;
  if (s === 1) return <><ellipse cx="180" cy="250" rx="66" ry="7" fill="#0b1433" opacity=".3" /><rect x="120" y="204" width="120" height="44" rx="4" fill={g('brown')} {...O} /><path d="M128 212h30v28h-30zM202 212h30v28h-30z" fill="#93552f" {...O} strokeWidth="1.7" /><path d="M140 225h7M214 225h7" stroke="#ffd873" strokeWidth="3" strokeLinecap="round" /><rect x="112" y="196" width="136" height="10" rx="3" fill={g('folder')} {...O} /><path d="M212 185h12v11h-12z" fill={g('coral')} {...O} strokeWidth="1.7" /></>;
  const lux = s >= 3;
  return (
    <>
      <ellipse cx="180" cy="253" rx="84" ry="9" fill="#0b1433" opacity=".3" />
      {lux && <ellipse cx="180" cy="250" rx="92" ry="13" fill="#ffd05a" opacity=".45" className="pulse" />}
      <path d="M100 204q80 22 160 0l-9 40q-71 18-142 0z" fill={lux ? g('coral') : g('navy')} {...O} />
      <path d="M94 196q86-10 172 0v9q-86 23-172 0z" fill={lux ? g('gold') : g('cream')} {...O} />
      <path d="M107 236q73 18 146 0" fill="none" stroke={lux ? '#ffe48f' : '#6fe0d2'} strokeWidth="3.5" />
      <circle cx="180" cy="229" r="13" fill={g('cream')} {...O} strokeWidth="1.8" /><text x="180" y="235" className="tv-text" fontSize="17" style={{ fill: '#e2473f' }}>3</text>
      <path d="M224 183h13v12h-13z" fill={g('coral')} {...O} strokeWidth="1.7" /><path d="M118 183l22-4 3 15-22 3z" fill="#fff" {...O} strokeWidth="1.5" /><path d="M124 187l12-2M125 191l11-2" stroke="#8ea0d6" strokeWidth="1.5" />
      {lux && <><Star x={132} y={226} r={7} /><Star x={228} y={226} r={7} /></>}
    </>
  );
};

const HIT: Record<StudioId, [number, number, number, number]> = {
  luci: [0, 0, 360, 32], schermo: [104, 38, 152, 82], bacheca: [8, 44, 88, 82], satellite: [264, 38, 86, 74],
  centralino: [4, 146, 100, 86], caffe: [258, 130, 98, 98], scrivania: [106, 180, 148, 74],
};

interface Props {
  studio: Record<StudioId, number>;
  selected: StudioId | null;
  onSelect: (id: StudioId) => void;
  /** Elemento appena potenziato, da festeggiare */
  burst?: { key: number; id: StudioId } | null;
}

export function StudioScene({ studio, selected, onSelect, burst }: Props) {
  const hot = (id: StudioId, art: ReactNode) => {
    const info = STUDIO.find((i) => i.id === id);
    const [x, y, w, h] = HIT[id];
    return (
      <g
        role="button" tabIndex={0} className="hot" aria-pressed={selected === id}
        aria-label={`${info?.name}, stadio ${studio[id]} di 3`}
        onClick={() => onSelect(id)}
        onKeyDown={(e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(id); } }}
      >
        <g key={studio[id]} className="stage-in">{art}</g>
        <rect x={x} y={y} width={w} height={h} rx="10" className={`hot-box${selected === id ? ' on' : ''}`} />
      </g>
    );
  };
  const cup = [[208.5, 186], [218, 183], [230.5, 181], [230.5, 181]][studio.scrivania];
  const total = Object.values(studio).reduce((a, b) => a + b, 0);
  return (
    <svg viewBox="0 0 360 300" className="studio-svg" role="group" aria-label="Lo Studio 3: tocca un elemento per potenziarlo">
      <rect width="360" height="300" fill={total > 10 ? '#31479f' : total > 3 ? '#2c3e87' : '#39416d'} />
      <path d="M0 0h360v150H0z" fill="#fff" opacity=".04" />
      {[0, 60, 120, 180, 240, 300].map((x) => <path key={x} d={`M${x} 0h30v182h-30z`} fill="#fff" opacity=".045" />)}
      <path d="M0 178h360v122H0z" fill={total > 10 ? '#7d4f9e' : '#5b4a80'} /><path d="M0 178h360" stroke={INK} strokeWidth="3" />
      <path d="M0 171h360v7H0z" fill={total > 6 ? '#f6b73c' : '#8a83a8'} stroke={INK} strokeWidth="1.5" />
      <ellipse cx="180" cy="246" rx="150" ry="38" fill="#fff" opacity=".1" /><ellipse cx="180" cy="246" rx="112" ry="27" fill="#fff" opacity=".1" />
      {hot('schermo', Schermo(studio.schermo))}
      {hot('bacheca', Bacheca(studio.bacheca))}
      {hot('satellite', Satellite(studio.satellite))}
      {hot('centralino', Centralino(studio.centralino))}
      {hot('caffe', Caffe(studio.caffe))}
      <g transform="translate(134 118) scale(.77)" pointerEvents="none"><FedericaArt mood={total > 6 ? 'happy' : 'neutral'} /></g>
      <g pointerEvents="none">
        <rect x="100" y="127" width="44" height="15" rx="4" fill={g('dark')} {...O} strokeWidth="1.8" /><g className="onair"><rect x="102.5" y="129.5" width="39" height="10" rx="2.5" fill="#ff3b30" /><circle cx="108" cy="134.5" r="2.2" fill="#fff" /></g><text x="125" y="137" className="tv-text" fontSize="6.6">IN ONDA</text>
        <rect x="216" y="126" width="38" height="19" rx="3.5" fill={g('dark')} {...O} strokeWidth="1.8" /><rect x="219" y="129" width="32" height="13" rx="1.5" fill="#10261f" /><Wave x={219} y={129} w={32} h={13} />
      </g>
      {hot('scrivania', Scrivania(studio.scrivania))}
      <Vapor x={cup[0]} y={cup[1]} />{studio.caffe === 0 && <Vapor x={308} y={189} />}
      {hot('luci', Luci(studio.luci))}
      {studio.luci >= 2 && <g onClick={() => onSelect('luci')} className="hot"><Camera stage={studio.luci} /></g>}
      {burst && (() => {
        const [x, y, w, h] = HIT[burst.id];
        return (
          <g key={burst.key} pointerEvents="none">
            <rect width="360" height="300" fill="#fffbe6" className="bulb" opacity="0" />
            <g transform={`translate(${x + w / 2} ${y + h / 2})`}>
              {Array.from({ length: 12 }, (_, i) => (
                <g key={i} className="party" style={{ '--a': `${i * 30}deg`, '--r': `${i % 2 ? -62 : -92}px` } as CSSProperties}><Star x={0} y={0} r={i % 2 ? 7 : 10} fill={i % 3 ? g('gold') : g('teal')} /></g>
              ))}
            </g>
          </g>
        );
      })()}
    </svg>
  );
}
