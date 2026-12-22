import type { Cell, GameState, Order, PiazzaId, StudioId } from '../types';
import { CHAIN_IDS, MAX_LEVEL } from '../data/items';
import { CHAR_IDS } from '../data/characters';
import { CHAPTERS } from '../data/story';
import { STUDIO } from '../data/studio';
import { PIAZZA } from '../data/piazza';
import { isUnlocked } from '../data/scenarios';
import { newGame, SIZE } from './engine';

const KEY = 'chi-lha-visto-merge:save';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const isInt = (v: unknown, min = 0, max = Number.MAX_SAFE_INTEGER): v is number =>
  typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max;
const isChain = (v: unknown) => CHAIN_IDS.some((c) => c === v);

function validCell(v: unknown): v is Cell {
  if (v === null) return true;
  if (!isObj(v) || !isInt(v.id) || !isChain(v.chain)) return false;
  if (v.sealed !== undefined && typeof v.sealed !== 'boolean') return false;
  return v.kind === 'gen' ? v.level === 0 : v.kind === 'item' && isInt(v.level, 1, MAX_LEVEL);
}

function validOrder(v: unknown): v is Order {
  return isObj(v) && isInt(v.id) && CHAR_IDS.some((c) => c === v.who) &&
    isInt(v.coins) && isInt(v.stars) && isInt(v.xp) &&
    Array.isArray(v.wants) && v.wants.length >= 1 && v.wants.length <= 2 &&
    v.wants.every((w) => isObj(w) && isChain(w.chain) && isInt(w.level, 1, MAX_LEVEL));
}

/** Controlla un salvataggio non fidato. Restituisce null se non è valido. */
export function parseSave(json: string): GameState | null {
  let d: unknown;
  try {
    d = JSON.parse(json);
  } catch {
    return null;
  }
  if (!isObj(d) || d.version !== 1) return null;
  const { board, orders, studio, style } = d;
  if (!Array.isArray(board) || board.length !== SIZE || !board.every(validCell)) return null;
  const cells = board as Cell[];
  // Serve esattamente un generatore per catena, e id univoci
  if (!CHAIN_IDS.every((c) => cells.filter((p) => p?.kind === 'gen' && p.chain === c).length === 1)) return null;
  if (!cells.some((p) => p?.kind === 'gen' && !p.sealed)) return null;
  const ids = cells.flatMap((p) => (p ? [p.id] : []));
  if (new Set(ids).size !== ids.length) return null;
  if (!Array.isArray(orders) || orders.length !== 3 || !orders.every(validOrder)) return null;
  if (!isInt(d.nextId) || [...ids, ...orders.map((o: Order) => o.id)].some((id) => id >= (d.nextId as number))) return null;
  if (!['energy', 'energyTs', 'chests', 'coins', 'stars', 'xp', 'ordersDone', 'specials'].every((k) => isInt(d[k]))) return null;
  if (!isInt(d.level, 1) || !isInt(d.chapter, 0, CHAPTERS.length)) return null;
  if (!isObj(studio) || !STUDIO.every((i) => isInt(studio[i.id as StudioId], 0, i.stages.length))) return null;
  if (!isObj(style) || !isInt(style.intuito) || !isInt(style.ironia)) return null;
  if (typeof d.sound !== 'boolean' || typeof d.onboarded !== 'boolean') return null;
  // Campi aggiunti dopo la prima versione: nei salvataggi precedenti mancano e partono dal valore iniziale
  const share = isInt(d.share, 0, 99) ? d.share : 0;
  const saved = isObj(d.piazza) ? d.piazza : {};
  const piazza = Object.fromEntries(PIAZZA.map((i) => {
    const stage = saved[i.id];
    return [i.id, isInt(stage, 0, i.stages.length) ? stage : 0];
  })) as Record<PiazzaId, number>;
  const state: GameState = { ...(d as unknown as GameState), share, piazza, piazzaSeen: d.piazzaSeen === true, scenario: 'studio' };
  if (d.scenario === 'piazza' && isUnlocked(state, 'piazza')) state.scenario = 'piazza';
  return state;
}

export function loadGame(): GameState {
  try {
    const raw = localStorage.getItem(KEY);
    const saved = raw ? parseSave(raw) : null;
    if (saved) return saved;
  } catch {
    // localStorage non disponibile (es. navigazione privata): si gioca comunque
  }
  return newGame(Date.now());
}

export function saveGame(state: GameState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Spazio esaurito o storage bloccato: la partita continua in memoria
  }
}

const SAVE_DELAY = 350;
let pending: GameState | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;

/** Scrive subito l'eventuale salvataggio in attesa. */
export function flushSave(): void {
  clearTimeout(timer);
  if (!pending) return;
  saveGame(pending);
  pending = null;
}

/** Salvataggio rimandato: una raffica di mosse produce una sola scrittura. */
export function queueSave(state: GameState): void {
  pending = state;
  clearTimeout(timer);
  timer = setTimeout(flushSave, SAVE_DELAY);
}

export function downloadSave(state: GameState): void {
  const url = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `redazione-merge-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
