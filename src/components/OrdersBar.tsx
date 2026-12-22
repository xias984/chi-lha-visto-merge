import { originOf, useGame } from '../hooks/useGame';
import { CHARS } from '../data/characters';
import { CHAINS } from '../data/items';
import { matchOrder } from '../utils/engine';
import { Portrait } from './icons/Portraits';
import { PieceIcon } from './icons/PieceIcon';
import { CheckIcon, ClueStarIcon, CoinIcon } from './icons/UiIcons';

export function OrdersBar() {
  const { state, dispatch } = useGame();
  return (
    <section className="orders" aria-label="Ordini della redazione" data-tour="orders">
      {state.orders.map((o) => {
        const cells = matchOrder(state.board, o);
        const ready = !cells.includes(-1);
        const who = CHARS[o.who];
        return (
          <article key={o.id} className={`order${ready ? ' ready' : ''}`} aria-label={`Ordine di ${who.name}`}>
            <div className="order-top">
              <Portrait who={o.who} mood={ready ? 'happy' : 'neutral'} />
              <div className="order-meta">
                <b>{o.who === 'federica' ? 'Federica' : o.who === 'gino' ? 'Sig. Gino' : who.name}</b>
                <span><CoinIcon />{o.coins} <ClueStarIcon />{o.stars}</span>
              </div>
            </div>
            <div className="wants">
              {o.wants.map((w, i) => (
                <div key={i} className={`want${cells[i] >= 0 ? ' ok' : ''}`} role="img"
                  aria-label={`${CHAINS[w.chain].items[w.level - 1].name}, livello ${w.level}${cells[i] >= 0 ? ', pronto' : ''}`}>
                  <PieceIcon chain={w.chain} level={w.level} />
                  <small>Lv.{w.level}</small>
                  {cells[i] >= 0 && <span className="check"><CheckIcon /></span>}
                </div>
              ))}
              {ready && (
                <button className="deliver" onClick={(e) => dispatch({ type: 'deliver', orderId: o.id }, originOf(e.currentTarget))}>Consegna!</button>
              )}
            </div>
          </article>
        );
      })}
    </section>
  );
}
