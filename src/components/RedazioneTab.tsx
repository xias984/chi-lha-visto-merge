import { useEffect, useState } from 'react';
import type { BoosterId, ChainId, Want } from '../types';
import { MAX_LEVEL } from '../data/items';
import { originOf, useGame } from '../hooks/useGame';
import { canMerge, dropKind, isBoosterTarget, tankOf } from '../utils/engine';
import { sfx } from '../utils/sound';
import { OrdersBar } from './OrdersBar';
import { ShareBar } from './ShareBar';
import { Board } from './Board';
import { ItemBar } from './ItemBar';
import { RecipeSheet } from './RecipeSheet';
import { ArchiveButton, ArchiveModal } from './ArchiveModal';
import { BoostersButton, BoostersModal, TargetBar } from './BoostersModal';

/** Per quanto la catena resta evidenziata sulla griglia dopo aver chiuso la ricetta */
const GUIDE_MS = 2500;

export function RedazioneTab({ onCatalog, onRules, onIntro }: { onCatalog: () => void; onRules: () => void; onIntro: () => void }) {
  const { state, dispatch } = useGame();
  // Si seleziona l'oggetto (id), non la cella: resta corretto anche se si sposta
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const { board } = state;
  const selected = selectedId === null ? -1 : board.findIndex((p) => p?.id === selectedId);

  const [recipe, setRecipe] = useState<Want | null>(null);
  const [archive, setArchive] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [aim, setAim] = useState<BoosterId | null>(null);
  // Se nel frattempo l'aiuto o i bersagli finiscono, la scelta si chiude da sola
  const aiming = aim && state.boosters[aim] > 0 && board.some((p) => isBoosterTarget(aim, p)) ? aim : null;
  const startBooster = (kind: BoosterId) => {
    setDrawer(false);
    if (kind === 'cooldown') { dispatch({ type: 'useBooster', kind }); return; }
    sfx.tap();
    setSelectedId(null);
    setGuide(null);
    setAim(kind);
  };
  const [guide, setGuide] = useState<ChainId | null>(null);
  useEffect(() => {
    if (recipe || !guide) return;
    const t = setTimeout(() => setGuide(null), GUIDE_MS);
    return () => clearTimeout(t);
  }, [recipe, guide]);
  const openRecipe = (want: Want) => { sfx.tap(); setRecipe(want); setGuide(want.chain); };
  const piece = selected >= 0 ? board[selected] : null;

  const drop = (from: number, to: number, glide = false) => {
    const piece = board[from];
    const merged = dispatch({ type: 'drop', from, to, glide }).find((e) => e.t === 'merge');
    setSelectedId(merged ? merged.id : piece && !piece.sealed ? piece.id : null);
  };

  const tap = (i: number) => {
    if (aiming) {
      // Fuori bersaglio si resta in modalità: le celle valide sono evidenziate
      if (!isBoosterTarget(aiming, board[i])) { sfx.error(); return; }
      dispatch({ type: 'useBooster', kind: aiming, index: i });
      setAim(null);
      return;
    }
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
      <OrdersBar onRecipe={openRecipe} />
      <div className="share-row">
        <ShareBar />
        <BoostersButton onOpen={() => { sfx.tap(); setAim(null); setDrawer(true); }} />
        <ArchiveButton onOpen={() => { sfx.tap(); setArchive(true); }} />
      </div>
      <Board selected={selected} guide={guide} aiming={aiming} onTap={tap} onDrop={(from, to) => drop(from, to)} />
      {aiming ? <TargetBar kind={aiming} onCancel={() => { sfx.tap(); setAim(null); }} /> : <ItemBar
        piece={piece}
        tank={piece?.kind === 'gen' && !piece.sealed ? tankOf(state, piece.chain, Date.now()) : null}
        onGenerate={() => dispatch({ type: 'generate', index: selected })}
        onSell={(el) => { dispatch({ type: 'sell', index: selected }, originOf(el)); setSelectedId(null); }}
        onArchive={() => {
          const events = dispatch({ type: 'archive', index: selected });
          if (events.some((e) => e.t === 'archived')) setSelectedId(null);
          // Pieno: si apre l'Archivio, dove si può liberare o sbloccare un posto
          else if (events.some((e) => e.t === 'archiveFull')) setArchive(true);
        }}
        // Dal generatore si mostra la catena intera
        onRecipe={() => { if (piece) openRecipe({ chain: piece.chain, level: piece.level || MAX_LEVEL }); }}
        onCatalog={onCatalog}
        onRules={onRules}
        onIntro={onIntro}
      />}
      {drawer && <BoostersModal onUse={startBooster} onClose={() => setDrawer(false)} />}
      {archive && <ArchiveModal onClose={() => setArchive(false)} />}
      {recipe && <RecipeSheet want={recipe} onClose={() => setRecipe(null)} />}
    </div>
  );
}
