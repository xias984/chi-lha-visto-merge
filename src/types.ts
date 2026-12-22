export type ChainId = 'caffe' | 'fascicoli' | 'centralino' | 'tv';
export type CharId = 'federica' | 'marco' | 'paola' | 'beppe' | 'gino';
export type Mood = 'neutral' | 'happy' | 'surprised' | 'suspicious';
export type Style = 'intuito' | 'ironia';
export type StudioId = 'scrivania' | 'schermo' | 'bacheca' | 'centralino' | 'luci' | 'caffe' | 'satellite';
export type PiazzaId = 'inviato' | 'telecamera' | 'fari' | 'furgone' | 'bar' | 'edicola' | 'balconi';
export type ScenarioId = 'studio' | 'piazza';
export type UpgradeId = StudioId | PiazzaId;
/** Aiuti dalla Regia: Aprifaldone, Pausa Tecnica, Soffiata Esclusiva */
export type BoosterId = 'opener' | 'cooldown' | 'upgrade';
export type TabId = 'redazione' | 'studio' | 'indagine';

export interface Piece {
  id: number;
  kind: 'item' | 'gen';
  chain: ChainId;
  /** 1..8 per gli oggetti, 0 per i generatori */
  level: number;
  /** Cella impolverata: si libera con un merge adiacente o una consegna */
  sealed?: boolean;
  /** Faldone d'Archivio: cella sigillata arrivata a partita in corso, si apre solo con un merge adiacente */
  crate?: boolean;
  /** Cassa Blindata della Regia: merge adiacenti che mancano per aprirla (2 intatta, 1 incrinata). È sempre anche sealed */
  armored?: number;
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

/** Serbatoio di un generatore: finiti i tocchi, riposa fino a readyAt */
export interface GenTank {
  taps: number;
  /** Timestamp in ms della fine del riposo, 0 se è in funzione */
  readyAt: number;
}

export interface GameState {
  version: 1;
  /** Regole economiche del salvataggio. Dalla 2 le Stelle Indizio sono un totale che non si spende */
  economy: 2;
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
  /** Stelle Indizio raccolte in tutto: aprono i capitoli a soglia, senza essere spese */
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
  /** Oggetti messi da parte in Archivio, e posti sbloccati */
  archive: Piece[];
  archiveSlots: number;
  /** Generatori già usati: chi manca ha il serbatoio pieno */
  genState: Partial<Record<ChainId, GenTank>>;
  /** Giorno locale (YYYY-MM-DD) dell'ultima ricarica a monete, e quante ne sono state comprate quel giorno */
  refillDay: string;
  refillCount: number;
  style: Record<Style, number>;
  /** Tutto l’audio: da spento è muta anche la musica del puzzle */
  sound: boolean;
  /** Musica di sottofondo del puzzle */
  bgm: boolean;
  onboarded: boolean;
  /** La sigla d’apertura è già andata in onda */
  introSeen: boolean;
  /** La sigla di chiusura dell’Indagine 1 è già andata in onda */
  finaleSeen: boolean;
  /** Aiuti dalla Regia disponibili */
  boosters: Record<BoosterId, number>;
  /** Ordini consegnati dall’ultimo aiuto periodico */
  boosterTick: number;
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
  | { type: 'archive'; index: number }
  /** Riporta sulla plancia l'oggetto archiviato con questo id */
  | { type: 'unarchive'; id: number }
  | { type: 'buySlot' }
  | { type: 'upgrade'; scenario: ScenarioId; id: UpgradeId }
  | { type: 'scenario'; id: ScenarioId }
  | { type: 'piazzaSeen' }
  | { type: 'chapter'; index: number; picks: Style[] }
  | { type: 'special'; index: number; picks: Style[] }
  | { type: 'postpone' }
  | { type: 'sound'; on: boolean }
  | { type: 'bgm'; on: boolean }
  | { type: 'onboarded' }
  | { type: 'introSeen' }
  | { type: 'finaleSeen' }
  /** index: cella bersaglio, non serve per la Pausa Tecnica */
  | { type: 'useBooster'; kind: BoosterId; index?: number }
  | { type: 'replace'; state: GameState };

export type GameEvent =
  | { t: 'merge'; index: number; id: number; level: number; chain: ChainId }
  | { t: 'combo'; index: number; count: number; coins: number }
  | { t: 'move'; from: number; to: number; glide: boolean; swapped: boolean }
  | { t: 'flash'; index: number; energy: number; piece: Piece | null }
  | { t: 'busta'; energy: number; coins: number }
  | { t: 'spawn'; from: number; to: number; level: number }
  | { t: 'unseal'; index: number; piece: Piece; crate: boolean; armored: boolean }
  /** Una Cassa Blindata ha ceduto a metà: le manca un merge */
  | { t: 'crack'; index: number }
  /** Plancia rinnovata a fine puntata. cells: ostacoli, coins: rimborso, archived: pezzi finiti in Archivio */
  | { t: 'boardReset'; cells: number[]; coins: number; archived: number; news: 'crates' | 'armored' | null }
  | { t: 'boosterGain'; kind: BoosterId }
  /** cells: celle su cui l’aiuto ha avuto effetto */
  | { t: 'boosterUsed'; kind: BoosterId; cells: number[]; energy: number; piece: Piece | null }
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
  /** Il generatore riposa ancora per ms: started se si è appena surriscaldato */
  | { t: 'resting'; chain: ChainId; ms: number; started: boolean }
  | { t: 'rested'; index: number }
  | { t: 'archived'; piece: Piece; used: number; slots: number }
  | { t: 'unarchived'; index: number; piece: Piece }
  | { t: 'archiveFull'; maxed: boolean }
  | { t: 'slot'; slots: number }
  | { t: 'full' }
  | { t: 'noenergy' }
  | { t: 'nocoins' };
