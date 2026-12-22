import type { CharId, ChainId, Mood, Style } from '../types';

export type Speaker = CharId | 'telefono' | 'narratore' | 'maschera';

export interface Line {
  who: Speaker;
  text: string;
  mood?: Mood;
  /** Testo alternativo in base allo stile prevalente delle scelte */
  variants?: Record<Style, string>;
  options?: { label: string; style: Style; reply: Line[] }[];
}

export type ClueIcon = 'macchia' | 'foto' | 'scontrino' | 'nastro' | 'vocale' | 'chiave' | 'campanello';

export interface Chapter {
  title: string;
  teaser: string;
  cost: number;
  clue: { icon: ClueIcon; name: string; text: string };
  reward: { coins: number; chests: number; unlock?: ChainId };
  lines: Line[];
}

export const CHAPTERS: Chapter[] = [
  {
    title: 'La valigetta fantasma',
    teaser: 'Vigilia della puntata speciale. Uno scaffale vuoto e una macchia sospetta.',
    cost: 3,
    clue: { icon: 'macchia', name: 'Macchia di caffè', text: 'Un cerchio perfetto di caffè sullo scaffale vuoto. Ancora tiepido.' },
    reward: { coins: 30, chests: 1, unlock: 'centralino' },
    lines: [
      { who: 'narratore', text: 'Martedì sera, Studio 3. Mancano ventiquattro ore alla puntata speciale.' },
      { who: 'federica', mood: 'surprised', text: 'Un momento. Dov’è la valigetta d’archivio? Era qui, sul terzo scaffale!' },
      { who: 'beppe', mood: 'surprised', text: 'Quella con la scaletta segreta? E il campanellino portafortuna?! Senza campanellino io non vado in onda!' },
      { who: 'paola', text: 'Calma. Magari l’ha presa qualcuno per sbaglio. È solo una valigetta rossa con scritto «NON TOCCARE».' },
      { who: 'telefono', text: 'Pronto, Federica? Ho visto un signore con una valigetta! Andava di fretta, suonava a tutti i citofoni… ah no, era il postino!' },
      {
        who: 'federica', mood: 'suspicious', text: 'Sullo scaffale c’è solo una macchia di caffè. Da dove cominciamo?',
        options: [
          { label: 'Esaminiamo la macchia', style: 'intuito', reply: [
            { who: 'federica', text: 'È ancora tiepida. Chi l’ha presa era qui meno di un’ora fa, e aveva una tazza in mano.' },
            { who: 'beppe', text: 'Quindi il colpevole beve caffè. Ottimo: siamo sospettati in quarantasei.' },
          ] },
          { label: 'Perquisiamo i cornetti', style: 'ironia', reply: [
            { who: 'beppe', mood: 'surprised', text: 'I cornetti non c’entrano! …Due non c’entrano più, perché li ho mangiati.' },
            { who: 'federica', text: 'Beppe, hai appena confessato il reato sbagliato. Però la macchia è tiepida: è successo da poco.' },
          ] },
        ],
      },
      { who: 'paola', mood: 'happy', text: 'Accendo il centralino. Se qualcuno ha visto qualcosa, stanotte lo sapremo. E se non ha visto niente, chiamerà lo stesso.' },
      { who: 'federica', text: 'Allora è deciso. Per una volta, a sparire è stata la nostra roba. Si indaga!' },
    ],
  },
  {
    title: 'Pronto, sono Gino',
    teaser: 'Il testimone più affezionato d’Italia ha visto qualcosa. Stavolta con una foto.',
    cost: 6,
    clue: { icon: 'foto', name: 'Foto sfocata', text: 'Una figura mascherata con qualcosa di rosso sotto braccio. E le pantofole.' },
    reward: { coins: 40, chests: 1, unlock: 'tv' },
    lines: [
      { who: 'paola', text: 'Federica, linea 4. È il signor Gino. È la trecentododicesima telefonata dell’anno.' },
      { who: 'gino', mood: 'happy', text: 'Trecentotredicesima! Una volta avete messo giù. Comunque sono già qui, ero in portineria.' },
      { who: 'federica', mood: 'suspicious', text: 'Signor Gino, come sapeva della valigetta? Non l’abbiamo ancora detto in onda.' },
      { who: 'gino', mood: 'surprised', text: 'Io? Ehm… si sente nell’aria. Però guardi: ho una foto! Un tipo mascherato, davanti alle macchinette.' },
      { who: 'telefono', text: 'Buonasera, chiamo per la foto. Quel signore mascherato potrei essere io… che giorno era? Ah, no, io a Carnevale ero vestito da carciofo.' },
      {
        who: 'gino', text: 'È un po’ mossa, perché mi tremava la mano. Dall’emozione!',
        options: [
          { label: 'Ingrandisca i piedi', style: 'intuito', reply: [
            { who: 'federica', mood: 'suspicious', text: 'Pantofole. Chi entra in uno studio televisivo in pantofole?' },
            { who: 'gino', text: 'Qualcuno che si sente a casa, direi. Cioè, direbbe un esperto. Io non so niente.' },
          ] },
          { label: 'Ha fotografato il pollice?', style: 'ironia', reply: [
            { who: 'gino', mood: 'surprised', text: 'Solo in basso a destra! Il resto è mistero purissimo.' },
            { who: 'federica', text: 'Tra il pollice e il mistero intravedo un paio di pantofole. Interessante.' },
          ] },
        ],
      },
      { who: 'marco', mood: 'happy', text: 'Vado io! Seguo la pista delle pantofole. Dove portano le pantofole?' },
      { who: 'federica', text: 'Prendi il kit, Marco. E un ombrello. Lo so che lo dimenticherai.' },
    ],
  },
  {
    title: 'L’inviato nella nebbia',
    teaser: 'Marco è in collegamento da qualche parte. Nemmeno lui sa bene dove.',
    cost: 10,
    clue: { icon: 'scontrino', name: 'Scontrino sospetto', text: '«Sartoria Bottoni: 1 maschera veneziana, 1 panno per ottone. Pagato in monetine.»' },
    reward: { coins: 55, chests: 1 },
    lines: [
      { who: 'marco', mood: 'surprised', text: 'Federica, mi senti? Sono in mezzo alla nebbia. Vedo una sagoma. È immobile. Non risponde alle domande.' },
      { who: 'beppe', text: 'Marco, è un attaccapanni. Ti vediamo dal satellite.' },
      { who: 'marco', text: 'In effetti era molto educato. Comunque sono alla Sartoria Teatrale Bottoni!' },
      { who: 'telefono', text: 'Pronto, vedo il vostro inviato dalla finestra! È senza ombrello. Ditegli che gli ho calato una sciarpa col cestino.' },
      {
        who: 'marco', text: 'La sarta ricorda un cliente di ieri: gentile, chiacchierone, ha pagato in monetine. Cosa le chiedo?',
        options: [
          { label: 'Cos’altro ha comprato?', style: 'intuito', reply: [
            { who: 'marco', mood: 'surprised', text: 'Una maschera e… un panno per lucidare l’ottone! Ho qui lo scontrino!' },
            { who: 'federica', mood: 'suspicious', text: 'L’ottone. Come quello del nostro campanellino. Un ladro che fa le pulizie?' },
          ] },
          { label: 'Ha lasciato la mancia?', style: 'ironia', reply: [
            { who: 'marco', text: 'No, ma ha lasciato lo scontrino! Una maschera e un panno per l’ottone.' },
            { who: 'federica', mood: 'suspicious', text: 'Niente mancia e tanta cura per l’ottone. Un profilo criminale molto particolare.' },
          ] },
        ],
      },
      { who: 'paola', text: 'Ho richiamato la sartoria: il cliente aveva anche dei gran baffi. Ma li hanno in tanti, no?' },
      { who: 'gino', mood: 'surprised', text: 'Tantissimi! Troppi! Io li porto finti. Cioè, veri. Che ore sono?' },
    ],
  },
  {
    title: 'La regia non dorme mai',
    teaser: 'Nella registrazione mancano sette minuti. Beppe suda freddo.',
    cost: 14,
    clue: { icon: 'nastro', name: 'Nastro con il buco', text: 'Dalle 19:42 alle 19:49 lo schermo è nero. Si sente solo russare.' },
    reward: { coins: 70, chests: 1 },
    lines: [
      { who: 'federica', text: 'Beppe, voglio rivedere le telecamere interne di martedì.' },
      { who: 'beppe', mood: 'surprised', text: 'Tutte? Anche quelle… interessanti? Non preferisci un bel documentario sui fenicotteri?' },
      { who: 'paola', mood: 'suspicious', text: 'Dalle 19:42 alle 19:49 è tutto nero. Sette minuti spariti!' },
      { who: 'telefono', text: 'Scusate, chiamo per i sette minuti. Li avrei trovati io: stavo aspettando in linea da sette minuti!' },
      {
        who: 'beppe', mood: 'suspicious', text: 'Posso spiegare. Forse. Dipende da come me lo chiedete.',
        options: [
          { label: 'Alzi il volume del nastro', style: 'intuito', reply: [
            { who: 'narratore', text: 'Nel buio si sente un ronfare regolare. Poi, lontanissima, una porta che cigola.' },
            { who: 'beppe', text: 'Va bene, dormivo! Avevo spento le telecamere per la luce negli occhi. Un pisolino d’autore!' },
          ] },
          { label: 'Le offriamo una lasagna', style: 'ironia', reply: [
            { who: 'beppe', mood: 'surprised', text: 'Con la besciamella? Confesso tutto! Ho spento le telecamere e ho fatto un pisolino.' },
            { who: 'federica', text: 'Il primo interrogatorio della storia vinto da un primo piatto.' },
          ] },
        ],
      },
      { who: 'beppe', text: 'Però prima di addormentarmi ho aperto a un signore gentilissimo. Diceva di essere «uno di casa». Aveva le pantofole!' },
      { who: 'federica', mood: 'surprised', text: 'Hai aperto la porta al nostro uomo mascherato. E poi ti sei messo a dormire.' },
      { who: 'beppe', text: 'Detta così sembra una brutta regia.' },
    ],
  },
  {
    title: 'L’ospite mascherato',
    teaser: 'Una voce misteriosa chiama in diretta. In sottofondo, un suono familiare.',
    cost: 18,
    clue: { icon: 'vocale', name: 'Vocale misterioso', text: 'Una voce camuffata e, in sottofondo, un piccolo «din» un po’ stonato.' },
    reward: { coins: 90, chests: 1 },
    lines: [
      { who: 'paola', mood: 'surprised', text: 'Federica! Linea 1! Dice di essere… l’ospite mascherato!' },
      { who: 'maschera', text: 'Buonasera. La valigetta sta bene. Mangia, dorme, vi saluta. La riavrete mercoledì sera, in diretta.' },
      { who: 'federica', mood: 'suspicious', text: 'Lei chi è? E perché parla con una molletta sul naso?' },
      { who: 'telefono', text: 'Pronto, sono in linea anch’io? Volevo solo dire che la voce mascherata è bravissima. Fa anche i matrimoni?' },
      {
        who: 'maschera', text: 'Non posso dirvi altro. Rovinerei la sorpresa. Cioè, il crimine!',
        options: [
          { label: 'Silenzio: ascoltate lo sfondo', style: 'intuito', reply: [
            { who: 'narratore', text: 'Din. Un suono minuscolo, un po’ stonato, a pochi metri da un gorgoglio di caffè.' },
            { who: 'federica', mood: 'surprised', text: 'Il campanellino! E quella è la nostra macchina del caffè. Sta chiamando da qui dentro!' },
          ] },
          { label: 'Le piace il caffè della redazione?', style: 'ironia', reply: [
            { who: 'maschera', text: 'Ottimo! Un po’ lungo, ma la macchina traballava e io ho… oh, accidenti.' },
            { who: 'federica', mood: 'surprised', text: 'Click. Ha riattaccato. Ma ha bevuto il nostro caffè: è ancora nel palazzo!' },
          ] },
        ],
      },
      { who: 'marco', mood: 'surprised', text: 'Quindi io sono nella nebbia da due giorni per niente?' },
      { who: 'federica', text: 'Non per niente, Marco. Hai una sciarpa nuova.' },
    ],
  },
  {
    title: 'Il doppio fondo',
    teaser: 'Perché la macchina del caffè non traballa più?',
    cost: 23,
    clue: { icon: 'chiave', name: 'Chiave numero 3', text: 'Una vecchia chiave d’ottone, etichetta scolorita: «Attrezzeria, Studio 3».' },
    reward: { coins: 110, chests: 2 },
    lines: [
      { who: 'federica', mood: 'suspicious', text: 'Ragioniamo. La macchina del caffè traballa da anni. Da martedì, non traballa più.' },
      { who: 'beppe', mood: 'surprised', text: 'È vero! Il cappuccino mi veniva dritto. Pensavo di essere migliorato io.' },
      { who: 'telefono', text: 'Pronto, chiamo per il tavolino che balla. Io ci metto sempre sotto un libro. Anche una valigetta, se è della misura giusta!' },
      { who: 'paola', mood: 'surprised', text: 'Nessuno si muova. Quella telefonata aveva senso. È la prima volta in undici anni.' },
      {
        who: 'narratore', text: 'Sotto la macchina del caffè spunta un angolo rosso. Sulla maniglia, un’etichetta: «NON TOCCARE».',
        options: [
          { label: 'Apriamola con cautela', style: 'intuito', reply: [
            { who: 'federica', mood: 'suspicious', text: 'La scaletta c’è. Il campanellino no. Al suo posto c’è una chiave: «Attrezzeria, Studio 3».' },
            { who: 'paola', text: 'L’attrezzeria è chiusa da vent’anni. Chi può avere ancora la chiave?' },
          ] },
          { label: 'Prima salviamo il caffè', style: 'ironia', reply: [
            { who: 'beppe', mood: 'happy', text: 'Tengo su io la macchina! Fate in fretta, sono un artista, non un cric!' },
            { who: 'federica', text: 'Scaletta presente, campanellino assente. E una chiave: «Attrezzeria, Studio 3». Chiusa da vent’anni.' },
          ] },
        ],
      },
      { who: 'gino', text: 'Che bei ricordi, l’attrezzeria… me l’hanno raccontata! Un amico. Di un amico. Scusate, devo stirare i baffi.' },
      { who: 'federica', mood: 'suspicious', text: 'Domani sera, in diretta, voglio tutti in studio. Soprattutto il signor Gino.' },
    ],
  },
  {
    title: 'Mercoledì sera, in diretta',
    teaser: 'Luci accese, linea aperta. È ora della verità.',
    cost: 28,
    clue: { icon: 'campanello', name: 'Il campanellino', text: 'Lucidato, riparato e di nuovo intonato. Caso chiuso!' },
    reward: { coins: 200, chests: 3 },
    lines: [
      { who: 'narratore', text: 'Mercoledì, ore 21:20. Sigla. Le luci si alzano su Studio 3.' },
      { who: 'federica', text: 'Buonasera. Stasera il mistero è nostro. E il protagonista è già in studio: si tolga la maschera!' },
      { who: 'maschera', text: 'Va bene, va bene. Però mi inquadrate dal lato buono?' },
      { who: 'gino', mood: 'happy', text: 'Tadà! Sono io, Gino! Trentadue anni fa ero l’attrezzista di questo studio. Il campanellino l’ho costruito io!' },
      { who: 'telefono', text: 'Pronto! Io l’avevo capito dalla prima puntata! …No, scusate, stavo guardando un’altra cosa.' },
      { who: 'gino', text: 'Non suonava più, poverino. Volevo ripararlo di nascosto per la puntata speciale. La valigetta l’ho messa sotto la macchina del caffè: traballava, e io le cose storte non le sopporto.' },
      {
        who: 'federica', text: 'Quindi trecentotredici telefonate…', mood: 'surprised',
        options: [
          { label: 'Le mancava lo studio, vero?', style: 'intuito', reply: [
            { who: 'gino', text: 'Un pochino. Al telefono sentivo i rumori della diretta. Mi sembrava di essere ancora dietro le quinte.' },
            { who: 'federica', mood: 'happy', text: 'Signor Gino, la prossima volta non telefoni. Entri. Dalla porta, magari.' },
          ] },
          { label: 'Ha almeno una tariffa conveniente?', style: 'ironia', reply: [
            { who: 'gino', mood: 'happy', text: 'Conveniente? Il gestore mi manda gli auguri a Natale!' },
            { who: 'federica', mood: 'happy', text: 'Allora la assumiamo: ci costa meno averla qui che al telefono.' },
          ] },
        ],
      },
      { who: 'paola', mood: 'happy', text: 'Guardate l’ultima pagina della scaletta segreta. C’è scritto: «Ringraziare Gino». Era lì da trentadue anni!' },
      { who: 'gino', mood: 'happy', text: 'Allora posso farlo suonare? Uno, due, tre…' },
      { who: 'narratore', text: 'DIN! Limpido, intonato. Lo studio intero scoppia in un applauso.' },
      { who: 'federica', mood: 'happy', text: 'Caso chiuso.', variants: {
        intuito: 'Caso chiuso. E complimenti a chi ha condotto le indagini: un intuito così, in redazione, non si vedeva da anni.',
        ironia: 'Caso chiuso. E complimenti a chi ha condotto le indagini: con più battute che prove, ma le ha azzeccate tutte.',
      } },
      { who: 'beppe', mood: 'happy', text: 'E… stop! Buona! Da mercoledì prossimo, Puntate Speciali. Chi porta i cornetti?' },
    ],
  },
];

/* ---------- Puntate Speciali (endless) ---------- */

const OBJECTS = [
  { a: 'il gobbo elettronico', end: 'Era sotto il gatto della portineria. Il gatto ora legge benissimo.' },
  { a: 'la parrucca di scorta', end: 'La indossava lo spolverino. Con grande dignità.' },
  { a: 'il telecomando gigante', end: 'Era tra i cuscini del divano. Come tutti i telecomandi del mondo.' },
  { a: 'la pianta di plastica', end: 'Qualcuno l’aveva portata fuori «a prendere aria». Sta molto meglio.' },
  { a: 'la sigla originale', end: 'La fischiettava l’ascensorista da tre giorni. L’abbiamo registrata di nuovo.' },
  { a: 'il ventitreesimo cornetto', end: 'Beppe ha le briciole sulla felpa. Il caso si è chiuso da solo.' },
  { a: 'la sedia numero 7', end: 'Era in riunione. Nessuno si era accorto che la riunione fosse finita.' },
];
const CALLS = [
  'Pronto? L’ho visto passare in monopattino! …Ah no, era mio nipote. Ciao, Luca!',
  'Buonasera, io non ho visto niente, ma volevo dirlo per primo.',
  'Pronto, è la pizzeria? No? Peccato. Comunque ho visto tutto.',
  'Chiamo dal balcone: c’è un tizio sospetto! …È il mio riflesso. Come non detto.',
  'Federica, ho un indizio decisivo! Ce l’avevo scritto… un attimo… è la lista della spesa.',
];
const HELPERS: { who: CharId; text: string }[] = [
  { who: 'marco', text: 'Sono sul posto! C’è fango, c’è vento e c’è un signore che mi offre la grappa.' },
  { who: 'paola', text: 'Ho quaranta segnalazioni. Trentanove sono di Gino, una è di sua cugina.' },
  { who: 'beppe', text: 'Ho riguardato i filmati al rallentatore. Adesso ho sonno, ma ho un sospetto.' },
  { who: 'gino', text: 'Come consulente ufficiale, dichiaro che la lente non mente. Forse è sporca.' },
];

export function specialCost(n: number): number {
  return Math.min(8 + n * 2, 24);
}
export function specialReward(n: number) {
  return { coins: Math.min(80 + n * 15, 260), chests: 1 };
}
export function specialEpisode(n: number): { title: string; lines: Line[] } {
  const obj = OBJECTS[n % OBJECTS.length];
  const call = CALLS[n % CALLS.length];
  const h1 = HELPERS[n % HELPERS.length];
  const h2 = HELPERS[(n + 1 + (n % 3)) % HELPERS.length];
  return {
    title: `Puntata Speciale ${n + 1}: chi ha visto ${obj.a}?`,
    lines: [
      { who: 'federica', mood: 'suspicious', text: `Buonasera. In redazione è sparito qualcosa di importante: ${obj.a}. Le linee sono aperte.` },
      { who: 'telefono', text: call },
      { who: h1.who, text: h1.text },
      {
        who: 'federica', text: 'Abbiamo poco tempo prima della pubblicità. Come procediamo?',
        options: [
          { label: 'Seguiamo le tracce', style: 'intuito', reply: [{ who: 'federica', mood: 'happy', text: 'Tracce fresche dietro le quinte. Ci siamo quasi, non cambiate canale.' }] },
          { label: 'Chiediamo al gatto', style: 'ironia', reply: [{ who: 'federica', mood: 'suspicious', text: 'Il gatto si avvale della facoltà di non rispondere. Però guarda verso il corridoio…' }] },
        ],
      },
      { who: h2.who, mood: 'surprised', text: h1.who === h2.who ? 'Fermi tutti! L’ho trovato!' : 'Fermi tutti, abbiamo la soluzione!' },
      { who: 'federica', mood: 'happy', text: `${obj.end} Caso chiuso, alla prossima puntata!` },
    ],
  };
}
