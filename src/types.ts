export type ChainId = 'caffe' | 'fascicoli' | 'centralino' | 'tv';
export type CharId = 'federica' | 'marco' | 'paola' | 'beppe' | 'gino';
export type Mood = 'neutral' | 'happy' | 'surprised' | 'suspicious';
export type Style = 'intuito' | 'ironia';
export type StudioId = 'scrivania' | 'schermo' | 'bacheca' | 'centralino' | 'luci' | 'caffe' | 'satellite';
export type PiazzaId = 'inviato' | 'telecamera' | 'fari' | 'furgone' | 'bar' | 'edicola' | 'balconi';
export type ScenarioId = 'studio' | 'piazza';
export type UpgradeId = StudioId | PiazzaId;
export type TabId = 'redazione' | 'studio' | 'indagine';

export interface Piece {
  id: number;
  kind: 'item' | 'gen';
  chain: ChainId;
  /** 1..6 per gli oggetti, 0 per i generatori */
  level: number;
  /** Cella impolverata: si libera con un merge adiacente o una consegna */
  sealed?: boolean;
  /** Faldone d'Archivio: cella sigillata arrivata a partita in corso, si apre solo con un merge adiacente */
  crate?: boolean;
}

export type Cell = Piece | null;

export interface Want {
  chain: ChainId;
  level: number;
}

export interface Order {
  id: number;
  who: CharId;
  wants: Want[];
  coins: number;
  stars: number;
  xp: number;
}

export interface GameState {
  version: 1;
  board: Cell[];
  /** Catene sbloccate con la storia: il loro generatore è sulla plancia */
  unlockedChains: ChainId[];
  orders: Order[];
  nextId: number;
  energy: number;
  /** Timestamp da cui conteggiare la prossima ricarica */
  energyTs: number;
  chests: number;
  coins: number;
  stars: number;
  xp: number;
  level: number;
  ordersDone: number;
  studio: Record<StudioId, number>;
  /** Stadi dello scenario 2, "Collegamento in Piazza di Sera" */
  piazza: Record<PiazzaId, number>;
  /** Lo sblocco di Piazza di Sera è già stato festeggiato */
  piazzaSeen: boolean;
  /** Scenario mostrato nella scheda Studio TV */
  scenario: ScenarioId;
  /** Numero di capitoli completati (0..7) */
  chapter: number;
  specials: number;
  /** Tappa della storia (capitoli + speciali) di cui si è rimandato l'intramezzo, -1 se nessuna */
  postponed: number;
  /** Consegne dall'ultimo arrivo di Faldoni d'Archivio */
  crateTick: number;
  /** I Faldoni sono già stati spiegati */
  cratesSeen: boolean;
  /** Ordini consegnati nel ciclo della barra "Share della Puntata" */
  share: number;
  style: Record<Style, number>;
  sound: boolean;
  onboarded: boolean;
}

export type Action =
  | { type: 'tick' }
  /** glide: spostamento a tocco, il pezzo scivola dalla vecchia cella. combo: merge consecutivi, incluso questo */
  | { type: 'drop'; from: number; to: number; glide?: boolean; combo?: number }
  | { type: 'generate'; index: number }
  | { type: 'sell'; index: number }
  | { type: 'deliver'; orderId: number }
  | { type: 'claimShare' }
  | { type: 'flash'; index: number }
  | { type: 'buyEnergy' }
  | { type: 'openChest' }
  | { type: 'upgrade'; scenario: ScenarioId; id: UpgradeId }
  | { type: 'scenario'; id: ScenarioId }
  | { type: 'piazzaSeen' }
  | { type: 'chapter'; index: number; picks: Style[] }
  | { type: 'special'; index: number; picks: Style[] }
  | { type: 'postpone' }
  | { type: 'sound'; on: boolean }
  | { type: 'onboarded' }
  | { type: 'replace'; state: GameState };

export type GameEvent =
  | { t: 'merge'; index: number; id: number; level: number; chain: ChainId }
  | { t: 'combo'; index: number; count: number; coins: number }
  | { t: 'move'; from: number; to: number; glide: boolean; swapped: boolean }
  | { t: 'flash'; index: number; energy: number; piece: Piece | null }
  | { t: 'busta'; energy: number; coins: number }
  | { t: 'spawn'; from: number; to: number; level: number }
  | { t: 'unseal'; index: number; piece: Piece; crate: boolean }
  /** Un generatore nuovo è atterrato sulla plancia */
  | { t: 'generator'; index: number; chain: ChainId }
  | { t: 'crates'; cells: number[]; first: boolean }
  | { t: 'reward'; coins: number; stars: number }
  | { t: 'sell'; coins: number }
  | { t: 'order'; who: CharId }
  | { t: 'levelup'; level: number; coins: number }
  | { t: 'upgrade'; scenario: ScenarioId; id: UpgradeId; stage: number }
  | { t: 'newScenario' }
  | { t: 'story' }
  | { t: 'energy'; amount: number }
  | { t: 'full' }
  | { t: 'noenergy' }
  | { t: 'nocoins' };
