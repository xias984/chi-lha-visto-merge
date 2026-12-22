const url = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const MUSIC = 'audio/tensione.mp3';
const FULL = 0.36;
const DUCKED = 0.14;
const FADE_MS = 250;
const FADE_TICK = 25;

/**
 * Audio degli sketch: musica di tensione in loop più la voce della battuta corrente.
 * Un file mancante o rifiutato non ferma mai la scena, che prosegue in silenzio.
 */
export class SketchAudio {
  private music = new Audio();
  /** Un solo elemento per tutte le voci: Safari li sblocca uno per uno */
  private voice = new Audio();
  /** Clip della battuta corrente, ricordata anche ad audio spento */
  private clip: string | undefined;
  /** Vive quanto la clip: annullarlo toglie i listener e fa ignorare le risposte in ritardo */
  private cue = new AbortController();
  private life = new AbortController();
  /** Ciò che il browser ha rifiutato di avviare senza un gesto */
  private refused = new Set<HTMLAudioElement>();
  private fade: ReturnType<typeof setInterval> | undefined;
  private sound = false;

  constructor(private onBlocked: (blocked: boolean) => void) {
    this.music.loop = true;
    this.music.volume = FULL;
  }

  /** Allinea musica e voce al pulsante Audio. Ripeterla con lo stesso valore non riavvia nulla. */
  sync(sound: boolean): void {
    if (this.life.signal.aborted || sound === this.sound) return;
    this.sound = sound;
    if (!sound) { this.silence(); return; }
    if (!this.music.hasAttribute('src')) this.music.src = url(MUSIC);
    this.play(this.music, this.life.signal);
    this.startVoice();
  }

  /** Passa alla voce di una nuova battuta; senza percorso resta la sola musica */
  speak(relativePath: string | undefined): void {
    if (this.life.signal.aborted) return;
    this.clip = relativePath;
    this.startVoice();
  }

  /** Da chiamare dentro un gesto: avvia ciò che la autoplay policy aveva bloccato */
  resumeFromGesture(): void {
    if (this.life.signal.aborted || !this.sound || !this.refused.size) return;
    const blocked = [...this.refused];
    this.refused.clear();
    this.onBlocked(false);
    for (const el of blocked) this.play(el, el === this.voice ? this.cue.signal : this.life.signal);
  }

  dispose(): void {
    if (this.life.signal.aborted) return;
    this.life.abort();
    this.silence();
    for (const el of [this.music, this.voice]) {
      if (!el.hasAttribute('src')) continue;
      // Interrompe anche il download in corso
      el.removeAttribute('src');
      el.load();
    }
  }

  private play(el: HTMLAudioElement, signal: AbortSignal): void {
    el.play().then(
      () => { if (!signal.aborted) this.setRefused(el, false); },
      (err: unknown) => {
        // AbortError: fermato da noi. File mancante o illeggibile: si va avanti senza
        const blocked = err instanceof DOMException && err.name === 'NotAllowedError';
        if (blocked && !signal.aborted && this.sound) this.setRefused(el, true);
      },
    );
  }

  private startVoice(): void {
    this.stopVoice();
    if (!this.clip || !this.sound) return;
    this.cue = new AbortController();
    const { signal } = this.cue;
    this.voice.addEventListener('playing', () => this.fadeTo(DUCKED), { signal });
    // Fine, rete ferma o errore: la musica torna su
    for (const type of ['ended', 'waiting', 'error'] as const) this.voice.addEventListener(type, () => this.fadeTo(FULL), { signal });
    // L’evento può riferirsi alla clip precedente, appena fermata: conta solo se è ancora in pausa
    this.voice.addEventListener('pause', () => { if (this.voice.paused) this.fadeTo(FULL); }, { signal });
    this.voice.src = url(this.clip);
    this.play(this.voice, signal);
  }

  private stopVoice(): void {
    this.cue.abort();
    this.rewind(this.voice);
    this.setRefused(this.voice, false);
    this.fadeTo(FULL);
  }

  private silence(): void {
    this.stopVoice();
    clearInterval(this.fade);
    this.rewind(this.music);
    this.music.volume = FULL;
    this.refused.clear();
    this.onBlocked(false);
  }

  private rewind(el: HTMLAudioElement): void {
    el.pause();
    el.currentTime = 0;
  }

  private setRefused(el: HTMLAudioElement, refused: boolean): void {
    if (refused) this.refused.add(el);
    else this.refused.delete(el);
    this.onBlocked(this.refused.size > 0);
  }

  /** Volume della musica in transizione morbida (ducking) */
  private fadeTo(target: number): void {
    clearInterval(this.fade);
    const from = this.music.volume;
    if (from === target) return;
    const start = performance.now();
    this.fade = setInterval(() => {
      const k = Math.min((performance.now() - start) / FADE_MS, 1);
      this.music.volume = from + (target - from) * k;
      if (k === 1) clearInterval(this.fade);
    }, FADE_TICK);
  }
}
