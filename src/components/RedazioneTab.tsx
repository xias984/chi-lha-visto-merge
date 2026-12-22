import { useState } from 'react';
import { originOf, useGame } from '../hooks/useGame';
import { canMerge, dropKind } from '../utils/engine';
import { sfx } from '../utils/sound';
import { OrdersBar } from './OrdersBar';
import { ShareBar } from './ShareBar';
import { Board } from './Board';
import { ItemBar } from './ItemBar';

export function RedazioneTab({ onCatalog, onRules }: { onCatalog: () => void; onRules: () => void }) {
  const { state, dispatch } = useGame();
  // Si seleziona l'oggetto (id), non la cella: resta corretto anche se si sposta
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const { board } = state;
  const selected = selectedId === null ? -1 : board.findIndex((p) => p?.id === selectedId);

  const drop = (from: number, to: number, glide = false) => {
    const piece = board[from];
    const merged = dispatch({ type: 'drop', from, to, glide }).find((e) => e.t === 'merge');
    setSelectedId(merged ? merged.id : piece && !piece.sealed ? piece.id : null);
  };

  const tap = (i: number) => {
    const target = board[i];
    const current = selected >= 0 ? board[selected] : null;
    if (current && selected !== i) {
      const merge = target !== null && canMerge(current, target);
      const move = target === null && dropKind(board, selected, i) === 'move';
      if (merge || move) { drop(selected, i, true); return; }
    }
    if (target && selected === i) {
      if (target.kind === 'gen' && !target.sealed) dispatch({ type: 'generate', index: i });
      else setSelectedId(null);
      return;
    }
    if (target) sfx.tap();
    setSelectedId(target?.id ?? null);
  };

  return (
    <div className="redazione">
      <OrdersBar />
      <ShareBar />
      <Board selected={selected} onTap={tap} onDrop={(from, to) => drop(from, to)} />
      <ItemBar
        piece={selected >= 0 ? board[selected] : null}
        onGenerate={() => dispatch({ type: 'generate', index: selected })}
        onSell={(el) => { dispatch({ type: 'sell', index: selected }, originOf(el)); setSelectedId(null); }}
        onCatalog={onCatalog}
        onRules={onRules}
      />
    </div>
  );
}
