import { CHAPTERS } from '../data/story';
import { sfx } from '../utils/sound';
import { INK } from './icons/shared';
import { clueArt } from './icons/UiIcons';

// Posizione (centro) e inclinazione di ogni indizio sulla lavagna 340x250
const POS: [number, number, number][] = [
  [52, 62, -6], [137, 54, 4], [222, 64, -3], [294, 98, 6], [226, 176, 4], [138, 170, -5], [54, 182, 5],
];

interface Props { found: number; selected: number; onSelect: (i: number) => void }

export function ClueBoard({ found, selected, onSelect }: Props) {
  // Una lavagna contiene sette indizi: con altri capitoli si mostra quella dell'indizio scelto
  const first = Math.floor(Math.max(0, selected) / POS.length) * POS.length;
  const pinned = Math.min(POS.length, Math.max(0, found - first));
  return (
    <svg viewBox="0 0 340 250" className="clueboard" role="group" aria-label={`Bacheca indizi: ${found} su ${CHAPTERS.length} trovati`}>
      <rect x="2" y="2" width="336" height="246" rx="14" fill="url(#g-brown)" stroke={INK} strokeWidth="3" />
      <rect x="12" y="12" width="316" height="226" rx="6" fill="#dfab6c" stroke={INK} strokeWidth="2" />
      {Array.from({ length: 46 }, (_, i) => <circle key={i} cx={20 + ((i * 67) % 300)} cy={20 + ((i * 41) % 210)} r={1 + (i % 3) * 0.5} fill={i % 2 ? '#c48d4d' : '#efc58d'} />)}
      <text x="180" y="120" textAnchor="middle" className="board-title">Chi ha preso la valigetta?</text>
      {CHAPTERS.slice(first, first + POS.length).map((ch, n) => {
        const [x, y, r] = POS[n];
        const i = first + n;
        const open = i < found;
        return (
          <g key={ch.title} transform={`translate(${x} ${y}) rotate(${r})`} className={open ? 'clue open' : 'clue'} role="button" tabIndex={open ? 0 : -1} aria-disabled={!open}
            aria-label={open ? `Indizio: ${ch.clue.name}` : `Indizio ${i + 1} ancora da trovare`}
            onClick={() => { if (open) { sfx.tap(); onSelect(i); } }}
            onKeyDown={(e) => { if (open && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onSelect(i); } }}>
            {open ? (
              <>
                <rect x="-31" y="-33" width="66" height="78" rx="2" fill="#3a2447" opacity=".22" />
                <rect x="-33" y="-36" width="66" height="78" rx="2" fill={selected === i ? '#fff3bd' : '#fffdf5'} stroke={INK} strokeWidth="2" />
                <rect x="-27" y="-30" width="54" height="52" fill="#cfe6ee" stroke={INK} strokeWidth="1.3" />
                <svg x="-24" y="-28" width="48" height="48" viewBox="0 0 64 64">{clueArt[ch.clue.icon]}</svg>
                <text y="35" textAnchor="middle" className="clue-name" fontSize={ch.clue.name.length > 16 ? 6.2 : 7.6}>{ch.clue.name}</text>
              </>
            ) : (
              <>
                <rect x="-28" y="-30" width="56" height="64" rx="3" fill="#fff" fillOpacity=".22" stroke="#7d5328" strokeWidth="1.8" strokeDasharray="5 4" />
                <text y="13" textAnchor="middle" className="clue-q">?</text>
              </>
            )}
          </g>
        );
      })}
      <g pointerEvents="none">
        {POS.slice(1, pinned).map(([x, y], i) => {
          const [px, py] = POS[i];
          const y1 = py - 34;
          const y2 = y - 34;
          return <path key={i} d={`M${px} ${y1}Q${(px + x) / 2} ${(y1 + y2) / 2 + 12} ${x} ${y2}`} className="thread" pathLength={1} />;
        })}
        {POS.slice(0, pinned).map(([x, y], i) => <g key={i}><circle cx={x} cy={y - 34} r="4.6" fill="#e2342c" stroke={INK} strokeWidth="1.5" /><circle cx={x - 1.3} cy={y - 35.4} r="1.3" fill="#fff" /></g>)}
      </g>
    </svg>
  );
}
