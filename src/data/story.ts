import type { CharId, ChainId, GameState, Mood, Style } from '../types';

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
  /** Soglia in Stelle Indizio raccolte in tutto: le Stelle non si spendono, quindi deve crescere a ogni capitolo */
  cost: number;
  clue: { icon: ClueIcon; name: string; text: string };
  reward: { coins: number; chests: number; unlock?: ChainId };
  lines: Line[];
}

/*
 * Per aggiungere un capitolo basta metterlo in fondo alla lista con una soglia più alta della precedente
 * (il passo cresce di circa 4 Stelle: +10, +14, +18, +22, +26, +30, +35).
 * Le Puntate Speciali ripartono da sole dall'ultimo capitolo e i salvataggi esistenti restano validi.
 */
export const CHAPTERS: Chapter[] = [
  {
    title: 'La valigetta fantasma',
    teaser: 'Vigilia della puntata speciale. Uno scaffale vuoto e una macchia sospetta.',
    cost: 10,
    clue: { icon: 'macchia', name: 'Macchia di caffè', text: 'Un cerchio perfetto di caffè sullo scaffale vuoto. Ancora tiepido.' },
    reward: { coins: 30, chests: 1, unlock: 'centralino' },
    lines: [
      { who: 'narratore', text: 'Martedì sera, Studio 3. Mancano ventiquattro ore alla puntata speciale.' },
      { who: 'federica', mood: 'surprised', text: 'Un momento. Dov’è la valigetta d’archivio? Era qui, sul terzo scaffale!' },
      { who: 'beppe', mood: 'surprised', text: 'Quella con la scaletta segreta? E il campanellino portafortuna?! Senza campanellino io non vado in onda!' },
      { who: 'paola', text: 'Calma. Magari l’ha presa qualcuno per sbaglio. È solo una valigetta rossa con scritto «NON TOCCARE».' },
      { who: 'federica', text: 'Fermi tutti! Abbiamo una segnalazione importantissima! Pronto, buonasera, da dove ci chiama?' },
      { who: 'telefono', text: 'Dal salotto! …alotto! …otto! Federica, ma perché la sento due volte?' },
      { who: 'federica', mood: 'suspicious', text: 'Abbassi il volume del televisore, altrimenti sentiamo il ritorno!' },
      { who: 'telefono', text: 'Fatto! Dicevo: ho visto un signore con una valigetta! Andava di fretta, suonava a tutti i citofoni… ah no, era il postino!' },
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
      { who: 'federica', text: 'Allora è deciso. Per una volta, a sparire è stata la nostra roba. Noi non molliamo: si indaga!' },
    ],
  },
  {
    title: 'Pronto, sono Gino',
    teaser: 'Il testimone più affezionato d’Italia ha visto qualcosa. Stavolta con una foto.',
    cost: 24,
    clue: { icon: 'foto', name: 'Foto sfocata', text: 'Una figura mascherata con qualcosa di rosso sotto braccio. E le pantofole.' },
    reward: { coins: 40, chests: 1, unlock: 'fascicoli' },
    lines: [
      { who: 'paola', text: 'Federica, linea 4. È il signor Gino. È la trecentododicesima telefonata dell’anno.' },
      { who: 'gino', mood: 'happy', text: 'Trecentotredicesima! Una volta avete messo giù. Comunque ho visto tutto, e sono già qui: ero in portineria.' },
      { who: 'federica', mood: 'suspicious', text: 'Signor Gino, come sapeva della valigetta? Non l’abbiamo ancora detto in onda.' },
      { who: 'gino', mood: 'surprised', text: 'Io? Ehm… si sente nell’aria. Però guardi: ho una foto! Un tipo mascherato, davanti alle macchinette.' },
      { who: 'telefono', text: 'Buonasera, chiamo per la foto! …la foto! …foto!' },
      { who: 'federica', text: 'Abbassi il volume del televisore, altrimenti sentiamo il ritorno! Per un attimo ho creduto a tre testimoni.' },
      { who: 'telefono', text: 'Ecco. Quel signore mascherato potrei essere io… che giorno era? Ah, no, io a Carnevale ero vestito da carcio…' },
      { who: 'paola', mood: 'surprised', text: 'Pronto? Pronto? È caduta la linea… la richiamiamo dalla redazione! Devo sapere se era un carciofo.' },
      {
        who: 'gino', text: 'È un po’ mossa, perché mi tremava la mano. Dall’emozione!',
        options: [
          { label: 'Ingrandisca i piedi', style: 'intuito', reply: [
            { who: 'federica', mood: 'suspicious', text: 'Pantofole. Chi entra in uno studio televisivo in pantofole?' },
            { who: 'gino', text: 'Qualcuno che si sente a casa, direi. Cioè, direbbe un esperto. Io non so niente.' },
            { who: 'federica', mood: 'suspicious', text: 'Però lei prima aveva detto un’altra cosa, eh! Aveva visto tutto.' },
          ] },
          { label: 'Ha fotografato il pollice?', style: 'ironia', reply: [
            { who: 'gino', mood: 'surprised', text: 'Solo in basso a destra! Il resto è mistero purissimo.' },
            { who: 'federica', text: 'Tra il pollice e il mistero intravedo un paio di pantofole. Interessante.' },
          ] },
        ],
      },
      { who: 'paola', text: 'Intanto riapro l’Archivio Fascicoli: se quelle pantofole hanno un precedente, è nel terzo cassetto. Quello che si apre a calci.' },
      { who: 'marco', mood: 'happy', text: 'Vado io! Seguo la pista delle pantofole. Dove portano le pantofole?' },
      { who: 'federica', text: 'Prendi il kit, Marco. E un ombrello. Lo so che lo dimenticherai.' },
    ],
  },
  {
    title: 'L’inviato nella nebbia',
    teaser: 'Marco è in collegamento da qualche parte. Nemmeno lui sa bene dove.',
    cost: 42,
    clue: { icon: 'scontrino', name: 'Scontrino sospetto', text: '«Sartoria Bottoni: 1 maschera veneziana, 1 panno per ottone. Pagato in monetine.»' },
    reward: { coins: 55, chests: 1, unlock: 'tv' },
    lines: [
      { who: 'federica', text: 'Signor Gino, mi scusi se la interrompo, ho in linea il nostro inviato! Marco, dove sei?' },
      { who: 'marco', mood: 'surprised', text: 'Federica, mi senti? Sono in mezzo alla nebbia. Vedo una sagoma. È immobile. Non risponde alle domande.' },
      { who: 'beppe', text: 'Marco, è un attaccapanni. Ti vediamo dal satellite.' },
      { who: 'marco', text: 'In effetti era molto educato. Comunque sono alla Sartoria Teatrale Bottoni!' },
      { who: 'federica', text: 'Un’altra chiamata! Pronto, buonasera, da dove ci chiama?' },
      { who: 'telefono', text: 'Da sopra la sartoria! Vedo il vostro inviato dalla finestra e pure in TV. In TV arriva tre secondi dopo!' },
      { who: 'federica', text: 'Abbassi il volume del televisore, altrimenti sentiamo il ritorno! Di Marco ne basta uno.' },
      { who: 'telefono', text: 'Va bene. Però è senza ombrello: ditegli che gli ho calato una sciarpa col cestino.' },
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
      { who: 'marco', mood: 'happy', text: 'Rientro alla base! Vi porto il kit: microfono, telecamera, cuffie. C’è tutto, tranne l’ombrello.' },
      { who: 'paola', text: 'Ho richiamato la sartoria: il cliente aveva anche dei gran baffi. Ma li hanno in tanti, no?' },
      { who: 'gino', mood: 'surprised', text: 'Tantissimi! Troppi! Io li porto finti. Cioè, veri. Che ore sono?' },
      { who: 'federica', mood: 'suspicious', text: 'Qui c’è qualcosa che non torna… E ha i baffi.' },
    ],
  },
  {
    title: 'La regia non dorme mai',
    teaser: 'Nella registrazione mancano sette minuti. Beppe suda freddo.',
    cost: 64,
    clue: { icon: 'nastro', name: 'Nastro con il buco', text: 'Dalle 19:42 alle 19:49 lo schermo è nero. Si sente solo russare.' },
    reward: { coins: 70, chests: 1 },
    lines: [
      { who: 'federica', text: 'Regia, mandiamo il contributo! Beppe, voglio rivedere le telecamere interne di martedì.' },
      { who: 'beppe', mood: 'surprised', text: 'Tutte? Anche quelle… interessanti? Non preferisci un bel documentario sui fenicotteri?' },
      { who: 'paola', mood: 'suspicious', text: 'Dalle 19:42 alle 19:49 è tutto nero. Sette minuti spariti!' },
      { who: 'federica', text: 'Beppe, mi togli la musica? Lo schermo è nero e tu mi metti i violini.' },
      { who: 'telefono', text: 'Scusate, chiamo per i sette minuti. Li avrei trovati io: stavo aspettando in linea da sette minuti!' },
      { who: 'federica', text: 'Non riattacchi, resti in linea! Ma abbassi il volume del televisore, altrimenti sentiamo il ritorno!' },
      { who: 'telefono', text: 'È già spento! Questo è mio marito che commenta. Renato, abbassa il volume!' },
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
      { who: 'federica', text: 'Andiamo in pubblicità e poi torniamo. Beppe, tu cerca di restare sveglio.' },
    ],
  },
  {
    title: 'L’ospite mascherato',
    teaser: 'Una voce misteriosa chiama in diretta. In sottofondo, un suono familiare.',
    cost: 90,
    clue: { icon: 'vocale', name: 'Vocale misterioso', text: 'Una voce camuffata e, in sottofondo, un piccolo «din» un po’ stonato.' },
    reward: { coins: 90, chests: 1 },
    lines: [
      { who: 'paola', mood: 'surprised', text: 'Federica! Linea 1! Dice di essere… l’ospite mascherato!' },
      { who: 'maschera', text: 'Buonasera. La valigetta sta bene. Mangia, dorme, vi saluta. La riavrete mercoledì sera, in diretta.' },
      { who: 'federica', mood: 'suspicious', text: 'Lei chi è? E perché parla con una molletta sul naso?' },
      { who: 'telefono', text: 'Pronto, sono in linea anch’io? …anch’io? …io?' },
      { who: 'federica', text: 'Sì, lei e tutto il suo salotto. Abbassi il volume del televisore, altrimenti sentiamo il ritorno!' },
      { who: 'telefono', text: 'Subito! Volevo solo dire che la voce mascherata è bravissima. Fa anche i matrimoni?' },
      { who: 'federica', mood: 'suspicious', text: 'Signore mascherato, non riattacchi, resti in linea! Ai matrimoni pensiamo dopo.' },
      {
        who: 'maschera', text: 'Non posso dirvi altro. Rovinerei la sorpresa. Cioè, il crimine!',
        options: [
          { label: 'Silenzio: ascoltate lo sfondo', style: 'intuito', reply: [
            { who: 'narratore', text: 'Din. Un suono minuscolo, un po’ stonato, a pochi metri da un gorgoglio di caffè.' },
            { who: 'federica', mood: 'surprised', text: 'Il campanellino! E quella è la nostra macchina del caffè. Sta chiamando da qui dentro!' },
          ] },
          { label: 'Le piace il caffè della redazione?', style: 'ironia', reply: [
            { who: 'maschera', text: 'Ottimo! Il migliore che abbia mai bevuto.' },
            { who: 'federica', mood: 'surprised', text: 'Lei sta dicendo una cosa molto grave, si assume la responsabilità! Quel caffè non è mai piaciuto a nessuno.' },
            { who: 'maschera', text: 'Va bene, è un po’ lungo. Ma la macchina traballava e io ho… oh, accidenti.' },
            { who: 'federica', mood: 'surprised', text: 'Click. Ha riattaccato. Ma ha bevuto il nostro caffè: è ancora nel palazzo!' },
          ] },
        ],
      },
      { who: 'marco', mood: 'surprised', text: 'Quindi io sono nella nebbia da due giorni per niente?' },
      { who: 'federica', text: 'Non per niente, Marco. Hai una sciarpa nuova.' },
      { who: 'federica', text: 'E a chi ci segue da casa: chi sa, parli! Anche in forma anonima. La molletta sul naso è facoltativa.' },
    ],
  },
  {
    title: 'Il doppio fondo',
    teaser: 'Perché la macchina del caffè non traballa più?',
    cost: 120,
    clue: { icon: 'chiave', name: 'Chiave numero 3', text: 'Una vecchia chiave d’ottone, etichetta scolorita: «Attrezzeria, Studio 3».' },
    reward: { coins: 110, chests: 2 },
    lines: [
      { who: 'federica', mood: 'suspicious', text: 'Facciamo il punto della situazione. La macchina del caffè traballa da anni. Da martedì, non traballa più.' },
      { who: 'beppe', mood: 'surprised', text: 'È vero! Il cappuccino mi veniva dritto. Pensavo di essere migliorato io.' },
      { who: 'telefono', text: 'Pronto, buonasera. Il volume del televisore l’ho già abbassato.' },
      { who: 'federica', mood: 'surprised', text: 'Fermi tutti! L’ha abbassato senza che glielo chiedessi! Prego, ha tutta la nostra attenzione.' },
      { who: 'telefono', text: 'Chiamo per il tavolino che balla. Io ci metto sempre sotto un libro. Anche una valigetta, se è della misura giusta!' },
      { who: 'paola', mood: 'surprised', text: 'Nessuno si muova. Quella telefonata aveva senso. È la prima volta in undici anni.' },
      { who: 'federica', text: 'Restate con noi, tra poco un documento eccezionale! Beppe, guarda sotto la macchina del caffè.' },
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
    cost: 155,
    clue: { icon: 'campanello', name: 'Il campanellino', text: 'Lucidato, riparato e di nuovo intonato. Caso chiuso!' },
    reward: { coins: 200, chests: 3 },
    lines: [
      { who: 'narratore', text: 'Mercoledì, ore 21:20. Sigla. Le luci si alzano su Studio 3.' },
      { who: 'federica', text: 'Buonasera, e grazie ai telespettatori che ci seguono il mercoledì sera. Il mistero è nostro, e il protagonista è in studio: si tolga la maschera!' },
      { who: 'maschera', text: 'Va bene, va bene. Però mi inquadrate dal lato buono?' },
      { who: 'gino', mood: 'happy', text: 'Tadà! Sono io, Gino! Trentadue anni fa ero l’attrezzista di questo studio. Il campanellino l’ho costruito io!' },
      { who: 'telefono', text: 'Pronto! Io l’avevo capito dalla prima puntata! …puntata! …tata!' },
      { who: 'federica', text: 'Abbassi il volume del televisore, altrimenti sentiamo il ritorno! Anche stasera, eh?' },
      { who: 'telefono', text: 'Fatto! Dicevo, l’avevo capito… No, scusate, stavo guardando un altro programma.' },
      { who: 'gino', text: 'Non suonava più, poverino. Volevo ripararlo di nascosto per la puntata speciale. La valigetta l’ho messa sotto la macchina del caffè: traballava, e io le cose storte non le sopporto.' },
      { who: 'federica', mood: 'surprised', text: 'Una valigetta segreta usata come zeppa! Lei sta dicendo una cosa molto grave, si assume la responsabilità!' },
      { who: 'gino', mood: 'happy', text: 'Me l’assumo tutta! E, se avanza, mi assumo anche un cappuccino.' },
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

/* ---------- Stagioni ---------- */

export interface Investigation {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  chapters: Chapter[];
  /** Anticipazione mostrata nella sigla di chiusura */
  nextTeaser?: { id: string; number: number; title: string; tagline: string; synopsis: string };
}

export const INVESTIGATIONS: Investigation[] = [
  {
    id: 'indagine-1',
    number: 1,
    title: 'Il caso della Valigetta Fantasma',
    subtitle: 'Il Mistero della Valigetta di Studio 3',
    chapters: CHAPTERS,
    nextTeaser: {
      id: 'indagine-2',
      number: 2,
      title: 'Il Mistero del Treno delle 23:40',
      tagline: 'Prossimamente',
      synopsis: 'Una valigia dimenticata sul binario 7, un biglietto senza ritorno e una telefonata interrotta sul più bello… La redazione sta già preparando i nuovi fascicoli.',
    },
  },
];

/** Numero del capitolo (da 1) che sblocca la catena, 0 se è disponibile dall'inizio */
export const unlockChapter = (chain: ChainId): number => CHAPTERS.findIndex((c) => c.reward.unlock === chain) + 1;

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
/** Telefonate in diretta: la gag del volume non manca mai. */
const CALLS: { hello: string; volume: string; tip: string }[] = [
  { hello: 'Da casa di mia suocera! …suocera! …ocera!', volume: 'Abbassi il volume del televisore, altrimenti sentiamo il ritorno! E ci sente anche sua suocera.', tip: 'Fatto! L’ho visto passare in monopattino! …Ah no, era mio nipote. Ciao, Luca!' },
  { hello: 'Dal divano! Aspetti, c’è una signora in TV che parla proprio come lei!', volume: 'Sono io! Abbassi il volume del televisore, altrimenti sentiamo il ritorno!', tip: 'Ah, ecco. Comunque io non ho visto niente, ma volevo dirlo per primo.' },
  { hello: 'Pronto, è la pizzeria? …zzeria? …eria?', volume: 'No, ma abbassi il volume del televisore, altrimenti sentiamo il ritorno!', tip: 'Peccato, avevo fame. Comunque, già che ci sono: ho visto tutto.' },
  { hello: 'Dal balcone! Il televisore l’ho portato fuori, così sente anche il vicinato.', volume: 'Lo sentiamo pure noi! Abbassi il volume del televisore, altrimenti sentiamo il ritorno!', tip: 'Giù c’è un tizio sospetto! …È il mio riflesso. Come non detto.' },
  { hello: 'Dalla cucina! Ho un indizio decisivo! …isivo! …ivo!', volume: 'Abbassi il volume del televisore, altrimenti sentiamo il ritorno! E poi ci dica l’indizio.', tip: 'Ce l’avevo scritto… un attimo… è la lista della spesa.' },
];
/** `cue` è la battuta con cui Federica passa la parola */
const HELPERS: { who: CharId; cue: string; text: string }[] = [
  { who: 'marco', cue: 'Mi scusi se la interrompo, ho in linea il nostro inviato!', text: 'Sono sul posto! C’è fango, c’è vento e c’è un signore che mi offre la grappa.' },
  { who: 'paola', cue: 'Facciamo il punto della situazione. Paola, che cosa abbiamo?', text: 'Ho quaranta segnalazioni. Trentanove sono di Gino, una è di sua cugina.' },
  { who: 'beppe', cue: 'Regia, mandiamo il contributo! E, Beppe, mi togli la musica?', text: 'Ho riguardato i filmati al rallentatore. Adesso ho sonno, ma ho un sospetto.' },
  { who: 'gino', cue: 'Signor Gino, è sicuro? Però lei prima aveva detto un’altra cosa, eh!', text: 'Come consulente ufficiale, dichiaro che la lente non mente. Forse è sporca.' },
];
const APPEALS = [
  'Chi sa, parli! Anche in forma anonima.',
  'Le linee sono aperte, e noi non molliamo.',
  'Restate con noi, tra poco un documento eccezionale!',
];
const BREAKS = [
  'Andiamo in pubblicità e poi torniamo. Intanto, come procediamo?',
  'Qui c’è qualcosa che non torna… Come procediamo?',
];
const GOODBYES = [
  'Caso chiuso, alla prossima puntata!',
  'Caso chiuso. Grazie ai telespettatori che ci seguono il mercoledì sera!',
  'Caso chiuso. Noi non molliamo mai!',
];

/** Stelle Indizio in più richieste da ogni Puntata Speciale */
export const SPECIAL_STEP = 30;
/** Soglia della Puntata Speciale n (da 0): prosegue dall'ultimo capitolo */
export const specialCost = (n: number): number => CHAPTERS[CHAPTERS.length - 1].cost + SPECIAL_STEP * (n + 1);
/** Soglia dell'ultima tappa già andata in onda */
export const reachedCost = ({ chapter, specials }: Pick<GameState, 'chapter' | 'specials'>): number =>
  specials > 0 ? specialCost(specials - 1) : CHAPTERS[chapter - 1]?.cost ?? 0;

type Progress = Pick<GameState, 'chapter' | 'specials' | 'stars'>;
/** Tappa della storia in attesa: capitoli e Puntate Speciali numerati di seguito */
export const storyStep = (s: Progress): number => s.chapter + s.specials;
/** Stelle Indizio da raccogliere in tutto per la prossima tappa */
export const storyCost = (s: Progress): number => CHAPTERS[s.chapter]?.cost ?? specialCost(s.specials);
export const storyReady = (s: Progress): boolean => s.stars >= storyCost(s);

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
      { who: 'federica', mood: 'suspicious', text: `Buonasera. In redazione è sparito qualcosa di importante: ${obj.a}. ${APPEALS[n % APPEALS.length]}` },
      { who: 'federica', text: 'Abbiamo una chiamata! Pronto, buonasera, da dove ci chiama?' },
      { who: 'telefono', text: call.hello },
      { who: 'federica', mood: 'suspicious', text: call.volume },
      { who: 'telefono', text: call.tip },
      // Solo nelle puntate dispari: nelle pari può toccare a Marco, che interrompe chi è ancora in linea
      ...(n % 2 ? [{ who: 'paola', mood: 'surprised', text: 'Pronto? Pronto? È caduta la linea… la richiamiamo dalla redazione!' } satisfies Line] : []),
      { who: 'federica', text: h1.cue },
      { who: h1.who, text: h1.text },
      {
        who: 'federica', text: BREAKS[n % BREAKS.length],
        options: [
          { label: 'Seguiamo le tracce', style: 'intuito', reply: [{ who: 'federica', mood: 'happy', text: 'Tracce fresche dietro le quinte. Ci siamo quasi, non cambiate canale.' }] },
          { label: 'Chiediamo al gatto', style: 'ironia', reply: [{ who: 'federica', mood: 'suspicious', text: 'Il gatto si avvale della facoltà di non rispondere. Però guarda verso il corridoio…' }] },
        ],
      },
      { who: h2.who, mood: 'surprised', text: 'Fermi tutti! Abbiamo una segnalazione importantissima! Mistero risolto!' },
      { who: 'federica', mood: 'happy', text: `${obj.end} ${GOODBYES[n % GOODBYES.length]}` },
    ],
  };
}
