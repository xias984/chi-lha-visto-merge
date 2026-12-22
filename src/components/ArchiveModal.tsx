import { originOf, useGame } from '../hooks/useGame';
import { CHAINS, chainStyle, softName } from '../data/items';
import { MAX_SLOTS, slotCost, wantKey } from '../utils/engine';
import { Modal } from './Modal';
import { PieceIcon } from './icons/PieceIcon';
import { ArchiveIcon, CoinIcon, LockIcon } from './icons/UiIcons';

/** Accesso all'Archivio, accanto alla barra Share */
export function ArchiveButton({ onOpen }: { onOpen: () => void }) {
  const { state: { archive, archiveSlots } } = useGame();
  return (
    <button className={`archive-btn${archive.length >= archiveSlots ? ' full' : ''}`} onClick={onOpen} aria-haspopup="dialog"
      aria-label={`Archivio: ${archive.length} posti occupati su ${archiveSlots}`}>
      <ArchiveIcon /><span>Archivio</span><b>{archive.length}/{archiveSlots}</b>
    </button>
  );
}

/** Oggetti messi da parte: un tocco li riporta sulla plancia. I posti in più si comprano con le Monete. */
export function ArchiveModal({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useGame();
  const { archive, archiveSlots, coins, orders } = state;
  const cost = slotCost(archiveSlots);
  const wanted = new Set(orders.flatMap((o) => o.wants.map(wantKey)));
  return (
    <Modal title={`Archivio ${archive.length}/${archiveSlots}`} onClose={onClose}>
      <p className="note">{archive.length
        ? 'Tocca un oggetto per riportarlo sulla plancia.'
        : 'Qui metti da parte ciò che non ti serve subito: seleziona un oggetto sulla plancia e premi «Archivia».'}</p>
      {archive.length > archiveSlots && <p className="note over">I pezzi in più arrivano dalla vecchia plancia: sono al sicuro, riprendili quando vuoi.</p>}
      <ul className="slots">
        {Array.from({ length: Math.max(MAX_SLOTS, archive.length) }, (_, i) => {
          const p = archive[i];
          if (p) {
            const { name } = CHAINS[p.chain].items[p.level - 1];
            const asked = wanted.has(wantKey(p));
            return (
              <li key={p.id}>
                <button className={`slot${asked ? ' wanted' : ''}`} style={chainStyle(p.chain)} onClick={() => dispatch({ type: 'unarchive', id: p.id })}
                  aria-label={`${name}, livello ${p.level}${asked ? ', richiesto da un ordine' : ''}. Riporta sulla plancia`}>
                  <PieceIcon chain={p.chain} level={p.level} /><small>Lv.{p.level}</small><span>{softName(name)}</span>
                </button>
              </li>
            );
          }
          return i < archiveSlots
            ? <li key={`free-${i}`} className="slot free"><span>Libero</span></li>
            : <li key={`lock-${i}`} className="slot locked" aria-label="Posto da sbloccare"><LockIcon /></li>;
        })}
      </ul>
      {cost === undefined ? <p className="note center">Hai sbloccato tutti i {MAX_SLOTS} posti: più di così, serve un magazzino.</p> : (
        <div className="offer slot-offer">
          <ArchiveIcon /><div><b>Posto numero {archiveSlots + 1}</b><small>Resta sbloccato per sempre</small></div>
          <button className={`btn ${coins >= cost ? 'gold' : 'off'}`} onClick={(e) => dispatch({ type: 'buySlot' }, originOf(e.currentTarget))}
            aria-label={`Sblocca il posto numero ${archiveSlots + 1} per ${cost} monete`}>Sblocca <span className="nowrap"><CoinIcon />{cost}</span></button>
        </div>
      )}
    </Modal>
  );
}
