import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { Action, Cell, ChainId, CharId, GameEvent, GameState } from '../types';
import { CHAINS } from '../data/items';
import { BOOSTERS } from '../data/boosters';
import { CHARS } from '../data/characters';
import { QUOTES, rotate } from '../data/quotes';
import { isUnlocked, SCENARIOS } from '../data/scenarios';
import { apply, distance, nearestEmpty } from '../utils/engine';
import { cellPoint, counterPoint, reducedMotion, type CounterId, type Point } from '../utils/motion';
import { flushSave, loadGame, queueSave } from '../utils/storage';
import { setSoundEnabled, sfx } from '../utils/sound';
import { spell } from '../utils/time';

export interface BoardFx {
  key: number;
  kind: 'merge' | 'spawn' | 'dust' | 'recoil' | 'land' | 'slide' | 'flash' | 'arrive' | 'crate' | 'crack' | 'deal';
  index: number;
  /** Cella di partenza, per i pezzi che arrivano da un'altra cella */
  from?: number;
  level: number;
}
/** Bolla bonus a tempo su una cella vuota: vive solo in memoria */
export interface Flash { key: number; index: number; until: number; leaving: boolean }
/** Icona in volo: una ricompensa diretta a un contatore, oppure un oggetto consegnato */
export interface Flyer {
  key: number;
  from: Point;
  to: Point;
  bend: number;
  delay: number;
  duration: number;
  icon: { counter: CounterId } | { chain: ChainId; level: number };
}
export interface Combo { key: number; count: number; coins: number }
export interface Floater { key: number; kind: 'coins' | 'stars' | 'energy'; amount: number; x: number; y: number }
export interface Toast { key: number; text: string; tone: 'info' | 'warn' | 'gold'; who?: CharId; group?: string }
export interface Quip { key: number; who: CharId; text: string }

/** Punto dello schermo da cui parte l'animazione della ricompensa */
export interface Origin extends Point { delay?: number }

export function originOf(el: Element): Origin {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

/** Quanto resta in scena ogni effetto, se diverso dal valore normale */
const FX_MS: Partial<Record<BoardFx['kind'], number>> = { dust: 1000, arrive: 3400, crate: 1500, deal: 1000 };

/** Attesa del secondo avviso dopo che la plancia si è rinnovata */
const NEWS_DELAY = 4300;
/** Dal livello 4 in su un merge merita il commento di Federica */
const BIG_MERGE = 4;
const COMBO_MS = 3500;
export const FLASH_MS = 15_000;
const FLASH_LEVEL = 3;
const FLASH_CHANCE = 0.28;
const FLASH_COOLDOWN = 45_000;
/** Distanza massima (al quadrato) tra il merge e la cella della bolla */
const FLASH_REACH = 8;

function emptyNear(board: Cell[], index: number): number {
  const i = nearestEmpty(board, index);
  return i >= 0 && distance(i, index) <= FLASH_REACH ? i : -1;
}

export function useGameStore() {
  const [state, setState] = useState<GameState>(loadGame);
  const [fx, setFx] = useState<BoardFx[]>([]);
  const [floaters, setFloaters] = useState<Floater[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [quip, setQuip] = useState<Quip | null>(null);
  const [flyers, setFlyers] = useState<Flyer[]>([]);
  const [combo, setCombo] = useState<Combo | null>(null);
  const [flash, setFlash] = useState<Flash | null>(null);
  const flashRef = useRef<Flash | null>(null);
  const lastFlash = useRef(-Infinity);
  const streak = useRef({ count: 0, at: -Infinity });
  const ref = useRef(state);
  const key = useRef(1);

  const addFx = useCallback((item: Omit<BoardFx, 'key'>) => {
    const k = key.current++;
    setFx((l) => [...l, { ...item, key: k }]);
    setTimeout(() => setFx((l) => l.filter((f) => f.key !== k)), FX_MS[item.kind] ?? 750);
  }, []);

  /** group: un nuovo avviso dello stesso gruppo sostituisce il precedente, anche se il testo cambia */
  const toast = useCallback((text: string, tone: Toast['tone'] = 'info', who?: CharId, group?: string) => {
    const k = key.current++;
    // Stesso messaggio già visibile: non lo accumula
    setToasts((l) => [...l.filter((t) => t.text !== text && (!group || t.group !== group)), { key: k, text, tone, who, group }].slice(-3));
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

  const launch = useCallback((items: Omit<Flyer, 'key'>[]) => {
    if (!items.length || reducedMotion()) return;
    const list = items.map((f) => ({ ...f, key: key.current++ }));
    setFlyers((l) => [...l, ...list]);
  }, []);
  const landed = useCallback((k: number) => setFlyers((l) => l.filter((f) => f.key !== k)), []);

  /** Fa volare 4-5 icone dal punto di origine al contatore della TopBar */
  const flyReward = useCallback((counter: CounterId, amount: number, at?: Origin) => {
    if (amount <= 0) return;
    const from = at ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const to = counterPoint(counter);
    launch(Array.from({ length: amount >= 10 ? 5 : 4 }, (_, i) => ({
      from: { x: from.x + (Math.random() - 0.5) * 34, y: from.y + (Math.random() - 0.5) * 26 },
      to,
      bend: (i % 2 ? 1 : -1) * (30 + Math.random() * 50),
      delay: (at?.delay ?? 0) + i * 65,
      duration: 620,
      icon: { counter },
    })));
  }, [launch]);

  const reward = useCallback((kind: CounterId, amount: number, at?: Origin) => {
    float(kind, amount, at);
    flyReward(kind, amount, at);
  }, [float, flyReward]);

  const moveFlash = useCallback((f: Flash | null) => { flashRef.current = f; setFlash(f); }, []);
  const offerFlash = useCallback((index: number) => {
    const k = key.current++;
    lastFlash.current = Date.now();
    moveFlash({ key: k, index, until: Date.now() + FLASH_MS, leaving: false });
    sfx.flash();
    setTimeout(() => {
      const f = flashRef.current;
      if (f?.key !== k) return;
      moveFlash({ ...f, leaving: true });
      setTimeout(() => { if (flashRef.current?.key === k) moveFlash(null); }, 500);
    }, FLASH_MS);
  }, [moveFlash]);

  /** calm: ritardo degli avvisi secondari, per lasciare la scena al generatore che atterra */
  const react = useCallback((e: GameEvent, at: Origin | undefined, calm: number) => {
    switch (e.t) {
      case 'merge':
        sfx.merge(e.level, streak.current.count);
        addFx({ kind: 'merge', index: e.index, level: e.level });
        if (e.level >= BIG_MERGE) {
          navigator.vibrate?.(10);
          toast(rotate(QUOTES.merge), 'info', 'federica');
        }
        break;
      case 'combo': {
        const k = key.current++;
        sfx.combo();
        setCombo({ key: k, count: e.count, coins: e.coins });
        setTimeout(() => setCombo((c) => (c?.key === k ? null : c)), 1700);
        // L'importo è nel banner: un'etichetta fluttuante coprirebbe la griglia proprio durante la combo
        flyReward('coins', e.coins, cellPoint(e.index));
        break;
      }
      case 'move':
        sfx.move();
        addFx(e.glide ? { kind: 'slide', index: e.to, from: e.from, level: 0 } : { kind: 'land', index: e.to, level: 0 });
        if (e.swapped) addFx({ kind: 'slide', index: e.from, from: e.to, level: 0 });
        break;
      case 'flash': {
        const p = cellPoint(e.index);
        sfx.pop();
        addFx({ kind: 'flash', index: e.index, level: e.piece?.level ?? 0 });
        reward('energy', e.energy, p);
        if (e.piece) toast(`Segnalazione Flash! ${CHAINS[e.piece.chain].items[e.piece.level - 1].name} in omaggio`, 'gold');
        break;
      }
      case 'busta':
        sfx.fanfare();
        reward('energy', e.energy, at);
        reward('coins', e.coins, at && { ...at, y: at.y + 34, delay: 180 });
        break;
      case 'spawn':
        sfx.spawn();
        addFx({ kind: 'recoil', index: e.from, level: 0 });
        addFx({ kind: 'spawn', index: e.to, from: e.from, level: e.level });
        break;
      case 'unseal':
        if (e.armored) sfx.unlock(); else sfx.dust();
        addFx({ kind: 'dust', index: e.index, level: 0 });
        if (e.piece.kind === 'gen') { sfx.fanfare(); toast(`Nuovo generatore: ${CHAINS[e.piece.chain].generator.name}!`, 'gold'); }
        else if (e.crate || e.armored) toast(`${e.armored ? 'Dalla Cassa Blindata' : 'Dal Faldone'}: ${CHAINS[e.piece.chain].items[e.piece.level - 1].name} (Lv.${e.piece.level})`, 'gold');
        break;
      case 'crack':
        sfx.crack();
        addFx({ kind: 'crack', index: e.index, level: 0 });
        toast('Cassa Blindata incrinata: ancora un merge accanto!', 'info', undefined, 'crack');
        break;
      case 'boardReset': {
        e.cells.forEach((index) => addFx({ kind: 'deal', index, level: 0 }));
        const extra = [
          e.coins ? `+${e.coins} ${e.coins === 1 ? 'moneta' : 'monete'} per i pezzi piccoli.` : '',
          e.archived ? `${e.archived} in Archivio.` : '',
        ].filter(Boolean).join(' ');
        setTimeout(() => toast(`Nuova puntata in redazione: plancia rinnovata! Generatori e pezzi migliori sono al sicuro. ${extra}`.trim(), 'gold', 'federica', 'reset'), calm);
        flyReward('coins', e.coins);
        const news = e.news === 'crates' ? 'Qui c’è qualcosa che non torna… dei Faldoni d’Archivio! Fai un merge accanto per aprirli: dentro c’è un pezzo utile.'
          : e.news === 'armored' ? 'Beppe ha blindato le casse della Regia! Servono due merge accanto, ma dentro c’è roba buona.'
            : rotate(QUOTES.story);
        setTimeout(() => toast(news, 'info', 'federica'), calm + NEWS_DELAY);
        break;
      }
      case 'boosterGain': {
        const { who, text } = BOOSTERS[e.kind].gain;
        setTimeout(() => { sfx.gift(); toast(text, 'gold', who); }, calm);
        break;
      }
      case 'boosterUsed':
        if (e.kind === 'cooldown') {
          sfx.fanfare();
          e.cells.forEach((index) => addFx({ kind: 'flash', index, level: 0 }));
          reward('energy', e.energy, at);
          toast('Pausa Tecnica: tutti i generatori sono di nuovo in onda!', 'gold', 'beppe');
        } else if (e.piece) {
          // Come un merge di alto livello: scoppio con l'anello
          sfx.merge(e.piece.level);
          addFx({ kind: 'merge', index: e.cells[0], level: BIG_MERGE });
          toast(`Soffiata Esclusiva: ${CHAINS[e.piece.chain].items[e.piece.level - 1].name} (Lv.${e.piece.level})!`, 'gold');
        } else sfx.unlock();
        break;
      case 'generator':
        sfx.arrive();
        addFx({ kind: 'arrive', index: e.index, level: 0 });
        toast(`Nuovo generatore sbloccato: ${CHAINS[e.chain].generator.name}!`, 'gold');
        break;
      case 'crates':
        sfx.crate();
        e.cells.forEach((index) => addFx({ kind: 'crate', index, level: 0 }));
        if (e.first) {
          setTimeout(() => toast('Qui c’è qualcosa che non torna… un Faldone d’Archivio! Fai un merge accanto per aprirlo: dentro c’è un pezzo utile.', 'info', 'federica'), 1000);
        }
        break;
      case 'reward': reward('coins', e.coins, at); reward('stars', e.stars, at); break;
      case 'sell': sfx.coin(); reward('coins', e.coins, at); break;
      case 'order': sfx.deliver(); say(e.who, rotate(CHARS[e.who].thanks)); break;
      case 'levelup': sfx.fanfare(); flyReward('coins', e.coins); setTimeout(() => toast(`Redazione al livello ${e.level}! +${e.coins} monete e un Cofanetto Energia`, 'gold'), calm); break;
      case 'upgrade': {
        sfx.fanfare();
        const stage = SCENARIOS[e.scenario].items.find((i) => i.id === e.id)?.stages[e.stage - 1];
        if (stage) say(stage.who, stage.quip);
        // Arriva dopo il flash, altrimenti copre la scena dello studio
        setTimeout(() => toast(rotate(e.scenario === 'piazza' ? QUOTES.upgradePiazza : QUOTES.upgrade), 'info', 'federica'), 1000);
        break;
      }
      case 'newScenario':
        // Lascia finire flash e fanfara dell'ultimo potenziamento di Studio 3
        setTimeout(() => {
          sfx.fanfare();
          toast('Nuovo scenario: Piazza di Sera! Ti aspetta nella scheda Studio TV', 'gold', 'marco');
        }, 900);
        break;
      case 'story': sfx.fanfare(); break;
      case 'energy': sfx.coin(); reward('energy', e.amount, at); toast(rotate(QUOTES.energy), 'info', 'federica'); break;
      case 'resting':
        if (e.started) sfx.rest(); else sfx.error();
        toast(CHAINS[e.chain].resting(spell(Math.ceil(e.ms / 1000))), e.started ? 'info' : 'warn', undefined, `rest-${e.chain}`);
        break;
      case 'rested': if (e.index >= 0) addFx({ kind: 'land', index: e.index, level: 0 }); break;
      case 'archived': sfx.move(); toast(`${CHAINS[e.piece.chain].items[e.piece.level - 1].name} in Archivio (${e.used}/${e.slots})`, 'info', undefined, 'archive'); break;
      case 'unarchived':
        sfx.pop();
        addFx({ kind: 'land', index: e.index, level: 0 });
        toast(`${CHAINS[e.piece.chain].items[e.piece.level - 1].name} è tornato sulla plancia`, 'info', undefined, 'archive');
        break;
      case 'archiveFull':
        sfx.error();
        toast(e.maxed ? 'Archivio pieno! Riporta qualcosa sulla plancia.' : 'Archivio pieno! Sblocca un altro posto con le Monete.', 'warn', undefined, 'archive');
        break;
      case 'slot': sfx.fanfare(); toast(`Archivio ampliato: ora hai ${e.slots} posti!`, 'gold', undefined, 'archive'); break;
      case 'full': sfx.error(); toast(rotate(QUOTES.full), 'warn', 'federica'); break;
      case 'noenergy': sfx.error(); toast(rotate(QUOTES.noEnergy), 'warn', 'federica'); break;
      case 'nocoins': sfx.error(); toast('Servono più Monete Audience: consegna qualche ordine!', 'warn'); break;
    }
  }, [addFx, flyReward, reward, say, toast]);

  const dispatch = useCallback((action: Action, at?: Origin): GameEvent[] => {
    const now = Date.now();
    const run = streak.current;
    const count = now - run.at <= COMBO_MS ? run.count + 1 : 1;
    const { state: next, events } = apply(ref.current, action.type === 'drop' ? { ...action, combo: count } : action, now);
    if (next !== ref.current) {
      ref.current = next;
      setSoundEnabled(next.sound);
      setState(next);
      queueSave(next);
    }
    const merge = events.find((e) => e.t === 'merge');
    if (merge) streak.current = { count, at: now };
    const calm = events.some((e) => e.t === 'generator') ? 3000 : 0;
    // A fine puntata l'aiuto in regalo aspetta che si sia letto l'avviso della plancia rinnovata
    const gift = events.some((e) => e.t === 'boardReset') ? calm + NEWS_DELAY : calm;
    events.forEach((e) => react(e, at, e.t === 'boosterGain' ? gift : calm));

    const bubble = flashRef.current;
    if (action.type === 'replace') {
      flushSave();
      streak.current = { count: 0, at: -Infinity };
      moveFlash(null);
    } else if (bubble && next.board[bubble.index]) {
      // La bolla non occupa mai spazio: se serve la sua cella si sposta, o sparisce
      const index = nearestEmpty(next.board, bubble.index);
      moveFlash(index < 0 ? null : { ...bubble, index });
    } else if (merge && !bubble && merge.level >= FLASH_LEVEL && now - lastFlash.current > FLASH_COOLDOWN && Math.random() < FLASH_CHANCE) {
      const index = emptyNear(next.board, merge.index);
      if (index >= 0) offerFlash(index);
    }
    return events;
  }, [moveFlash, offerFlash, react]);

  const popFlash = useCallback(() => {
    const f = flashRef.current;
    if (!f || f.leaving) return;
    moveFlash(null);
    dispatch({ type: 'flash', index: f.index });
  }, [dispatch, moveFlash]);

  useEffect(() => {
    setSoundEnabled(ref.current.sound);
    queueSave(ref.current);
    dispatch({ type: 'tick' });
    const t = setInterval(() => dispatch({ type: 'tick' }), 1000);
    const onHide = () => { if (document.visibilityState === 'hidden') flushSave(); };
    window.addEventListener('pagehide', flushSave);
    document.addEventListener('visibilitychange', onHide);
    return () => {
      clearInterval(t);
      window.removeEventListener('pagehide', flushSave);
      document.removeEventListener('visibilitychange', onHide);
      flushSave();
    };
  }, [dispatch]);

  // Vale per l'ultimo potenziamento, per i vecchi salvataggi già completi e per quelli importati
  const celebrate = isUnlocked(state, 'piazza') && !state.piazzaSeen;
  useEffect(() => { if (celebrate) dispatch({ type: 'piazzaSeen' }); }, [celebrate, dispatch]);

  const dismissQuip = useCallback(() => setQuip(null), []);

  // Tre contesti separati: avvisi e icone in volo non ridisegnano la griglia
  const game = useMemo(() => ({ state, dispatch, toast, say, launch }), [state, dispatch, toast, say, launch]);
  const board = useMemo(() => ({ fx, flash, popFlash }), [fx, flash, popFlash]);
  const overlay = useMemo(() => ({ floaters, toasts, quip, flyers, combo, landed, dismissQuip }), [floaters, toasts, quip, flyers, combo, landed, dismissQuip]);
  return { game, board, overlay };
}

type Store = ReturnType<typeof useGameStore>;
export const GameContext = createContext<Store['game'] | null>(null);
export const BoardFxContext = createContext<Store['board'] | null>(null);
export const OverlayContext = createContext<Store['overlay'] | null>(null);

function required<T>(value: T | null): T {
  if (!value) throw new Error('Gli hook di gioco vanno usati dentro GameProvider');
  return value;
}
/** Stato della partita e azioni */
export const useGame = () => required(useContext(GameContext));
/** Effetti sulla griglia e bolla Flash */
export const useBoardFx = () => required(useContext(BoardFxContext));
/** Avvisi, ricompense in volo e combo */
export const useOverlay = () => required(useContext(OverlayContext));
