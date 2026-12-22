import type { Action, Cell, ChainId, GameEvent, GameState, Order, Piece, Style, Want } from '../types';
import { MAX_LEVEL, SELL_VALUE, CHAIN_IDS } from '../data/items';
import { CHAR_IDS } from '../data/characters';
import { isUnlocked, SCENARIOS, stageOf } from '../data/scenarios';
import { CHAPTERS, specialCost, specialReward } from '../data/story';

export const COLS = 6;
export const ROWS = 7;
export const SIZE = COLS * ROWS;
export const MAX_ENERGY = 100;
export const ENERGY_MS = 30_000;
export const REFILL_COST = 25;
export const REFILL_AMOUNT = 50;
export const CHEST_ENERGY = 40;
const LUCKY_CHANCE = 0.1;
/** Ordini necessari per riempire la barra "Share della Puntata" */
export const SHARE_GOAL = 4;
export const BUSTA_ENERGY = 10;
export const BUSTA_COINS = 25;
export const FLASH_ENERGY = 2;
/** Merge consecutivi da cui la combo viene annunciata e premiata */
export const COMBO_MIN = 3;
const comboCoins = (count: number) => (count < COMBO_MIN ? 0 : count < 5 ? 2 : 3);

export const xpNeeded = (level: number) => 50 + 35 * (level - 1);
/** Energia mediamente necessaria per ottenere un oggetto */
const effort = (level: number) => 2 ** (level - 1);

type Rng = () => number;
const pick = <T,>(list: readonly T[], rng: Rng): T => list[Math.floor(rng() * list.length)];

/* ---------- Stato iniziale ---------- */

// Codici: catena + livello, "*" = generatore, "#" davanti = cella impolverata
const START = [
  '#f1', '#c2', '#t*', '#t1', '#c1', '#f2',
  '#t1', '', '', '', '', '#v1',
  '', 'c1', 'c*', 'c1', '', '',
  '', 'f1', 'f*', 'f1', 'c2', '',
  '', '', '', '', '', '',
  '#v1', '', '', '', '', '#c3',
  '#f1', '', '', '#v*', '', '#c2',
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
    makeOrder(id++, 'marco', [{ chain: 'fascicoli', level: 2 }]),
    makeOrder(id++, 'federica', [{ chain: 'caffe', level: 3 }]),
  ];
  return {
    version: 1, board, orders, nextId: id,
    energy: MAX_ENERGY, energyTs: now, chests: 1, coins: 20, stars: 0, xp: 0, level: 1, ordersDone: 0,
    studio: { scrivania: 0, schermo: 0, bacheca: 0, centralino: 0, luci: 0, caffe: 0, satellite: 0 },
    piazza: { inviato: 0, telecamera: 0, fari: 0, furgone: 0, bar: 0, edicola: 0, balconi: 0 }, piazzaSeen: false, scenario: 'studio',
    chapter: 0, specials: 0, share: 0, style: { intuito: 0, ironia: 0 }, sound: true, onboarded: false,
  };
}

/* ---------- Ordini ---------- */

function makeOrder(id: number, who: Order['who'], wants: Want[]): Order {
  const total = wants.reduce((sum, w) => sum + effort(w.level), 0);
  return {
    id, who, wants,
    coins: Math.round(total * 1.6 + 5),
    stars: total <= 6 ? 1 : total <= 16 ? 2 : 3,
    xp: Math.round(8 + total * 1.5),
  };
}

function maxOrderLevel(level: number): number {
  if (level <= 2) return 3;
  if (level <= 4) return 4;
  if (level <= 6) return 5;
  return MAX_LEVEL;
}

export const unlockedChains = (board: Cell[]): ChainId[] =>
  CHAIN_IDS.filter((c) => board.some((p) => p?.kind === 'gen' && p.chain === c && !p.sealed));

function randomOrder(s: GameState, others: Order[], id: number, rng: Rng): Order {
  const chains = unlockedChains(s.board);
  const max = maxOrderLevel(s.level);
  const min = Math.max(2, max - 3);
  const taken = new Set(others.flatMap((o) => o.wants.map(wantKey)));
  const count = s.level >= 2 && rng() < 0.45 ? 2 : 1;
  const wants: Want[] = [];
  for (let tries = 0; wants.length < count && tries < 40; tries++) {
    const want: Want = { chain: pick(chains, rng), level: min + Math.floor(rng() ** 1.4 * (max - min + 1)) };
    if (taken.has(wantKey(want)) && tries < 30) continue;
    if (wants.some((w) => wantKey(w) === wantKey(want))) continue;
    wants.push(want);
  }
  const free = CHAR_IDS.filter((c) => !others.some((o) => o.who === c));
  return makeOrder(id, pick(free, rng), wants);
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
    events.push({ t: 'unseal', index: i, piece: open });
  };
  const unlockGen = (chain: ChainId): boolean => {
    const i = s.board.findIndex((p) => p?.kind === 'gen' && p.chain === chain && p.sealed);
    if (i < 0) return false;
    unseal(i);
    return true;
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
      if (s.energy >= MAX_ENERGY) return same;
      // Orologio spostato all'indietro: riparte da adesso
      if (now < s.energyTs) { s.energyTs = now; return done(); }
      const gained = Math.floor((now - s.energyTs) / ENERGY_MS);
      if (gained <= 0) return same;
      s.energy = Math.min(MAX_ENERGY, s.energy + gained);
      s.energyTs += gained * ENERGY_MS;
      return done();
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
      const to = nearestEmpty(s.board, action.index);
      if (to < 0) { events.push({ t: 'full' }); return same; }
      if (s.energy < 1) { events.push({ t: 'noenergy' }); return same; }
      if (s.energy >= MAX_ENERGY && s.energy - 1 < MAX_ENERGY) s.energyTs = now;
      s.energy -= 1;
      const level = rng() < LUCKY_CHANCE ? 2 : 1;
      s.board = [...s.board];
      s.board[to] = { id: s.nextId++, kind: 'item', chain: gen.chain, level };
      events.push({ t: 'spawn', from: action.index, to, level });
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
      // Ogni consegna spolvera una cella; la 2ª e la 4ª liberano i nuovi generatori
      const special = (s.ordersDone >= 2 && unlockGen('centralino')) || (s.ordersDone >= 4 && unlockGen('tv'));
      if (!special) {
        const dusty = s.board.findIndex((p) => p?.sealed && p.kind === 'item');
        if (dusty >= 0) unseal(dusty);
      }
      addXp(order.xp);
      const others = s.orders.filter((_, i) => i !== at);
      s.orders = [...s.orders];
      s.orders[at] = randomOrder(s, others, s.nextId++, rng);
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
      const open = unlockedChains(s.board);
      const useful = s.orders.flatMap((o) => o.wants.map((w) => w.chain)).filter((c) => open.includes(c));
      const piece: Piece = { id: s.nextId++, kind: 'item', chain: pick(useful.length ? useful : open, rng), level: rng() < 0.5 ? 1 : 2 };
      s.board = [...s.board];
      s.board[action.index] = piece;
      events.push({ t: 'flash', index: action.index, energy: 0, piece });
      return done();
    }

    case 'buyEnergy': {
      if (s.coins < REFILL_COST) { events.push({ t: 'nocoins' }); return same; }
      s.coins -= REFILL_COST;
      addEnergy(REFILL_AMOUNT);
      return done();
    }

    case 'openChest': {
      if (s.chests < 1) return same;
      s.chests -= 1;
      addEnergy(CHEST_ENERGY);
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
      s.stars -= ch.cost;
      s.chapter += 1;
      s.coins += ch.reward.coins;
      s.chests += ch.reward.chests;
      s.board = [...s.board];
      addStyle(action.picks);
      events.push({ t: 'story' }, { t: 'reward', coins: ch.reward.coins, stars: 0 });
      if (ch.reward.unlock) unlockGen(ch.reward.unlock);
      addXp(30 + action.index * 10);
      return done();
    }

    case 'special': {
      const cost = specialCost(s.specials);
      if (s.chapter < CHAPTERS.length || action.index !== s.specials || s.stars < cost) return same;
      const reward = specialReward(s.specials);
      s.stars -= cost;
      s.specials += 1;
      s.coins += reward.coins;
      s.chests += reward.chests;
      addStyle(action.picks);
      events.push({ t: 'story' }, { t: 'reward', coins: reward.coins, stars: 0 });
      addXp(60);
      return done();
    }

    case 'sound':
      s.sound = action.on;
      return done();
    case 'onboarded':
      s.onboarded = true;
      return done();
    case 'replace':
      return { state: action.state, events };
  }
}
