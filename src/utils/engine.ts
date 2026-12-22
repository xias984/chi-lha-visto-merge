import type { Action, Cell, ChainId, GameEvent, GameState, GenTank, Order, Piece, Style, Want } from '../types';
import { CHAIN_IDS, MAX_LEVEL, SELL_VALUE } from '../data/items';
import { CHAR_IDS } from '../data/characters';
import { isUnlocked, SCENARIOS, stageOf } from '../data/scenarios';
import { CHAPTERS, specialCost, specialReward, storyStep } from '../data/story';
import { localDay } from './time';

export const COLS = 6;
export const ROWS = 7;
export const SIZE = COLS * ROWS;
export const MAX_ENERGY = 100;
export const ENERGY_MS = 90_000;
/** Prezzo delle ricariche nello stesso giorno: dalla quarta in poi resta l'ultimo */
export const REFILL_COSTS = [60, 120, 240, 480];
export const REFILL_AMOUNT = 50;
export const CHEST_ENERGY = 25;
const LUCKY_CHANCE = 0.1;
/** Ordini necessari per riempire la barra "Share della Puntata" */
export const SHARE_GOAL = 6;
export const BUSTA_ENERGY = 10;
export const BUSTA_COINS = 35;
export const FLASH_ENERGY = 2;
/** Merge consecutivi da cui la combo viene annunciata e premiata */
export const COMBO_MIN = 3;
/** Archivio: posti gratuiti, e prezzo di ognuno dei successivi */
export const FREE_SLOTS = 2;
export const SLOT_COSTS = [80, 150, 260, 420, 650, 950, 1350, 1850];
export const MAX_SLOTS = FREE_SLOTS + SLOT_COSTS.length;
/** Prezzo del prossimo posto in Archivio, undefined se sono già tutti sbloccati */
export const slotCost = (slots: number): number | undefined => SLOT_COSTS[slots - FREE_SLOTS];
const comboCoins = (count: number) => (count < COMBO_MIN ? 0 : count < 5 ? 2 : 3);

export const xpNeeded = (level: number) => 50 + 35 * (level - 1);
/** Energia mediamente necessaria per ottenere un oggetto */
const effort = (level: number) => 2 ** (level - 1);

/** Ricariche a monete già comprate oggi: a mezzanotte locale si riparte da zero */
export const refillsToday = (s: Pick<GameState, 'refillDay' | 'refillCount'>, now: number): number =>
  s.refillDay === localDay(now) ? s.refillCount : 0;
export const refillCost = (s: Pick<GameState, 'refillDay' | 'refillCount'>, now: number): number =>
  REFILL_COSTS[Math.min(refillsToday(s, now), REFILL_COSTS.length - 1)];

/* ---------- Surriscaldamento dei generatori ---------- */

/** Riposo più lungo possibile: un readyAt oltre questo limite dipende da un orologio spostato */
export const MAX_REST_MS = 75_000;
/** Tocchi disponibili e durata del riposo. Nel primo capitolo la moka è più generosa. */
export function genLimits(chain: ChainId, chapter: number): { taps: number; rest: number } {
  if (chain !== 'caffe') return { taps: 16, rest: MAX_REST_MS };
  return chapter === 0 ? { taps: 20, rest: 45_000 } : { taps: 18, rest: MAX_REST_MS };
}
/** Serbatoio attuale di un generatore: pieno se non è mai stato usato o se ha finito di riposare */
export function tankOf(s: Pick<GameState, 'genState' | 'chapter'>, chain: ChainId, now: number): GenTank {
  const { taps } = genLimits(chain, s.chapter);
  const saved = s.genState[chain];
  if (!saved || (saved.readyAt ? saved.readyAt <= now : saved.taps < 1)) return { taps, readyAt: 0 };
  return { taps: Math.min(saved.taps, taps), readyAt: saved.readyAt };
}

type Rng = () => number;
const pick = <T,>(list: readonly T[], rng: Rng): T => list[Math.floor(rng() * list.length)];

/* ---------- Stato iniziale ---------- */

// Codici: catena + livello, "*" = generatore, "#" davanti = cella impolverata.
// 18 celle impolverate lungo i bordi e 24 libere. Solo caffè: gli altri generatori arrivano con la storia.
const START = [
  '#c3', '#c1', '#c2', '#c1', '#c1', '#c2',
  '#c1', '', '', '', '', '#c1',
  '#c2', '', '', '', '', '',
  '', 'c1', 'c*', 'c1', '', '',
  '', '', '', '', '', '#c1',
  '#c1', '', '', '', '', '#c2',
  '#c2', '#c1', '#c1', '#c2', '#c1', '#c3',
];
const CODE: Record<string, ChainId> = { c: 'caffe', f: 'fascicoli', t: 'centralino', v: 'tv' };

export function newGame(now: number): GameState {
  let id = 1;
  const board: Cell[] = START.map((raw) => {
    if (!raw) return null;
    const sealed = raw.startsWith('#');
    const code = sealed ? raw.slice(1) : raw;
    const gen = code[1] === '*';
    const piece: Piece = { id: id++, kind: gen ? 'gen' : 'item', chain: CODE[code[0]], level: gen ? 0 : Number(code[1]) };
    if (sealed) piece.sealed = true;
    return piece;
  });
  const orders: Order[] = [
    makeOrder(id++, 'paola', [{ chain: 'caffe', level: 2 }]),
    makeOrder(id++, 'marco', [{ chain: 'caffe', level: 3 }]),
    makeOrder(id++, 'federica', [{ chain: 'caffe', level: 2 }]),
  ];
  return {
    version: 1, economy: 2, board, unlockedChains: ['caffe'], orders, nextId: id,
    energy: MAX_ENERGY, energyTs: now, chests: 1, coins: 20, stars: 0, xp: 0, level: 1, ordersDone: 0,
    studio: { scrivania: 0, schermo: 0, bacheca: 0, centralino: 0, luci: 0, caffe: 0, satellite: 0 },
    piazza: { inviato: 0, telecamera: 0, fari: 0, furgone: 0, bar: 0, edicola: 0, balconi: 0 }, piazzaSeen: false, scenario: 'studio',
    chapter: 0, specials: 0, postponed: -1, crateTick: 0, cratesSeen: false, share: 0,
    archive: [], archiveSlots: FREE_SLOTS, genState: {}, refillDay: '', refillCount: 0, style: { intuito: 0, ironia: 0 }, sound: true, onboarded: false, introSeen: false,
  };
}

/* ---------- Ordini ---------- */

/** Stelle Indizio di un ordine: solo quelli importanti, con almeno un pezzo di livello alto */
const orderStars = (top: number) => (top >= 7 ? 2 : top >= 5 ? 1 : 0);

/** Monete ed esperienza seguono la fatica, che raddoppia a ogni livello */
export function orderRewards(wants: Want[]): Pick<Order, 'coins' | 'stars' | 'xp'> {
  const total = wants.reduce((sum, w) => sum + effort(w.level), 0);
  return {
    coins: Math.round(total * 2 + 6),
    stars: orderStars(Math.max(...wants.map((w) => w.level))),
    xp: Math.round(3 + total),
  };
}
const makeOrder = (id: number, who: Order['who'], wants: Want[]): Order => ({ id, who, wants, ...orderRewards(wants) });

/** Livelli [min, max] richiesti dopo un certo numero di capitoli completati */
export function orderRange(chapter: number): [number, number] {
  if (chapter < 1) return [2, 3];
  if (chapter < 2) return [2, 4];
  if (chapter < 4) return [3, 5];
  if (chapter < 6) return [4, 7];
  return [5, MAX_LEVEL];
}

type Chains = Pick<GameState, 'board' | 'unlockedChains'>;
/** Catene utilizzabili adesso: sbloccate e con il generatore libero sulla plancia */
export const openChains = ({ board, unlockedChains }: Chains): ChainId[] =>
  unlockedChains.filter((c) => board.some((p) => p?.kind === 'gen' && p.chain === c && !p.sealed));

/** Livelli [min, max] di ogni oggetto richiesto: la complessità cresce con i capitoli completati. */
function orderPlan(s: GameState, rng: Rng): [number, number][] {
  const range = orderRange(s.chapter);
  // Il secondo oggetto resta nella parte bassa della fascia: la fatica raddoppia a ogni livello
  return s.chapter >= 2 && rng() < 0.5 ? [range, [range[0], range[0] + 1]] : [range];
}

function randomOrder(s: GameState, others: Order[], id: number, rng: Rng): Order {
  const chains = openChains(s);
  const asked = others.flatMap((o) => o.wants);
  const taken = new Set(asked.map(wantKey));
  // Una catena che nessuno sta chiedendo (es. appena sbloccata) ha la precedenza metà delle volte
  const idle = chains.filter((c) => !asked.some((w) => w.chain === c));
  const wants: Want[] = [];
  for (const [min, max] of orderPlan(s, rng)) {
    // Il secondo oggetto viene da un'altra catena: servono due filiere aperte insieme
    const pool = chains.filter((c) => !wants.some((w) => w.chain === c));
    if (!pool.length) break;
    const fresh = pool.filter((c) => idle.includes(c));
    let want: Want;
    let tries = 0;
    do {
      const from = fresh.length && rng() < 0.5 ? fresh : pool;
      want = { chain: pick(from, rng), level: min + Math.floor(rng() ** 1.6 * (max - min + 1)) };
    } while (taken.has(wantKey(want)) && ++tries < 30);
    wants.push(want);
  }
  const free = CHAR_IDS.filter((c) => !others.some((o) => o.who === c));
  return makeOrder(id, pick(free, rng), wants);
}

/** Sostituisce gli ordini che chiedono catene non disponibili (salvataggi importati o modificati a mano). */
export function repairOrders(s: GameState, rng: Rng = Math.random): GameState {
  const open = openChains(s);
  const valid = (o: Order) => o.wants.every((w) => open.includes(w.chain));
  if (s.orders.every(valid)) return s;
  const next = { ...s, orders: [...s.orders] };
  next.orders.forEach((o, i) => {
    if (!valid(o)) next.orders[i] = randomOrder(next, next.orders.filter((_, j) => j !== i), next.nextId++, rng);
  });
  return next;
}

export const wantKey = (w: { chain: ChainId; level: number }) => `${w.chain}:${w.level}`;

/** Per ogni richiesta, l'indice della cella che la soddisfa (o -1). */
export function matchOrder(board: Cell[], order: Order): number[] {
  const used = new Set<number>();
  return order.wants.map((w) => {
    const i = board.findIndex((p, idx) => p !== null && p.kind === 'item' && !p.sealed && !used.has(idx) && wantKey(p) === wantKey(w));
    if (i >= 0) used.add(i);
    return i;
  });
}

/* ---------- Griglia ---------- */

export type DropKind = 'merge' | 'move' | 'none';

export function dropKind(board: Cell[], from: number, to: number): DropKind {
  const a = board[from];
  if (from === to || !a || a.sealed) return 'none';
  const b = board[to];
  if (!b) return 'move';
  if (b.sealed) return 'none';
  if (canMerge(a, b)) return 'merge';
  return 'move';
}

export const canMerge = (a: Piece, b: Piece) =>
  a.id !== b.id && a.kind === 'item' && b.kind === 'item' && !a.sealed && !b.sealed &&
  a.chain === b.chain && a.level === b.level && a.level < MAX_LEVEL;

function neighbours(i: number): number[] {
  const x = i % COLS;
  const out: number[] = [];
  if (x > 0) out.push(i - 1);
  if (x < COLS - 1) out.push(i + 1);
  if (i >= COLS) out.push(i - COLS);
  if (i + COLS < SIZE) out.push(i + COLS);
  return out;
}

/** Coppia fondibile più vicina, lasciando per ultimi gli oggetti già richiesti da un ordine. */
export function findPair(board: Cell[], wanted: ReadonlySet<string>): [number, number] | null {
  let best: [number, number] | null = null;
  let bestScore = Infinity;
  for (let i = 0; i < SIZE; i++) {
    const a = board[i];
    if (!a) continue;
    for (let j = i + 1; j < SIZE; j++) {
      const b = board[j];
      if (!b || !canMerge(a, b)) continue;
      const score = distance(i, j) + (wanted.has(wantKey(a)) ? 100 : 0);
      if (score < bestScore) { bestScore = score; best = [i, j]; }
    }
  }
  return best;
}

/** Distanza al quadrato tra due celle */
export const distance = (a: number, b: number) =>
  (a % COLS - b % COLS) ** 2 + (Math.floor(a / COLS) - Math.floor(b / COLS)) ** 2;

export function nearestEmpty(board: Cell[], from: number): number {
  let best = -1;
  let bestD = Infinity;
  board.forEach((cell, i) => {
    if (cell) return;
    const d = distance(i, from);
    if (d < bestD) { bestD = d; best = i; }
  });
  return best;
}

/** Cella in cui far atterrare un nuovo generatore. Mai sopra un altro generatore. */
export function generatorCell(board: Cell[], orders: Order[]): number {
  const home = board.findIndex((p) => p?.kind === 'gen');
  const empty = nearestEmpty(board, home < 0 ? Math.floor(SIZE / 2) : home);
  if (empty >= 0) return empty;
  // Plancia piena: prima le celle sigillate, poi i pezzi non richiesti; a parità, il livello più basso
  const wanted = new Set(orders.flatMap((o) => o.wants.map(wantKey)));
  const cost = (p: Piece) => p.level + (p.sealed ? 0 : wanted.has(wantKey(p)) ? 200 : 100);
  let best = -1;
  board.forEach((p, i) => {
    if (p?.kind === 'item' && (best < 0 || cost(p) < cost(board[best] as Piece))) best = i;
  });
  return best;
}

/* ---------- Faldoni d'Archivio ---------- */

/** Capitoli completati da cui iniziano ad arrivare */
const CRATES_FROM = 3;
/** Celle vuote necessarie per un arrivo, e quante ne restano sempre dopo */
export const CRATE_MIN_EMPTY = 8;
export const CRATE_KEEP_EMPTY = 7;
/** Faldoni ancora chiusi oltre i quali non ne arrivano altri */
const CRATE_MAX = 4;
const crateEvery = (chapter: number) => (chapter < 6 ? 5 : 4);
const crateCount = (chapter: number, rng: Rng) => (chapter < 5 ? 1 : chapter < CHAPTERS.length ? (rng() < 0.5 ? 1 : 2) : 2);

/* ---------- Riduttore ---------- */

export interface Result {
  state: GameState;
  events: GameEvent[];
}

export function apply(prev: GameState, action: Action, now: number, rng: Rng = Math.random): Result {
  const events: GameEvent[] = [];
  const same: Result = { state: prev, events };

  // Copia di lavoro: board/orders vengono clonati solo quando servono
  const s: GameState = { ...prev };
  const done = (): Result => ({ state: s, events });

  const unseal = (i: number) => {
    const p = s.board[i];
    if (!p?.sealed) return;
    const open: Piece = { id: p.id, kind: p.kind, chain: p.chain, level: p.level };
    s.board[i] = open;
    events.push({ t: 'unseal', index: i, piece: open, crate: p.crate === true });
  };
  /** Rende disponibile una catena. Restituisce true se sulla plancia compare un generatore nuovo. */
  const unlockChain = (chain: ChainId): boolean => {
    if (!s.unlockedChains.includes(chain)) s.unlockedChains = [...s.unlockedChains, chain];
    const at = s.board.findIndex((p) => p?.kind === 'gen' && p.chain === chain);
    if (at >= 0) {
      // Partite iniziate con le vecchie regole: il generatore c'è già, al massimo è sotto la polvere
      if (!s.board[at]?.sealed) return false;
      unseal(at);
      return true;
    }
    const index = generatorCell(s.board, s.orders);
    s.board[index] = { id: s.nextId++, kind: 'gen', chain, level: 0 };
    events.push({ t: 'generator', index, chain });
    return true;
  };
  /** Pezzo in omaggio di livello 1-2, se possibile di una catena richiesta da un ordine */
  const usefulPiece = (): Piece => {
    const open = openChains(s);
    const useful = s.orders.flatMap((o) => o.wants.map((w) => w.chain)).filter((c) => open.includes(c));
    return { id: s.nextId++, kind: 'item', chain: pick(useful.length ? useful : open, rng), level: rng() < 0.5 ? 1 : 2 };
  };
  /** Fa arrivare i Faldoni solo se resta spazio per giocare; se non c'è, si riprova alla consegna successiva. */
  const dropCrates = () => {
    const empty = s.board.flatMap((p, i) => (p ? [] : [i]));
    const closed = s.board.filter((p) => p?.crate).length;
    const count = Math.min(crateCount(s.chapter, rng), empty.length - CRATE_KEEP_EMPTY, CRATE_MAX - closed);
    if (empty.length < CRATE_MIN_EMPTY || count < 1) return;
    s.board = [...s.board];
    const cells = Array.from({ length: count }, () => empty.splice(Math.floor(rng() * empty.length), 1)[0]);
    cells.forEach((i) => { s.board[i] = { ...usefulPiece(), sealed: true, crate: true }; });
    events.push({ t: 'crates', cells, first: !s.cratesSeen });
    s.cratesSeen = true;
    s.crateTick = 0;
  };
  const addEnergy = (n: number) => {
    s.energy += n;
    events.push({ t: 'energy', amount: n });
  };
  const addXp = (n: number) => {
    s.xp += n;
    while (s.xp >= xpNeeded(s.level)) {
      s.xp -= xpNeeded(s.level);
      s.level += 1;
      s.chests += 1;
      const coins = 10 + s.level * 5;
      s.coins += coins;
      events.push({ t: 'levelup', level: s.level, coins });
    }
  };
  const addStyle = (picks: Style[]) => {
    s.style = { ...s.style };
    picks.forEach((p) => { s.style[p] += 1; });
  };

  switch (action.type) {
    case 'tick': {
      let changed = false;
      CHAIN_IDS.forEach((chain) => {
        const tank = s.genState[chain];
        if (!tank?.readyAt) return;
        const { [chain]: _, ...rest } = s.genState;
        if (tank.readyAt <= now) {
          s.genState = rest;
          events.push({ t: 'rested', index: s.board.findIndex((p) => p?.kind === 'gen' && p.chain === chain) });
        } else if (tank.readyAt > now + MAX_REST_MS) {
          // Orologio spostato all'indietro: il riposo non dura mai più del previsto
          s.genState = { ...rest, [chain]: { ...tank, readyAt: now + genLimits(chain, s.chapter).rest } };
        } else return;
        changed = true;
      });
      // Mezzanotte passata: il prezzo della ricarica riparte dal primo
      if (s.refillDay && s.refillDay !== localDay(now)) {
        s.refillDay = '';
        s.refillCount = 0;
        changed = true;
      }
      if (s.energy < MAX_ENERGY) {
        const gained = Math.floor((now - s.energyTs) / ENERGY_MS);
        if (now < s.energyTs) {
          // Orologio spostato all'indietro: riparte da adesso
          s.energyTs = now;
          changed = true;
        } else if (gained > 0) {
          s.energy = Math.min(MAX_ENERGY, s.energy + gained);
          s.energyTs += gained * ENERGY_MS;
          changed = true;
        }
      }
      return changed ? done() : same;
    }

    case 'drop': {
      const { from, to } = action;
      const kind = dropKind(s.board, from, to);
      if (kind === 'none') return same;
      s.board = [...s.board];
      const a = s.board[from] as Piece;
      if (kind === 'move') {
        s.board[from] = s.board[to];
        s.board[to] = a;
        events.push({ t: 'move', from, to, glide: action.glide ?? false, swapped: s.board[from] !== null });
        return done();
      }
      const merged: Piece = { id: s.nextId++, kind: 'item', chain: a.chain, level: a.level + 1 };
      s.board[from] = null;
      s.board[to] = merged;
      events.push({ t: 'merge', index: to, id: merged.id, level: merged.level, chain: merged.chain });
      const bonus = comboCoins(action.combo ?? 1);
      if (bonus) {
        s.coins += bonus;
        events.push({ t: 'combo', index: to, count: action.combo ?? 1, coins: bonus });
      }
      neighbours(to).forEach(unseal);
      return done();
    }

    case 'generate': {
      const gen = s.board[action.index];
      if (gen?.kind !== 'gen' || gen.sealed) return same;
      const { chain } = gen;
      const tank = tankOf(s, chain, now);
      if (tank.readyAt) { events.push({ t: 'resting', chain, ms: tank.readyAt - now, started: false }); return same; }
      const to = nearestEmpty(s.board, action.index);
      if (to < 0) { events.push({ t: 'full' }); return same; }
      if (s.energy < 1) { events.push({ t: 'noenergy' }); return same; }
      if (s.energy >= MAX_ENERGY && s.energy - 1 < MAX_ENERGY) s.energyTs = now;
      s.energy -= 1;
      const level = rng() < LUCKY_CHANCE ? 2 : 1;
      s.board = [...s.board];
      s.board[to] = { id: s.nextId++, kind: 'item', chain, level };
      events.push({ t: 'spawn', from: action.index, to, level });
      const taps = tank.taps - 1;
      const { rest } = genLimits(chain, s.chapter);
      s.genState = { ...s.genState, [chain]: { taps, readyAt: taps > 0 ? 0 : now + rest } };
      if (taps < 1) events.push({ t: 'resting', chain, ms: rest, started: true });
      return done();
    }

    case 'sell': {
      const p = s.board[action.index];
      if (!p || p.kind !== 'item' || p.sealed || p.level < 2) return same;
      s.board = [...s.board];
      s.board[action.index] = null;
      s.coins += SELL_VALUE[p.level];
      events.push({ t: 'sell', coins: SELL_VALUE[p.level] });
      return done();
    }

    case 'deliver': {
      const at = s.orders.findIndex((o) => o.id === action.orderId);
      if (at < 0) return same;
      const order = s.orders[at];
      const cells = matchOrder(s.board, order);
      if (cells.includes(-1)) return same;
      s.board = [...s.board];
      cells.forEach((i) => { s.board[i] = null; });
      s.coins += order.coins;
      s.stars += order.stars;
      s.ordersDone += 1;
      s.share += 1;
      events.push({ t: 'order', who: order.who }, { t: 'reward', coins: order.coins, stars: order.stars });
      // Ogni consegna spolvera una cella, partendo dai generatori ancora coperti delle vecchie partite.
      // I Faldoni no: si aprono solo con un merge accanto.
      const covered = s.board.findIndex((p) => p?.sealed && p.kind === 'gen');
      const dusty = covered >= 0 ? covered : s.board.findIndex((p) => p?.sealed && !p.crate);
      if (dusty >= 0) unseal(dusty);
      addXp(order.xp);
      const others = s.orders.filter((_, i) => i !== at);
      s.orders = [...s.orders];
      s.orders[at] = randomOrder(s, others, s.nextId++, rng);
      if (s.chapter >= CRATES_FROM) {
        s.crateTick += 1;
        if (s.crateTick >= crateEvery(s.chapter)) dropCrates();
      }
      return done();
    }

    case 'claimShare': {
      if (s.share < SHARE_GOAL) return same;
      s.share -= SHARE_GOAL;
      s.energy += BUSTA_ENERGY;
      s.coins += BUSTA_COINS;
      events.push({ t: 'busta', energy: BUSTA_ENERGY, coins: BUSTA_COINS });
      return done();
    }

    case 'flash': {
      // Metà delle volte energia, altrimenti un oggetto utile: se possibile di una catena richiesta
      if (s.board[action.index] !== null || rng() < 0.5) {
        s.energy += FLASH_ENERGY;
        events.push({ t: 'flash', index: action.index, energy: FLASH_ENERGY, piece: null });
        return done();
      }
      const piece = usefulPiece();
      s.board = [...s.board];
      s.board[action.index] = piece;
      events.push({ t: 'flash', index: action.index, energy: 0, piece });
      return done();
    }

    case 'buyEnergy': {
      const cost = refillCost(s, now);
      if (s.coins < cost) { events.push({ t: 'nocoins' }); return same; }
      s.coins -= cost;
      s.refillCount = refillsToday(s, now) + 1;
      s.refillDay = localDay(now);
      addEnergy(REFILL_AMOUNT);
      return done();
    }

    case 'openChest': {
      if (s.chests < 1) return same;
      s.chests -= 1;
      addEnergy(CHEST_ENERGY);
      return done();
    }

    case 'archive': {
      const p = s.board[action.index];
      if (p?.kind !== 'item' || p.sealed) return same;
      if (s.archive.length >= s.archiveSlots) {
        events.push({ t: 'archiveFull', maxed: s.archiveSlots >= MAX_SLOTS });
        return same;
      }
      s.board = [...s.board];
      s.board[action.index] = null;
      s.archive = [...s.archive, p];
      events.push({ t: 'archived', piece: p, used: s.archive.length, slots: s.archiveSlots });
      return done();
    }

    case 'unarchive': {
      const piece = s.archive.find((p) => p.id === action.id);
      if (!piece) return same;
      const index = nearestEmpty(s.board, Math.floor(SIZE / 2));
      if (index < 0) { events.push({ t: 'full' }); return same; }
      s.archive = s.archive.filter((p) => p !== piece);
      s.board = [...s.board];
      s.board[index] = piece;
      events.push({ t: 'unarchived', index, piece });
      return done();
    }

    case 'buySlot': {
      const cost = slotCost(s.archiveSlots);
      if (cost === undefined) return same;
      if (s.coins < cost) { events.push({ t: 'nocoins' }); return same; }
      s.coins -= cost;
      s.archiveSlots += 1;
      events.push({ t: 'slot', slots: s.archiveSlots });
      return done();
    }

    case 'upgrade': {
      const { scenario, id } = action;
      const { items, stars, xp } = SCENARIOS[scenario];
      const stage = stageOf(s, scenario, id);
      const next = items.find((i) => i.id === id)?.stages[stage];
      if (!next || !isUnlocked(s, scenario)) return same;
      if (s.coins < next.cost) { events.push({ t: 'nocoins' }); return same; }
      s.coins -= next.cost;
      s.stars += stars[stage];
      if (scenario === 'studio') s.studio = { ...s.studio, [id]: stage + 1 };
      else s.piazza = { ...s.piazza, [id]: stage + 1 };
      events.push({ t: 'upgrade', scenario, id, stage: stage + 1 }, { t: 'reward', coins: 0, stars: stars[stage] });
      addXp(xp[stage]);
      return done();
    }

    case 'scenario':
      if (s.scenario === action.id || !isUnlocked(s, action.id)) return same;
      s.scenario = action.id;
      return done();

    case 'piazzaSeen':
      if (s.piazzaSeen || !isUnlocked(s, 'piazza')) return same;
      s.piazzaSeen = true;
      events.push({ t: 'newScenario' });
      return done();

    case 'chapter': {
      const ch = CHAPTERS[action.index];
      if (!ch || action.index !== s.chapter || s.stars < ch.cost) return same;
      s.chapter += 1;
      s.coins += ch.reward.coins;
      s.chests += ch.reward.chests;
      s.board = [...s.board];
      addStyle(action.picks);
      events.push({ t: 'story' }, { t: 'reward', coins: ch.reward.coins, stars: 0 });
      const arrived = ch.reward.unlock !== undefined && unlockChain(ch.reward.unlock);
      if (s.chapter >= CRATES_FROM) {
        // Il generatore nuovo si prende la scena da solo: i Faldoni arrivano alla prossima consegna
        if (arrived) s.crateTick = crateEvery(s.chapter);
        else dropCrates();
      }
      addXp(30 + action.index * 10);
      return done();
    }

    case 'special': {
      const cost = specialCost(s.specials);
      if (s.chapter < CHAPTERS.length || action.index !== s.specials || s.stars < cost) return same;
      const reward = specialReward(s.specials);
      s.specials += 1;
      s.coins += reward.coins;
      s.chests += reward.chests;
      addStyle(action.picks);
      events.push({ t: 'story' }, { t: 'reward', coins: reward.coins, stars: 0 });
      dropCrates();
      addXp(60);
      return done();
    }

    case 'postpone':
      s.postponed = storyStep(s);
      return done();

    case 'sound':
      s.sound = action.on;
      return done();
    case 'onboarded':
      s.onboarded = true;
      return done();
    case 'introSeen':
      s.introSeen = true;
      return done();
    case 'replace':
      return { state: action.state, events };
  }
}
