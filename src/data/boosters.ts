import type { BoosterId, CharId } from '../types';

export interface BoosterInfo {
  name: string;
  desc: string;
  /** Avviso all'arrivo dell'aiuto, e chi lo annuncia */
  gain: { who: CharId; text: string };
  /** Istruzione durante la scelta della cella. Assente per gli aiuti a effetto immediato */
  prompt?: string;
  /** Spiegazione quando sulla plancia non c'è nessun bersaglio */
  noTarget?: string;
}

export const BOOSTER_IDS: BoosterId[] = ['opener', 'cooldown', 'upgrade'];

export const BOOSTERS: Record<BoosterId, BoosterInfo> = {
  opener: {
    name: 'Aprifaldone',
    desc: 'Apre subito una cella impolverata, un Faldone o una Cassa Blindata.',
    gain: { who: 'paola', text: 'Paola dalla Regia: arrivato un Aprifaldone!' },
    prompt: 'Tocca una cella sigillata o blindata da aprire',
    noTarget: 'Sulla plancia non c’è nulla da aprire.',
  },
  cooldown: {
    name: 'Pausa Tecnica',
    desc: 'Tutti i generatori tornano in onda, e +15 Energia.',
    gain: { who: 'beppe', text: 'Beppe in regia: Pausa Tecnica disponibile!' },
  },
  upgrade: {
    name: 'Soffiata Esclusiva',
    desc: 'Fa salire di un livello un oggetto a scelta.',
    gain: { who: 'federica', text: 'Soffiata Esclusiva arrivata negli Aiuti!' },
    prompt: 'Tocca un oggetto (Lv.1–7) da far salire +1',
    noTarget: 'Serve un oggetto libero sotto il Lv.8.',
  },
};
