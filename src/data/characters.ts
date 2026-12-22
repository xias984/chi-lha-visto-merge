import type { CharId } from '../types';

export interface CharInfo {
  name: string;
  role: string;
  color: string;
  /** Battute quando si tocca il personaggio nella barra degli ordini */
  asks: string[];
  /** Battute alla consegna di un ordine */
  thanks: string[];
}

export const CHAR_IDS: CharId[] = ['federica', 'marco', 'paola', 'beppe', 'gino'];

export const CHARS: Record<CharId, CharInfo> = {
  federica: {
    name: 'Federica Sciarelli',
    role: 'Conduttrice',
    color: '#e8574a',
    asks: [
      'Chi sa, parli! Anche in forma anonima. Ma prima il mio ordine.',
      'Facciamo il punto della situazione: manca ancora qualcosa.',
      'Qui c’è qualcosa che non torna… il mio ordine, per esempio.',
    ],
    thanks: [
      'Fermi tutti! Abbiamo una consegna importantissima!',
      'Regia, mandiamo il contributo! È arrivato tutto.',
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
    asks: [
      'Federica, mi scusi se la interrompo: qui manca il materiale!',
      'Non riattacchi, resti in linea! Sono io, Marco. Sotto la pioggia.',
    ],
    thanks: [
      'Mi scusi se la interrompo: è arrivato il pacco!',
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
    asks: [
      'Pronto, buonasera, da dove ci chiama? Ah, sei tu. Mi serve questo.',
      'Non riattacchi, resti in linea! Mi manca solo un pezzo.',
    ],
    thanks: [
      'Abbassi il volume del televisore! …Scusa, dicevo: grazie!',
      'Pronto? Pronto? È caduta la linea… ma la consegna è arrivata!',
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
    asks: [
      'Andiamo in pubblicità e poi torniamo. Tu intanto porta tutto.',
      'La musica la tolgo quando arriva l’ordine!',
    ],
    thanks: [
      'Va bene, va bene, tolgo la musica. Però che consegna!',
      'Contributo ricevuto! Andiamo in pubblicità e festeggiamo.',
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
    asks: [
      'Chi sa, parli! Io so, ma prima vorrei il mio ordine.',
      'Pronto? Sono in onda? Il volume l’ho abbassato, giuro!',
    ],
    thanks: [
      'Prima avevo detto un’altra cosa, eh! Ma va benissimo così.',
      'Questo caffè è buono. E me ne assumo la responsabilità!',
      'L’avevo detto io! Cosa, non ricordo, ma l’avevo detto.',
      'Grazie! Ora saluto mia cugina di Frosinone.',
      'Con questa lente vedo tutto. Anche il conto del bar.',
      'Io non volevo disturbare, ma visto che siamo in onda…',
    ],
  },
};
