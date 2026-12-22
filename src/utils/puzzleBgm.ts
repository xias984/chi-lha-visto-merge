import { CHAPTERS } from '../data/story';

export interface BgmTrack {
  /** Numero della puntata, da 1 */
  episode: number;
  title: string;
  /** Percorso relativo a BASE_URL */
  file: string;
}

/** Un tema per ogni capitolo della storia */
export const BGM_TRACKS: readonly BgmTrack[] = CHAPTERS.map(({ title }, i) => ({ episode: i + 1, title, file: `audio/bgm/ep${i + 1}.mp3` }));

/** Tema della tappa in corso (da 0). Oltre l’ultimo capitolo, nelle Puntate Speciali, i temi ricominciano dal primo. */
export const bgmTrackFor = (chapterIndex: number): BgmTrack => BGM_TRACKS[chapterIndex % BGM_TRACKS.length];

export interface BgmRequest {
  /** Tappa della storia, da 0: capitoli e Puntate Speciali numerati di seguito */
  chapter: number;
  enabled: boolean;
  /** C’è in onda qualcosa con una musica propria */
  suspended: boolean;
}

/** Deve sentirsi dallo speaker di un telefono: i brani sono a -14 LUFS */
const TARGET_VOL = 0.55;
const FADE_MS = 350;
const FADE_TICK = 40;
/** Gesti con cui Chrome Android concede l’audio: pointerdown e touchstart non valgono. Dopo un trascinamento vale solo pointerup. */
const GESTURES = ['pointerup', 'touchend', 'click', 'keydown'] as const;
const LISTEN = { capture: true, passive: true } as const;

/**
 * Musica di sottofondo del puzzle. L’app dichiara lo stato desiderato con sync(), il resto è automatico:
 * dissolvenze, cambio di tema, scheda in background e autoplay rifiutato dal browser.
 * Finché la musica è richiesta ma non suona, ogni gesto dell’utente prova ad avviarla.
 */
class PuzzleBgm {
  /** Un solo elemento per tutti i temi: Safari li sblocca uno per uno */
  private el = new Audio();
  /** File caricato in `el` */
  private loaded: string | null = null;
  /** File che deve suonare quando la scheda è visibile, null per il silenzio */
  private wanted: string | null = null;
  private fade: ReturnType<typeof setInterval> | undefined;
  /** Cambia a ogni avvio o arresto: le risposte in ritardo di play() si ignorano */
  private turn = 0;
  private waitingGesture = false;
  private last: BgmRequest = { chapter: 0, enabled: false, suspended: true };

  constructor() {
    this.el.loop = true;
    this.el.preload = 'auto';
    this.el.volume = 0;
    // Fermata non da noi (una telefonata, un’altra app, la rete): si riprende al prossimo tocco
    for (const type of ['pause', 'error']) this.el.addEventListener(type, () => { if (this.wanted && this.silent) this.waitGesture(true); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.halt();
      else this.apply();
    });
  }

  /** Dopo un errore di caricamento `paused` resta false, ma non suona nulla */
  private get silent(): boolean {
    return this.el.paused || this.el.error !== null;
  }

  /** Ripeterla con gli stessi valori non riavvia nulla. immediate: senza dissolvenze. */
  sync(req: BgmRequest, { immediate = false } = {}): void {
    this.last = req;
    const next = req.enabled && !req.suspended ? bgmTrackFor(req.chapter).file : null;
    if (next === this.wanted && !immediate) return;
    this.wanted = next;
    if (!next) this.waitGesture(false);
    this.apply(immediate);
  }

  /** Per gli interruttori: da chiamare dentro onClick, ferma o avvia la musica prima che il gestore finisca */
  setEnabled(enabled: boolean): void {
    this.sync({ ...this.last, enabled }, { immediate: true });
  }

  private apply(immediate = false): void {
    // In background resta tutto fermo: si riparte al ritorno
    if (document.hidden) return;
    this.turn += 1;
    if (immediate) {
      this.halt();
      if (this.wanted) this.start(this.wanted, TARGET_VOL);
    } else if (this.wanted && (this.loaded === this.wanted || this.silent)) this.start(this.wanted);
    else if (!this.el.paused) {
      this.fadeTo(0, () => {
        this.halt();
        if (this.wanted) this.start(this.wanted);
      });
    }
  }

  /** play() parte subito, nella stessa chiamata: rimandarlo farebbe perdere il gesto dell’utente */
  private start(file: string, volume?: number): void {
    clearInterval(this.fade);
    if (this.loaded !== file || this.el.error) {
      this.loaded = file;
      this.el.volume = 0;
      this.el.src = import.meta.env.BASE_URL + file;
    }
    if (volume !== undefined) this.el.volume = volume;
    const turn = ++this.turn;
    this.el.play().then(() => {
      if (turn !== this.turn) return;
      if (!this.silent) this.waitGesture(false);
      this.fadeTo(TARGET_VOL);
    }, () => {
      // Autoplay rifiutato o file non caricato. Con un turno nuovo l’abbiamo fermata noi.
      if (turn === this.turn) this.waitGesture(true);
    });
  }

  /** Subito, senza dissolvenza. Il punto del brano resta, così la ripresa non ricomincia da capo. */
  private halt(): void {
    this.turn += 1;
    clearInterval(this.fade);
    this.el.pause();
    this.el.volume = 0;
  }

  private onGesture = (): void => {
    if (this.wanted && this.silent && !document.hidden) this.start(this.wanted);
  };

  /** I listener restano finché un avvio non riesce davvero */
  private waitGesture(on: boolean): void {
    if (on === this.waitingGesture) return;
    this.waitingGesture = on;
    for (const type of GESTURES) {
      if (on) document.addEventListener(type, this.onGesture, LISTEN);
      else document.removeEventListener(type, this.onGesture, LISTEN);
    }
  }

  private fadeTo(target: number, done?: () => void): void {
    clearInterval(this.fade);
    const from = this.el.volume;
    const start = performance.now();
    this.fade = setInterval(() => {
      const k = Math.min((performance.now() - start) / FADE_MS, 1);
      this.el.volume = from + (target - from) * k;
      if (k < 1) return;
      clearInterval(this.fade);
      done?.();
    }, FADE_TICK);
  }
}

export const puzzleBgm = new PuzzleBgm();
