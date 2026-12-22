import type { BoosterId, Cell, ChainId, GameState, Order, PiazzaId, Piece, StudioId } from '../types';
import { CHAIN_IDS, MAX_LEVEL } from '../data/items';
import { CHAR_IDS } from '../data/characters';
import { CHAPTERS, reachedCost } from '../data/story';
import { BOOSTER_IDS } from '../data/boosters';
import { STUDIO } from '../data/studio';
import { PIAZZA } from '../data/piazza';
import { isUnlocked } from '../data/scenarios';
import { BOOSTER_EVERY, FREE_SLOTS, generatorCell, MAX_REST_MS, MAX_SLOTS, newGame, orderRewards, repairOrders, SIZE, START_BOOSTERS } from './engine';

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
  if (v.crate !== undefined && (typeof v.crate !== 'boolean' || (v.crate && !(v.sealed && v.kind === 'item')))) return false;
  if (v.armored !== undefined && !(isInt(v.armored, 0, 2) && (v.armored === 0 || (v.sealed && v.kind === 'item')))) return false;
  return v.kind === 'gen' ? v.level === 0 : v.kind === 'item' && isInt(v.level, 1, MAX_LEVEL);
}

function validOrder(v: unknown): v is Order {
  return isObj(v) && isInt(v.id) && CHAR_IDS.some((c) => c === v.who) &&
    isInt(v.coins) && isInt(v.stars) && isInt(v.xp) &&
    Array.isArray(v.wants) && v.wants.length >= 1 && v.wants.length <= 2 &&
    v.wants.every((w) => isObj(w) && isChain(w.chain) && isInt(w.level, 1, MAX_LEVEL));
}

/** Catene sbloccate: il caffè, i generatori già in plancia (anche nei vecchi salvataggi) e i capitoli completati. */
function deduceChains(board: Cell[], chapter: number, saved: unknown): ChainId[] {
  return CHAIN_IDS.filter((c) =>
    c === 'caffe' || board.some((p) => p?.kind === 'gen' && p.chain === c) ||
    CHAPTERS.slice(0, chapter).some((ch) => ch.reward.unlock === c) || (Array.isArray(saved) && saved.includes(c)));
}

/** Oggetti in Archivio: quelli non validi si scartano, un id già usato sulla plancia viene rinnovato da parseSave.
 * Possono essere più dei posti sbloccati: a fine capitolo i pezzi preziosi in eccesso si parcheggiano qui. */
const readArchive = (v: unknown): Piece[] =>
  (Array.isArray(v) ? v : []).filter((p): p is Piece => p !== null && validCell(p) && p?.kind === 'item' && !p.sealed);

/** Aiuti dalla Regia: chi arriva da un salvataggio precedente riceve la dotazione di benvenuto */
function readBoosters(v: unknown): Record<BoosterId, number> {
  if (!isObj(v)) return { ...START_BOOSTERS };
  return Object.fromEntries(BOOSTER_IDS.map((id) => [id, isInt(v[id]) ? v[id] : 0])) as Record<BoosterId, number>;
}

/** Serbatoi dei generatori: una voce assente o rovinata equivale a un serbatoio pieno */
function readTanks(v: unknown): GameState['genState'] {
  const out: GameState['genState'] = {};
  if (!isObj(v)) return out;
  CHAIN_IDS.forEach((c) => {
    const tank = v[c];
    if (isObj(tank) && isInt(tank.taps, 0, 99) && isInt(tank.readyAt)) out[c] = { taps: tank.taps, readyAt: Math.min(tank.readyAt, Date.now() + MAX_REST_MS) };
  });
  return out;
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
  // Al massimo un generatore per catena, e id univoci
  if (CHAIN_IDS.some((c) => cells.filter((p) => p?.kind === 'gen' && p.chain === c).length > 1)) return null;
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
  const archive = readArchive(d.archive);
  const slots = isInt(d.archiveSlots, FREE_SLOTS, MAX_SLOTS) ? d.archiveSlots : FREE_SLOTS;
  const refillDay = typeof d.refillDay === 'string' ? d.refillDay : '';
  const state: GameState = {
    ...(d as unknown as GameState), share, piazza, piazzaSeen: d.piazzaSeen === true, scenario: 'studio',
    unlockedChains: deduceChains(cells, d.chapter, d.unlockedChains),
    postponed: isInt(d.postponed) ? d.postponed : -1,
    crateTick: isInt(d.crateTick) ? d.crateTick : 0,
    cratesSeen: d.cratesSeen === true,
    bgm: d.bgm !== false,
    introSeen: d.introSeen === true,
    finaleSeen: d.finaleSeen === true,
    boosters: readBoosters(d.boosters), boosterTick: isInt(d.boosterTick, 0, BOOSTER_EVERY - 1) ? d.boosterTick : 0,
    economy: 2, archive, archiveSlots: slots, genState: readTanks(d.genState),
    refillDay, refillCount: refillDay && isInt(d.refillCount) ? d.refillCount : 0,
  };
  const used = new Set(ids);
  state.nextId = Math.max(state.nextId, ...archive.map((p) => p.id + 1));
  state.archive = archive.map((p) => {
    const piece = used.has(p.id) ? { ...p, id: state.nextId++ } : p;
    used.add(piece.id);
    return piece;
  });
  if (d.economy !== 2) {
    // Prima le Stelle si spendevano: alle rimaste si somma la soglia già raggiunta, così nessuna tappa va persa.
    // Gli ordini in corso restano gli stessi, con le ricompense nuove.
    state.stars += reachedCost(state);
    state.orders = state.orders.map((o) => ({ ...o, ...orderRewards(o.wants) }));
  }
  if (d.scenario === 'piazza' && isUnlocked(state, 'piazza')) state.scenario = 'piazza';
  // Ogni catena sbloccata deve avere il suo generatore: si aggiunge solo se manca davvero
  state.board = [...cells];
  state.unlockedChains.forEach((chain) => {
    if (state.board.some((p) => p?.kind === 'gen' && p.chain === chain)) return;
    state.board[generatorCell(state.board, state.orders)] = { id: state.nextId++, kind: 'gen', chain, level: 0 };
  });
  if (!state.board.some((p) => p?.kind === 'gen' && !p.sealed)) return null;
  return repairOrders(state);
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
