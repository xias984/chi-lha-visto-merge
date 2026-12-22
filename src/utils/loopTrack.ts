const FADE_TICK = 40;

/** Brano in loop con dissolvenza in entrata e in uscita: è la musica della sigla di chiusura. */
export class LoopTrack {
  private el = new Audio();
  private fade: ReturnType<typeof setInterval> | undefined;
  private wanted = false;

  /** onBlocked: la autoplay policy ha rifiutato l’avvio, serve un gesto */
  constructor(private name: string, private volume: number, private onBlocked: (blocked: boolean) => void) {
    this.el.loop = true;
    this.el.preload = 'none';
    this.el.volume = 0;
  }

  /** Ripeterla mentre suona non riavvia nulla */
  play(): void {
    if (this.wanted && !this.el.paused) return;
    this.wanted = true;
    if (!this.el.hasAttribute('src')) this.el.src = `${import.meta.env.BASE_URL}audio/${this.name}.mp3`;
    this.el.play().then(() => {
      if (!this.wanted) return;
      this.onBlocked(false);
      this.fadeTo(this.volume, 900);
    }, (err: unknown) => {
      // File mancante o fermato da noi: la sigla va avanti in silenzio
      if (this.wanted && err instanceof DOMException && err.name === 'NotAllowedError') this.onBlocked(true);
    });
  }

  stop(): void {
    if (!this.wanted) return;
    this.wanted = false;
    this.onBlocked(false);
    this.fadeTo(0, 350, () => {
      this.el.pause();
      this.el.currentTime = 0;
    });
  }

  /** Sfuma, poi libera il file (e l’eventuale download in corso) */
  dispose(): void {
    this.wanted = false;
    this.fadeTo(0, 350, () => {
      this.el.pause();
      this.el.removeAttribute('src');
      this.el.load();
    });
  }

  private fadeTo(target: number, ms: number, done?: () => void): void {
    clearInterval(this.fade);
    const from = this.el.volume;
    const start = performance.now();
    this.fade = setInterval(() => {
      const k = Math.min((performance.now() - start) / ms, 1);
      this.el.volume = from + (target - from) * k;
      if (k < 1) return;
      clearInterval(this.fade);
      done?.();
    }, FADE_TICK);
  }
}
