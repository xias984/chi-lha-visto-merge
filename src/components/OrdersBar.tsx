import { useEffect, useRef, useState } from 'react';
import type { Order, Want } from '../types';
import { originOf, useGame } from '../hooks/useGame';
import { CHARS } from '../data/characters';
import { rotate } from '../data/quotes';
import { CHAINS, chainStyle } from '../data/items';
import { matchOrder } from '../utils/engine';
import { cellPoint } from '../utils/motion';
import { Portrait } from './icons/Portraits';
import { PieceIcon } from './icons/PieceIcon';
import { CheckIcon, ClueStarIcon, CoinIcon } from './icons/UiIcons';

/** Per quanto la card consegnata resta in scena a festeggiare prima di quella nuova */
const FAREWELL_MS = 950;
const ITEM_FLIGHT = 460;

export function OrdersBar({ onRecipe }: { onRecipe: (want: Want) => void }) {
  const { state, dispatch, say, launch } = useGame();
  // Card appena consegnate, per posizione: solo scena, la partita è già aggiornata
  const [leaving, setLeaving] = useState<Record<number, Order>>({});
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  useEffect(() => {
    const all = timers.current;
    return () => { all.forEach(clearTimeout); all.clear(); };
  }, []);

  const deliver = (order: Order, slot: number, card: HTMLElement) => {
    const to = originOf(card);
    const flights = matchOrder(state.board, order).map((cell, i) => ({
      from: cellPoint(cell),
      to,
      bend: i % 2 ? 60 : -60,
      delay: i * 90,
      duration: ITEM_FLIGHT,
      icon: { chain: order.wants[i].chain, level: order.wants[i].level },
    }));
    if (!dispatch({ type: 'deliver', orderId: order.id }, { ...to, delay: ITEM_FLIGHT }).some((e) => e.t === 'order')) return;
    launch(flights);
    setLeaving((l) => ({ ...l, [slot]: order }));
    const t = setTimeout(() => {
      timers.current.delete(t);
      setLeaving((l) => { const rest = { ...l }; delete rest[slot]; return rest; });
    }, FAREWELL_MS);
    timers.current.add(t);
  };

  return (
    <section className="orders" aria-label="Ordini della redazione" data-tour="orders">
      {state.orders.map((current, slot) => {
        const gone = leaving[slot];
        const o = gone ?? current;
        const cells = matchOrder(state.board, o);
        const ready = !gone && !cells.includes(-1);
        const who = CHARS[o.who];
        return (
          <article key={o.id} className={`order${ready ? ' ready' : ''}${gone ? ' delivered' : ''}`} aria-label={`Ordine di ${who.name}`}>
            <button className="order-top" disabled={!!gone} onClick={() => say(o.who, rotate(who.asks))}
              aria-label={`Ascolta ${who.name}. Ricompensa: ${o.coins} monete${o.stars ? `, ${o.stars} ${o.stars === 1 ? 'stella' : 'stelle'}` : ''}`}>
              <Portrait who={o.who} mood={ready || gone ? 'happy' : 'neutral'} />
              <span className="order-meta">
                <b>{o.who === 'federica' ? 'Federica' : o.who === 'gino' ? 'Sig. Gino' : who.name}</b>
                <span><CoinIcon />{o.coins} {o.stars > 0 && <><ClueStarIcon />{o.stars}</>}</span>
              </span>
            </button>
            <div className="wants">
              {o.wants.map((w, i) => {
                const ok = !!gone || cells[i] >= 0;
                return (
                  <button key={i} className={`want${ok ? ' ok' : ''}`} style={chainStyle(w.chain)} disabled={!!gone} onClick={() => onRecipe(w)}
                    aria-haspopup="dialog" aria-label={`${CHAINS[w.chain].items[w.level - 1].name}, livello ${w.level}${ok ? ', pronto' : ''}. Mostra come si ottiene`}>
                    <PieceIcon chain={w.chain} level={w.level} />
                    <small>Lv.{w.level}</small>
                    {ok ? <span className="check"><CheckIcon /></span> : <span className="ask" aria-hidden="true">?</span>}
                  </button>
                );
              })}
              {ready && (
                <button className="deliver" onClick={(e) => { const card = e.currentTarget.closest('article'); if (card) deliver(o, slot, card); }}>Consegna!</button>
              )}
            </div>
            {gone && <span className="stamp" aria-hidden="true">In onda!</span>}
          </article>
        );
      })}
    </section>
  );
}
