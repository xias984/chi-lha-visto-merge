import type { CharId } from '../types';

export interface CharInfo {
  name: string;
  role: string;
  color: string;
  /** Battute alla consegna di un ordine */
  thanks: string[];
}

export const CHAR_IDS: CharId[] = ['federica', 'marco', 'paola', 'beppe', 'gino'];

export const CHARS: Record<CharId, CharInfo> = {
  federica: {
    name: 'Federica Sciarelli',
    role: 'Conduttrice',
    color: '#e8574a',
    thanks: [
      'Perfetto. Adesso però qualcuno mi dica la verità!',
      'Questo cambia tutto. O quasi. Andiamo avanti!',
      'Bravissimi. E chi ha toccato la mia tazza?',
      'Mi fermo un attimo… no, non mi fermo. Forza!',
      'Se avete visto qualcosa, chiamate. Anche se siete in cucina.',
    ],
  },
  marco: {
    name: 'Marco',
    role: 'L’inviato',
    color: '#2f9e97',
    thanks: [
      'Ricevuto! Sono sul posto. Quale posto? Ci arrivo.',
      'Grazie! Piove, ma il servizio è asciutto.',
      'Finalmente! Stavo intervistando un lampione.',
      'Corro! Tenetemi la linea e, se avanza, un panino.',
    ],
  },
  paola: {
    name: 'Paola',
    role: 'Centralino',
    color: '#9a5fc4',
    thanks: [
      'Segnato! Su un post-it. Sopra un altro post-it.',
      'Grazie! Linea 4: è di nuovo il signor Gino.',
      'Che meraviglia, quasi quasi rispondo col sorriso.',
      'Un attimo in attesa… ecco, consegna confermata!',
    ],
  },
  beppe: {
    name: 'Beppe',
    role: 'Il regista',
    color: '#4a74d8',
    thanks: [
      'Buona la prima! …Facciamone un’altra per sicurezza.',
      'Stacca sulla due! Ah no, grazie, volevo dire grazie.',
      'Così mi piaci. Primo piano sulla consegna!',
      'In regia piangiamo di gioia. O è la cipolla.',
    ],
  },
  gino: {
    name: 'Signor Gino',
    role: 'Testimone abituale',
    color: '#d99227',
    thanks: [
      'L’avevo detto io! Cosa, non ricordo, ma l’avevo detto.',
      'Grazie! Ora saluto mia cugina di Frosinone.',
      'Con questa lente vedo tutto. Anche il conto del bar.',
      'Io non volevo disturbare, ma visto che siamo in onda…',
    ],
  },
};
