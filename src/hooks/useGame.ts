import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { Action, CharId, GameEvent, GameState } from '../types';
import { CHAINS } from '../data/items';
import { CHARS } from '../data/characters';
import { QUOTES, rotate } from '../data/quotes';
import { STUDIO } from '../data/studio';
import { apply } from '../utils/engine';
import { loadGame, saveGame } from '../utils/storage';
import { setSoundEnabled, sfx } from '../utils/sound';

export interface BoardFx { key: number; kind: 'merge' | 'spawn' | 'dust'; index: number; from?: number; level: number }
export interface Floater { key: number; kind: 'coins' | 'stars' | 'energy'; amount: number; x: number; y: number }
export interface Toast { key: number; text: string; tone: 'info' | 'warn' | 'gold'; who?: CharId }
export interface Quip { key: number; who: CharId; text: string }

/** Punto dello schermo da cui parte l'animazione della ricompensa */
export interface Origin { x: number; y: number }

export function originOf(el: Element): Origin {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

/** Dal livello 4 in su un merge merita il commento di Federica */
const BIG_MERGE = 4;

export function useGameStore() {
  const [state, setState] = useState<GameState>(loadGame);
  const [fx, setFx] = useState<BoardFx[]>([]);
  const [floaters, setFloaters] = useState<Floater[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [quip, setQuip] = useState<Quip | null>(null);
  const ref = useRef(state);
  const key = useRef(1);

  const addFx = useCallback((item: Omit<BoardFx, 'key'>) => {
    const k = key.current++;
    setFx((l) => [...l, { ...item, key: k }]);
    setTimeout(() => setFx((l) => l.filter((f) => f.key !== k)), 750);
  }, []);

  const toast = useCallback((text: string, tone: Toast['tone'] = 'info', who?: CharId) => {
    const k = key.current++;
    // Stesso messaggio già visibile: non lo accumula
    setToasts((l) => [...l.filter((t) => t.text !== text), { key: k, text, tone, who }].slice(-3));
    setTimeout(() => setToasts((l) => l.filter((t) => t.key !== k)), who ? 3800 : 2800);
  }, []);

  const say = useCallback((who: CharId, text: string) => {
    const k = key.current++;
    setQuip({ key: k, who, text });
    setTimeout(() => setQuip((q) => (q?.key === k ? null : q)), 4200);
  }, []);

  const float = useCallback((kind: Floater['kind'], amount: number, at?: Origin) => {
    if (amount <= 0) return;
    const k = key.current++;
    const o = at ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    setFloaters((l) => [...l, { key: k, kind, amount, x: Math.min(Math.max(o.x, 90), window.innerWidth - 90), y: o.y + (kind === 'stars' ? 30 : 0) }]);
    setTimeout(() => setFloaters((l) => l.filter((f) => f.key !== k)), 1400);
  }, []);

  const react = useCallback((e: GameEvent, at?: Origin) => {
    switch (e.t) {
      case 'merge':
        sfx.merge(e.level);
        addFx({ kind: 'merge', index: e.index, level: e.level });
        if (e.level >= BIG_MERGE) toast(rotate(QUOTES.merge), 'info', 'federica');
        break;
      case 'move': sfx.move(); break;
      case 'spawn':
        sfx.spawn();
        addFx({ kind: 'spawn', index: e.to, from: e.from, level: e.level });
        break;
      case 'unseal':
        sfx.dust();
        addFx({ kind: 'dust', index: e.index, level: 0 });
        if (e.piece.kind === 'gen') { sfx.fanfare(); toast(`Nuovo generatore: ${CHAINS[e.piece.chain].generator.name}!`, 'gold'); }
        break;
      case 'reward': float('coins', e.coins, at); float('stars', e.stars, at); break;
      case 'sell': sfx.coin(); float('coins', e.coins, at); break;
      case 'order': sfx.deliver(); say(e.who, rotate(CHARS[e.who].thanks)); break;
      case 'levelup': sfx.fanfare(); toast(`Redazione al livello ${e.level}! +${e.coins} monete e un Cofanetto Energia`, 'gold'); break;
      case 'upgrade': {
        sfx.fanfare();
        const stage = STUDIO.find((i) => i.id === e.id)?.stages[e.stage - 1];
        if (stage) say(stage.who, stage.quip);
        toast(rotate(QUOTES.upgrade), 'info', 'federica');
        break;
      }
      case 'story': sfx.fanfare(); toast(rotate(QUOTES.story), 'info', 'federica'); break;
      case 'energy': sfx.coin(); float('energy', e.amount, at); toast(rotate(QUOTES.energy), 'info', 'federica'); break;
      case 'full': sfx.error(); toast(rotate(QUOTES.full), 'warn', 'federica'); break;
      case 'noenergy': sfx.error(); toast(rotate(QUOTES.noEnergy), 'warn', 'federica'); break;
      case 'nocoins': sfx.error(); toast('Servono più Monete Audience: consegna qualche ordine!', 'warn'); break;
    }
  }, [addFx, float, say, toast]);

  const dispatch = useCallback((action: Action, at?: Origin): GameEvent[] => {
    const { state: next, events } = apply(ref.current, action, Date.now());
    if (next !== ref.current) {
      ref.current = next;
      setSoundEnabled(next.sound);
      setState(next);
      saveGame(next);
    }
    events.forEach((e) => react(e, at));
    return events;
  }, [react]);

  useEffect(() => {
    setSoundEnabled(ref.current.sound);
    saveGame(ref.current);
    dispatch({ type: 'tick' });
    const t = setInterval(() => dispatch({ type: 'tick' }), 1000);
    return () => clearInterval(t);
  }, [dispatch]);

  return { state, dispatch, fx, floaters, toasts, quip, toast, say, dismissQuip: () => setQuip(null) };
}

export type Game = ReturnType<typeof useGameStore>;
export const GameContext = createContext<Game | null>(null);

export function useGame(): Game {
  const game = useContext(GameContext);
  if (!game) throw new Error('useGame va usato dentro GameContext');
  return game;
}
