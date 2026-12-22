import { useEffect } from 'react';
import type { BoosterId } from '../types';
import { useGame } from '../hooks/useGame';
import { useStable } from '../hooks/useStable';
import { BOOSTER_IDS, BOOSTERS } from '../data/boosters';
import { BOOSTER_EVERY, isBoosterTarget } from '../utils/engine';
import { Modal } from './Modal';
import { BoosterIcon, BoostersIcon } from './icons/BoosterIcons';

/** Accesso agli Aiuti dalla Regia, accanto all'Archivio */
export function BoostersButton({ onOpen }: { onOpen: () => void }) {
  const { state: { boosters } } = useGame();
  const total = BOOSTER_IDS.reduce((sum, id) => sum + boosters[id], 0);
  return (
    <button className={`archive-btn boosters-btn${total ? ' ready' : ''}`} onClick={onOpen} aria-haspopup="dialog" aria-label={`Aiuti dalla Regia: ${total} disponibili`}>
      <BoostersIcon /><span>Aiuti</span><b>{total}</b>
    </button>
  );
}

/** Cassetto con i tre aiuti. onUse chiude il cassetto: applica l'aiuto o avvia la scelta della cella. */
export function BoostersModal({ onUse, onClose }: { onUse: (kind: BoosterId) => void; onClose: () => void }) {
  const { state: { board, boosters, boosterTick } } = useGame();
  const left = BOOSTER_EVERY - boosterTick;
  return (
    <Modal title="Aiuti dalla Regia" onClose={onClose} className="boosters-back">
      <ul className="boosters">
        {BOOSTER_IDS.map((id) => {
          const { name, desc, prompt, noTarget } = BOOSTERS[id];
          const stuck = boosters[id] > 0 && !!prompt && !board.some((p) => isBoosterTarget(id, p));
          const usable = boosters[id] > 0 && !stuck;
          return (
            <li key={id} className={`offer${boosters[id] ? '' : ' empty'}`}>
              <BoosterIcon kind={id} />
              <div><b>{name} <span className="booster-count">x{boosters[id]}</span></b><small>{stuck ? noTarget : desc}</small></div>
              <button className={`btn ${usable ? 'gold' : 'off'}`} disabled={!usable} onClick={() => onUse(id)} aria-label={`Usa ${name}`}>Usa</button>
            </li>
          );
        })}
      </ul>
      <p className="note">Prossimo aiuto tra {left} {left === 1 ? 'ordine' : 'ordini'}. Ne arriva uno anche a ogni capitolo completato.</p>
    </Modal>
  );
}

/** Prende il posto della barra dettaglio mentre si sceglie la cella: la plancia non cambia dimensione. */
export function TargetBar({ kind, onCancel }: { kind: BoosterId; onCancel: () => void }) {
  const cancel = useStable(onCancel);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') cancel(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cancel]);
  return (
    <section className="itembar targetbar" aria-label={BOOSTERS[kind].name} role="status">
      <div className="itembar-icon"><BoosterIcon kind={kind} /></div>
      <div className="itembar-text hint"><b>{BOOSTERS[kind].name}</b><small>{BOOSTERS[kind].prompt}</small></div>
      <button className="btn coral" onClick={onCancel}>Annulla</button>
    </section>
  );
}
