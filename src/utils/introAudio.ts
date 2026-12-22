import { playIntroJingle, stopIntroJingle, unlockAudio } from './sound';

/** Voce del quadro corrente: solo «playing» trattiene l’avanzamento automatico */
export type VoiceStatus = 'idle' | 'playing' | 'ended';

const url = (name: string) => `${import.meta.env.BASE_URL}audio/${name}.mp3`;
const FULL = 0.5;
const DUCKED = 0.18;
const FADE_MS = 400;
const FADE_TICK = 40;

/**
 * Audio della sigla: musica in loop più le voci della conduttrice, una per quadro.
 * Se la musica non si carica subentra il jingle sintetizzato.
 */
export class IntroAudio {
  private music = new Audio();
  /** Voci indicizzate per quadro: il primo non ne ha */
  private voices = [null, new Audio(), new Audio()] as const;
  private voice: HTMLAudioElement | null = null;
  private listeners = new AbortController();
  /** Ciò che il browser ha rifiutato di avviare senza un gesto */
  private refused = new Set<HTMLAudioElement | 'jingle'>();
  private fade: ReturnType<typeof setInterval> | undefined;
  private step = -1;
  private sound = false;
  private alive = true;
  private musicFailed = false;
  private jingle: 'off' | 'starting' | 'played' = 'off';

  constructor(private onBlocked: (blocked: boolean) => void, private onVoice: (status: VoiceStatus) => void) {
    const { signal } = this.listeners;
    this.music.loop = true;
    this.music.volume = FULL;
    this.music.addEventListener('playing', () => this.setRefused(this.music, false), { signal });
    this.music.addEventListener('error', () => {
      this.musicFailed = true;
      this.setRefused(this.music, false);
      if (this.sound) this.startMusic();
    }, { signal });
    for (const el of this.voices) {
      if (!el) continue;
      const report = (status: VoiceStatus) => () => { if (el === this.voice) this.setVoice(status); };
      el.addEventListener('playing', () => { this.setRefused(el, false); report('playing')(); }, { signal });
      el.addEventListener('ended', report('ended'), { signal });
      // Rete ferma, errore o pausa imposta dal sistema: torna a valere il timer di riserva
      for (const type of ['waiting', 'error'] as const) el.addEventListener(type, report('idle'), { signal });
      el.addEventListener('pause', () => { if (!el.ended) report('idle')(); }, { signal });
    }
  }

  /** Allinea l’audio al quadro e al pulsante Audio. Ripeterla con gli stessi valori non riavvia nulla. */
  sync(step: number, sound: boolean): void {
    if (!this.alive) return;
    const changed = step !== this.step || sound !== this.sound;
    this.step = step;
    this.sound = sound;
    if (!sound) { this.silence(); return; }
    this.load();
    this.startMusic();
    if (changed) this.startVoice();
  }

  /** Da chiamare dentro un click: avvia ciò che la autoplay policy aveva bloccato */
  resume(): void {
    if (!this.alive || !this.sound || !this.refused.size) return;
    const voiceRefused = !!this.voice && this.refused.has(this.voice);
    this.refused.clear();
    this.onBlocked(false);
    // Safari sblocca ogni elemento a parte: load() dentro il gesto vale anche per le voci dei prossimi quadri
    this.voices.forEach((el) => { if (el && el !== this.voice) el.load(); });
    this.startMusic(true);
    if (voiceRefused) this.startVoice();
  }

  dispose(): void {
    if (!this.alive) return;
    this.alive = false;
    this.listeners.abort();
    this.silence();
    for (const el of [this.music, ...this.voices]) {
      if (!el?.hasAttribute('src')) continue;
      // Interrompe anche il download in corso
      el.removeAttribute('src');
      el.load();
    }
  }

  private load(): void {
    if (this.music.hasAttribute('src')) return;
    this.music.src = url('sigla');
    this.voices.forEach((el, i) => {
      if (!el) return;
      el.preload = 'auto';
      el.src = url(`intro-${i + 1}`);
    });
  }

  private play(el: HTMLAudioElement): void {
    el.play().catch((err: unknown) => {
      // AbortError: fermato da noi. File mancante o illeggibile: ci pensa l’evento error
      const blocked = err instanceof DOMException && err.name === 'NotAllowedError';
      if (blocked && this.alive && this.sound && (el === this.music || el === this.voice)) this.setRefused(el, true);
    });
  }

  private startMusic(gesture = false): void {
    if (!this.musicFailed) {
      if (this.music.paused) this.play(this.music);
      return;
    }
    if (this.jingle !== 'off') return;
    this.jingle = 'starting';
    void unlockAudio(gesture).then(() => {
      if (!this.alive || !this.sound || this.jingle !== 'starting') return;
      const started = playIntroJingle();
      this.jingle = started ? 'played' : 'off';
      this.setRefused('jingle', !started);
    });
  }

  private startVoice(): void {
    this.stopVoice();
    this.voice = this.voices[this.step] ?? null;
    if (this.voice) this.play(this.voice);
  }

  private stopVoice(): void {
    const el = this.voice;
    this.voice = null;
    if (el) {
      this.rewind(el);
      this.setRefused(el, false);
    }
    this.setVoice('idle');
  }

  private silence(): void {
    this.stopVoice();
    clearInterval(this.fade);
    this.rewind(this.music);
    this.music.volume = FULL;
    stopIntroJingle();
    this.jingle = 'off';
    this.refused.clear();
    this.onBlocked(false);
  }

  private rewind(el: HTMLAudioElement): void {
    el.pause();
    el.currentTime = 0;
  }

  private setRefused(what: HTMLAudioElement | 'jingle', refused: boolean): void {
    if (refused) this.refused.add(what);
    else this.refused.delete(what);
    this.onBlocked(this.refused.size > 0);
  }

  private setVoice(status: VoiceStatus): void {
    this.onVoice(status);
    this.fadeTo(status === 'playing' ? DUCKED : FULL);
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
