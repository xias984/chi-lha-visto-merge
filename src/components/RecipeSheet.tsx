import type { Cell, Order, Want } from '../types';
import { CHAINS, MAX_LEVEL, chainStyle, softName } from '../data/items';
import { unlockChapter } from '../data/story';
import { useGame } from '../hooks/useGame';
import { COLS, ROWS, wantKey } from '../utils/engine';
import { Modal } from './Modal';
import { PieceIcon } from './icons/PieceIcon';
import { ArrowIcon, CheckIcon, LockIcon } from './icons/UiIcons';

/** Cosa fare adesso per ottenere l'oggetto, in base alla griglia reale */
function adviceFor({ chain, level }: Want, owned: boolean, gen: 'free' | 'sealed' | 'locked', orders: Order[]): string {
  const { generator, items } = CHAINS[chain];
  if (owned) {
    const requested = orders.some((o) => o.wants.some((w) => wantKey(w) === wantKey({ chain, level })));
    if (requested) return 'Ce l’hai già sulla plancia! Completa gli altri oggetti dell’ordine o premi Consegna!';
    // Aperta dalla barra dettaglio su un pezzo che nessuno ha chiesto
    return level < MAX_LEVEL
      ? `Ce l’hai già sulla plancia! Uniscine due uguali per ottenere ${items[level].name} (Lv.${level + 1}).`
      : 'Ce l’hai già sulla plancia! È il livello massimo della catena.';
  }
  if (gen === 'locked') return `${generator.name} si sblocca al Capitolo ${unlockChapter(chain)}: continua a indagare!`;
  if (gen === 'sealed') return `${generator.name} è ancora sotto la polvere sulla griglia: fai un merge accanto per liberarlo!`;
  return `Tocca ${generator.name} sulla griglia (evidenziato) e unisci due oggetti uguali fino a ${items[level - 1].name} (Lv.${level}).`;
}

const levelsOnBoard = (board: Cell[], chain: Want['chain']) =>
  new Set(board.flatMap((p) => (p && p.kind === 'item' && !p.sealed && p.chain === chain ? [p.level] : [])));

/** Percorso generatore → livello richiesto, con lo stato attuale della griglia */
export function RecipeSheet({ want, onClose }: { want: Want; onClose: () => void }) {
  const { state: { board, orders } } = useGame();
  const { generator, items } = CHAINS[want.chain];
  const genAt = board.findIndex((p) => p?.kind === 'gen' && p.chain === want.chain);
  const gen = genAt < 0 ? 'locked' : board[genAt]?.sealed ? 'sealed' : 'free';
  const present = levelsOnBoard(board, want.chain);
  // Il pannello sta dal lato opposto al generatore, per non coprirlo
  const atTop = Math.floor(genAt / COLS) >= Math.floor(ROWS / 2);

  return (
    <Modal title={`Come si fa: ${items[want.level - 1].name}`} onClose={onClose} className={`recipe-back${atTop ? ' at-top' : ''}`} style={chainStyle(want.chain)}>
      <ol className={`recipe${want.level > 7 ? ' long' : ''}`}>
        <li className="step">
          <PieceIcon chain={want.chain} level={0} />
          <small>Generatore</small>
          {gen !== 'free' && <span className="step-mark" role="img" aria-label={gen === 'locked' ? 'Da sbloccare' : 'Ancora sotto la polvere'}><LockIcon /></span>}
          <span>{generator.name}</span>
        </li>
        {items.slice(0, want.level).map((item, i) => (
          <li key={item.name} className={`step${i + 1 === want.level ? ' goal' : ''}`} aria-current={i + 1 === want.level ? 'step' : undefined}>
            <span className="step-arrow"><ArrowIcon /></span>
            <PieceIcon chain={want.chain} level={i + 1} />
            <small>Lv.{i + 1}</small>
            {present.has(i + 1) && <span className="step-mark" role="img" aria-label="Già sulla griglia"><CheckIcon /></span>}
            <span>{softName(item.name)}</span>
          </li>
        ))}
      </ol>
      <p className="recipe-tip">{adviceFor(want, present.has(want.level), gen, orders)}</p>
    </Modal>
  );
}
