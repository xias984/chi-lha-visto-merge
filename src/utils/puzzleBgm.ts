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

const TARGET_VOL = 0.24;
const FADE_MS = 400;
const FADE_TICK = 40;
/** pointerdown non vale come gesto se il tocco è di un dito: lì il browser concede l’audio solo a pointerup */
const GESTURES = ['pointerdown', 'pointerup', 'keydown'] as const;

/**
 * Musica di sottofondo del puzzle. L’app dichiara lo stato desiderato con sync(), il resto è automatico:
 * dissolvenze, cambio di tema, scheda in background e autoplay rifiutato dal browser.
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

  constructor() {
    this.el.loop = true;
    this.el.preload = 'none';
    this.el.volume = 0;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.halt();
      else this.apply();
    });
  }

  /** Ripeterla con gli stessi valori non riavvia nulla */
  sync({ chapter, enabled, suspended }: BgmRequest): void {
    const next = enabled && !suspended ? bgmTrackFor(chapter).file : null;
    if (next === this.wanted) return;
    this.wanted = next;
    this.apply();
  }

  private apply(): void {
    // In background resta tutto fermo: si riparte al ritorno
    if (document.hidden) return;
    this.turn += 1;
    if (this.wanted && (this.loaded === this.wanted || this.el.paused)) this.start(this.wanted);
    else if (!this.el.paused) {
      this.fadeTo(0, () => {
        this.halt();
        if (this.wanted) this.start(this.wanted);
      });
    }
  }

  private start(file: string): void {
    clearInterval(this.fade);
    if (this.loaded !== file) {
      this.loaded = file;
      this.el.volume = 0;
      this.el.src = import.meta.env.BASE_URL + file;
    }
    const turn = ++this.turn;
    this.el.play().then(() => {
      this.waitGesture(false);
      if (turn === this.turn) this.fadeTo(TARGET_VOL);
    }, (err: unknown) => {
      // AbortError: fermato da noi. File mancante o illeggibile: si gioca in silenzio
      if (err instanceof DOMException && err.name === 'NotAllowedError') this.waitGesture(true);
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
    if (this.wanted && !document.hidden) this.start(this.wanted);
  };

  /** I listener restano finché un avvio non riesce davvero */
  private waitGesture(on: boolean): void {
    if (on === this.waitingGesture) return;
    this.waitingGesture = on;
    for (const type of GESTURES) {
      if (on) document.addEventListener(type, this.onGesture, true);
      else document.removeEventListener(type, this.onGesture, true);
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
