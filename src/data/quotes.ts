/** Tormentoni di Federica mostrati a rotazione negli avvisi. Testi brevi: su mobile stanno in due o tre righe. */
export const QUOTES = {
  merge: [
    'Fermi tutti! Abbiamo una segnalazione importantissima!',
    'Restate con noi, tra poco un documento eccezionale!',
    'Beppe, mi togli la musica? Questo pezzo è notevole.',
    'Qui c’è qualcosa che non torna… è venuto troppo bene!',
    'Un reperto così? Chi sa, parli! Anche in forma anonima.',
  ],
  upgrade: [
    'Regia, mandiamo il contributo! Lo studio è più bello.',
    'Grazie ai telespettatori che ci seguono il mercoledì sera!',
    'Beppe, mi togli la musica? Sento ancora il trapano.',
    'Andiamo in pubblicità e poi torniamo: la vernice è fresca.',
  ],
  upgradePiazza: [
    'Regia, mandiamo il contributo! La piazza è uno spettacolo.',
    'Marco, resta in linea! E saluta la signora del secondo piano.',
    'Chi sa, parli! Uno alla volta, però: siamo in piazza.',
    'Andiamo in pubblicità e poi torniamo: c’è la fila al bar.',
  ],
  story: [
    'Noi non molliamo! Si continua a indagare.',
    'Facciamo il punto della situazione: siamo stati bravi.',
    'Andiamo in pubblicità e poi torniamo!',
    'Chi sa, parli! Anche in forma anonima.',
    'Grazie ai telespettatori che ci seguono il mercoledì sera!',
  ],
  energy: [
    'Noi non molliamo! Si torna in onda.',
    'Eccoci di nuovo in diretta. Non riattacchi, resti in linea!',
    'Caffè per tutti! Regia, mandiamo il contributo!',
  ],
  noEnergy: [
    'Andiamo in pubblicità e poi torniamo! Energia finita: tocca il fulmine in alto.',
    'Pronto? Pronto? È caduta la linea… Energia finita: tocca il fulmine in alto.',
    'Non riattacchi, resti in linea! Energia finita: tocca il fulmine in alto.',
  ],
  full: [
    'Qui c’è qualcosa che non torna… Griglia piena! Fondi o vendi qualcosa.',
    'Facciamo il punto della situazione: griglia piena! Fondi o vendi qualcosa.',
  ],
  welcome: [
    'Pronto, buonasera, da dove ci chiama? Benvenuti in redazione!',
    'Siamo in diretta! E abbassi il volume del televisore, eh!',
    'Buonasera! Restate con noi: qui c’è qualcosa che non torna…',
  ],
} satisfies Record<string, string[]>;

const cursor = new Map<string[], number>();

/** Prossima frase della lista: parte da un punto casuale, poi scorre senza ripetersi. */
export function rotate(list: string[]): string {
  const i = cursor.get(list) ?? Math.floor(Math.random() * list.length);
  cursor.set(list, (i + 1) % list.length);
  return list[i];
}
