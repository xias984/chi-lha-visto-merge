import { useRef, useState, type PointerEvent, type RefObject } from 'react';
import type { Cell } from '../types';
import { COLS, ROWS, dropKind, type DropKind } from '../utils/engine';

const THRESHOLD = 7;

interface Options {
  gridRef: RefObject<HTMLDivElement | null>;
  board: Cell[];
  onTap: (index: number) => void;
  onDrop: (from: number, to: number) => void;
}

/** Gestisce tap e trascinamento con un solo flusso di Pointer Events. */
export function useBoardDrag({ gridRef, board, onTap, onDrop }: Options) {
  const [drag, setDrag] = useState<{ from: number; over: number; kind: DropKind } | null>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const press = useRef<{ pointer: number; from: number; id: number | null; x: number; y: number; moved: boolean } | null>(null);
  const pos = useRef({ x: 0, y: 0 });

  const cellAt = (x: number, y: number): number => {
    const r = gridRef.current?.getBoundingClientRect();
    if (!r || x < r.left || x >= r.right || y < r.top || y >= r.bottom) return -1;
    const col = Math.min(COLS - 1, Math.floor(((x - r.left) / r.width) * COLS));
    const row = Math.min(ROWS - 1, Math.floor(((y - r.top) / r.height) * ROWS));
    return row * COLS + col;
  };
  const place = () => {
    if (ghostRef.current) ghostRef.current.style.transform = ghostTransform();
  };
  const ghostTransform = () => `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -62%) scale(1.15)`;

  const reset = () => { press.current = null; setDrag(null); };

  const handlers = {
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      if (press.current || e.button !== 0) return;
      const from = cellAt(e.clientX, e.clientY);
      if (from < 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      press.current = { pointer: e.pointerId, from, id: board[from]?.id ?? null, x: e.clientX, y: e.clientY, moved: false };
    },
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
      const p = press.current;
      if (!p || p.pointer !== e.pointerId) return;
      if (!p.moved && Math.hypot(e.clientX - p.x, e.clientY - p.y) < THRESHOLD) return;
      p.moved = true;
      const piece = board[p.from];
      if (!piece || piece.sealed || piece.id !== p.id) return;
      pos.current = { x: e.clientX, y: e.clientY };
      place();
      const over = cellAt(e.clientX, e.clientY);
      const kind = over < 0 ? 'none' : dropKind(board, p.from, over);
      setDrag((d) => (d && d.over === over && d.kind === kind ? d : { from: p.from, over, kind }));
    },
    onPointerUp: (e: PointerEvent<HTMLDivElement>) => {
      const p = press.current;
      if (!p || p.pointer !== e.pointerId) return;
      const over = cellAt(e.clientX, e.clientY);
      reset();
      // L'oggetto potrebbe essere cambiato durante il gesto
      if ((board[p.from]?.id ?? null) !== p.id) return;
      if (!p.moved) onTap(p.from);
      else if (over >= 0 && over !== p.from) onDrop(p.from, over);
    },
    onPointerCancel: (e: PointerEvent<HTMLDivElement>) => {
      if (press.current?.pointer === e.pointerId) reset();
    },
  };

  return { drag, ghostRef, ghostTransform, handlers };
}
