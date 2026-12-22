import { useEffect, useRef, useState, type PointerEvent, type RefObject } from 'react';
import type { Cell } from '../types';
import { COLS, ROWS, SIZE, dropKind, type DropKind } from '../utils/engine';
import { reducedMotion } from '../utils/motion';

const THRESHOLD = 7;
/** Quanto si può uscire da una cella (in frazioni di cella) restando agganciati a un merge valido */
const SNAP = 0.3;

interface Options {
  gridRef: RefObject<HTMLDivElement | null>;
  board: Cell[];
  /** Scelta del bersaglio di un aiuto: si tocca soltanto, niente trascinamento */
  locked: boolean;
  onTap: (index: number) => void;
  onDrop: (from: number, to: number) => void;
}
interface Press {
  pointer: number;
  from: number;
  id: number | null;
  x: number;
  y: number;
  moved: boolean;
  /** Misurato una sola volta al pointerdown: la griglia non si muove durante il gesto */
  rect: DOMRect;
}
interface Drag { from: number; over: number; kind: DropKind }

const transformAt = (x: number, y: number, scale = 1.15) =>
  `translate3d(${x}px, ${y}px, 0) translate(-50%, -62%) scale(${scale})`;

function cellAt(r: DOMRect, x: number, y: number): number {
  if (x < r.left || x >= r.right || y < r.top || y >= r.bottom) return -1;
  const col = Math.min(COLS - 1, Math.floor(((x - r.left) / r.width) * COLS));
  const row = Math.min(ROWS - 1, Math.floor(((y - r.top) / r.height) * ROWS));
  return row * COLS + col;
}

/** Cella bersaglio, con aggancio magnetico verso un merge compatibile appena oltre il bordo. */
function targetAt(board: Cell[], p: Press, x: number, y: number): { over: number; kind: DropKind } {
  const over = cellAt(p.rect, x, y);
  const kind = over < 0 ? 'none' : dropKind(board, p.from, over);
  if (kind === 'merge' || over === p.from) return { over, kind };
  const px = ((x - p.rect.left) / p.rect.width) * COLS;
  const py = ((y - p.rect.top) / p.rect.height) * ROWS;
  let best = -1;
  let bestGap = SNAP;
  for (let i = 0; i < SIZE; i++) {
    const gap = Math.hypot(Math.max(0, Math.abs(px - (i % COLS) - 0.5) - 0.5), Math.max(0, Math.abs(py - Math.floor(i / COLS) - 0.5) - 0.5));
    if (gap < bestGap && dropKind(board, p.from, i) === 'merge') { best = i; bestGap = gap; }
  }
  return best >= 0 ? { over: best, kind: 'merge' } : { over, kind };
}

/** Gestisce tap e trascinamento con un solo flusso di Pointer Events. */
export function useBoardDrag({ gridRef, board, locked, onTap, onDrop }: Options) {
  const [drag, setDrag] = useState<Drag | null>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const press = useRef<Press | null>(null);
  const pos = useRef({ x: 0, y: 0 });
  const spring = useRef<Animation | null>(null);

  const ghostTransform = () => transformAt(pos.current.x, pos.current.y);
  const stopSpring = () => { spring.current?.cancel(); spring.current = null; };
  const reset = () => { press.current = null; setDrag(null); };

  useEffect(() => stopSpring, []);

  /** Bersaglio non valido: il pezzo torna alla sua cella con un piccolo rimbalzo elastico */
  const springBack = (p: Press) => {
    const ghost = ghostRef.current;
    if (!ghost || reducedMotion()) { reset(); return; }
    press.current = null;
    setDrag({ from: p.from, over: -1, kind: 'none' });
    const w = p.rect.width / COLS;
    const h = p.rect.height / ROWS;
    const x = p.rect.left + ((p.from % COLS) + 0.5) * w;
    // Il ghost è ancorato al 62% della sua altezza, non al centro
    const y = p.rect.top + (Math.floor(p.from / COLS) + 0.5) * h + ghost.offsetHeight * 0.12;
    const over = { x: x + (x - pos.current.x) * 0.09, y: y + (y - pos.current.y) * 0.09 };
    const anim = ghost.animate(
      [{ transform: ghostTransform(), easing: 'ease-out' }, { transform: transformAt(over.x, over.y, 0.95), offset: 0.62, easing: 'ease-in-out' }, { transform: transformAt(x, y, 0.85) }],
      { duration: 300, fill: 'forwards' },
    );
    spring.current = anim;
    anim.onfinish = () => {
      if (spring.current !== anim) return;
      spring.current = null;
      setDrag(null);
    };
  };

  const handlers = {
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      if (press.current || e.button !== 0) return;
      const rect = gridRef.current?.getBoundingClientRect();
      if (!rect) return;
      const from = cellAt(rect, e.clientX, e.clientY);
      if (from < 0) return;
      if (spring.current) { stopSpring(); setDrag(null); }
      e.currentTarget.setPointerCapture(e.pointerId);
      press.current = { pointer: e.pointerId, from, id: board[from]?.id ?? null, x: e.clientX, y: e.clientY, moved: false, rect };
    },
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
      const p = press.current;
      if (!p || p.pointer !== e.pointerId || locked) return;
      if (!p.moved && Math.hypot(e.clientX - p.x, e.clientY - p.y) < THRESHOLD) return;
      p.moved = true;
      const piece = board[p.from];
      if (!piece || piece.sealed || piece.id !== p.id) return;
      pos.current = { x: e.clientX, y: e.clientY };
      if (ghostRef.current) ghostRef.current.style.transform = ghostTransform();
      const { over, kind } = targetAt(board, p, e.clientX, e.clientY);
      setDrag((d) => (d && d.from === p.from && d.over === over && d.kind === kind ? d : { from: p.from, over, kind }));
    },
    onPointerUp: (e: PointerEvent<HTMLDivElement>) => {
      const p = press.current;
      if (!p || p.pointer !== e.pointerId) return;
      // L'oggetto potrebbe essere cambiato durante il gesto
      if ((board[p.from]?.id ?? null) !== p.id) { reset(); return; }
      if (locked) {
        reset();
        if (cellAt(p.rect, e.clientX, e.clientY) === p.from) onTap(p.from);
        return;
      }
      if (!p.moved) { reset(); onTap(p.from); return; }
      const { over, kind } = targetAt(board, p, e.clientX, e.clientY);
      if (kind === 'none') { springBack(p); return; }
      reset();
      onDrop(p.from, over);
    },
    onPointerCancel: (e: PointerEvent<HTMLDivElement>) => {
      if (press.current?.pointer === e.pointerId) reset();
    },
  };

  return { drag, ghostRef, ghostTransform, handlers };
}
