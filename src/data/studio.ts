import type { CharId, StudioId, UpgradeId } from '../types';

export interface Stage {
  name: string;
  cost: number;
  quip: string;
  who: CharId;
}
export interface UpgradeItem<Id extends UpgradeId = UpgradeId> {
  id: Id;
  name: string;
  before: string;
  stages: Stage[];
}

export const STAGE_STARS = [1, 2, 3];
export const STAGE_XP = [20, 40, 70];

export const STUDIO: UpgradeItem<StudioId>[] = [
  {
    id: 'scrivania', name: 'Scrivania della Sciarelli', before: 'Un tavolino da campeggio',
    stages: [
      { name: 'Scrivania in legno', cost: 20, who: 'federica', quip: 'Finalmente una scrivania che non si richiude durante la sigla.' },
      { name: 'Scrivania curva di Studio 3', cost: 60, who: 'beppe', quip: 'Curva, elegante, e nasconde benissimo i cavi. E i cornetti.' },
      { name: 'Scrivania dorata da prima serata', cost: 140, who: 'federica', quip: 'Bella. Adesso però nessuno ci appoggi il cappuccino.' },
    ],
  },
  {
    id: 'schermo', name: 'Maxischermo Diretta', before: 'Un lenzuolo con le mollette',
    stages: [
      { name: 'Televisore d’epoca', cost: 30, who: 'beppe', quip: 'Se va via l’immagine, un colpetto a sinistra. È tecnologia.' },
      { name: 'Schermo panoramico', cost: 80, who: 'federica', quip: 'Adesso le foto sfocate si vedono sfocate, ma in grande.' },
      { name: 'Videowall in altissima definizione', cost: 170, who: 'beppe', quip: 'Si contano i peli dei baffi di Gino. Sono sessantadue.' },
    ],
  },
  {
    id: 'bacheca', name: 'Bacheca Indizi con Fili Rossi', before: 'Due post-it sul muro',
    stages: [
      { name: 'Lavagna di sughero', cost: 25, who: 'federica', quip: 'Ecco una bacheca seria. Chi ha appeso la lista della spesa?' },
      { name: 'Foto e fili rossi', cost: 70, who: 'federica', quip: 'Il filo rosso collega tutto. Anche il mio maglione, attenzione.' },
      { name: 'Bacheca illuminata', cost: 150, who: 'beppe', quip: 'Con le lucine! Metà indagine, metà mercatino di Natale.' },
    ],
  },
  {
    id: 'centralino', name: 'Postazione Centralino', before: 'Un telefono per terra',
    stages: [
      { name: 'Banchetto col telefono', cost: 35, who: 'federica', quip: 'Paola, da oggi puoi rispondere anche da seduta.' },
      { name: 'Centralino a tre linee', cost: 90, who: 'beppe', quip: 'Tre linee! Due per il pubblico e una solo per Gino.' },
      { name: 'Centrale d’ascolto completa', cost: 190, who: 'federica', quip: 'Così non ci sfugge più una telefonata. Purtroppo.' },
    ],
  },
  {
    id: 'luci', name: 'Luci & Telecamere Studio', before: 'Una lampadina nuda',
    stages: [
      { name: 'Primi fari a soffitto', cost: 40, who: 'beppe', quip: 'Luce! Ora vedo che la parete è blu. Credevo fosse grigia.' },
      { name: 'Telecamera su cavalletto', cost: 100, who: 'beppe', quip: 'Camera due operativa. La uno è in ferie.' },
      { name: 'Parco luci da gran serata', cost: 210, who: 'federica', quip: 'Splendido. Mi sento interrogata io, per una volta.' },
    ],
  },
  {
    id: 'caffe', name: 'Angolo Caffè Redazione', before: 'Un fornellino sospetto',
    stages: [
      { name: 'Mobiletto con moka', cost: 25, who: 'federica', quip: 'La moka borbotta. In questa redazione è in buona compagnia.' },
      { name: 'Macchina da bar', cost: 65, who: 'beppe', quip: 'Fa la schiuma! Ragazzi, io mi trasferisco qui.' },
      { name: 'Bar di Studio 3', cost: 140, who: 'federica', quip: 'Con l’insegna! Vi ricordo che saremmo un programma TV.' },
    ],
  },
  {
    id: 'satellite', name: 'Collegamento Esterno via Satellite', before: 'Un’antenna fatta con le grucce',
    stages: [
      { name: 'Monitor degli esterni', cost: 50, who: 'beppe', quip: 'Vediamo Marco! È sotto la pioggia, ma lo vediamo.' },
      { name: 'Parabola professionale', cost: 120, who: 'federica', quip: 'Marco, ci senti? …Ci sente. Dice che ha fame.' },
      { name: 'Collegamento mondiale', cost: 240, who: 'beppe', quip: 'Prendiamo anche la TV della Nuova Zelanda. Tifano per Gino.' },
    ],
  },
];
