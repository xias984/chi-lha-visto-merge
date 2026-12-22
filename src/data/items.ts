import type { CSSProperties } from 'react';
import type { ChainId } from '../types';

export interface ItemInfo {
  name: string;
  desc: string;
}
export interface ChainInfo {
  id: ChainId;
  name: string;
  generator: ItemInfo;
  /** Accento della catena: leggibile sia come testo su chiaro sia sotto testo bianco */
  color: string;
  /** Versione chiarissima, per gli sfondi */
  tint: string;
  /** Versione intermedia, per aure e bagliori */
  glow: string;
  items: ItemInfo[];
}

export const MAX_LEVEL = 6;
export const CHAIN_IDS: ChainId[] = ['caffe', 'fascicoli', 'centralino', 'tv'];

export const CHAINS: Record<ChainId, ChainInfo> = {
  caffe: {
    id: 'caffe',
    name: 'Caffè & Diretta',
    color: '#a84f14', tint: '#ffe9d6', glow: '#ffa45c',
    generator: { name: 'Macchina del Caffè', desc: 'Il vero motore della redazione.' },
    items: [
      { name: 'Cialda', desc: 'Piccola, tonda, indispensabile.' },
      { name: 'Espresso', desc: 'Corto come una pausa pubblicitaria.' },
      { name: 'Cappuccino', desc: 'Dopo le 11 si beve di nascosto.' },
      { name: 'Termos Rai 3', desc: 'Tiene caldo fino ai titoli di coda.' },
      { name: 'Tazza della Sciarelli', desc: 'Guai a chi la usa senza permesso.' },
      { name: 'Super Ricarica Diretta', desc: 'Tre ore di diretta in un solo sorso.' },
    ],
  },
  fascicoli: {
    id: 'fascicoli',
    name: 'Fascicoli & Indizi',
    color: '#7446b0', tint: '#f0e6ff', glow: '#b994f0',
    generator: { name: 'Archivio Fascicoli', desc: 'Il terzo cassetto si apre solo a calci.' },
    items: [
      { name: 'Appunto', desc: 'Scritto a mano. Forse in italiano.' },
      { name: 'Foto Sfocata', desc: 'È un uomo? Un lampione? Un indizio!' },
      { name: 'Fascicolo', desc: 'Dentro c’è di tutto, anche un panino.' },
      { name: 'Identikit', desc: 'Somiglia a tutti e a nessuno.' },
      { name: 'Dossier Segreto', desc: 'Talmente segreto che lo leggono tutti.' },
      { name: 'Prova Regina', desc: 'La prova che mette tutti d’accordo.' },
    ],
  },
  centralino: {
    id: 'centralino',
    name: 'Centralino & Segnalazioni',
    color: '#c62a50', tint: '#ffe3e8', glow: '#ff8fa6',
    generator: { name: 'Centralino in Diretta', desc: 'Squilla sempre. Soprattutto a pranzo.' },
    items: [
      { name: 'Post-it', desc: '«Richiamare Gino». Di nuovo.' },
      { name: 'Telefonata', desc: '«Pronto? Sono in onda?»' },
      { name: 'Messaggio Vocale', desc: 'Sei minuti, di cui cinque di sospiri.' },
      { name: 'Testimonianza', desc: '«L’ho visto coi miei occhiali!»' },
      { name: 'Intercettazione', desc: 'Si sente benissimo il frigorifero.' },
      { name: 'Svolta in Diretta', desc: 'Fermi tutti: abbiamo una svolta!' },
    ],
  },
  tv: {
    id: 'tv',
    name: 'Attrezzatura TV',
    color: '#0d7670', tint: '#d9f6f1', glow: '#5fdccf',
    generator: { name: 'Kit dell’Inviato', desc: 'Dentro: tutto, tranne l’ombrello.' },
    items: [
      { name: 'Microfono', desc: 'Prova, prova, uno, due, tre.' },
      { name: 'Cuffie Regia', desc: 'Per sentire Beppe urlare in stereo.' },
      { name: 'Telecamera', desc: 'Inquadra sempre il profilo sbagliato.' },
      { name: 'Faro Studio', desc: 'Illumina la verità e scalda i panini.' },
      { name: 'Regia Mobile', desc: 'Parcheggiata in doppia fila dal 1998.' },
      { name: 'Collegamento Satellite', desc: '«Mi sentite? Io vi sento!»' },
    ],
  },
};

/** Variabili CSS con l'accento della catena */
export const chainStyle = (id: ChainId) =>
  ({ '--chain': CHAINS[id].color, '--chain-tint': CHAINS[id].tint, '--chain-glow': CHAINS[id].glow }) as CSSProperties;

/** Valore di vendita per livello (indice = livello). Il livello 1 non si vende. */
export const SELL_VALUE = [0, 0, 1, 1, 3, 7, 15];
