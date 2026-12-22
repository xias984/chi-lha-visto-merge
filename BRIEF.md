# BRIEF — Chi l'ha Visto? – Redazione Merge

## 1. Obiettivo e Target
Crea un gioco web **Merge-2 stile Gossip Harbor**, completo, curatissimo e **mobile-first** (pensato per essere giocato su smartphone in verticale, senza scroll orizzontale e con controlli touch perfetti), ambientato nello studio televisivo e nella redazione del programma **"Chi l'ha visto?"** con **Federica Sciarelli**.
- **Lingua:** 100% **Italiano** (UI, oggetti, dialoghi, tutorial, impostazioni).
- **Deploy:** GitHub Pages su `https://xias984.github.io/chi-lha-visto-merge/` → `vite.config.ts` DEVE avere `base: '/chi-lha-visto-merge/'`.
- **PWA-ready:** includi `manifest.webmanifest`, meta viewport mobile (`viewport-fit=cover`, `theme-color`) e icona SVG.

## 2. Tono e Narrativa (IMPORTANTE)
- **Mix di giallo fittizio coinvolgente + ironia leggera da studio TV**: 100% personaggi e misteri **inventati** (cozy mystery leggero e divertente, stile commedia gialla — **ZERO casi di cronaca nera o persone scomparse reali!**).
- **Trama principale ("Il Mistero della Valigetta di Studio 3"):** Alla vigilia della puntata speciale di mercoledì sera, sparisce misteriosamente la celebre valigetta d'archivio con la scaletta segreta e il cimelio portafortuna di Studio 3 — proprio mentre arrivano telefonate assurde, segnalazioni improbabili e un "misterioso ospite mascherato". Federica Sciarelli, affiancata dalla redazione (l'inviato Marco sul campo, la centralinista Paola, il regista Beppe e il testimone/ospite sospetto Signor Gino), indaga capitolo dopo capitolo.

## 3. Stile Grafico — Cartoon Illustrato e Colorato (Stile Gossip Harbor)
- **Estetica calda, luminosa e illustrata** stile *Gossip Harbor*: colori ricchi e accoglienti (blu notte Rai/studio TV con accenti oro caldo, corallo, crema, teal e carta pergamena per le card), bordi morbidi, ombreggiature glossy da gioco mobile casual di alta qualità.
- **NO emoji grezze come icone degli oggetti o ritratti!**
- Crea **componenti SVG illustrati custom** ben disegnati e riconoscibili:
  1. **Ritratti cartoon dei 5 personaggi** (SVG espressivi con tratti cartoon, capelli, espressioni, sfondo circolare colorato):
     - **Federica Sciarelli** (alla scrivania con taglio biondo iconico, giacca elegante, sguardo indagatore e microfono/tazza)
     - **Marco l'Inviato** (impermeabile, microfono con spugnetta, cappellino, aria trafelata)
     - **Paola del Centralino** (cuffie con microfono, occhiali colorati, post-it ovunque)
     - **Beppe il Regista** (cuffie da regia, felpa, cappellino, ciak/monitor)
     - **Signor Gino** (il telefonista/testimone ricorrente, baffi buffi, cappello, lente d'ingrandimento)
  2. **Icone SVG illustrate custom per OGNI singolo livello di OGNI catena di merge e per OGNI generatore**, ciascuna con:
     - Illustrazione chiara e colorata in stile cartoon
     - Badge del livello (es. pallini/stelline o badge numerico discreto `Lv.1`..`Lv.6`)
     - Per i **Generatori**: badge fulmine giallo animato + aura luminosa distinta
     - Effetto glow e bordo dorato sugli oggetti richiesti da un ordine attivo!

## 4. Gameplay Core — Merge-2 (Stile Gossip Harbor)
### Griglia e Controlli
- Griglia **6 colonne × 7 righe** (42 celle) con celle quadrate perfettamente responsive su smartphone (es. 360px–430px di larghezza) e centrata su desktop in un frame mobile-friendly elegante.
- **Doppio controllo intuitivo (entrambi attivi contemporaneamente):**
  1. **Drag & Drop fluido** con Pointer Events (`onPointerDown/Move/Up`, `touch-action: none` sulla griglia, ghost fluttuante sotto il dito, highlight della cella bersaglio verde se merge valido, blu se spostamento/swap).
  2. **Tap-to-select + Tap-to-merge:** tocca un oggetto per selezionarlo (mostra anche info bar compatta in basso con nome, livello, catena, tasto "Vendi" per monete se livello >= 2 o "Genera" se generatore), poi tocca un oggetto uguale per fonderlo oppure una cella vuota per spostarlo.
- **Doppio tap (o singolo tap quando già selezionato) su un Generatore:** genera un oggetto di Livello 1 (o raramente Livello 2) nella cella vuota più vicina, spendendo **1 Energia**. Feedback chiaro se la griglia è piena o se l'energia è finita.

### Energia e Valute
- **Energia:** 100/100 max, ricarica automatica di +1 ogni 30 secondi (con timer visibile e recupero offline al rientro via timestamp), **PIÙ** ricarica rapida con Monete (es. +50 Energia per 25 Monete) e **Cofanetti Energia** bonus ricevuti salendo di livello o completando capitoli, così la giocatrice non resta mai frustrata o bloccata!
- **Monete Audience** (valuta principale, usata per potenziare lo Studio TV e ricaricare energia).
- **Stelle Indizio** (usate per sbloccare i Capitoli della Storia e gli indizi sulla Bacheca).
- **Livello Redazione / XP:** si sale di livello completando ordini e potenziamenti, con ricompensa di Energia + Monete.

### 4 Generatori e 4 Catene di Merge (6 livelli ciascuna)
1. **Generatore: Macchina del Caffè della Redazione** → Catena **Caffè & Diretta**:
   - Lv.1 Cialda → Lv.2 Espresso → Lv.3 Cappuccino → Lv.4 Termos Rai 3 → Lv.5 Tazza della Sciarelli → Lv.6 Super Ricarica Diretta
2. **Generatore: Archivio Fascicoli** → Catena **Fascicoli & Indizi**:
   - Lv.1 Appunto → Lv.2 Foto Sfocata → Lv.3 Fascicolo → Lv.4 Identikit → Lv.5 Dossier Segreto → Lv.6 Prova Regina
3. **Generatore: Centralino in Diretta** → Catena **Centralino & Segnalazioni**:
   - Lv.1 Post-it → Lv.2 Telefonata → Lv.3 Messaggio Vocale → Lv.4 Testimonianza → Lv.5 Intercettazione → Lv.6 Svolta in Diretta
4. **Generatore: Kit dell'Inviato** → Catena **Attrezzatura TV**:
   - Lv.1 Microfono → Lv.2 Cuffie Regia → Lv.3 Telecamera → Lv.4 Faro Studio → Lv.5 Regia Mobile → Lv.6 Collegamento Satellite

*(All'inizio della partita la griglia ha già i primi 2 generatori pronti — Macchina del Caffè e Archivio Fascicoli — più qualche oggetto iniziale per fare subito i primi 2–3 merge; gli altri 2 generatori si sbloccano rapidamente nei primi ordini/capitoli o su celle "sigillate/impolverate" che si sbloccano facendo un merge adiacente o con gli ordini!)*

### Barra degli Ordini della Redazione (sopra la griglia)
- Mostra sempre **3 ordini attivi** (scroll orizzontale morbido se necessario, ma visibili tutti e 3 su mobile in card compatte).
- Ogni ordine ha: ritratto cartoon del personaggio (Federica, Marco, Paola, Beppe, Gino), 1 o 2 oggetti richiesti (con spunta verde se già presenti sulla griglia!), ricompensa in **Monete Audience** e **Stelle Indizio**.
- Quando tutti gli oggetti di un ordine sono presenti sulla griglia, la card si illumina con un bottone evidente **"Consegna!"**: premendolo consuma gli oggetti, fa partire l'animazione "+Monete / +Stelle", una breve battuta ironica del personaggio e genera un nuovo ordine bilanciato sui generatori sbloccati.

## 5. Navigazione a Tab (Bottom Navigation Bar Mobile)
1. **Tab "Redazione" (Griglia Merge):** barra ordini + griglia 6×7 + barra dettaglio oggetto selezionato + pulsante guida catene ("Catalogo").
2. **Tab "Studio TV" (Potenziamento Studio):**
   - Una **scena SVG illustrata interattiva dello Studio 3 di Chi l'ha visto?** che cambia visivamente man mano che si acquistano potenziamenti!
   - **7 elementi da sbloccare e potenziare** (fino a 2–3 stadi o sblocco visivo):
     1. Scrivania della Sciarelli
     2. Maxischermo Diretta
     3. Bacheca Indizi con Fili Rossi
     4. Postazione Centralino
     5. Luci & Telecamere Studio
     6. Angolo Caffè Redazione
     7. Collegamento Esterno via Satellite
   - Ogni upgrade costa Monete Audience, dà Stelle Indizio + XP, trasforma lo studio illustrato e mostra una battuta divertente di Federica o Beppe.
3. **Tab "Indagine" (Bacheca Indizi + Capitoli Storia):**
   - **Bacheca Indizi visiva** (stile lavagna di sughero con foto, post-it e fili rossi che collegano gli indizi sbloccati!).
   - **7 Capitoli di Storia** ("Il Mistero della Valigetta di Studio 3") sbloccabili con le Stelle Indizio:
     - Ogni capitolo apre una **scena di dialogo illustrata** stile visual novel / Gossip Harbor con i ritratti dei personaggi, interruzioni comiche del centralino in diretta ("Pronto, Federica? Ho visto un signore con una valigetta... ah no, era il postino!"), **scelte di dialogo interattive** per la giocatrice che influenzano la battuta successiva, e una ricompensa (Energia/Monete/sblocco generatore).
     - Finale soddisfacente al Capitolo 7 + **Modalità "Puntate Speciali" (endless)** dopo il finale così si può continuare a giocare all'infinito.
4. **Modale Impostazioni & Catalogo:**
   - Audio ON/OFF (effetti sonori dolci sintetizzati via Web Audio API: pop del merge con pitch crescente in base al livello, campanellino consegna ordine, fanfara capitolo/upgrade — mai invadenti, con toggle mute).
   - **Salvataggio automatico su `localStorage`** + Export JSON, Import JSON e Reset partita (con conferma).
   - Breve **onboarding guidato** (3 tooltip chiari al primo avvio, skippabili) + pulsante "?" per rivedere le regole e le catene di merge.

## 6. Requisiti Tecnici e Qualità
- Stack: **React 18+**, **TypeScript** strict, **Vite 6+**, **Tailwind CSS** (oppure CSS moderno pulito e modulare — Tailwind v3/v4 va benissimo se configurato correttamente).
- Animazioni fluide: merge pop/sparkle, popup fluttuanti `+Monete` / `+Stelle`, shimmer sugli ordini pronti.
- **Zero errori TypeScript (`npx tsc --noEmit`) e build pulita (`npm run build`).**
- Struttura file pulita e modulare (`src/data/`, `src/components/`, `src/hooks/`, `src/utils/`).
- Nessuna dipendenza da server esterni o asset esterni rotti: tutto self-contained nel bundle.
