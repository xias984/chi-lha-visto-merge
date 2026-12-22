import type { ReactNode } from 'react';
import type { PiazzaId } from '../../types';
import { PIAZZA } from '../../data/piazza';
import { INK, L, O, Shine, Star, Steam, g } from './shared';
import { FedericaArt, Marco } from './Portraits';
import { Burst, Hotspot, Vapor, Wave, type Box } from './sceneParts';

type Art = (stage: number) => ReactNode;

/* Scena 360x300, terreno da y=186. Lo sfondo prosegue oltre i bordi per riempire i formati più larghi. */

const Shadow = ({ x, y, rx, ry = 4 }: { x: number; y: number; rx: number; ry?: number }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#0b1433" opacity=".35" />;

/** Personaggio di contorno, visto dalla vita in su */
function Neighbour({ x, y, hair, shirt, skin = '#ffd6b3', wave, bun, s = 1 }: { x: number; y: number; hair: string; shirt: string; skin?: string; wave?: boolean; bun?: boolean; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {wave && <path className="hop" d="M-6 4l-5-11M6 4l5-11" stroke={skin} strokeWidth="3.4" strokeLinecap="round" />}
      <path d="M-8 13q0-12 8-12t8 12z" fill={shirt} {...O} strokeWidth="1.4" />
      {bun && <circle cx="0" cy="-12" r="3.4" fill={hair} {...O} strokeWidth="1.3" />}
      <circle cx="0" cy="-4" r="6" fill={skin} {...O} strokeWidth="1.4" />
      <path d="M-6.2-4q0-7 6.2-7t6.2 7q-6-4-12.4 0z" fill={hair} {...O} strokeWidth="1.3" />
      <circle cx="-2.2" cy="-3" r=".9" fill={INK} /><circle cx="2.2" cy="-3" r=".9" fill={INK} />
      <path d="M-2-.6q2 2 4 0" {...L} strokeWidth="1.1" />
    </g>
  );
}

/** Ringhiera in ferro battuto con ricciolo centrale */
const Railing = ({ x, y, w }: { x: number; y: number; w: number }) => (
  <g>
    <path d={`M${x - 2} ${y + 13}h${w + 4}v4h-${w + 4}z`} fill={g('steel')} {...O} strokeWidth="1.4" />
    <path d={`M${x} ${y}h${w}M${x} ${y}v13M${x + w} ${y}v13${Array.from({ length: Math.floor(w / 6) - 1 }, (_, i) => `M${x + 6 * (i + 1)} ${y}v13`).join('')}`} {...L} strokeWidth="1.5" />
    <circle cx={x + w / 2} cy={y + 6.5} r="3" {...L} strokeWidth="1.3" />
  </g>
);

const LitWindow = ({ x, y, w = 20, h = 24, lit = true }: { x: number; y: number; w?: number; h?: number; lit?: boolean }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="2" fill={lit ? g('lit') : '#34386b'} {...O} strokeWidth="1.7" />
    <path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`} {...L} strokeWidth="1.2" />
    <path d={`M${x - 3} ${y + h + 1}h${w + 6}`} {...L} strokeWidth="3" />
  </g>
);

const Bistrot = ({ x, y }: { x: number; y: number }) => (
  <g>
    <Shadow x={x} y={y + 25} rx={17} ry={3} />
    <path d={`M${x} ${y + 4}v20M${x - 7} ${y + 25}l7-4 7 4`} {...L} strokeWidth="2.2" />
    <ellipse cx={x} cy={y + 3} rx="15" ry="4.5" fill={g('cream')} {...O} strokeWidth="1.6" />
    <path d={`M${x - 9} ${y - 4}h6v5h-6zM${x + 3} ${y - 3}h6v5h-6z`} fill="#fff" {...O} strokeWidth="1.2" />
    <Vapor x={x - 6} y={y - 7} />
  </g>
);

/* ---------- I sette elementi ---------- */

const Inviato: Art = (s) => {
  const stool = (
    <>
      <path d="M168 236l-6 28M192 236l6 28M165 252h30" {...L} strokeWidth="3" />
      <rect x="160" y="228" width="40" height="9" rx="4" fill={g('coral')} {...O} />
    </>
  );
  if (s === 0) return (
    <>
      <Shadow x={180} y={263} rx={30} />
      <path d="M156 238h48v24h-48z" fill={g('folder')} {...O} /><path d="M156 246h48M156 254h48M164 238v24M196 238v24" {...L} strokeWidth="1.5" />
      <circle cx="170" cy="234" r="6" fill="#ffa53d" {...O} strokeWidth="1.6" /><circle cx="188" cy="234" r="6" fill="#e2473f" {...O} strokeWidth="1.6" /><path d="M188 228q2-4 5-3" {...L} strokeWidth="1.5" />
    </>
  );
  if (s === 1) return (
    <>
      <Shadow x={180} y={264} rx={34} />{stool}
      <path d="M216 262v-50M206 264q10-6 20 0" {...L} strokeWidth="2.6" /><path d="M216 214l-9-8" {...L} strokeWidth="3" />
      <ellipse cx="204" cy="203" rx="5" ry="6.5" fill={g('steel')} {...O} strokeWidth="1.7" transform="rotate(-45 204 203)" /><path d="M200 203l7-1M202 207l6-6" stroke={INK} strokeWidth="1" />
    </>
  );
  if (s === 2) return (
    <>
      <Shadow x={180} y={264} rx={40} />{stool}
      <path d="M216 262v-48M206 264q10-6 20 0" {...L} strokeWidth="2.6" />
      <g transform="rotate(-14 216 200)"><ellipse cx="216" cy="200" rx="8" ry="12" fill="#b9aebf" stroke={INK} strokeWidth="11" strokeDasharray="2.6 1" /><ellipse cx="216" cy="200" rx="8" ry="12" fill="#b9aebf" stroke="#cfc5d6" strokeWidth="7.5" strokeDasharray="2.2 1.4" /><path d="M211 192l2 5M218 190v5M213 202l2 5M220 200l-1 5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" /></g>
      <path d="M170 227q-7-18 7-20 13 0 9 19" {...L} strokeWidth="2.6" /><rect x="164" y="217" width="9" height="11" rx="4" fill={g('teal')} {...O} strokeWidth="1.6" /><rect x="183" y="217" width="9" height="11" rx="4" fill={g('teal')} {...O} strokeWidth="1.6" />
    </>
  );
  return (
    <>
      <Shadow x={180} y={266} rx={40} ry={5} />
      <circle cx="180" cy="214" r="52" fill={g('glow')} opacity=".45" />
      <path d="M226 264v-50M216 266q10-6 20 0" {...L} strokeWidth="2.8" />
      <rect x="203" y="190" width="46" height="25" rx="4" fill={g('coral')} {...O} /><circle cx="209.5" cy="198" r="2.2" fill="#fff" className="blink-live" />
      <text x="229" y="200.5" className="tv-text" fontSize="7.6">DIRETTA</text><text x="226" y="210.5" className="tv-text" fontSize="7.6">ESTERNA</text>
      <path d="M170 244v17M184 244v17" stroke={INK} strokeWidth="9" strokeLinecap="round" /><path d="M170 244v14M184 244v14" stroke="#4a5fb5" strokeWidth="5.5" />
      <path d="M163 264q0-5 9-5v5zM182 264v-5q9 0 9 5z" fill={g('brown')} {...O} strokeWidth="1.5" />
      <path d="M154 222h46l4 26q-25 7-52 0z" fill="#e0b56c" {...O} /><path d="M177 224v25" {...L} strokeWidth="1.5" /><path d="M153 236h50" stroke="#9a6a1e" strokeWidth="4" />
      <svg x="139" y="154" width="76" height="76" viewBox="0 0 120 120"><Marco mood="happy" /></svg>
    </>
  );
};

const Telecamera: Art = (s) => {
  const legs = <><path d="M66 232l-20 34M66 232l20 34M66 232v32" {...L} strokeWidth="4" /><path d="M55 250h22" {...L} strokeWidth="2" /></>;
  if (s === 0) return (
    <>
      <Shadow x={66} y={267} rx={17} />
      <path d="M66 216v36" stroke={INK} strokeWidth="6" strokeLinecap="round" /><path d="M66 216v36" stroke="#d99b52" strokeWidth="2.6" />
      <path d="M59 250h14l5 17H54z" fill={g('folder')} {...O} strokeWidth="1.8" /><path d="M61 257l-2 9M66 256v10M71 257l2 9" stroke="#a5701e" strokeWidth="1.5" />
      <rect x="57" y="202" width="26" height="16" rx="3" fill={g('dark')} {...O} transform="rotate(-7 66 210)" /><circle cx="77" cy="206" r="2.6" fill="#8fe6ff" stroke={INK} /><path d="M60 218q6 5 12 0M61 214l10 6" stroke="#f0685a" strokeWidth="2.2" />
    </>
  );
  if (s === 1) return (
    <>
      <Shadow x={66} y={267} rx={26} />
      <g className="wobble">
        <path d="M66 230l-19 36M66 230l22 32M66 230l3 36" {...L} strokeWidth="3.4" /><path d="M57 248l17 1" stroke="#f0685a" strokeWidth="4" strokeLinecap="round" />
        <g transform="rotate(8 66 222)"><rect x="52" y="212" width="28" height="17" rx="4" fill={g('steel')} {...O} /><rect x="79" y="215" width="8" height="11" rx="2" fill={g('dark')} {...O} strokeWidth="1.7" /><circle cx="62" cy="220" r="3.5" fill={g('dark')} stroke={INK} /></g>
      </g>
    </>
  );
  if (s === 2) return (
    <>
      <Shadow x={66} y={267} rx={28} />{legs}
      <rect x="40" y="205" width="46" height="26" rx="5" fill={g('dark')} {...O} /><path d="M86 210l14-5v24l-14-5z" fill={g('dark')} {...O} /><path d="M97 210v14" stroke="#8fe6ff" strokeWidth="3" strokeLinecap="round" />
      <path d="M48 205q0-9 9-9h16v9" {...L} strokeWidth="3.4" /><rect x="33" y="209" width="9" height="12" rx="2" fill={g('steel')} {...O} strokeWidth="1.6" />
      <circle cx="48" cy="213" r="3.4" fill="#ff3b30" className="blink-live" stroke={INK} strokeWidth="1" /><text x="64" y="216.5" className="tv-text" fontSize="9">REC</text><path d="M46 224h32" stroke="#f6b73c" strokeWidth="3" />
    </>
  );
  return (
    <>
      <Shadow x={62} y={267} rx={38} ry={5} />
      <path d="M36 256h50v7H36z" fill={g('gold')} {...O} /><circle cx="43" cy="264" r="5" fill={g('dark')} {...O} /><circle cx="79" cy="264" r="5" fill={g('dark')} {...O} />
      <path d="M61 256v-24" stroke={INK} strokeWidth="9" /><path d="M61 256v-24" stroke="#a3aec8" strokeWidth="4.6" />
      <path d="M30 249 122 192" stroke={INK} strokeWidth="9" strokeLinecap="round" /><path d="M30 249 122 192" stroke="#ffc846" strokeWidth="4.6" strokeLinecap="round" /><path d="M42 243l4-4M58 233l4-4M74 223l4-4M90 213l4-4M106 203l4-4" stroke={INK} strokeWidth="1.5" />
      <rect x="20" y="241" width="18" height="17" rx="3" fill={g('dark')} {...O} /><circle cx="61" cy="230" r="5" fill={g('coral')} {...O} strokeWidth="1.8" />
      <rect x="104" y="175" width="30" height="20" rx="4" fill={g('coral')} {...O} /><path d="M134 179l9-4v19l-9-4z" fill={g('dark')} {...O} strokeWidth="1.8" /><path d="M141 180v9" stroke="#8fe6ff" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="110" cy="181" r="2.6" fill="#ff3b30" stroke="#fff" strokeWidth=".8" className="blink-live" /><text x="122" y="184" className="tv-text" fontSize="6.6">REC</text><path d="M108 189h20" stroke="#fff" strokeWidth="1.8" opacity=".7" />
      <path d="M112 250v14M103 266q9-5 18 0" {...L} strokeWidth="2.6" /><rect x="94" y="226" width="36" height="26" rx="4" fill={g('dark')} {...O} /><rect x="98" y="230" width="28" height="18" rx="2" fill={g('screen')} {...O} strokeWidth="1.3" />
      <svg x="103" y="231" width="17" height="16.4" viewBox="14 8 92 92"><Marco mood="happy" /></svg><circle cx="123" cy="233" r="1.5" fill="#ff3b30" className="blink-live" />
    </>
  );
};

/** Lampione, sempre presente, più la coppia di alogeni del secondo stadio */
const Fari: Art = (s) => (
  <>
    {s >= 1 && <><circle cx="104" cy="108" r={s === 1 ? 26 : 38} fill={g('glow')} opacity={s === 1 ? 0.7 : 0.95} /><ellipse cx="104" cy="203" rx={s === 1 ? 26 : 42} ry={s === 1 ? 7 : 11} fill="#ffd85e" opacity=".28" /></>}
    <Shadow x={104} y={203} rx={11} ry={3} />
    <path d="M104 200v-82" stroke={INK} strokeWidth="6" strokeLinecap="round" /><path d="M104 200v-82" stroke="#5d6a94" strokeWidth="2.2" /><path d="M98 201l2-10h8l2 10z" fill={g('dark')} {...O} strokeWidth="1.7" /><path d="M96 124q8-7 16 0" {...L} strokeWidth="2" />
    <path d="M97 102h14l-3 16h-8z" fill={s ? g('lit') : '#59608c'} {...O} strokeWidth="1.8" /><path d="M94 102q10-13 20 0z" fill={g('dark')} {...O} strokeWidth="1.8" /><circle cx="104" cy="93" r="2" fill={INK} />
    {s === 0 && <path d="M101 107l4 3-3 3 4 3" fill="none" stroke="#c8cdea" strokeWidth="1.3" />}
    {s === 1 && <g className="moths" fill="#fff4d6"><circle cx="118" cy="101" r="1.3" /><circle cx="91" cy="113" r="1.2" /></g>}
    {s === 2 && (
      <>
        <Shadow x={236} y={222} rx={14} ry={3} />
        <path d="M218 154 146 246h84l4-88z" fill={g('beam')} className="beam" /><path d="M248 154l-52 98h70l-6-94z" fill={g('beam')} className="beam" />
        <path d="M236 160v44M236 200l-10 21M236 200l10 21M216 160h40" {...L} strokeWidth="3" />
        {[219, 252].map((x) => <g key={x} transform={`rotate(24 ${x} 152)`}><rect x={x - 11} y="143" width="22" height="16" rx="2.5" fill={g('dark')} {...O} strokeWidth="1.8" /><rect x={x - 8} y="147" width="16" height="10" rx="1.5" fill="#fff3b0" stroke="#ffb03d" strokeWidth="1.5" /><path d={`M${x - 11} 143l-4-5M${x + 11} 143l4-5`} {...L} strokeWidth="2" /></g>)}
      </>
    )}
  </>
);

/** Terzo stadio dei fari: la struttura sta dietro a bar ed edicola, i fasci davanti a tutta la piazza */
const ArcoStruttura = () => (
  <>
    <path d="M7 192V26q0-12 12-12h322q12 0 12 12v166" {...L} strokeWidth="9" /><path d="M7 192V26q0-12 12-12h322q12 0 12 12v166" fill="none" stroke="#c3cbe0" strokeWidth="5" /><path d="M7 188V26q0-12 12-12h322q12 0 12 12v162" fill="none" stroke={INK} strokeWidth="5" strokeDasharray="1.4 7" />
  </>
);
const SPOTS: [number, number, string][] = [[62, -10, 'coral'], [121, -5, 'gold'], [180, 0, 'teal'], [239, 5, 'gold'], [298, 10, 'coral']];
const ArcoFasci = () => (
  <>
    {SPOTS.map(([x, rot, c]) => (
      <g key={x} transform={`rotate(${rot} ${x} 16)`}>
        <g opacity=".7"><path d={`M${x - 8} 33 ${x - 36} 232h72L${x + 8} 33z`} fill={g('beam')} className="beam" /></g>
        <path d={`M${x - 7} 18h14l3 13h-20z`} fill={g(c)} {...O} strokeWidth="1.8" /><ellipse cx={x} cy="31.5" rx="10" ry="3" fill="#fff6c4" {...O} strokeWidth="1.4" />
      </g>
    ))}
  </>
);

const Furgone: Art = (s) => {
  if (s === 0) return (
    <>
      <Shadow x={300} y={262} rx={38} />
      <path d="M278 226h8l9 32h-26z" fill="#f47b3c" {...O} /><path d="M275 237h14l2 8h-18z" fill="#fff" {...O} strokeWidth="1.4" /><path d="M264 257h36v5h-36z" fill="#d65a22" {...O} strokeWidth="1.8" />
      <path d="M326 236v26" stroke={INK} strokeWidth="4" /><g transform="rotate(-5 326 226)"><rect x="302" y="215" width="48" height="23" rx="2" fill="#dca667" {...O} /><text x="326" y="225" className="tv-text" fontSize="7" style={{ fill: INK }}>RISERVATO</text><text x="326" y="234" className="tv-text" fontSize="7" style={{ fill: INK }}>ALLA TV</text></g>
    </>
  );
  const pro = s >= 3;
  const wheel = (x: number) => <g key={x}><circle cx={x} cy="256" r="9" fill="#332b4b" {...O} /><circle cx={x} cy="256" r="3.8" fill={g('steel')} stroke={INK} strokeWidth="1.2" /></g>;
  return (
    <>
      <Shadow x={302} y={264} rx={54} ry={5} />
      {s >= 2 && <><path d="M322 208l-5-14" {...L} strokeWidth="4" /><path d="M298 172q2 30 34 26Q329 173 298 172z" fill={g('steel')} {...O} /><path d="M315 187l13-13" {...L} strokeWidth="2" /><circle cx="329" cy="173" r="3" fill="#ff5a4e" className="blink-live" stroke={INK} strokeWidth="1.1" /></>}
      {pro && <><path d="M344 208v-46M338 172h12M340 180h8" {...L} strokeWidth="2.4" /><circle cx="344" cy="160" r="3.2" fill="#7dff9d" className="blink-live" stroke={INK} strokeWidth="1.1" /><path className="pulse" d="M337 155q7-7 14 0M334 150q10-10 20 0" fill="none" stroke="#7dff9d" strokeWidth="1.8" strokeLinecap="round" /></>}
      <path d="M252 256v-19q0-4 5-6l9-17q3-6 10-6h72q5 0 5 5v43z" fill={pro ? g('coral') : s === 2 ? g('navy') : g('cream')} {...O} />
      <path d="M263 231l7-13q1-3 5-3h7v16z" fill={g('screen')} {...O} strokeWidth="1.7" /><Shine d="M268 226l4-7" w={2} />
      <path d="M286 210v44" {...L} strokeWidth="1.5" /><path d="M279 237h4" {...L} strokeWidth="2" /><circle cx="256" cy="240" r="3" fill="#ffe48f" {...O} strokeWidth="1.4" /><path d="M250 250h103" stroke={INK} strokeWidth="3" />
      {s === 1 && <><path d="M318 210v40M312 232h4M320 232h4" {...L} strokeWidth="1.5" /><path d="M292 243q5-5 10 0M330 244q6-6 12 0" fill="none" stroke="#c9ab74" strokeWidth="2.4" strokeLinecap="round" /><path d="M294 220h18" stroke="#d8c08d" strokeWidth="2" /></>}
      {s === 2 && <><path d="M287 238h65v6h-65z" fill="#f6b73c" /><text x="319" y="224" className="tv-text" fontSize="10">REGIA TV</text><text x="319" y="234" className="tv-text" fontSize="6.4">ESTERNI</text></>}
      {pro && (
        <>
          {[290, 311, 332].map((x, i) => <g key={x}><rect x={x} y="213" width="18" height="14" rx="2" fill="#10261f" {...O} strokeWidth="1.4" /><Wave x={x + 1} y={214} w={16} h={12} color={['#7dff9d', '#8fe6ff', '#ffd873'][i]} /></g>)}
          <rect x="289" y="231" width="62" height="13" rx="3" fill="#123d2b" {...O} strokeWidth="1.5" /><circle cx="294.5" cy="237.5" r="2.4" fill="#7dff9d" className="blink-live" /><text x="323.5" y="240" className="tv-text" fontSize="6" textLength="50" lengthAdjust="spacingAndGlyphs" style={{ fill: '#b8ffc9' }}>PONTE RADIO OK</text>
        </>
      )}
      {wheel(273)}{wheel(334)}
    </>
  );
};

const Bar: Art = (s) => {
  const shutter = (h: number) => <><rect x="12" y="128" width="78" height={h} fill="#98a2bd" {...O} strokeWidth="1.8" /><path d={Array.from({ length: Math.floor(h / 7) }, (_, i) => `M12 ${135 + i * 7}h78`).join('')} stroke="#69728f" strokeWidth="1.5" /></>;
  const sign = <><rect x="24" y="109" width="54" height="16" rx="5" fill={s >= 2 ? g('coral') : '#6a5f86'} {...O} strokeWidth="1.9" /><text x="51" y="121" className={`tv-text${s >= 2 ? ' neon' : ''}`} fontSize="11" style={s >= 2 ? undefined : { fill: '#b7abc9' }}>BAR</text></>;
  if (s < 2) return (
    <>
      <rect x="10" y="126" width="82" height="62" fill={s ? g('lit') : '#2d2748'} {...O} />
      {s === 1 && <><path d="M12 188l-8 14h94l-8-14z" fill="#ffd85e" opacity=".35" className="pulse" /><path d="M34 187v-9h8v9M62 187v-9h8v9" fill={INK} /></>}
      {shutter(s ? 44 : 59)}<path d={`M46 ${s ? 169 : 184}h10`} {...L} strokeWidth="3" />{sign}
      {s === 0 && <g transform="rotate(-6 51 155)"><rect x="34" y="148" width="34" height="14" fill="#fffdf5" {...O} strokeWidth="1.4" /><text x="51" y="158" className="tv-text" fontSize="7.5" style={{ fill: INK }}>TORNO</text></g>}
    </>
  );
  return (
    <>
      <rect x="10" y="126" width="82" height="62" fill={g('lit')} {...O} />
      <path d="M18 148h30M18 158h30" {...L} strokeWidth="2" />{[[21, 'coral'], [28, 'teal'], [35, 'green'], [42, 'purple']].map(([x, c]) => <path key={x} d={`M${x} 147v-6h1v-3h2v3h1v6z`} fill={g(String(c))} stroke={INK} strokeWidth="1" />)}
      <Neighbour x={34} y={163} hair="#4a2c1d" shirt="#fff" />
      <rect x="56" y="152" width="28" height="19" rx="3" fill={g('coral')} {...O} strokeWidth="1.7" /><rect x="60" y="159" width="20" height="8" fill="#4c1f2c" /><path d="M66 159v4M75 159v4" stroke="#dfe4f0" strokeWidth="3" /><Steam x={70} y={150} />
      <rect x="12" y="172" width="78" height="17" fill={g('teal')} {...O} strokeWidth="1.8" /><path d="M8 168h86v6H8z" fill={g('gold')} {...O} strokeWidth="1.8" />
      <path d="M8 128h86l5 14q-6 7-12 0-6 7-12 0-6 7-12 0-6 7-12 0-6 7-12 0-6 7-12 0-6 7-12 0-6 7-12 0-3 3-4 0z" fill={g('coral')} {...O} strokeWidth="1.9" />
      <path d="M20 129l-5 13M35 129l-3 13M51 129v13M67 129l3 13M82 129l5 13" stroke="#fff4d6" strokeWidth="6" />{sign}
      {s >= 3 && (
        <>
          <path d="M2 146q24 16 49 4 25 12 48-4" {...L} strokeWidth="1.2" />{[[10, 151], [24, 155], [39, 154], [63, 154], [78, 155], [91, 151]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r="2.8" fill="#ffe48f" stroke={INK} strokeWidth="1" className="pulse" style={{ animationDelay: `${i * 0.25}s` }} />)}
          <ellipse cx="48" cy="210" rx="46" ry="11" fill="#ffd85e" opacity=".3" />
          <Bistrot x={24} y={186} /><Bistrot x={74} y={186} />
          <g transform="rotate(-3 49 208)"><path d="M38 213l-3 10M60 213l3 10" {...L} strokeWidth="2" /><rect x="33" y="194" width="32" height="21" rx="2" fill="#2f4a42" {...O} strokeWidth="1.7" /><text x="49" y="203" className="tv-text" fontSize="6.4">TROUPE:</text><text x="49" y="211" className="tv-text neon" fontSize="6.4">GRATIS</text></g>
        </>
      )}
    </>
  );
};

/** Avvistamento misterioso: un nano da giardino a spasso */
const Gnome = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}><path d="M-5 10q0-8 5-8t5 8z" fill="#3f7fd0" stroke={INK} strokeWidth="1" /><circle r="3.4" fill="#ffd6b3" stroke={INK} strokeWidth="1" /><path d="M-3.4 1q3.4 9 6.8 0z" fill="#fff" stroke={INK} strokeWidth=".9" /><path d="M-4-1.6 0-11 4-1.6z" fill="#e2473f" stroke={INK} strokeWidth="1" strokeLinejoin="round" /></g>
);

const Edicola: Art = (s) => {
  if (s === 0) return <g transform="rotate(9 302 148)"><rect x="288" y="134" width="28" height="34" fill="#fffdf5" {...O} strokeWidth="1.7" /><circle cx="302" cy="137" r="1.8" fill="#e2473f" stroke={INK} strokeWidth=".9" /><text x="302" y="156" className="tv-text" fontSize="16" style={{ fill: '#8a7aa0' }}>?</text><path d="M293 162h18" stroke="#b9aec6" strokeWidth="2" /></g>;
  if (s < 3) return (
    <>
      <Shadow x={303} y={192} rx={44} ry={4} />
      <path d="M266 130v61M340 130v61" {...L} strokeWidth="5" /><path d="M256 124l47-13 47 13v6h-94z" fill={g('terra')} {...O} />
      <rect x="262" y="130" width="82" height="48" rx="2" fill={g('brown')} {...O} /><rect x="267" y="135" width="72" height="38" fill={s === 2 ? '#dca667' : '#a98a63'} {...O} strokeWidth="1.5" />
      {s === 1 && <><path d="M273 140h16v20h-16z" fill="#e6dcc0" {...O} strokeWidth="1.3" /><path d="M276 145h10M276 149h10M276 153h6" stroke="#a99b7c" strokeWidth="1.4" /><path d="M300 143l15-2 2 14-9 4-7-2z" fill="#d8cbb0" {...O} strokeWidth="1.3" /><path d="M326 139h1M322 163h1M296 167h1" stroke="#5f4526" strokeWidth="2.4" strokeLinecap="round" /><path d="M339 135l-13 0M339 135v12M339 135l-10 9M334 135q0 6 5 6" fill="none" stroke="#efe8f5" strokeWidth=".9" /></>}
      {s === 2 && (
        <>
          <rect x="270" y="137" width="40" height="34" fill="#ffe066" {...O} strokeWidth="1.4" /><text x="290" y="144" className="tv-text" fontSize="5" textLength="35" lengthAdjust="spacingAndGlyphs" style={{ fill: '#a9302f' }}>AVVISTAMENTO</text><text x="290" y="150" className="tv-text" fontSize="5" textLength="30" lengthAdjust="spacingAndGlyphs" style={{ fill: '#a9302f' }}>MISTERIOSO</text><Gnome x={290} y={161} />
          <g transform="rotate(4 324 146)"><rect x="314" y="138" width="21" height="16" fill="#fffdf5" {...O} strokeWidth="1.3" /><path d="M317 142h15M317 146h7M317 150h7" stroke={INK} strokeWidth="1.3" /><rect x="326" y="145" width="6" height="6" fill="#8fb4cf" /></g><rect x="315" y="158" width="18" height="12" fill="#a5e89a" {...O} strokeWidth="1.3" transform="rotate(-5 324 164)" />
          <path d="M282 178h42l4 13h-50z" fill={g('steel')} {...O} strokeWidth="1.7" />{[284, 297, 310].map((x) => <g key={x}><rect x={x} y="173" width="11" height="13" fill="#fffdf5" {...O} strokeWidth="1.2" /><path d={`M${x + 2} 177h7M${x + 2} 180h7`} stroke="#e2473f" strokeWidth="1.4" /></g>)}
        </>
      )}
    </>
  );
  return (
    <>
      <Shadow x={303} y={192} rx={50} ry={5} />
      <path d="M284 122v-8M322 122v-8" {...L} strokeWidth="4" /><rect x="264" y="66" width="78" height="50" rx="6" fill="#ffd873" opacity=".4" className="pulse" /><rect x="268" y="70" width="70" height="44" rx="5" fill={g('dark')} {...O} /><rect x="272" y="74" width="62" height="36" rx="2" fill={g('screen')} {...O} strokeWidth="1.4" />
      <svg x="294" y="75" width="38" height="34.5" viewBox="4 6 112 102"><FedericaArt mood="happy" /></svg>
      <g className="onair"><rect x="274" y="77" width="29" height="9" rx="2.5" fill="#ff3b30" /></g><text x="288.5" y="84" className="tv-text" fontSize="6.2">IN ONDA</text><Wave x={274} y={96} w={20} h={12} color="#fff" />
      <rect x="264" y="134" width="78" height="57" fill={g('green')} {...O} /><rect x="271" y="143" width="64" height="26" fill={g('lit')} {...O} strokeWidth="1.7" />
      <Neighbour x={303} y={158} hair="#d5d5e0" shirt="#7a47ab" />{[273, 283, 315, 325].map((x, i) => <g key={x}><rect x={x} y="145" width="8" height="11" fill={['#ff9fb8', '#8fe6ff', '#ffe066', '#a5e89a'][i]} stroke={INK} strokeWidth="1.1" /><path d={`M${x + 2} 148h4`} stroke={INK} strokeWidth="1" /></g>)}
      <path d="M266 169h74v6h-74z" fill={g('gold')} {...O} strokeWidth="1.7" />{[270, 283, 296, 309, 322].map((x) => <g key={x}><rect x={x} y="172" width="11" height="13" fill="#fffdf5" {...O} strokeWidth="1.2" /><path d={`M${x + 2} 176h7M${x + 2} 179h7`} stroke="#4a66c4" strokeWidth="1.3" /></g>)}
      <path d="M256 136l8-15h78l8 15z" fill={g('teal')} {...O} /><rect x="272" y="122" width="62" height="13" rx="4" fill={g('navy')} {...O} strokeWidth="1.6" /><text x="303" y="132" className="tv-text neon" fontSize="9.5">EDICOLA</text>
    </>
  );
};

const CROWD: [number, number, string, string, boolean][] = [
  [118, 178, '#6e4023', '#3dbbb0', false], [136, 175, '#eeb543', '#c79bea', true], [154, 178, '#3a2a30', '#ffc846', false], [172, 174, '#d5d5e0', '#f0685a', true],
  [190, 178, '#8f4059', '#7bcf6c', false], [208, 175, '#5d4038', '#5b8fd6', true], [226, 178, '#eeb543', '#ff9fb8', false], [243, 176, '#3a2a30', '#ffa53d', true],
];

const Balconi: Art = (s) => (
  <>
    {[120, 164, 208].map((x, i) => {
      const lit = s >= 2;
      return (
        <g key={x}>
          <rect x={x} y="54" width="24" height="34" fill={lit ? g('lit') : '#2f3263'} {...O} strokeWidth="1.8" />
          {s === 0 && <><path d={`M${x} 54h12v34h-12zM${x + 12} 54h12v34h-12z`} fill={g('shutter')} {...O} strokeWidth="1.5" /><path d={[60, 65, 70, 75, 80].map((y) => `M${x + 3} ${y}h6M${x + 15} ${y}h6`).join('')} stroke="#1f5a4d" strokeWidth="1.6" /></>}
          {s >= 1 && <><path d={`M${x - 8} 55h7v32h-7zM${x + 25} 55h7v32h-7z`} fill={g('shutter')} {...O} strokeWidth="1.3" /><path d={[61, 67, 73].map((y) => `M${x - 6} ${y}h3M${x + 27} ${y}h3`).join('')} stroke="#1f5a4d" strokeWidth="1.5" /></>}
          {s === 1 && <><path d={`M${x + 12} 54v34`} {...L} strokeWidth="1.3" /><path d={`M${x + 1} 55h9q0 14-9 20z`} fill="#8b8fc0" opacity=".6" />{i === 1 && <g fill="#ffe48f"><ellipse cx={x + 16} cy="74" rx="1.6" ry="2" /><ellipse cx={x + 21} cy="74" rx="1.6" ry="2" /></g>}</>}
          {lit && i === 1 && <><rect x={x + 2} y="58" width="20" height="14" rx="2" fill={g('dark')} {...O} strokeWidth="1.3" /><rect x={x + 4} y="60" width="16" height="10" fill="#8fe6ff" className="tv-glow" /></>}
        </g>
      );
    })}
    {s >= 2 && <><Neighbour x={132} y={76} hair="#c97b92" shirt="#c79bea" bun wave={s >= 3} /><Neighbour x={220} y={76} hair="#7a7488" shirt="#f4f4f9" wave={s >= 3} />{s >= 3 && <Neighbour x={176} y={80} hair="#eeb543" shirt="#f0685a" wave />}</>}
    {[114, 158, 202].map((x) => <Railing key={x} x={x} y={80} w={36} />)}
    {s >= 1 && [119, 213].map((x) => <g key={x}><path d={`M${x} 88h9l-1.5 6h-6z`} fill={g('terra')} {...O} strokeWidth="1.2" /><circle cx={x + 2} cy="86" r="2.5" fill="#ff6a5c" /><circle cx={x + 6} cy="85" r="2.5" fill="#ff9fb8" /></g>)}
    {s >= 3 && (
      <>
        <path d="M112 98l4 4M240 98l-4 4" {...L} strokeWidth="1.6" /><path d="M113 101q63 9 126 0v17q-63 9-126 0z" fill="#fffdf5" {...O} />
        <text x="176" y="117" className="tv-text" fontSize="11.5" textLength="114" lengthAdjust="spacingAndGlyphs" style={{ fill: '#d8433f' }}>SALUTI A FEDERICA!</text>
        {CROWD.map(([x, y, hair, shirt, wave]) => <Neighbour key={x} x={x} y={y} hair={hair} shirt={shirt} wave={wave} s={1.15} />)}
      </>
    )}
  </>
);

/* ---------- Scena ---------- */

function hitBox(id: PiazzaId, stage: number): Box {
  switch (id) {
    case 'inviato': return [142, stage >= 3 ? 156 : 178, 90, stage >= 3 ? 112 : 90];
    case 'telecamera': return stage >= 3 ? [16, 172, 122, 98] : [30, 194, 74, 76];
    case 'fari': return stage >= 3 ? [2, 4, 356, 32] : stage === 2 ? [202, 134, 66, 60] : [90, 90, 28, 114];
    case 'furgone': return stage >= 2 ? [248, 196, 108, 72] : [250, 204, 106, 64];
    case 'bar': return [4, 106, 84, 86];
    case 'edicola': return stage >= 3 ? [256, 66, 96, 126] : [256, 108, 96, 86];
    case 'balconi': return [110, 48, 132, 72];
  }
}

const STARS: [number, number, number][] = [[18, 20, 1.3], [44, 34, 1], [70, 12, 1.5], [128, 22, 1.1], [152, 8, 1.4], [196, 18, 1], [224, 9, 1.5], [318, 26, 1.1], [290, 9, 1.3], [350, 38, 1.2], [-30, 18, 1.4], [-64, 36, 1.1], [396, 16, 1.4], [430, 34, 1.1]];

const Backdrop = ({ total }: { total: number }) => (
  <g pointerEvents="none">
    <defs>
      <linearGradient id="g-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b2766" /><stop offset=".6" stopColor="#4a4a9c" /><stop offset="1" stopColor="#d98a8a" /></linearGradient>
      <pattern id="g-cobble" width="24" height="14" patternUnits="userSpaceOnUse"><path d="M0 7q6-7 12 0 6-7 12 0M-6 14q6-7 12 0 6-7 12 0 6-7 12 0M6 0q6-7 12 0M0 0q0 4 0 7M12 0v7M6 7v7M18 7v7" fill="none" stroke="#3d3560" strokeWidth="1.1" opacity=".55" /></pattern>
    </defs>
    <rect x="-200" width="760" height="190" fill="url(#g-dusk)" />
    {STARS.map(([x, y, r], i) => <circle key={x} cx={x} cy={y} r={r} fill="#fff8d8" className="twinkle" style={{ animationDelay: `${(i * 0.7) % 3.5}s` }} />)}
    <circle cx="271" cy="34" r="20" fill={g('glow')} opacity=".5" /><path d="M276 22a13 13 0 1 0 7 19 12 12 0 0 1-7-19z" fill="#fff1c0" {...O} strokeWidth="1.6" />
    {/* campanile */}
    <path d="M74 190V32h26v158z" fill="#a8654f" {...O} /><path d="M70 32 87 9l17 23z" fill={g('terra')} {...O} /><path d="M87 9V2M84 5h6" {...L} strokeWidth="1.6" /><circle cx="87" cy="41" r="6" fill="#fff1c0" {...O} strokeWidth="1.5" /><path d="M87 37.5V41l2.4 1.6" {...L} strokeWidth="1.2" />
    {/* palazzo del bar */}
    <path d="M-200 56h300v132h-300z" fill={g('terra')} {...O} /><path d="M-200 49h304v8h-304z" fill="#8d4634" {...O} strokeWidth="1.8" /><path d="M-200 101h300" stroke="#8d4634" strokeWidth="3" />
    <path d="M22 49V33h12v16M20 33h16" fill="#8d4634" {...O} strokeWidth="1.8" /><path d="M52 49V28M44 32h16M47 37h10" {...L} strokeWidth="1.6" />
    <LitWindow x={12} y={66} /><LitWindow x={78} y={66} w={16} lit={false} /><LitWindow x={-28} y={66} /><LitWindow x={-68} y={66} lit={false} /><LitWindow x={-28} y={124} h={30} lit={false} />
    {/* qualcuno guarda il programma, con il volume altissimo */}
    <rect x="43" y="62" width="26" height="30" fill="#3a3f7d" {...O} strokeWidth="1.8" /><rect x="46" y="68" width="20" height="14" rx="2.5" fill={g('dark')} {...O} strokeWidth="1.4" /><rect x="48.5" y="70.5" width="15" height="9" fill="#8fe6ff" className="tv-glow" /><path d="M53 68l-3-4M58 68l4-4" {...L} strokeWidth="1.2" /><text x="56" y="77.8" className="tv-text" fontSize="7">?</text><Railing x={39} y={82} w={34} />
    {/* palazzo dell'edicola */}
    <path d="M248 60h312v128h-312z" fill={g('rose')} {...O} /><path d="M243 53h317v8h-317z" fill="#7f3f4c" {...O} strokeWidth="1.8" /><path d="M248 104h312" stroke="#8f4a58" strokeWidth="3" /><path d="M334 53V40h12v13" fill="#7f3f4c" {...O} strokeWidth="1.8" />
    <LitWindow x={262} y={70} /><LitWindow x={293} y={70} lit={false} /><LitWindow x={324} y={70} /><LitWindow x={370} y={70} /><LitWindow x={406} y={70} lit={false} /><LitWindow x={370} y={124} h={30} />
    {/* palazzo dei balconi */}
    <path d="M106 46h142v142H106z" fill={g('ochre')} {...O} /><path d="M100 38h154v9H100z" fill="#9c5a2c" {...O} strokeWidth="1.8" /><path d="M106 132h142" stroke="#a9702f" strokeWidth="3" />
    <path d="M160 188v-34q16-18 32 0v34z" fill={g('brown')} {...O} /><path d="M176 146v42" {...L} strokeWidth="1.5" /><circle cx="172" cy="170" r="1.8" fill="#ffd873" /><circle cx="180" cy="170" r="1.8" fill="#ffd873" />
    <LitWindow x={122} y={142} w={22} h={22} lit={false} /><LitWindow x={210} y={142} w={22} h={22} />
    {/* lanterna a muro: un po' di luce calda c'è sempre */}
    <circle cx="176" cy="139" r="22" fill={g('glow')} opacity=".7" /><path d="M172 134h8l-2 9h-4z" fill={g('lit')} {...O} strokeWidth="1.4" />
    {/* sampietrini */}
    <rect x="-200" y="188" width="760" height="112" fill="#77699f" /><rect x="-200" y="188" width="760" height="112" fill="url(#g-cobble)" /><path d="M-200 188h760" stroke={INK} strokeWidth="3" />
    <ellipse cx="180" cy="238" rx="170" ry="42" fill="#ffc46b" opacity={0.1 + total * 0.012} /><ellipse cx="180" cy="240" rx="105" ry="27" fill="#ffd98a" opacity={0.1 + total * 0.012} />
  </g>
);

interface Props {
  piazza: Record<PiazzaId, number>;
  selected: PiazzaId | null;
  onSelect: (id: PiazzaId) => void;
  /** Elemento appena potenziato, da festeggiare */
  burst?: { key: number; id: PiazzaId } | null;
}

export function PiazzaScene({ piazza, selected, onSelect, burst }: Props) {
  const hot = (id: PiazzaId, art: Art) => (
    <Hotspot id={id} name={PIAZZA.find((i) => i.id === id)?.name} stage={piazza[id]} box={hitBox(id, piazza[id])} on={selected === id} onSelect={onSelect}>{art(piazza[id])}</Hotspot>
  );
  const total = Object.values(piazza).reduce((a, b) => a + b, 0);
  return (
    <svg viewBox="0 0 360 300" className="studio-svg" role="group" aria-label="Piazza di Sera: tocca un elemento per potenziarlo">
      <Backdrop total={total} />
      {piazza.fari >= 3 && <g onClick={() => onSelect('fari')} className="hot"><ArcoStruttura /></g>}
      {hot('balconi', Balconi)}
      {hot('edicola', Edicola)}
      {hot('bar', Bar)}
      {hot('fari', Fari)}
      {hot('furgone', Furgone)}
      {hot('inviato', Inviato)}
      {hot('telecamera', Telecamera)}
      {piazza.fari >= 3 && <g onClick={() => onSelect('fari')} className="hot"><ArcoFasci /></g>}
      {total >= 21 && <g pointerEvents="none">{[[36, 40], [180, 46], [326, 46]].map(([x, y]) => <Star key={x} x={x} y={y} r={5} sw={1.2} />)}</g>}
      {burst && <Burst key={burst.key} box={hitBox(burst.id, piazza[burst.id])} />}
    </svg>
  );
}
