import type { PiazzaId } from '../types';
import type { UpgradeItem } from './studio';

/* Scenario 2. Prezzi: circa un terzo in più di Studio 3 nel totale, con i primi stadi subito alla portata. */
export const PIAZZA: UpgradeItem<PiazzaId>[] = [
  {
    id: 'inviato', name: 'Postazione Inviato', before: 'Una cassetta della frutta',
    stages: [
      { name: 'Sgabello e microfono', cost: 40, who: 'marco', quip: 'Uno sgabello tutto mio! Federica, mi scusi se mi siedo.' },
      { name: 'Antivento peloso e auricolare', cost: 90, who: 'federica', quip: 'Marco, quello è il microfono o hai adottato un gatto?' },
      { name: 'Postazione diretta completa', cost: 180, who: 'marco', quip: 'Siamo in diretta dalla piazza! E stasera, incredibile, non piove.' },
    ],
  },
  {
    id: 'telecamera', name: 'Telecamera & Cavalletto', before: 'Un telefonino legato a una scopa',
    stages: [
      { name: 'Cavalletto traballante', cost: 50, who: 'beppe', quip: 'Traballa solo se lo guardi. Quindi voi guardate Marco.' },
      { name: 'Telecamera da esterni', cost: 110, who: 'federica', quip: 'Spia rossa accesa: da adesso nessuno si gratti il naso.' },
      { name: 'Gru da prima serata', cost: 220, who: 'beppe', quip: 'Dall’alto si vede tutto! Anche chi non ha pagato il caffè.' },
    ],
  },
  {
    id: 'fari', name: 'Fari da Ripresa', before: 'Un lampione fulminato',
    stages: [
      { name: 'Lampione fioco di piazza', cost: 45, who: 'federica', quip: 'Si accende! Poca luce, molta atmosfera. Marco, sei tu quello?' },
      { name: 'Due fari alogeni', cost: 100, who: 'beppe', quip: 'Scaldano talmente che ci teniamo in caldo le pizzette.' },
      { name: 'Arco luci televisivo', cost: 210, who: 'federica', quip: 'Regia, abbassiamo un filo: i piccioni si sono messi gli occhiali.' },
    ],
  },
  {
    id: 'furgone', name: 'Furgone Regia & Parabola', before: 'Un cono e un cartello scritto a mano',
    stages: [
      { name: 'Furgoncino parcheggiato', cost: 70, who: 'beppe', quip: 'Parcheggiato al primo colpo. Il terzo primo colpo, diciamo.' },
      { name: 'Furgone TV con parabola', cost: 150, who: 'federica', quip: 'Attenzione: quella parabola non è uno stendino, signora!' },
      { name: 'Regia mobile completa', cost: 290, who: 'beppe', quip: 'Ponte radio OK! Prendiamo lo studio e pure il baby monitor del terzo piano.' },
    ],
  },
  {
    id: 'bar', name: 'Bar di Quartiere', before: 'Saracinesca abbassata',
    stages: [
      { name: 'Saracinesca socchiusa', cost: 45, who: 'federica', quip: 'C’è una luce, là sotto! Chi sa, parli. O almeno faccia un caffè.' },
      { name: 'Tenda a righe e bancone', cost: 95, who: 'marco', quip: 'Il barista ha visto tutto. Però racconta solo la partita di ieri.' },
      { name: 'Tavolini e caffè per la troupe', cost: 190, who: 'beppe', quip: 'Caffè gratis per la troupe! Da oggi siamo in quarantadue.' },
    ],
  },
  {
    id: 'edicola', name: 'Edicola & Bacheca di Piazza', before: 'Un volantino storto sul muro',
    stages: [
      { name: 'Vecchia bacheca di quartiere', cost: 55, who: 'federica', quip: 'L’ultimo avviso è della sagra del 1987. Un indizio freddino.' },
      { name: 'Manifesti e giornali', cost: 120, who: 'marco', quip: 'Avvistamento misterioso: un nano da giardino in fila alla posta!' },
      { name: 'Edicola con maxischermo', cost: 230, who: 'federica', quip: 'Sono in onda anche in edicola. In mezzo ai cruciverba, che onore.' },
    ],
  },
  {
    id: 'balconi', name: 'Balconi & Pubblico della Piazza', before: 'Persiane chiuse',
    stages: [
      { name: 'Persiane aperte, luci spente', cost: 60, who: 'federica', quip: 'Finestre buie, ma la tendina si è mossa. Qui qualcosa non torna…' },
      { name: 'Vicini curiosi al balcone', cost: 130, who: 'marco', quip: 'Signora, siamo sotto casa sua! Abbassi il volume del televisore!' },
      { name: 'Piazza in festa', cost: 250, who: 'federica', quip: 'Uno striscione per me? Mi commuovo. Ma chi ha preso il lenzuolo buono?' },
    ],
  },
];
