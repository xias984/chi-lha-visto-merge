import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';
import type { UpgradeId } from '../../types';
import { Star, g } from './shared';

/** x, y, larghezza, altezza nella scena 360x300 */
export type Box = [number, number, number, number];

/** Vapore che sale e svanisce, più lento di quello della macchina del caffè */
export const Vapor = ({ x, y }: { x: number; y: number }) => (
  <g className="vapor" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" pointerEvents="none">
    <path d={`M${x - 3} ${y}q-3-3 0-6t0-5`} /><path d={`M${x + 3} ${y}q-3-3 0-6t0-5`} /><path d={`M${x} ${y - 2}q3-3 0-6t0-5`} />
  </g>
);

/** Linea di segnale che scorre dentro un monitor */
export const Wave = ({ x, y, w, h, color = '#7dff9d' }: { x: number; y: number; w: number; h: number; color?: string }) => (
  <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${w} 14`} preserveAspectRatio="none" overflow="hidden" pointerEvents="none">
    <path className="wave" d={`M0 7${'h4l2-4 3 9 3-11 3 8 2-2h7'.repeat(Math.ceil(w / 24) + 1)}`} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

/** Elemento toccabile della scena, con riquadro di selezione */
export function Hotspot<Id extends UpgradeId>({ id, name, stage, box: [x, y, w, h], on, onSelect, children }: {
  id: Id; name?: string; stage: number; box: Box; on: boolean; onSelect: (id: Id) => void; children: ReactNode;
}) {
  return (
    <g
      role="button" tabIndex={0} className="hot" aria-pressed={on} aria-label={`${name}, stadio ${stage} di 3`}
      onClick={() => onSelect(id)}
      onKeyDown={(e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(id); } }}
    >
      <g key={stage} className="stage-in">{children}</g>
      <rect x={x} y={y} width={w} height={h} rx="10" className={`hot-box${on ? ' on' : ''}`} />
    </g>
  );
}

/** Flash da fotografo e stelle che esplodono dall'elemento potenziato */
export function Burst({ box: [x, y, w, h] }: { box: Box }) {
  return (
    <g pointerEvents="none">
      <rect x="-200" width="760" height="300" fill="#fffbe6" className="bulb" opacity="0" />
      <g transform={`translate(${x + w / 2} ${y + h / 2})`}>
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} className="party" style={{ '--a': `${i * 30}deg`, '--r': `${i % 2 ? -62 : -92}px` } as CSSProperties}><Star x={0} y={0} r={i % 2 ? 7 : 10} fill={i % 3 ? g('gold') : g('teal')} /></g>
        ))}
      </g>
    </g>
  );
}
