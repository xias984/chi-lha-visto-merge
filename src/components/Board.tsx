import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import type { BoosterId, ChainId, Piece } from '../types';
import { FLASH_MS, useBoardFx, useGame, type BoardFx, type Flash } from '../hooks/useGame';
import { useBoardDrag } from '../hooks/useBoardDrag';
import { useCountdown } from '../hooks/useCountdown';
import { useStable } from '../hooks/useStable';
import { CHAINS, chainStyle } from '../data/items';
import { COLS, ROWS, canMerge, findPair, isBoosterTarget, wantKey, type DropKind } from '../utils/engine';
import { playPiece } from '../utils/motion';
import { clock } from '../utils/time';
import { ArmoredCrateIcon } from './icons/ArmoredCrateIcon';
import { FaldoneIcon } from './icons/FaldoneIcon';
import { PieceIcon } from './icons/PieceIcon';
import { EnergyIcon, FlashTvIcon, RestIcon } from './icons/UiIcons';

interface Props { selected: number; /** Catena da evidenziare: generatore e pezzi liberi */ guide: ChainId | null; /** Aiuto di cui si sta scegliendo la cella */ aiming: BoosterId | null; onTap: (i: number) => void; onDrop: (from: number, to: number) => void }

const HINT_MS = 4500;
const BURSTS: ReadonlySet<BoardFx['kind']> = new Set(['merge', 'dust', 'flash', 'arrive', 'crate', 'crack']);

const colOf = (i: number) => i % COLS;
const rowOf = (i: number) => Math.floor(i / COLS);
const centerStyle = (i: number): CSSProperties => ({ left: `${(colOf(i) + 0.5) * (100 / COLS)}%`, top: `${(rowOf(i) + 0.5) * (100 / ROWS)}%` });

function labelOf(p: Piece | null, i: number): string {
  const at = `riga ${rowOf(i) + 1}, colonna ${colOf(i) + 1}`;
  if (!p) return `Cella vuota, ${at}`;
  if (p.armored) return `Cassa Blindata della Regia${p.armored === 1 ? ' incrinata, 1 merge adiacente' : ', 2 merge adiacenti'} per aprirla, ${at}`;
  if (p.crate) return `Faldone d’Archivio, ${at}`;
  if (p.sealed) return `Cella impolverata, ${at}`;
  return p.kind === 'gen' ? `Generatore ${CHAINS[p.chain].generator.name}, ${at}` : `${CHAINS[p.chain].items[p.level - 1].name}, livello ${p.level}, ${at}`;
}

/** Velo sul generatore a riposo, con il conto alla rovescia */
function RestVeil({ until }: { until: number }) {
  const left = useCountdown(until);
  return <span className="rest"><RestIcon /><b>{clock(Math.max(1, left))}</b></span>;
}

interface PieceProps {
  piece: Piece;
  wanted: boolean;
  fx?: BoardFx;
  /** Indice della cella gemella da suggerire, -1 se non c'è */
  hint: number;
  index: number;
  /** Fine del riposo del generatore, 0 se è in funzione */
  readyAt: number;
}

const PieceView = memo(function PieceView({ piece, wanted, fx, hint, index, readyAt }: PieceProps) {
  const el = useRef<HTMLDivElement>(null);
  // Finito un effetto breve può riemergere quello più lungo che copriva: non va rigiocato
  const played = useRef(0);

  useLayoutEffect(() => {
    if (!el.current || !fx || fx.key <= played.current) return;
    played.current = fx.key;
    if (fx.kind === 'spawn' || fx.kind === 'slide') {
      const from = fx.from ?? fx.index;
      playPiece(el.current, { kind: fx.kind, dx: colOf(from) - colOf(fx.index), dy: rowOf(from) - rowOf(fx.index) });
    } else if (fx.kind === 'deal') playPiece(el.current, { kind: 'deal', delay: (colOf(fx.index) + rowOf(fx.index)) * 45 });
    else playPiece(el.current, { kind: fx.kind });
  }, [fx]);

  const cls = ['piece'];
  let style: CSSProperties | undefined;
  if (piece.kind === 'gen') { cls.push('gen'); style = chainStyle(piece.chain); }
  if (readyAt) cls.push('resting');
  if (piece.armored) cls.push('armored');
  else if (piece.crate) cls.push('crate');
  else if (piece.sealed) cls.push('sealed');
  if (wanted) cls.push('wanted');
  if (hint >= 0) {
    const dx = colOf(hint) - colOf(index);
    const dy = rowOf(hint) - rowOf(index);
    const len = Math.hypot(dx, dy) || 1;
    cls.push('hint');
    style = { '--hx': `${(dx / len) * 11}%`, '--hy': `${(dy / len) * 11}%`, '--hr': `${dx < 0 ? -6 : 6}deg` } as CSSProperties;
  }
  return (
    <div className={cls.join(' ')} style={style} ref={el}>
      {piece.armored ? <ArmoredCrateIcon cracked={piece.armored === 1} /> : piece.crate ? <FaldoneIcon /> : <PieceIcon chain={piece.chain} level={piece.level} />}
      {piece.kind === 'item' && !piece.sealed && <span className={`lv lv${piece.level}`}>Lv.{piece.level}</span>}
      {piece.kind === 'gen' && !piece.sealed && (readyAt ? <RestVeil until={readyAt} /> : <span className="bolt"><EnergyIcon /></span>)}
      {piece.sealed && !piece.crate && !piece.armored && (
        <svg className="dust" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M0 0h26Q4 5 0 28zM64 64H40q19-3 24-24z" fill="#efe6d6" opacity=".55" />
          <path d="M0 0 25 25M0 13q11 0 13-13M0 25Q22 22 25 0M64 64 42 42M64 53q-10 1-11 11M64 43q-19 3-21 21" fill="none" stroke="#fffaf0" strokeWidth="1.7" opacity=".9" />
          <path d="M8 50q6-7 12-2 8-6 13 1 7-1 6 6H6q-3-2 2-5z" fill="#d9cbb4" opacity=".9" />
        </svg>
      )}
    </div>
  );
});

interface CellProps {
  index: number;
  piece: Piece | null;
  selected: boolean;
  /** Evidenziazione "selezionata", spenta durante il trascinamento */
  lit: boolean;
  match: boolean;
  lifted: boolean;
  over: DropKind | null;
  wanted: boolean;
  hint: number;
  guided: boolean;
  /** Bersaglio valido per l'aiuto in uso */
  target: boolean;
  readyAt: number;
  fx?: BoardFx;
  onTap: (i: number) => void;
}

const BoardCell = memo(function BoardCell({ index, piece, selected, lit, match, lifted, over, wanted, hint, guided, target, readyAt, fx, onTap }: CellProps) {
  const cls = ['cell'];
  if ((index + rowOf(index)) % 2) cls.push('alt');
  if (lit) cls.push('selected');
  if (match) cls.push('match');
  if (lifted) cls.push('lifted');
  if (over) cls.push(`over-${over}`);
  if (guided && piece) cls.push(piece.kind === 'gen' ? 'guide-gen' : 'guide-item');
  if (target) cls.push('target');
  // La cella è un contesto di sovrapposizione: chi si anima deve stare sopra le vicine
  if (fx || hint >= 0) cls.push('busy');
  return (
    <div className={cls.join(' ')} style={guided && piece ? chainStyle(piece.chain) : undefined} data-cell={index} role="button" tabIndex={0} aria-label={`${labelOf(piece, index)}${readyAt ? ', a riposo' : ''}${target ? ', bersaglio valido' : ''}`} aria-pressed={selected}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(index); } }}>
      {piece && <PieceView key={piece.id} piece={piece} wanted={wanted} fx={fx} hint={hint} index={index} readyAt={readyAt} />}
    </div>
  );
});

const Burst = memo(function Burst({ f }: { f: BoardFx }) {
  const big = f.kind === 'merge' && f.level >= 4;
  const count = big || f.kind === 'arrive' ? 18 : 8;
  const col = colOf(f.index);
  return (
    <div className={`burst ${f.kind}${big ? ' big' : ''}`} style={centerStyle(f.index)}>
      {big && <b className="ring" />}
      {f.kind === 'arrive' && <><b className="rays" /><b className="ring" /><span className={`arrive-tag${col === 0 ? ' at-left' : col === COLS - 1 ? ' at-right' : ''}`}>Nuovo generatore!</span></>}
      {(f.kind === 'dust' || f.kind === 'crate') && <>{f.kind === 'dust' && <b className="reveal" />}<b className="cloud" /><b className="cloud" /><b className="cloud" /><b className="cloud" /><b className="cloud" /></>}
      {Array.from({ length: count }, (_, n) => (
        <i key={n} style={{ '--a': `${(n * 360) / count}deg`, '--r': `${big ? (n % 3 === 0 ? -78 : -56) : -44}px` } as CSSProperties} />
      ))}
    </div>
  );
});

function FlashBubble({ flash, onPop }: { flash: Flash; onPop: () => void }) {
  // Se la vista viene riaperta, il conto alla rovescia riprende dal punto giusto
  const [elapsed] = useState(() => Math.max(0, FLASH_MS - (flash.until - Date.now())));
  return (
    <button className={`flash-bubble${flash.leaving ? ' leaving' : ''}`} style={centerStyle(flash.index)} onClick={onPop} disabled={flash.leaving}
      aria-label="Segnalazione Flash! Tocca per il bonus">
      <span className="flash-body">
        <FlashTvIcon />
        <svg className="flash-timer" viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="20" />
          <circle cx="22" cy="22" r="20" className="left" pathLength={100} style={{ animationDuration: `${FLASH_MS}ms`, animationDelay: `-${elapsed}ms` }} />
        </svg>
      </span>
      <span className={`flash-tag${colOf(flash.index) === 0 ? ' at-left' : colOf(flash.index) === COLS - 1 ? ' at-right' : ''}`}>Segnalazione Flash!</span>
    </button>
  );
}

export function Board({ selected, guide, aiming, onTap, onDrop }: Props) {
  const { state } = useGame();
  const { fx, flash, popFlash } = useBoardFx();
  const { board, orders, genState } = state;
  const gridRef = useRef<HTMLDivElement>(null);
  const tap = useStable(onTap);
  const { drag, ghostRef, ghostTransform, handlers } = useBoardDrag({ gridRef, board, locked: aiming !== null, onTap, onDrop });
  const wanted = useMemo(() => new Set(orders.flatMap((o) => o.wants.map(wantKey))), [orders]);
  const fxAt = useMemo(() => new Map(fx.map((f) => [f.index, f])), [fx]);
  const active = drag ? board[drag.from] : selected >= 0 ? board[selected] : null;
  const ghost = drag ? board[drag.from] : null;

  // Suggerimento discreto dopo qualche secondo senza toccare la griglia
  const [hint, setHint] = useState<[number, number] | null>(null);
  const [touches, setTouches] = useState(0);
  const dragging = drag !== null;
  useEffect(() => {
    setHint(null);
    if (dragging || guide || aiming) return;
    const t = setTimeout(() => setHint(findPair(board, wanted)), HINT_MS);
    return () => clearTimeout(t);
  }, [board, wanted, selected, dragging, touches, guide, aiming]);

  return (
    <div className="board-wrap">
      <div className="board" data-tour="board">
        <div className={`grid${aiming ? ' aiming' : ''}`} ref={gridRef} role="group" aria-label="Griglia di merge 6 per 7" {...handlers}
          onPointerDownCapture={() => setTouches((n) => n + 1)}>
          {board.map((p, i) => (
            <BoardCell key={i} index={i} piece={p}
              selected={selected === i}
              lit={selected === i && !drag}
              match={!!active && !!p && canMerge(active, p)}
              lifted={drag?.from === i}
              over={drag && drag.over === i && drag.from !== i ? drag.kind : null}
              wanted={!!p && !p.sealed && p.kind === 'item' && wanted.has(wantKey(p))}
              hint={hint ? (hint[0] === i ? hint[1] : hint[1] === i ? hint[0] : -1) : -1}
              guided={!!guide && p?.chain === guide && (p.kind === 'gen' || !p.sealed)}
              target={aiming !== null && isBoosterTarget(aiming, p)}
              readyAt={(p?.kind === 'gen' && !p.sealed && genState[p.chain]?.readyAt) || 0}
              fx={fxAt.get(i)}
              onTap={tap} />
          ))}
        </div>
        <div className="fx-layer">
          <div aria-hidden="true">{fx.filter((f) => f.kind === 'merge' || BURSTS.has(f.kind)).map((f) => <Burst key={f.key} f={f} />)}</div>
          {flash && <FlashBubble key={flash.key} flash={flash} onPop={popFlash} />}
        </div>
      </div>
      {ghost && createPortal(
        <div className="ghost" ref={ghostRef} style={{ transform: ghostTransform() }}><PieceIcon chain={ghost.chain} level={ghost.level} /></div>,
        document.body,
      )}
    </div>
  );
}
