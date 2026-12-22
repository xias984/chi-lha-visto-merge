import { useMemo, useRef, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import type { Piece } from '../types';
import { useGame, type BoardFx } from '../hooks/useGame';
import { useBoardDrag } from '../hooks/useBoardDrag';
import { CHAINS } from '../data/items';
import { COLS, canMerge, wantKey } from '../utils/engine';
import { PieceIcon } from './icons/PieceIcon';
import { EnergyIcon } from './icons/UiIcons';

interface Props { selected: number; onTap: (i: number) => void; onDrop: (from: number, to: number) => void }

function labelOf(p: Piece | null, i: number): string {
  const at = `riga ${Math.floor(i / COLS) + 1}, colonna ${(i % COLS) + 1}`;
  if (!p) return `Cella vuota, ${at}`;
  if (p.sealed) return `Cella impolverata, ${at}`;
  return p.kind === 'gen' ? `Generatore ${CHAINS[p.chain].generator.name}, ${at}` : `${CHAINS[p.chain].items[p.level - 1].name}, livello ${p.level}, ${at}`;
}

function PieceView({ piece, wanted, fx }: { piece: Piece; wanted: boolean; fx?: BoardFx }) {
  const cls = ['piece'];
  let style: CSSProperties | undefined;
  if (piece.kind === 'gen') cls.push('gen');
  if (piece.sealed) cls.push('sealed');
  if (wanted) cls.push('wanted');
  if (fx?.kind === 'merge') cls.push('fx-merge');
  if (fx?.kind === 'dust') cls.push('fx-dust');
  if (fx?.kind === 'spawn' && fx.from !== undefined) {
    cls.push('fx-spawn');
    const dx = (fx.from % COLS) - (fx.index % COLS);
    const dy = Math.floor(fx.from / COLS) - Math.floor(fx.index / COLS);
    style = { '--dx': `${dx * 108}%`, '--dy': `${dy * 108}%` } as CSSProperties;
  }
  return (
    <div className={cls.join(' ')} style={style}>
      <PieceIcon chain={piece.chain} level={piece.level} />
      {piece.kind === 'item' && !piece.sealed && <span className={`lv lv${piece.level}`}>Lv.{piece.level}</span>}
      {piece.kind === 'gen' && !piece.sealed && <span className="bolt"><EnergyIcon /></span>}
      {piece.sealed && (
        <svg className="dust" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M0 0h26Q4 5 0 28zM64 64H40q19-3 24-24z" fill="#efe6d6" opacity=".55" />
          <path d="M0 0 25 25M0 13q11 0 13-13M0 25Q22 22 25 0M64 64 42 42M64 53q-10 1-11 11M64 43q-19 3-21 21" fill="none" stroke="#fffaf0" strokeWidth="1.7" opacity=".9" />
          <path d="M8 50q6-7 12-2 8-6 13 1 7-1 6 6H6q-3-2 2-5z" fill="#d9cbb4" opacity=".9" />
        </svg>
      )}
    </div>
  );
}

export function Board({ selected, onTap, onDrop }: Props) {
  const { state, fx } = useGame();
  const { board, orders } = state;
  const gridRef = useRef<HTMLDivElement>(null);
  const { drag, ghostRef, ghostTransform, handlers } = useBoardDrag({ gridRef, board, onTap, onDrop });
  const wanted = useMemo(() => new Set(orders.flatMap((o) => o.wants.map(wantKey))), [orders]);
  const active = drag ? board[drag.from] : selected >= 0 ? board[selected] : null;
  const ghost = drag ? board[drag.from] : null;

  return (
    <div className="board-wrap">
      <div className="board" data-tour="board">
        <div className="grid" ref={gridRef} role="group" aria-label="Griglia di merge 6 per 7" {...handlers}>
          {board.map((p, i) => {
            const cls = ['cell'];
            if ((i + Math.floor(i / COLS)) % 2) cls.push('alt');
            if (selected === i && !drag) cls.push('selected');
            if (active && p && canMerge(active, p)) cls.push('match');
            if (drag?.from === i) cls.push('lifted');
            if (drag && drag.over === i && drag.from !== i) cls.push(`over-${drag.kind}`);
            return (
              <div key={i} className={cls.join(' ')} role="button" tabIndex={0} aria-label={labelOf(p, i)} aria-pressed={selected === i}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(i); } }}>
                {p && <PieceView key={p.id} piece={p} wanted={!p.sealed && p.kind === 'item' && wanted.has(wantKey(p))} fx={fx.find((f) => f.index === i)} />}
              </div>
            );
          })}
        </div>
        <div className="fx-layer" aria-hidden="true">
          {fx.filter((f) => f.kind !== 'spawn').map((f) => (
            <div key={f.key} className={`burst ${f.kind}`} style={{ left: `${((f.index % COLS) + 0.5) * (100 / COLS)}%`, top: `${(Math.floor(f.index / COLS) + 0.5) * (100 / 7)}%` }}>
              {Array.from({ length: 8 }, (_, n) => <i key={n} style={{ '--a': `${n * 45}deg` } as CSSProperties} />)}
            </div>
          ))}
        </div>
      </div>
      {ghost && createPortal(
        <div className="ghost" ref={ghostRef} style={{ transform: ghostTransform() }}><PieceIcon chain={ghost.chain} level={ghost.level} /></div>,
        document.body,
      )}
    </div>
  );
}
